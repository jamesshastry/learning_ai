/**
 * Conference playlist parsing.
 *
 * Conference playlists have a shape courses don't: they mix full-length
 * session recordings (a whole stage for a whole morning) with the individual
 * talks cut out of those recordings. Ingesting both would transcribe the same
 * audio twice and double every concept in the knowledge graph, so this module
 * splits the playlist into the two layers and encodes what it can infer from
 * each title.
 */

import { execFileSync } from 'child_process';
import { resolvePlaylist } from './playlist.js';
import { debug, warn } from '../utils/logger.js';
import type {
  ConferenceSession,
  PlaylistVideo,
  SessionHalf,
  SessionType,
  TalkEntry,
} from '../types.js';

export interface PlaylistEntry extends PlaylistVideo {
  durationSeconds?: number;
}

/**
 * Resolve a playlist, preferring yt-dlp because it returns durations in one
 * request. Falls back to the HTML scraper when yt-dlp isn't installed.
 */
export async function resolvePlaylistEntries(url: string): Promise<PlaylistEntry[]> {
  try {
    execFileSync('yt-dlp', ['--version'], { stdio: 'pipe' });
  } catch {
    warn('yt-dlp not found — falling back to HTML scraping (no durations)');
    return resolvePlaylist(url);
  }

  const raw = execFileSync(
    'yt-dlp',
    [
      '--flat-playlist',
      '--no-warnings',
      '--print', '%(playlist_index)s\t%(id)s\t%(duration)s\t%(title)s',
      url,
    ],
    { encoding: 'utf-8', maxBuffer: 32 * 1024 * 1024 }
  );

  const entries: PlaylistEntry[] = [];
  for (const line of raw.split('\n')) {
    if (!line.trim()) continue;
    const [indexStr, videoId, durationStr, ...titleParts] = line.split('\t');
    if (!videoId) continue;
    const duration = Number.parseFloat(durationStr);
    entries.push({
      index: Number.parseInt(indexStr, 10) || entries.length + 1,
      videoId,
      title: titleParts.join('\t').trim() || 'Untitled',
      ...(Number.isFinite(duration) && { durationSeconds: Math.round(duration) }),
    });
  }

  debug(`Resolved ${entries.length} playlist entries via yt-dlp`);
  return entries;
}

/**
 * Matches a full-length session recording, e.g.
 *   "Plenary Stage - August 1st - Morning Session"
 *
 * Captures the stage name, the human date, and which half of the day.
 */
const SESSION_TITLE =
  /^(?<track>.+?)\s+Stage\s*[-–]\s*(?<date>.+?)\s*[-–]\s*(?<half>Morning|Afternoon)\s+Session\s*$/i;

/** "August 1st", "Aug 2", "August 2nd" → month/day. */
const HUMAN_DATE =
  /^(?<month>Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(?<day>\d{1,2})/i;

const MONTHS: Record<string, number> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
};

/** Convert "August 1st" plus a year into an ISO date. Undefined if unparseable. */
export function parseHumanDate(text: string, year?: number): string | undefined {
  if (!year) return undefined;
  const m = HUMAN_DATE.exec(text.trim());
  if (!m?.groups) return undefined;
  const month = MONTHS[m.groups.month.toLowerCase()];
  const day = Number.parseInt(m.groups.day, 10);
  if (!month || !day) return undefined;
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function slugifyTrack(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Parse a session-recording title. Returns undefined for ordinary talks. */
export function parseSessionTitle(
  title: string,
  year?: number
): { track: string; trackName: string; date?: string; half: SessionHalf } | undefined {
  const m = SESSION_TITLE.exec(title);
  if (!m?.groups) return undefined;
  const trackName = `${m.groups.track.trim()} Stage`;
  return {
    track: slugifyTrack(m.groups.track),
    trackName,
    date: parseHumanDate(m.groups.date, year),
    half: m.groups.half.toLowerCase() as SessionHalf,
  };
}

/**
 * Prefix-based session types. Order matters: these are checked before the
 * "Speaker - Title" split, so "Startup Spotlight - Cognee" isn't read as a
 * person named "Startup Spotlight".
 */
const TYPE_PREFIXES: Array<{ re: RegExp; type: SessionType }> = [
  { re: /^panel\s*[:–-]\s*/i, type: 'panel' },
  { re: /^fireside\s+chat\s*[:–-]\s*/i, type: 'fireside-chat' },
  { re: /^workshop\s*[:–-]\s*/i, type: 'workshop' },
  { re: /^startup\s+spotlight\s*[:–-]\s*/i, type: 'startup-spotlight' },
];

/** "Speaker Name - Talk Title", with a conservative bound on the name half. */
const SPEAKER_TITLE = /^(?<speaker>[^-–—]{2,45}?)\s+[-–—]\s+(?<title>.{4,})$/;

export interface ParsedTalk {
  session_type: SessionType;
  speaker?: string;
  /** The talk title with any speaker prefix stripped. */
  title: string;
}

/**
 * Infer session type and speaker from a talk's video title.
 *
 * This is a best-effort read of a naming convention, not a guarantee. When a
 * conference publishes a machine-readable agenda, enrich over the top of this
 * (see `scripts/scrape-rdi-agenda.mjs`) rather than tightening the regexes.
 */
export function parseTalkTitle(rawTitle: string): ParsedTalk {
  const title = rawTitle.trim();

  for (const { re, type } of TYPE_PREFIXES) {
    if (re.test(title)) {
      return { session_type: type, title: title.replace(re, '').trim() };
    }
  }

  // "Startup Spotlight" et al. sometimes appear without a separator.
  if (/^startup\s+spotlight\b/i.test(title)) {
    return {
      session_type: 'startup-spotlight',
      title: title.replace(/^startup\s+spotlight\b\s*/i, '').trim(),
    };
  }

  const m = SPEAKER_TITLE.exec(title);
  if (m?.groups) {
    const speaker = m.groups.speaker.trim();
    const rest = m.groups.title.trim();
    return {
      speaker,
      title: rest,
      session_type: /opening remarks|closing remarks/i.test(rest)
        ? 'opening-remarks'
        : 'talk',
    };
  }

  return {
    session_type: /opening remarks|closing remarks/i.test(title)
      ? 'opening-remarks'
      : 'talk',
    title,
  };
}

export interface SplitPlaylist {
  sessions: ConferenceSession[];
  talks: TalkEntry[];
  tracks: Array<{ id: string; name: string }>;
  dates: string[];
}

/**
 * Split a conference playlist into full session recordings and individual
 * talks, deriving tracks and dates from the session titles.
 *
 * Talks keep their playlist order and are numbered from 01. Sessions are kept
 * as metadata only — they are not assigned ids and are never processed.
 */
export function splitConferencePlaylist(
  entries: PlaylistEntry[],
  year?: number
): SplitPlaylist {
  const sessions: ConferenceSession[] = [];
  const talks: TalkEntry[] = [];
  const trackMap = new Map<string, string>();
  const dates = new Set<string>();

  for (const entry of entries) {
    const session = parseSessionTitle(entry.title, year);

    if (session) {
      trackMap.set(session.track, session.trackName);
      if (session.date) dates.add(session.date);
      sessions.push({
        video_id: entry.videoId,
        title: entry.title,
        track: session.track,
        ...(session.date && { date: session.date }),
        half: session.half,
        ...(entry.durationSeconds !== undefined && {
          duration_seconds: entry.durationSeconds,
        }),
      });
      continue;
    }

    const parsed = parseTalkTitle(entry.title);
    talks.push({
      id: String(talks.length + 1).padStart(2, '0'),
      title: parsed.title,
      video_id: entry.videoId,
      status: 'pending',
      ...(parsed.speaker && { speaker: parsed.speaker }),
      session_type: parsed.session_type,
      ...(entry.durationSeconds !== undefined && {
        duration_seconds: entry.durationSeconds,
      }),
    });
  }

  return {
    sessions,
    talks,
    tracks: [...trackMap].map(([id, name]) => ({ id, name })),
    dates: [...dates].sort(),
  };
}
