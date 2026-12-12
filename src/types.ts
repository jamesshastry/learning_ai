/**
 * Shared type definitions for the learning-ai system.
 */

/**
 * The kinds of video-backed artifact this system tracks.
 *
 * Both kinds share the same processing pipeline; they differ only in where
 * they live on disk (`courses/` vs `conferences/`), what the per-item
 * directory is called (`lectures/` vs `talks/`), and what extra metadata the
 * items carry. See `src/utils/artifacts.ts` for the resolver that normalizes
 * the two into a single shape.
 */
export type ArtifactKind = 'course' | 'conference';

export interface CourseConfig {
  schema_version: number;
  name: string;
  title: string;
  university?: string;
  website?: string;
  playlist: string;
  tags: string[];
  added: string;
  lectures: LectureEntry[];
}

/**
 * A conference (summit, workshop series, symposium) whose talks are published
 * as a YouTube playlist.
 *
 * On disk this is `conferences/<name>/conference.yaml`, and the items live
 * under `conferences/<name>/talks/<id>-<slug>/`. The `talks` key is the
 * conference analogue of `lectures` — `loadArtifact()` renames it so the rest
 * of the pipeline sees a uniform `lectures` array.
 */
export interface ConferenceConfig {
  schema_version: number;
  name: string;
  title: string;
  organization?: string;   // e.g. "UC Berkeley RDI"
  location?: string;       // e.g. "Berkeley, CA"
  year?: number;
  dates?: string[];        // ISO dates the conference ran, in order
  website?: string;
  playlist: string;
  tags: string[];
  added: string;
  /** Stages/rooms the conference ran in parallel, e.g. Plenary, Atlas. */
  tracks?: ConferenceTrack[];
  /**
   * Full-length session recordings kept for provenance. These are NOT
   * processed — their content is covered by the individual `talks` cut from
   * them. Recorded so the raw source of any talk is traceable.
   */
  sessions?: ConferenceSession[];
  talks: TalkEntry[];
}

export interface ConferenceTrack {
  id: string;              // slug, e.g. "plenary"
  name: string;            // display name, e.g. "Plenary Stage"
}

export interface ConferenceSession {
  video_id: string;
  title: string;
  track?: string;          // ConferenceTrack.id
  date?: string;           // ISO date
  half?: SessionHalf;
  duration_seconds?: number;
}

export type SessionHalf = 'morning' | 'afternoon';

/**
 * A single conference talk. Extends LectureEntry so every command that walks
 * a `lectures[]` array works unchanged on talks — the conference-specific
 * fields are purely additive and ride along through read/write.
 */
export interface TalkEntry extends LectureEntry {
  speaker?: string;
  /** Affiliation of the speaker, e.g. "OpenAI". */
  org?: string;
  /** Additional speakers for panels and fireside chats. */
  speakers?: string[];
  /** ConferenceTrack.id this talk was delivered on. */
  track?: string;
  session_type?: SessionType;
  /** video_id of the full session recording this talk was cut from. */
  session_video_id?: string;
}

export type SessionType =
  | 'keynote'
  | 'talk'
  | 'panel'
  | 'fireside-chat'
  | 'workshop'
  | 'startup-spotlight'
  | 'opening-remarks';

export interface LectureEntry {
  id: string;
  title: string;
  video_id: string;
  status: LectureStatus;
  transcript_source?: TranscriptSource;
  duration_seconds?: number;
  date?: string;
  error?: string;
  slide_url?: string;  // Link to the original slides, for slide-based lectures
  // Personal learning state (separate from pipeline status)
  watched?: boolean;
  watched_date?: string;
  confidence?: ConfidenceLevel;
  revisit?: boolean;
  personal_notes?: string;
  tags?: string[];  // Manual topic tags for filtering
}

export type LectureStatus =
  | 'pending'
  | 'transcribing'
  | 'analyzing'
  | 'completed'
  | 'partial'
  /**
   * Permanently gone at the source — e.g. the video was removed by the
   * uploader. Distinct from 'error', which is retryable: ingest skips these
   * even under --force, so a known-dead item stops masquerading as a failure
   * to retry on every run.
   */
  | 'unavailable'
  | 'error';

export type ConfidenceLevel = 'none' | 'low' | 'medium' | 'high';

export type TranscriptSource = 'usetranscribe' | 'yt-dlp-captions' | 'manual';

export interface TranscriptSegment {
  timestamp: string;    // "HH:MM:SS" or "MM:SS"
  text: string;
}

export interface TranscribeResult {
  source: TranscriptSource;
  segments: TranscriptSegment[];
  title: string;
  duration_seconds: number;
  raw?: unknown;       // Raw API response for caching
}

export interface Concept {
  name: string;
  aliases?: string[];
  definition: string;
  tags: string[];
  timestamps: string[];
  relations?: ConceptRelation[];
}

export interface ConceptRelation {
  target: string;
  type: 'related_to' | 'enables' | 'part_of' | 'contrasts_with' | 'prerequisite_for';
  note?: string;
}

export interface ConceptsYaml {
  concepts: Concept[];
}

export interface AnalysisResult {
  notes: string;       // Markdown content for notes.md
  concepts: Concept[]; // Structured concepts for concepts.yaml
}

export interface PlaylistVideo {
  videoId: string;
  title: string;
  index: number;
}
