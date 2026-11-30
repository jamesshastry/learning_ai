import { readdirSync, existsSync, readFileSync, statSync } from 'fs';
import { resolve } from 'path';
import { readYaml } from '../utils/files.js';
import { debug, info, warn } from '../utils/logger.js';
import type { Concept, ConceptsYaml, ConceptRelation } from '../types.js';
import { artifactItemsDir, artifactNames } from '../utils/artifacts.js';

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .flat(Infinity)
    .filter((item): item is string | number | boolean =>
      typeof item === 'string' || typeof item === 'number' || typeof item === 'boolean'
    )
    .map(String);
}

function normalizeRelations(value: unknown): ConceptRelation[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap(item => {
    if (typeof item === 'string') {
      return [{ target: item, type: 'related_to' as const }];
    }
    if (!item || typeof item !== 'object') return [];

    const relation = item as Record<string, unknown>;
    if (typeof relation.type === 'string') {
      const targets = relation.target !== undefined
        ? normalizeStringArray([relation.target])
        : normalizeStringArray(relation.targets);
      return targets.map(target => ({
        target,
        type: relation.type as ConceptRelation['type'],
        ...(typeof relation.note === 'string' && { note: relation.note }),
      }));
    }

    const [legacyType, legacyTarget] = Object.entries(relation)[0] ?? [];
    if (!legacyType) return [];
    return normalizeStringArray([legacyTarget]).map(target => ({
      target,
      type: legacyType as ConceptRelation['type'],
    }));
  });
}

/**
 * A merged concept in the knowledge graph.
 */
export interface MergedConcept {
  name: string;
  aliases: string[];
  definition: string;
  tags: string[];
  nodeType: 'concept' | 'paper';  // distinguish in the graph visualization
  first_seen: string;  // "courseName/lecture-id" or "papers/category"
  sources: Array<{
    course: string;
    lecture: string;
    timestamps: string[];
  }>;
  relations: ConceptRelation[];
}

/**
 * An ambiguity detected during merge.
 */
export interface MergeAmbiguity {
  type: 'alias_conflict' | 'near_duplicate';
  concepts: string[];
  detail: string;
}

/**
 * Result of the merge algorithm.
 */
export interface MergeResult {
  concepts: MergedConcept[];
  ambiguities: MergeAmbiguity[];
}

/**
 * Scan all concepts.yaml files across all courses and merge them.
 * Two-pass algorithm:
 *   Pass 1: Exact matching (name/alias overlap) with deterministic merge rules
 *   Pass 2: Ambiguity detection (alias conflicts, near-duplicates)
 */
export function mergeAllConcepts(projectRoot: string): MergeResult {
  // Load all concepts from all courses
  const allConcepts = loadAllConcepts(projectRoot);
  info(`Loaded ${allConcepts.length} concept entries from all courses`);

  // Load all papers
  const allPapers = loadAllPapers(projectRoot);
  info(`Loaded ${allPapers.length} paper entries from papers/`);

  // Pass 1: Exact matching on canonical match keys
  const merged = new Map<string, MergedConcept>();  // match key of first name → merged concept
  const keyIndex = new Map<string, string>();        // match key (name or alias) → merged key
  const nameVotes = new Map<string, Map<string, number>>(); // merged key → source name → count

  const register = (key: string, mergedKey: string) => {
    // First registration wins, so a later concept can never hijack a key
    if (key && !keyIndex.has(key)) keyIndex.set(key, mergedKey);
  };
  const vote = (mergedKey: string, name: string) => {
    const votes = nameVotes.get(mergedKey)!;
    votes.set(name, (votes.get(name) ?? 0) + 1);
  };

  for (const entry of allConcepts) {
    const nameKey = matchKey(entry.concept.name);
    // Too-generic aliases (single letters, Greek symbols, common words) stay as
    // display aliases but never join two concepts.
    const aliasKeys = (entry.concept.aliases ?? []).filter(isMergeableAlias).map(matchKey);

    // Prefer a name match over an alias match
    let matchedKey: string | null = null;
    for (const key of [nameKey, ...aliasKeys]) {
      if (keyIndex.has(key)) {
        matchedKey = keyIndex.get(key)!;
        break;
      }
    }

    if (matchedKey && merged.has(matchedKey)) {
      // Merge into existing concept
      const existing = merged.get(matchedKey)!;
      mergeConcept(existing, entry.concept, entry.course, entry.lectureId);
      vote(matchedKey, entry.concept.name);
      // Index the incoming *name* so later entries with that name land here
      // too. Its aliases are not indexed, to avoid chaining unrelated concepts.
      register(nameKey, matchedKey);
    } else {
      // Create new concept
      const newConcept: MergedConcept = {
        name: entry.concept.name,
        aliases: [...(entry.concept.aliases ?? [])],
        definition: entry.concept.definition,
        tags: [...entry.concept.tags],
        nodeType: 'concept',
        first_seen: `${entry.course}/${entry.lectureId}`,
        sources: [{
          course: entry.course,
          lecture: entry.lectureId,
          timestamps: [...entry.concept.timestamps],
        }],
        relations: [...(entry.concept.relations ?? [])],
      };

      merged.set(nameKey, newConcept);
      nameVotes.set(nameKey, new Map());
      vote(nameKey, entry.concept.name);
      for (const key of [nameKey, ...aliasKeys]) register(key, nameKey);
    }
  }

  // Label each node with the name most sources agree on. Ties go to the longer
  // (more descriptive) name, then to the first seen.
  for (const [key, concept] of merged) {
    let best = concept.name;
    let bestCount = -1;
    for (const [name, count] of nameVotes.get(key)!) {
      if (count > bestCount || (count === bestCount && name.length > best.length)) {
        best = name;
        bestCount = count;
      }
    }
    concept.name = best;
    // Keep the losing spellings as aliases, so notes that link [[Losing Name]]
    // still resolve to this node in Obsidian.
    const seen = new Set([best, ...concept.aliases].map(a => String(a).toLowerCase()));
    for (const name of nameVotes.get(key)!.keys()) {
      if (!seen.has(name.toLowerCase())) {
        concept.aliases.push(name);
        seen.add(name.toLowerCase());
      }
    }
  }

  // Add paper nodes (papers don't merge with concepts — they are distinct node types)
  for (const paper of allPapers) {
    const key = matchKey(paper.name);

    // Don't merge with existing concepts — papers are separate nodes
    if (!merged.has(key)) {
      merged.set(key, paper);
      register(key, key);
    }
  }

  // Point every relation at its merged node's final label, so edges survive
  // when a relation names an alias or a non-winning spelling ("RLHF", "LoRA").
  resolveRelationTargets(merged, keyIndex);

  // Post-merge: create edges between papers and concepts that share tags
  linkPapersToConcepts(merged);

  const mergedConcepts = Array.from(merged.values());

  // Pass 2: Ambiguity detection
  const ambiguities = detectAmbiguities(mergedConcepts);

  info(`Merged into ${mergedConcepts.length} unique nodes (${mergedConcepts.filter(c => c.nodeType === 'concept').length} concepts + ${mergedConcepts.filter(c => c.nodeType === 'paper').length} papers)`);
  if (ambiguities.length > 0) {
    warn(`Found ${ambiguities.length} ambiguities — see merge-log.yaml`);
  }

  return { concepts: mergedConcepts, ambiguities };
}

/**
 * Merge a new concept entry into an existing merged concept.
 */
function mergeConcept(
  existing: MergedConcept,
  incoming: Concept,
  course: string,
  lectureId: string
): void {
  // Name: chosen by vote after all entries are merged (see mergeAllConcepts)

  // Aliases: union
  const allAliases = new Set([...existing.aliases, ...(incoming.aliases ?? [])]);
  existing.aliases = Array.from(allAliases);

  // Definition: keep the longer definition
  if (incoming.definition.length > existing.definition.length) {
    existing.definition = incoming.definition;
  }

  // Tags: union
  const allTags = new Set([...existing.tags, ...incoming.tags]);
  existing.tags = Array.from(allTags);

  // Sources: add new source
  existing.sources.push({
    course,
    lecture: lectureId,
    timestamps: [...incoming.timestamps],
  });

  // Relations: union (keep both if same target but different type)
  for (const rel of incoming.relations ?? []) {
    const exists = existing.relations.some(
      r => r.target === rel.target && r.type === rel.type
    );
    if (!exists) {
      existing.relations.push(rel);
    }
  }
}

/**
 * Detect ambiguities in the merged concept set.
 * - Alias conflicts: two distinct concepts share an alias
 * - Near-duplicates: concepts with normalized edit distance ≤ 0.25 (min 6 chars)
 */
function detectAmbiguities(concepts: MergedConcept[]): MergeAmbiguity[] {
  const ambiguities: MergeAmbiguity[] = [];

  // Check for alias conflicts
  // A Set per alias: one concept carrying "Cost function" and "cost function"
  // is not a conflict with itself.
  const aliasOwners = new Map<string, Set<string>>();
  for (const concept of concepts) {
    for (const alias of concept.aliases) {
      const norm = normalize(alias);
      if (!aliasOwners.has(norm)) {
        aliasOwners.set(norm, new Set());
      }
      aliasOwners.get(norm)!.add(concept.name);
    }
  }

  for (const [alias, owners] of aliasOwners) {
    if (owners.size > 1) {
      ambiguities.push({
        type: 'alias_conflict',
        concepts: [...owners],
        detail: `Shared alias: "${alias}"`,
      });
    }
  }

  // Check for near-duplicates using normalized edit distance
  const names = concepts.map(c => c.name);
  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      const a = names[i];
      const b = names[j];
      const maxLen = Math.max(a.length, b.length);

      // Only check names with 6+ characters
      if (maxLen < 6) continue;

      const distance = levenshtein(normalize(a), normalize(b));
      const normalizedDistance = distance / maxLen;

      if (normalizedDistance <= 0.25) {
        ambiguities.push({
          type: 'near_duplicate',
          concepts: [a, b],
          detail: `Normalized edit distance: ${normalizedDistance.toFixed(2)}`,
        });
      }
    }
  }

  return ambiguities;
}

/**
 * Load all concept entries from all courses.
 */
function loadAllConcepts(projectRoot: string): Array<{
  concept: Concept;
  course: string;
  lectureId: string;
}> {
  const entries: Array<{ concept: Concept; course: string; lectureId: string }> = [];

  if (artifactNames(projectRoot).length === 0) return entries;

  for (const courseDir of artifactNames(projectRoot)) {
    const lecturesDir = artifactItemsDir(projectRoot, courseDir);
    if (!existsSync(lecturesDir)) continue;

    for (const lectureDir of readdirSync(lecturesDir)) {
      const conceptsPath = resolve(lecturesDir, lectureDir, 'concepts.yaml');
      const data = readYaml<ConceptsYaml>(conceptsPath);
      if (!data?.concepts || !Array.isArray(data.concepts)) continue;

      // Extract lecture ID from directory name (e.g., "01-some-title" → "01")
      const lectureId = lectureDir.split('-')[0];

      for (const concept of data.concepts) {
        // Validate required fields
        if (!concept.name || !concept.definition) {
          debug(`Skipping malformed concept in ${conceptsPath}: missing name or definition`);
          continue;
        }
        // Older hand-authored concept files predate the tags/timestamps fields.
        // Normalize them here so one legacy entry cannot break a full rebuild.
        entries.push({
          concept: {
            ...concept,
            aliases: normalizeStringArray(concept.aliases),
            tags: normalizeStringArray(concept.tags),
            timestamps: normalizeStringArray(concept.timestamps),
            relations: normalizeRelations(concept.relations),
          },
          course: courseDir,
          lectureId,
        });
      }
    }
  }

  return entries;
}

/**
 * Load all papers from the papers/ directory.
 * Parses YAML frontmatter for metadata and markdown links for relationships.
 */
function loadAllPapers(projectRoot: string): MergedConcept[] {
  const papersDir = resolve(projectRoot, 'papers');
  if (!existsSync(papersDir)) return [];

  const papers: MergedConcept[] = [];
  const categories = readdirSync(papersDir).filter(d => {
    const full = resolve(papersDir, d);
    return d !== 'index.md' && !d.startsWith('.') && existsSync(full) && statSync(full).isDirectory();
  });

  for (const category of categories) {
    const catDir = resolve(papersDir, category);
    const files = readdirSync(catDir).filter(f => f.endsWith('.md'));

    for (const file of files) {
      const content = readFileSync(resolve(catDir, file), 'utf-8');
      const parsed = parsePaperFile(content, category, file);
      if (parsed) papers.push(parsed);
    }
  }

  return papers;
}

/**
 * Parse a paper markdown file into a MergedConcept node.
 * Extracts frontmatter fields and markdown links as relations.
 */
function parsePaperFile(content: string, category: string, filename: string): MergedConcept | null {
  // Parse YAML frontmatter
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/m);
  if (!fmMatch) return null;

  const yamlStr = fmMatch[1];
  const body = fmMatch[2];

  // Extract key fields from YAML
  const titleMatch = yamlStr.match(/^title:\s*"?(.+?)"?\s*$/m);
  const yearMatch = yamlStr.match(/^year:\s*(\d+)/m);
  const venueMatch = yamlStr.match(/^venue:\s*(.+)/m);
  const resourceMatch = yamlStr.match(/^resource:\s*(.+)/m);

  const title = titleMatch?.[1] ?? filename.replace('.md', '');
  const year = yearMatch?.[1] ?? '';
  const venue = venueMatch?.[1]?.trim() ?? '';

  // Extract tags from YAML (inline array or multi-line)
  const tags: string[] = [];
  const inlineTagsMatch = yamlStr.match(/^tags:\s*\[(.+)\]/m);
  if (inlineTagsMatch) {
    tags.push(...inlineTagsMatch[1].split(',').map(t => t.trim().replace(/^["']|["']$/g, '')));
  } else {
    const tagLines = yamlStr.match(/^tags:\s*\n((?:\s+-\s+.+\n?)*)/m);
    if (tagLines) {
      const items = tagLines[1].match(/^\s+-\s+(.+)$/gm);
      if (items) tags.push(...items.map(l => l.replace(/^\s+-\s+/, '').trim()));
    }
  }

  // Extract authors
  const authors: string[] = [];
  const inlineAuthorsMatch = yamlStr.match(/^authors:\s*\[(.+)\]/m);
  if (inlineAuthorsMatch) {
    authors.push(...inlineAuthorsMatch[1].split(',').map(a => a.trim().replace(/^["']|["']$/g, '')));
  }

  // Extract markdown links to other papers as relations
  const relations: ConceptRelation[] = [];
  const linkRegex = /\[([^\]]+)\]\((?:\.\.\/)?(?:[\w-]+\/)?[\w-]+\.md\)/g;
  let match;
  while ((match = linkRegex.exec(body)) !== null) {
    const linkText = match[1];
    // Don't create self-links
    if (normalize(linkText) !== normalize(title)) {
      relations.push({
        target: linkText,
        type: 'related_to',
        note: 'referenced in paper',
      });
    }
  }

  // Deduplicate relations by target
  const seenTargets = new Set<string>();
  const uniqueRelations = relations.filter(r => {
    const key = normalize(r.target);
    if (seenTargets.has(key)) return false;
    seenTargets.add(key);
    return true;
  });

  const definition = year && venue
    ? `${title} (${year}, ${venue}). Seminal paper in ${category.replace(/-/g, ' ')}.`
    : `${title}. Seminal paper in ${category.replace(/-/g, ' ')}.`;

  // Add 'paper' tag so we can style paper nodes differently
  if (!tags.includes('paper')) tags.unshift('paper');

  return {
    name: title,
    aliases: [],
    definition,
    tags,
    nodeType: 'paper',
    first_seen: `papers/${category}`,
    sources: [{
      course: 'papers',
      lecture: category,
      timestamps: [],
    }],
    relations: uniqueRelations,
  };
}

/**
 * Create edges between papers and concepts that share tags or have name overlaps.
 * This links the paper nodes to the course concept nodes in the graph.
 */
function linkPapersToConcepts(merged: Map<string, MergedConcept>): void {
  const papers = Array.from(merged.values()).filter(c => c.nodeType === 'paper');
  const concepts = Array.from(merged.values()).filter(c => c.nodeType === 'concept');

  // Tags that are too generic to create meaningful paper↔concept edges
  const genericTags = new Set([
    'theory', 'application', 'architecture', 'optimization', 'training',
    'data', 'infrastructure', 'hardware', 'safety',
  ]);

  // Words too common/short to match on
  const stopWords = new Set([
    'the', 'and', 'for', 'with', 'from', 'that', 'this', 'chain', 'deep',
    'learning', 'model', 'models', 'neural', 'network', 'networks',
  ]);

  for (const paper of papers) {
    const paperTags = new Set(paper.tags.filter(t => t !== 'paper' && !genericTags.has(t)));
    const paperNameWords = new Set(
      normalize(paper.name).split(' ')
        .filter(w => w.length > 4 && !stopWords.has(w))
    );

    for (const concept of concepts) {
      const conceptTags = new Set(concept.tags.filter(t => !genericTags.has(t)));
      const conceptNameWords = normalize(concept.name).split(' ')
        .filter(w => w.length > 4 && !stopWords.has(w));
      const tagOverlap = [...paperTags].filter(t => conceptTags.has(t));

      // Name overlap: concept word must match a paper word (5+ chars, not stop word)
      const nameOverlap = conceptNameWords.some(w => paperNameWords.has(w));

      if (tagOverlap.length >= 1 || nameOverlap) {
        const alreadyLinked = paper.relations.some(
          r => normalize(r.target) === normalize(concept.name)
        );
        if (!alreadyLinked) {
          const reason = tagOverlap.length > 0
            ? `shared tags: ${tagOverlap.join(', ')}`
            : 'name overlap';
          paper.relations.push({
            target: concept.name,
            type: 'related_to',
            note: reason,
          });
        }
      }
    }
  }
}

/**
 * Normalize a concept name for comparison.
 * Lowercase, trim whitespace, collapse hyphens/underscores to spaces.
 */
function normalize(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ');
}

/** Reduce a lowercase word to a crude singular so plurals compare equal. */
function singularize(word: string): string {
  if (word.length <= 3) return word;
  if (word.endsWith('ices') && word.length > 5) return word.slice(0, -4) + 'ix';  // matrices
  if (word.endsWith('ies')) return word.slice(0, -3) + 'y';                        // strategies
  if (word.endsWith('sses')) return word.slice(0, -2);                             // processes
  if (/(ch|sh|x)es$/.test(word)) return word.slice(0, -2);                         // approaches
  if (/(ss|us|is)$/.test(word)) return word;                                       // loss, analysis
  if (word.endsWith('s')) return word.slice(0, -1);
  return word;
}

/**
 * Canonical key used to decide whether two names refer to the same concept.
 * Stricter than display, looser than exact: ignores case, punctuation and
 * spacing, a leading "The", possessives and plurals, so "Residual
 * Connections", "Prefill/Decode" vs "Prefill-Decode", "Trade-off" vs
 * "Tradeoff" and "The Bitter Lesson" vs "Bitter Lesson" all collide.
 */
export function matchKey(name: string): string {
  const key = String(name)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/^the\s+/, '')
    .replace(/['’]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map(singularize)
    .join('');
  // Names with no Latin letters or digits (e.g. "α") fall back to plain normalization
  return key || normalize(String(name));
}

/** Greek letter names: used as math symbols, they mean different things per course. */
const GREEK_LETTERS = new Set([
  'alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta', 'eta', 'theta', 'iota',
  'kappa', 'lambda', 'mu', 'nu', 'xi', 'omicron', 'pi', 'rho', 'sigma', 'tau',
  'upsilon', 'phi', 'chi', 'psi', 'omega',
]);

/**
 * Single words too generic to identify one concept across courses. Each of
 * these joined unrelated concepts in a real build (e.g. "policy" folded Policy
 * into Robot Control, "return" folded RL Return into a numerics concept).
 */
const GENERIC_ALIASES = new Set([
  'policy', 'reward', 'return', 'iteration', 'accuracy', 'norm', 'image',
  'mesh', 'generation', 'environment', 'control', 'for loop',
]);

/**
 * Whether an alias may be used to merge two concepts. Rejected aliases are
 * still kept for display; they just cannot join nodes. A concept *name* is
 * always matchable — only aliases are filtered.
 */
export function isMergeableAlias(alias: string): boolean {
  const key = matchKey(alias);
  if (key.length <= 2) return false;                     // "s", "k", "q2", "l2"
  if (GREEK_LETTERS.has(key)) return false;              // "tau", "rho", "lambda"
  if (/[\u0370-\u03ff]/.test(alias)) return false;       // literal Greek symbols
  if (GENERIC_ALIASES.has(normalize(String(alias)))) return false;
  return true;
}

/**
 * Rewrite each relation target to the final label of the node it resolves
 * to, then drop self-loops and duplicates created by the rewrite. Targets
 * that match nothing are left untouched (they may be forward references).
 */
function resolveRelationTargets(
  merged: Map<string, MergedConcept>,
  keyIndex: Map<string, string>
): void {
  for (const concept of merged.values()) {
    const seen = new Set<string>();
    concept.relations = concept.relations.flatMap(rel => {
      const mergedKey = keyIndex.get(matchKey(rel.target));
      const target = mergedKey && merged.has(mergedKey) ? merged.get(mergedKey)!.name : rel.target;
      if (target === concept.name) return [];
      const dedupeKey = `${target}|${rel.type}`;
      if (seen.has(dedupeKey)) return [];
      seen.add(dedupeKey);
      return [{ ...rel, target }];
    });
  }
}

/**
 * Compute Levenshtein edit distance between two strings.
 */
function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }

  return dp[m][n];
}
