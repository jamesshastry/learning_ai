/**
 * Artifact resolution.
 *
 * The system tracks two kinds of video-backed artifact — courses and
 * conferences — that share one processing pipeline but differ on disk:
 *
 *   courses/<name>/course.yaml          items under lectures/  key: lectures
 *   conferences/<name>/conference.yaml  items under talks/     key: talks
 *
 * Rather than teach forty CLI commands about that difference, everything goes
 * through `loadArtifact()`, which normalizes either file into a
 * `CourseConfig`-shaped view whose items always live on `.lectures`. Because
 * `TalkEntry extends LectureEntry`, conference-specific fields (speaker,
 * track, session_type) ride along untouched through read/mutate/write.
 *
 * Use `saveArtifact()` — never `writeYaml()` directly — so the items array is
 * written back under the correct key.
 */

import { existsSync, readdirSync, statSync } from 'fs';
import { basename, resolve } from 'path';
import { readYaml, writeYaml } from './files.js';
import type { ArtifactKind, ConferenceConfig, CourseConfig } from '../types.js';

interface KindSpec {
  /** Top-level directory holding artifacts of this kind. */
  root: string;
  /** Config filename inside each artifact directory. */
  configFile: string;
  /** Directory holding the per-item note folders. */
  itemsDir: string;
  /** Key in the YAML file that holds the items array. */
  itemsKey: 'lectures' | 'talks';
  /** Singular display name for the artifact, capitalized. */
  label: string;
  /** Singular display name for one item. */
  itemLabel: string;
}

const KINDS: Record<ArtifactKind, KindSpec> = {
  course: {
    root: 'courses',
    configFile: 'course.yaml',
    itemsDir: 'lectures',
    itemsKey: 'lectures',
    label: 'Course',
    itemLabel: 'lecture',
  },
  conference: {
    root: 'conferences',
    configFile: 'conference.yaml',
    itemsDir: 'talks',
    itemsKey: 'talks',
    label: 'Conference',
    itemLabel: 'talk',
  },
};

export const ARTIFACT_KINDS = Object.keys(KINDS) as ArtifactKind[];

/** Directory names inside `courses/` that are not themselves courses. */
const RESERVED_DIRS = new Set(['synthesis']);

export interface ArtifactRef {
  kind: ArtifactKind;
  name: string;
  /** Absolute path to the artifact directory. */
  dir: string;
  /** Absolute path to course.yaml / conference.yaml. */
  configPath: string;
  /** Absolute path to the lectures/ or talks/ directory. */
  itemsDir: string;
  /** "lectures" or "talks". */
  itemsDirName: string;
  /** "Course" or "Conference", for user-facing messages. */
  label: string;
  /** "lecture" or "talk", for user-facing messages. */
  itemLabel: string;
}

/**
 * Build a reference to an artifact by kind and name, without touching disk.
 * Use this when creating a new artifact; use `findArtifact` to look one up.
 */
export function artifactRef(
  projectRoot: string,
  kind: ArtifactKind,
  name: string
): ArtifactRef {
  const spec = KINDS[kind];
  const dir = resolve(projectRoot, spec.root, name);
  return {
    kind,
    name,
    dir,
    configPath: resolve(dir, spec.configFile),
    itemsDir: resolve(dir, spec.itemsDir),
    itemsDirName: spec.itemsDir,
    label: spec.label,
    itemLabel: spec.itemLabel,
  };
}

/**
 * Find an artifact by name across all kinds. Courses are checked first, so a
 * course and a conference sharing a name resolves to the course.
 */
export function findArtifact(
  projectRoot: string,
  name: string
): ArtifactRef | undefined {
  for (const kind of ARTIFACT_KINDS) {
    const ref = artifactRef(projectRoot, kind, name);
    if (existsSync(ref.configPath)) return ref;
  }
  return undefined;
}

/**
 * List every artifact on disk, optionally filtered to one kind.
 * Sorted by name within each kind, courses before conferences.
 */
export function listArtifactRefs(
  projectRoot: string,
  kind?: ArtifactKind
): ArtifactRef[] {
  const kinds = kind ? [kind] : ARTIFACT_KINDS;
  const refs: ArtifactRef[] = [];

  for (const k of kinds) {
    const root = resolve(projectRoot, KINDS[k].root);
    if (!existsSync(root)) continue;

    const names = readdirSync(root)
      .filter(d => !d.startsWith('.') && !RESERVED_DIRS.has(d))
      .filter(d => statSync(resolve(root, d)).isDirectory())
      .sort();

    for (const name of names) {
      const ref = artifactRef(projectRoot, k, name);
      if (existsSync(ref.configPath)) refs.push(ref);
    }
  }

  return refs;
}

/**
 * Load every artifact on disk, optionally filtered to one kind.
 *
 * This is the kind-agnostic replacement for `readdirSync(coursesDir)` loops.
 * Artifacts whose config fails to parse are skipped rather than throwing, so
 * one malformed file can't take down a whole-library command.
 */
export function loadAllArtifacts(
  projectRoot: string,
  kind?: ArtifactKind
): LoadedArtifact[] {
  const loaded: LoadedArtifact[] = [];
  for (const ref of listArtifactRefs(projectRoot, kind)) {
    try {
      const artifact = loadArtifactAt(ref);
      if (artifact) loaded.push(artifact);
    } catch {
      // Malformed YAML — skip this artifact, keep going.
    }
  }
  return loaded;
}

/**
 * Names of every artifact on disk, across kinds.
 *
 * Kind-agnostic replacement for `readdirSync(coursesDir)`. Already excludes
 * dotfiles, `synthesis/`, and directories with no config file, so the filter
 * chains those loops used to carry are unnecessary.
 */
export function artifactNames(projectRoot: string, kind?: ArtifactKind): string[] {
  return listArtifactRefs(projectRoot, kind).map(ref => ref.name);
}

export interface LoadedArtifact {
  ref: ArtifactRef;
  /**
   * Normalized config. Items are always on `.lectures`, whatever the artifact
   * kind. For conferences the entries are `TalkEntry` and carry extra fields.
   */
  config: CourseConfig;
  /** Original YAML key order, so `saveArtifact` round-trips cleanly. */
  keyOrder: string[];
}

/** Load an artifact from a known reference. */
export function loadArtifactAt(ref: ArtifactRef): LoadedArtifact | undefined {
  const raw = readYaml<Record<string, unknown>>(ref.configPath);
  if (!raw) return undefined;

  const spec = KINDS[ref.kind];
  const keyOrder = Object.keys(raw);

  // Normalize the items key to `lectures`.
  const config = { ...raw } as Record<string, unknown>;
  if (spec.itemsKey !== 'lectures') {
    config.lectures = raw[spec.itemsKey] ?? [];
    delete config[spec.itemsKey];
  }
  config.lectures ??= [];

  return { ref, config: config as unknown as CourseConfig, keyOrder };
}

/** Find and load an artifact by name across all kinds. */
export function loadArtifact(
  projectRoot: string,
  name: string
): LoadedArtifact | undefined {
  const ref = findArtifact(projectRoot, name);
  return ref ? loadArtifactAt(ref) : undefined;
}

/**
 * Write an artifact back to disk, restoring the kind's items key and the
 * original key order. Keys added since load are appended at the end.
 */
export function saveArtifact(artifact: LoadedArtifact): void {
  const spec = KINDS[artifact.ref.kind];

  if (spec.itemsKey === 'lectures') {
    writeYaml(artifact.ref.configPath, artifact.config);
    return;
  }

  const src = artifact.config as unknown as Record<string, unknown>;
  if (!Array.isArray(src.lectures)) {
    // Guard against handing saveArtifact a raw ConferenceConfig: its items are
    // on `talks`, so the rename below would write `undefined` and yaml.dump
    // would drop the key entirely — losing every talk without an error.
    throw new Error(
      `saveArtifact expects a normalized config with items on \`lectures\` ` +
      `(got keys: ${Object.keys(src).join(', ')})`
    );
  }
  const out: Record<string, unknown> = {};

  for (const key of artifact.keyOrder) {
    if (key === spec.itemsKey) out[spec.itemsKey] = src.lectures;
    else if (key in src) out[key] = src[key];
  }
  for (const key of Object.keys(src)) {
    if (key === 'lectures' || key in out) continue;
    out[key] = src[key];
  }
  // Newly created configs have no prior key order for the items array.
  if (!(spec.itemsKey in out)) out[spec.itemsKey] = src.lectures;

  writeYaml(artifact.ref.configPath, out);
}

/**
 * Resolve the directory for one item (lecture or talk) inside an artifact.
 * Matches on the numeric id prefix, so renamed slugs still resolve.
 */
export function findItemDir(ref: ArtifactRef, itemId: string): string | undefined {
  if (!existsSync(ref.itemsDir)) return undefined;
  const padded = itemId.padStart(2, '0');
  const match = readdirSync(ref.itemsDir).find(d => d.split('-')[0] === padded);
  return match ? resolve(ref.itemsDir, match) : undefined;
}

/** Build the path for an item directory, whether or not it exists yet. */
export function itemPath(ref: ArtifactRef, itemId: string, slug: string): string {
  return resolve(ref.itemsDir, `${itemId.padStart(2, '0')}-${slug}`);
}

/**
 * Narrow a loaded artifact's config to its conference-specific metadata
 * (organization, dates, tracks, sessions).
 *
 * The returned object is the *normalized* config, so its items are still on
 * `.lectures` — `talks` is deliberately omitted from the type to stop callers
 * reaching for a key that only exists on disk.
 */
export function asConference(
  artifact: LoadedArtifact
): Omit<ConferenceConfig, 'talks'> {
  return artifact.config as unknown as Omit<ConferenceConfig, 'talks'>;
}

/* ------------------------------------------------------------------ *
 * Name-keyed convenience wrappers.
 *
 * These exist so commands that only ever hold a bare artifact name can be
 * kind-agnostic without restructuring. They re-probe disk on each call, which
 * is irrelevant at CLI latencies and keeps call sites free of extra state.
 * Prefer `loadArtifact`/`saveArtifact` in new code — they avoid the reread and
 * give you the `ref` for path building.
 * ------------------------------------------------------------------ */

/**
 * Path to an artifact's config file. Falls back to the course path for names
 * that don't exist yet, so creation flows keep working.
 */
export function artifactConfigPath(projectRoot: string, name: string): string {
  const ref = findArtifact(projectRoot, name);
  return (ref ?? artifactRef(projectRoot, 'course', name)).configPath;
}

/**
 * Path to an artifact's items directory (`lectures/` or `talks/`). Falls back
 * to the course path for names that don't exist yet.
 */
export function artifactItemsDir(projectRoot: string, name: string): string {
  const ref = findArtifact(projectRoot, name);
  return (ref ?? artifactRef(projectRoot, 'course', name)).itemsDir;
}

/** Read an artifact's config by name, normalized so items are on `.lectures`. */
export function readArtifactConfig(
  projectRoot: string,
  name: string
): CourseConfig | undefined {
  return loadArtifact(projectRoot, name)?.config;
}

/** Infer the artifact kind from a config file path. */
function kindFromConfigPath(configPath: string): ArtifactKind {
  const file = basename(configPath);
  for (const kind of ARTIFACT_KINDS) {
    if (KINDS[kind].configFile === file) return kind;
  }
  return 'course';
}

/**
 * Read a config file given its path, normalized so items are on `.lectures`.
 *
 * Drop-in replacement for `readYaml<CourseConfig>(path)` at call sites that
 * already hold a config path — it reads course.yaml and conference.yaml alike.
 */
export function readArtifactConfigAt<T extends CourseConfig = CourseConfig>(
  configPath: string
): T | undefined {
  const raw = readYaml<Record<string, unknown>>(configPath);
  if (!raw) return undefined;

  const spec = KINDS[kindFromConfigPath(configPath)];
  const config = { ...raw };
  if (spec.itemsKey !== 'lectures') {
    config.lectures = raw[spec.itemsKey] ?? [];
    delete config[spec.itemsKey];
  }
  config.lectures ??= [];
  return config as unknown as T;
}

/**
 * Write a config file given its path, restoring the kind's items key and the
 * on-disk key order.
 *
 * Drop-in replacement for `writeYaml(path, courseConfig)`.
 */
export function writeArtifactConfigAt(configPath: string, config: CourseConfig): void {
  const kind = kindFromConfigPath(configPath);
  const existing = readYaml<Record<string, unknown>>(configPath);
  saveArtifact({
    ref: { ...artifactRef('', kind, ''), configPath },
    config,
    keyOrder: existing ? Object.keys(existing) : [],
  });
}
