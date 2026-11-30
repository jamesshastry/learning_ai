/**
 * Knowledge graph merge algorithm tests.
 *
 * Tests concept merging, deduplication, ambiguity detection, and paper linking.
 * Uses a temporary project structure with synthetic course data.
 */
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { resolve } from 'path';
import { mkdirSync, rmSync, existsSync } from 'fs';
import { tmpdir } from 'os';
import { writeYaml, writeText, ensureDir } from '../src/utils/files.js';
import { mergeAllConcepts } from '../src/graph/merge.js';
import type { ConceptsYaml } from '../src/types.js';

const TMP = resolve(tmpdir(), `learn-graph-test-${process.pid}`);

beforeEach(() => {
  if (existsSync(TMP)) rmSync(TMP, { recursive: true });
  mkdirSync(TMP, { recursive: true });
});

afterEach(() => {
  if (existsSync(TMP)) rmSync(TMP, { recursive: true });
});

/** Create a minimal course with concepts */
function createCourse(
  name: string,
  lectures: Array<{ id: string; slug: string; concepts: ConceptsYaml['concepts'] }>
): void {
  const courseDir = resolve(TMP, 'courses', name);
  ensureDir(courseDir);

  writeYaml(resolve(courseDir, 'course.yaml'), {
    name,
    title: name.toUpperCase(),
    lectures: lectures.map(l => ({ id: l.id, title: l.slug, status: 'completed' })),
  });

  for (const lec of lectures) {
    const lecDir = resolve(courseDir, 'lectures', `${lec.id}-${lec.slug}`);
    ensureDir(lecDir);
    writeYaml(resolve(lecDir, 'concepts.yaml'), { concepts: lec.concepts });
  }
}

// ── Basic merge ────────────────────────────────────────────────────

describe('mergeAllConcepts', () => {
  it('normalizes optional arrays omitted by legacy concept files', () => {
    const courseDir = resolve(TMP, 'courses', 'legacy');
    const lectureDir = resolve(courseDir, 'lectures', '01-intro');
    ensureDir(lectureDir);
    writeYaml(resolve(courseDir, 'course.yaml'), {
      name: 'legacy', title: 'Legacy', lectures: [{ id: '01', title: 'Intro', status: 'completed' }],
    });
    writeYaml(resolve(lectureDir, 'concepts.yaml'), {
      concepts: [{
        name: 'Legacy Concept',
        definition: 'Predates array fields.',
        aliases: ['legacy', ['nested alias']],
        relations: [{ broader: 'Parent Concept' }, 'Related Concept'],
      }],
    });

    const result = mergeAllConcepts(TMP);
    const concept = result.concepts.find(c => c.name === 'Legacy Concept');

    expect(concept?.aliases).toEqual(['legacy', 'nested alias']);
    expect(concept?.tags).toEqual([]);
    expect(concept?.sources[0].timestamps).toEqual([]);
    expect(concept?.relations).toEqual([
      { target: 'Parent Concept', type: 'broader' },
      { target: 'Related Concept', type: 'related_to' },
    ]);
  });

  it('loads concepts from a single course', () => {
    createCourse('test', [{
      id: '01', slug: 'intro',
      concepts: [{
        name: 'Transformer',
        aliases: [],
        definition: 'A neural network architecture',
        tags: ['architecture'],
        relations: [],
        timestamps: ['0:01:00'],
      }],
    }]);

    const result = mergeAllConcepts(TMP);
    const concepts = result.concepts.filter(c => c.nodeType === 'concept');
    expect(concepts.length).toBe(1);
    expect(concepts[0].name).toBe('Transformer');
    expect(concepts[0].sources.length).toBe(1);
    expect(concepts[0].sources[0].course).toBe('test');
  });

  it('merges same concept from different lectures', () => {
    createCourse('cs1', [{
      id: '01', slug: 'intro',
      concepts: [{
        name: 'Attention',
        aliases: ['Self-Attention'],
        definition: 'A mechanism',
        tags: ['nlp'],
        relations: [],
        timestamps: ['0:05:00'],
      }],
    }]);

    createCourse('cs2', [{
      id: '01', slug: 'transformers',
      concepts: [{
        name: 'Attention',
        aliases: [],
        definition: 'A mechanism that allows focusing on relevant parts of the input',
        tags: ['architecture'],
        relations: [{ target: 'Transformer', type: 'part_of' }],
        timestamps: ['0:10:00'],
      }],
    }]);

    const result = mergeAllConcepts(TMP);
    const concepts = result.concepts.filter(c => c.nodeType === 'concept');
    const attention = concepts.find(c => c.name === 'Attention');

    expect(attention).toBeDefined();
    expect(attention!.sources.length).toBe(2);
    // Should keep the longer definition
    expect(attention!.definition).toContain('focusing on relevant parts');
    // Should union aliases
    expect(attention!.aliases).toContain('Self-Attention');
    // Should union tags
    expect(attention!.tags).toContain('nlp');
    expect(attention!.tags).toContain('architecture');
    // Should union relations
    expect(attention!.relations.length).toBe(1);
    expect(attention!.relations[0].target).toBe('Transformer');
  });

  it('merges by alias match', () => {
    createCourse('c1', [{
      id: '01', slug: 'a',
      concepts: [{
        name: 'Reinforcement Learning from Human Feedback',
        aliases: ['RLHF'],
        definition: 'A training technique',
        tags: ['rl'], relations: [], timestamps: [],
      }],
    }]);

    createCourse('c2', [{
      id: '01', slug: 'b',
      concepts: [{
        name: 'RLHF',
        aliases: [],
        definition: 'Reinforcement Learning from Human Feedback aligns models',
        tags: ['alignment'], relations: [], timestamps: [],
      }],
    }]);

    const result = mergeAllConcepts(TMP);
    const concepts = result.concepts.filter(c => c.nodeType === 'concept');
    // Should be merged into one concept, not two
    const rlhf = concepts.filter(c =>
      c.name.includes('RLHF') || c.name.includes('Reinforcement Learning from Human Feedback')
    );
    expect(rlhf.length).toBe(1);
    // Should keep the longer name
    expect(rlhf[0].name).toBe('Reinforcement Learning from Human Feedback');
    expect(rlhf[0].sources.length).toBe(2);
  });

  it('keeps distinct concepts separate', () => {
    createCourse('c1', [{
      id: '01', slug: 'intro',
      concepts: [
        { name: 'CNN', aliases: [], definition: 'Convolutional Neural Network', tags: [], relations: [], timestamps: [] },
        { name: 'RNN', aliases: [], definition: 'Recurrent Neural Network', tags: [], relations: [], timestamps: [] },
      ],
    }]);

    const result = mergeAllConcepts(TMP);
    const concepts = result.concepts.filter(c => c.nodeType === 'concept');
    expect(concepts.length).toBe(2);
  });

  it('detects near-duplicate ambiguities', () => {
    createCourse('c1', [{
      id: '01', slug: 'a',
      concepts: [
        // Spelled alike but distinct — flagged for review, not merged
        { name: 'Gradient Descent', aliases: [], definition: 'A', tags: [], relations: [], timestamps: [] },
        { name: 'Gradient Ascent', aliases: [], definition: 'B', tags: [], relations: [], timestamps: [] },
      ],
    }]);

    const result = mergeAllConcepts(TMP);
    expect(result.concepts.filter(c => c.nodeType === 'concept').length).toBe(2);
    const nearDups = result.ambiguities.filter(a => a.type === 'near_duplicate');
    expect(nearDups.length).toBeGreaterThan(0);
  });

  it('merges plural, punctuation, and leading-"The" variants', () => {
    const c = (name: string) => ({ name, aliases: [], definition: name, tags: [], relations: [], timestamps: [] });
    createCourse('c1', [{ id: '01', slug: 'a', concepts: [
      c('Residual Connection'), c('Prefill-Decode Disaggregation'), c('Bitter Lesson'),
      c('Correlation Matrix'), c('Time-Frequency Tradeoff'),
    ] }]);
    createCourse('c2', [{ id: '01', slug: 'b', concepts: [
      c('Residual Connections'), c('Prefill/Decode Disaggregation'), c('The Bitter Lesson'),
      c('Correlation Matrices'), c('Time-Frequency Trade-off'),
    ] }]);

    const concepts = mergeAllConcepts(TMP).concepts.filter(x => x.nodeType === 'concept');
    expect(concepts.length).toBe(5);
    expect(concepts.every(x => x.sources.length === 2)).toBe(true);
  });

  it('does not merge on single-letter, Greek-symbol, or generic aliases', () => {
    createCourse('rl', [{ id: '01', slug: 'a', concepts: [
      { name: 'Reward Function', aliases: ['r', 'reward'], definition: 'RL reward', tags: [], relations: [], timestamps: [] },
      { name: 'Importance Sampling Ratio', aliases: ['rho'], definition: 'pi/pi_old', tags: [], relations: [], timestamps: [] },
    ] }]);
    createCourse('num', [{ id: '01', slug: 'b', concepts: [
      { name: 'Correlation Operator R', aliases: ['r'], definition: 'An operator', tags: [], relations: [], timestamps: [] },
      { name: 'Initial State Distribution', aliases: ['rho'], definition: 'Start states', tags: [], relations: [], timestamps: [] },
      { name: 'Reward Hypothesis', aliases: ['reward'], definition: 'Goals as rewards', tags: [], relations: [], timestamps: [] },
    ] }]);

    const concepts = mergeAllConcepts(TMP).concepts.filter(x => x.nodeType === 'concept');
    expect(concepts.length).toBe(5);
    // Rejected aliases are still kept for display
    expect(concepts.find(x => x.name === 'Reward Function')!.aliases).toContain('r');
  });

  it('labels a node by majority name, not the longest name', () => {
    const lr = { name: 'Learning Rate', aliases: ['step size'], definition: 'eta', tags: [], relations: [], timestamps: [] };
    createCourse('a', [{ id: '01', slug: 'a', concepts: [lr] }]);
    createCourse('b', [{ id: '01', slug: 'b', concepts: [lr] }]);
    createCourse('c', [{ id: '01', slug: 'c', concepts: [
      { name: 'Adaptive Step Size Selection', aliases: ['step size'], definition: 'x', tags: [], relations: [], timestamps: [] },
    ] }]);

    const concepts = mergeAllConcepts(TMP).concepts.filter(x => x.nodeType === 'concept');
    expect(concepts.length).toBe(1);
    expect(concepts[0].name).toBe('Learning Rate');
    expect(concepts[0].sources.length).toBe(3);
  });

  it('keeps losing names as aliases so wiki links to them still resolve', () => {
    createCourse('a', [{ id: '01', slug: 'a', concepts: [
      { name: 'Chain-of-Thought Prompting', aliases: ['CoT'], definition: 'x', tags: [], relations: [], timestamps: [] },
    ] }]);
    createCourse('b', [{ id: '01', slug: 'b', concepts: [
      { name: 'Chain of Thought', aliases: ['CoT'], definition: 'y', tags: [], relations: [], timestamps: [] },
    ] }]);

    const [c] = mergeAllConcepts(TMP).concepts.filter(x => x.nodeType === 'concept');
    expect(c.name).toBe('Chain-of-Thought Prompting');
    expect(c.aliases).toContain('Chain of Thought');
    expect(c.aliases.filter(a => a.toLowerCase() === 'chain-of-thought prompting')).toEqual([]);
  });

  it('resolves relation targets through aliases to the final label', () => {
    createCourse('c1', [{ id: '01', slug: 'a', concepts: [
      { name: 'Reinforcement Learning from Human Feedback', aliases: ['RLHF'], definition: 'x', tags: [], relations: [], timestamps: [] },
      { name: 'Reward Model', aliases: [], definition: 'y', tags: [], relations: [
        { target: 'RLHF', type: 'part_of' },
        { target: 'Reinforcement Learning from Human Feedback', type: 'part_of' },  // duplicate after resolving
        { target: 'Reward Models', type: 'related_to' },                            // self-loop after resolving
        { target: 'Not Yet Covered', type: 'related_to' },                          // forward reference, kept
      ], timestamps: [] },
    ] }]);

    const rm = mergeAllConcepts(TMP).concepts.find(x => x.name === 'Reward Model')!;
    expect(rm.relations).toEqual([
      { target: 'Reinforcement Learning from Human Feedback', type: 'part_of' },
      { target: 'Not Yet Covered', type: 'related_to' },
    ]);
  });

  it('does not report one concept as conflicting with itself', () => {
    createCourse('c1', [{ id: '01', slug: 'a', concepts: [
      { name: 'Objective Function', aliases: ['Cost function', 'cost function'], definition: 'x', tags: [], relations: [], timestamps: [] },
    ] }]);
    const conflicts = mergeAllConcepts(TMP).ambiguities.filter(a => a.type === 'alias_conflict');
    expect(conflicts).toEqual([]);
  });

  it('returns empty result for project with no courses', () => {
    ensureDir(resolve(TMP, 'courses'));
    const result = mergeAllConcepts(TMP);
    expect(result.concepts.length).toBe(0);
    expect(result.ambiguities.length).toBe(0);
  });
});

// ── Paper integration ──────────────────────────────────────────────

describe('paper nodes', () => {
  it('loads papers as nodeType paper', () => {
    ensureDir(resolve(TMP, 'courses'));
    const paperDir = resolve(TMP, 'papers', 'foundations');
    ensureDir(paperDir);

    writeText(resolve(paperDir, 'attention-is-all-you-need.md'), `---
type: paper
title: "Attention Is All You Need"
authors: [Vaswani et al.]
year: 2017
venue: NeurIPS
tags: [transformer, attention, architecture]
---

# Summary
The paper that introduced the Transformer architecture.

## Key Contributions
- Self-attention mechanism
- Positional encoding
`);

    const result = mergeAllConcepts(TMP);
    const papers = result.concepts.filter(c => c.nodeType === 'paper');
    expect(papers.length).toBe(1);
    expect(papers[0].name).toContain('Attention Is All You Need');
    expect(papers[0].tags).toContain('transformer');
  });
});
