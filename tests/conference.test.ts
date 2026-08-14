/**
 * Conference artifact tests — playlist splitting, title parsing, and the
 * artifact resolver that lets courses and conferences share one pipeline.
 *
 * No network calls; playlist entries are supplied directly.
 */
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { resolve } from 'path';
import { mkdirSync, rmSync, existsSync, readFileSync } from 'fs';
import { tmpdir } from 'os';
import yaml from 'js-yaml';
import {
  parseHumanDate,
  parseSessionTitle,
  parseTalkTitle,
  splitConferencePlaylist,
  slugifyTrack,
  type PlaylistEntry,
} from '../src/pipeline/conference.js';
import {
  artifactRef,
  findArtifact,
  listArtifactRefs,
  loadArtifact,
  loadAllArtifacts,
  saveArtifact,
  artifactNames,
  artifactConfigPath,
  artifactItemsDir,
  readArtifactConfigAt,
  writeArtifactConfigAt,
} from '../src/utils/artifacts.js';
import { writeYaml } from '../src/utils/files.js';
import type { CourseConfig } from '../src/types.js';

const TMP = resolve(tmpdir(), `learn-conference-test-${process.pid}`);

beforeEach(() => {
  if (existsSync(TMP)) rmSync(TMP, { recursive: true });
  mkdirSync(TMP, { recursive: true });
});

afterEach(() => {
  if (existsSync(TMP)) rmSync(TMP, { recursive: true });
});

// ── title parsing ──────────────────────────────────────────────────

describe('parseTalkTitle', () => {
  it('splits "Speaker - Title" into speaker and title', () => {
    const r = parseTalkTitle('Noam Brown - Multi-Agent AI');
    expect(r.speaker).toBe('Noam Brown');
    expect(r.title).toBe('Multi-Agent AI');
    expect(r.session_type).toBe('talk');
  });

  it('handles en-dash and em-dash separators', () => {
    expect(parseTalkTitle('Jim Fan – Robotics: Endgame').speaker).toBe('Jim Fan');
    expect(parseTalkTitle('Jim Fan — Robotics: Endgame').speaker).toBe('Jim Fan');
  });

  it('classifies panels and strips the prefix', () => {
    const r = parseTalkTitle('Panel: Agentic AI Infrastructure & Platform');
    expect(r.session_type).toBe('panel');
    expect(r.title).toBe('Agentic AI Infrastructure & Platform');
    expect(r.speaker).toBeUndefined();
  });

  it('classifies fireside chats and workshops', () => {
    expect(parseTalkTitle('Fireside Chat: RSI').session_type).toBe('fireside-chat');
    expect(parseTalkTitle('Workshop: Building Agents').session_type).toBe('workshop');
  });

  it('does not read "Startup Spotlight" as a speaker name', () => {
    const r = parseTalkTitle('Startup Spotlight - Cognee');
    expect(r.session_type).toBe('startup-spotlight');
    expect(r.speaker).toBeUndefined();
    expect(r.title).toBe('Cognee');
  });

  it('detects opening remarks', () => {
    expect(parseTalkTitle('Rich Lyons - Opening Remarks').session_type)
      .toBe('opening-remarks');
  });

  it('falls back to a plain talk when there is no separator', () => {
    const r = parseTalkTitle('Some Untitled Session');
    expect(r.session_type).toBe('talk');
    expect(r.speaker).toBeUndefined();
    expect(r.title).toBe('Some Untitled Session');
  });

  it('does not split a hyphenated title with no speaker', () => {
    // "E2E" is short but the separator needs surrounding spaces.
    expect(parseTalkTitle('Real-World Reasoning Agents').speaker).toBeUndefined();
  });
});

describe('parseSessionTitle', () => {
  it('recognizes a full-day stage recording', () => {
    const r = parseSessionTitle('Plenary Stage - August 1st - Morning Session', 2026);
    expect(r).toBeDefined();
    expect(r!.track).toBe('plenary');
    expect(r!.trackName).toBe('Plenary Stage');
    expect(r!.half).toBe('morning');
    expect(r!.date).toBe('2026-08-01');
  });

  it('returns undefined for an ordinary talk', () => {
    expect(parseSessionTitle('Noam Brown - Multi-Agent AI', 2026)).toBeUndefined();
  });

  it('omits the date when no year is supplied', () => {
    const r = parseSessionTitle('Atlas Stage - August 2nd - Afternoon Session');
    expect(r!.date).toBeUndefined();
    expect(r!.half).toBe('afternoon');
  });
});

describe('parseHumanDate', () => {
  it('parses ordinal dates', () => {
    expect(parseHumanDate('August 1st', 2026)).toBe('2026-08-01');
    expect(parseHumanDate('Aug 12', 2026)).toBe('2026-08-12');
  });

  it('returns undefined without a year or on garbage', () => {
    expect(parseHumanDate('August 1st')).toBeUndefined();
    expect(parseHumanDate('sometime', 2026)).toBeUndefined();
  });
});

describe('slugifyTrack', () => {
  it('slugifies stage names', () => {
    expect(slugifyTrack('Plenary')).toBe('plenary');
    expect(slugifyTrack('Main Hall B')).toBe('main-hall-b');
  });
});

// ── playlist splitting ─────────────────────────────────────────────

const entry = (i: number, videoId: string, title: string, d?: number): PlaylistEntry => ({
  index: i, videoId, title, ...(d !== undefined && { durationSeconds: d }),
});

const PLAYLIST: PlaylistEntry[] = [
  entry(1, 'sess1aaaaaa', 'Plenary Stage - August 1st - Morning Session', 11130),
  entry(2, 'sess2aaaaaa', 'Plenary Stage - August 1st - Afternoon Session', 14998),
  entry(3, 'sess3aaaaaa', 'Atlas Stage - August 2nd - Morning Session', 7494),
  entry(4, 'talk1aaaaaa', 'Rich Lyons - Opening Remarks', 328),
  entry(5, 'talk2aaaaaa', 'Panel: Future of Software Engineering', 824),
  entry(6, 'talk3aaaaaa', 'Startup Spotlight - Cognee', 310),
];

describe('splitConferencePlaylist', () => {
  it('separates session recordings from individual talks', () => {
    const r = splitConferencePlaylist(PLAYLIST, 2026);
    expect(r.sessions).toHaveLength(3);
    expect(r.talks).toHaveLength(3);
    expect(r.sessions.map(s => s.video_id)).toEqual(
      ['sess1aaaaaa', 'sess2aaaaaa', 'sess3aaaaaa']
    );
  });

  it('numbers talks from 01 in playlist order, ignoring sessions', () => {
    const r = splitConferencePlaylist(PLAYLIST, 2026);
    expect(r.talks.map(t => t.id)).toEqual(['01', '02', '03']);
    expect(r.talks[0].video_id).toBe('talk1aaaaaa');
  });

  it('derives tracks and dates from the session titles', () => {
    const r = splitConferencePlaylist(PLAYLIST, 2026);
    expect(r.tracks).toEqual([
      { id: 'plenary', name: 'Plenary Stage' },
      { id: 'atlas', name: 'Atlas Stage' },
    ]);
    expect(r.dates).toEqual(['2026-08-01', '2026-08-02']);
  });

  it('carries durations and session type onto talks', () => {
    const r = splitConferencePlaylist(PLAYLIST, 2026);
    expect(r.talks[0].duration_seconds).toBe(328);
    expect(r.talks[1].session_type).toBe('panel');
    expect(r.talks[2].session_type).toBe('startup-spotlight');
    expect(r.talks.every(t => t.status === 'pending')).toBe(true);
  });

  it('records session half and duration for provenance', () => {
    const r = splitConferencePlaylist(PLAYLIST, 2026);
    expect(r.sessions[0]).toMatchObject({
      track: 'plenary', date: '2026-08-01', half: 'morning', duration_seconds: 11130,
    });
  });

  it('handles a playlist with no session recordings', () => {
    const r = splitConferencePlaylist([entry(1, 'aaaaaaaaaaa', 'A Speaker - A Talk')], 2026);
    expect(r.sessions).toHaveLength(0);
    expect(r.talks).toHaveLength(1);
    expect(r.tracks).toHaveLength(0);
  });
});

// ── artifact resolution ────────────────────────────────────────────

function seedCourse(name: string): void {
  writeYaml(resolve(TMP, 'courses', name, 'course.yaml'), {
    schema_version: 1, name, title: `Course ${name}`, playlist: '', tags: [],
    added: '2026-01-01',
    lectures: [{ id: '01', title: 'L1', video_id: 'v1', status: 'pending' }],
  });
}

function seedConference(name: string): void {
  writeYaml(resolve(TMP, 'conferences', name, 'conference.yaml'), {
    schema_version: 1, name, title: `Conf ${name}`, playlist: '', tags: [],
    added: '2026-01-01',
    tracks: [{ id: 'plenary', name: 'Plenary Stage' }],
    talks: [
      { id: '01', title: 'T1', video_id: 'v2', status: 'pending',
        speaker: 'A Person', org: 'Acme', track: 'plenary', session_type: 'keynote' },
    ],
  });
}

describe('artifactRef', () => {
  it('maps each kind to its directory layout', () => {
    const course = artifactRef(TMP, 'course', 'cs336');
    expect(course.configPath).toBe(resolve(TMP, 'courses/cs336/course.yaml'));
    expect(course.itemsDir).toBe(resolve(TMP, 'courses/cs336/lectures'));
    expect(course.itemLabel).toBe('lecture');

    const conf = artifactRef(TMP, 'conference', 'summit');
    expect(conf.configPath).toBe(resolve(TMP, 'conferences/summit/conference.yaml'));
    expect(conf.itemsDir).toBe(resolve(TMP, 'conferences/summit/talks'));
    expect(conf.itemLabel).toBe('talk');
  });
});

describe('findArtifact / listArtifactRefs', () => {
  it('finds artifacts of either kind by name', () => {
    seedCourse('cs336');
    seedConference('summit');
    expect(findArtifact(TMP, 'cs336')!.kind).toBe('course');
    expect(findArtifact(TMP, 'summit')!.kind).toBe('conference');
    expect(findArtifact(TMP, 'nope')).toBeUndefined();
  });

  it('lists both kinds, and filters by kind on request', () => {
    seedCourse('cs336');
    seedCourse('cs153');
    seedConference('summit');
    expect(artifactNames(TMP)).toEqual(['cs153', 'cs336', 'summit']);
    expect(artifactNames(TMP, 'conference')).toEqual(['summit']);
    expect(listArtifactRefs(TMP, 'course')).toHaveLength(2);
  });

  it('ignores synthesis/ and directories with no config', () => {
    seedCourse('cs336');
    mkdirSync(resolve(TMP, 'courses', 'synthesis'), { recursive: true });
    mkdirSync(resolve(TMP, 'courses', 'halfbuilt'), { recursive: true });
    expect(artifactNames(TMP)).toEqual(['cs336']);
  });
});

describe('loadArtifact', () => {
  it('normalizes conference talks onto .lectures', () => {
    seedConference('summit');
    const a = loadArtifact(TMP, 'summit')!;
    expect(a.ref.kind).toBe('conference');
    expect(a.config.lectures).toHaveLength(1);
    expect(a.config.lectures[0].video_id).toBe('v2');
    expect((a.config as Record<string, unknown>).talks).toBeUndefined();
  });

  it('leaves course lectures alone', () => {
    seedCourse('cs336');
    const a = loadArtifact(TMP, 'cs336')!;
    expect(a.config.lectures[0].video_id).toBe('v1');
  });

  it('loads every artifact at once', () => {
    seedCourse('cs336');
    seedConference('summit');
    expect(loadAllArtifacts(TMP).map(a => a.ref.name)).toEqual(['cs336', 'summit']);
  });
});

describe('saveArtifact', () => {
  it('writes conference items back under the talks key', () => {
    seedConference('summit');
    const a = loadArtifact(TMP, 'summit')!;
    a.config.lectures[0].status = 'completed';
    saveArtifact(a);

    const raw = yaml.load(
      readFileSync(resolve(TMP, 'conferences/summit/conference.yaml'), 'utf-8')
    ) as Record<string, unknown>;
    expect(raw.lectures).toBeUndefined();
    expect(Array.isArray(raw.talks)).toBe(true);
    expect((raw.talks as Array<{ status: string }>)[0].status).toBe('completed');
  });

  it('preserves conference-specific fields through a round-trip', () => {
    seedConference('summit');
    const a = loadArtifact(TMP, 'summit')!;
    saveArtifact(a);

    const reloaded = loadArtifact(TMP, 'summit')!;
    expect(reloaded.config.lectures[0]).toMatchObject({
      speaker: 'A Person', org: 'Acme', track: 'plenary', session_type: 'keynote',
    });
  });

  it('preserves on-disk key order', () => {
    seedConference('summit');
    const a = loadArtifact(TMP, 'summit')!;
    saveArtifact(a);
    const text = readFileSync(resolve(TMP, 'conferences/summit/conference.yaml'), 'utf-8');
    const keys = [...text.matchAll(/^(\w+):/gm)].map(m => m[1]);
    expect(keys).toEqual([
      'schema_version', 'name', 'title', 'playlist', 'tags', 'added', 'tracks', 'talks',
    ]);
  });

  it('refuses a config whose items are not normalized', () => {
    seedConference('summit');
    const ref = findArtifact(TMP, 'summit')!;
    const notNormalized = { name: 'summit', talks: [] } as unknown as CourseConfig;
    expect(() => saveArtifact({ ref, config: notNormalized, keyOrder: ['name', 'talks'] }))
      .toThrow(/normalized config/);
  });
});

describe('path-keyed wrappers', () => {
  it('resolves config and item paths for either kind', () => {
    seedCourse('cs336');
    seedConference('summit');
    expect(artifactConfigPath(TMP, 'summit'))
      .toBe(resolve(TMP, 'conferences/summit/conference.yaml'));
    expect(artifactItemsDir(TMP, 'summit'))
      .toBe(resolve(TMP, 'conferences/summit/talks'));
    expect(artifactItemsDir(TMP, 'cs336'))
      .toBe(resolve(TMP, 'courses/cs336/lectures'));
  });

  it('falls back to the course layout for names that do not exist yet', () => {
    expect(artifactConfigPath(TMP, 'brand-new'))
      .toBe(resolve(TMP, 'courses/brand-new/course.yaml'));
  });

  it('reads and writes conference.yaml through the normalized shape', () => {
    seedConference('summit');
    const path = artifactConfigPath(TMP, 'summit');
    const cfg = readArtifactConfigAt(path)!;
    expect(cfg.lectures).toHaveLength(1);

    cfg.lectures[0].title = 'Renamed';
    writeArtifactConfigAt(path, cfg);
    expect(readArtifactConfigAt(path)!.lectures[0].title).toBe('Renamed');

    const raw = yaml.load(readFileSync(path, 'utf-8')) as Record<string, unknown>;
    expect(Array.isArray(raw.talks)).toBe(true);
  });

  it('returns undefined for a missing config', () => {
    expect(readArtifactConfigAt(resolve(TMP, 'nope.yaml'))).toBeUndefined();
  });
});
