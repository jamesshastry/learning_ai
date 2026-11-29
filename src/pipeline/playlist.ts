import { execFileSync } from 'child_process';
import { debug, info, warn } from '../utils/logger.js';
import type { PlaylistVideo } from '../types.js';

/** YouTube's first playlist page holds exactly this many items. */
const YT_FIRST_PAGE_SIZE = 100;

/**
 * yt-dlp keeps private/deleted placeholders in flat playlist output. Their
 * metadata is reported as one of these sentinel titles, so treating them as
 * lectures creates entries that can never be transcribed. Keep them out until
 * YouTube publishes the real metadata; a later `learn refresh` will then add
 * the video normally.
 */
export function isPublishedPlaylistVideo(title: string): boolean {
  const normalized = title.trim().toLowerCase();
  return normalized !== ''
    && normalized !== 'na'
    && normalized !== 'n/a'
    && normalized !== 'untitled'
    && normalized !== '[private video]'
    && normalized !== '[deleted video]';
}

/**
 * Enumerate a playlist with yt-dlp, which follows YouTube's continuation
 * tokens and so returns the *whole* list. Returns null when yt-dlp isn't
 * installed or the call fails, so callers can fall back to scraping.
 */
function resolveViaYtDlp(playlistUrl: string): PlaylistVideo[] | null {
  try {
    execFileSync('yt-dlp', ['--version'], { stdio: 'pipe' });
  } catch {
    return null;
  }

  // Impersonation needs curl_cffi; retry bare if it isn't available.
  for (const impersonate of [['--impersonate', 'chrome'], []]) {
    try {
      const raw = execFileSync(
        'yt-dlp',
        [
          ...impersonate,
          '--flat-playlist',
          '--no-warnings',
          '--print', '%(playlist_index)s\t%(id)s\t%(title)s',
          playlistUrl,
        ],
        { encoding: 'utf-8', maxBuffer: 64 * 1024 * 1024, timeout: 300000 }
      );

      const videos: PlaylistVideo[] = [];
      for (const line of raw.split('\n')) {
        if (!line.trim()) continue;
        const [indexStr, videoId, ...titleParts] = line.split('\t');
        if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) continue;
        const title = titleParts.join('\t').trim();
        if (!isPublishedPlaylistVideo(title)) continue;
        videos.push({
          videoId,
          title,
          index: Number.parseInt(indexStr, 10) || videos.length + 1,
        });
      }
      if (videos.length > 0) return videos;
    } catch (e) {
      debug(`yt-dlp playlist resolution failed: ${(e as Error).message}`);
    }
  }

  return null;
}

/**
 * Extract video IDs and titles from a YouTube playlist URL.
 *
 * Prefers yt-dlp because the HTML page embeds only the first 100 entries in
 * ytInitialData — everything past that sits behind continuation tokens this
 * scraper doesn't follow. Two artifacts in this repo were silently truncated
 * to exactly 100 items before that was caught, so the scraper is now only a
 * fallback and says so loudly when it lands on the cap.
 */
export async function resolvePlaylist(playlistUrl: string): Promise<PlaylistVideo[]> {
  info(`Resolving playlist: ${playlistUrl}`);

  // Extract playlist ID from URL
  const url = new URL(playlistUrl);
  const listId = url.searchParams.get('list');
  if (!listId) {
    throw new Error(`Invalid playlist URL: no 'list' parameter found in ${playlistUrl}`);
  }

  const viaYtDlp = resolveViaYtDlp(playlistUrl);
  if (viaYtDlp) {
    info(`Found ${viaYtDlp.length} videos in playlist (yt-dlp)`);
    return viaYtDlp;
  }
  warn('yt-dlp unavailable — falling back to HTML scraping (capped at 100 videos)');

  // Fetch the playlist page
  const response = await fetch(
    `https://www.youtube.com/playlist?list=${listId}`,
    {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      signal: AbortSignal.timeout(30000),
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch playlist page: ${response.status} ${response.statusText}`);
  }

  const html = await response.text();

  // Extract ytInitialData from the page
  const match = html.match(/var\s+ytInitialData\s*=\s*({.+?});\s*<\/script>/s);
  if (!match) {
    throw new Error('Could not find ytInitialData in playlist page HTML');
  }

  let data: unknown;
  try {
    data = JSON.parse(match[1]);
  } catch (e) {
    throw new Error(`Failed to parse ytInitialData JSON: ${(e as Error).message}`);
  }

  // Navigate the nested structure to find playlist items
  const videos = extractVideosFromData(data);

  if (videos.length === 0) {
    warn('No videos found in playlist. The playlist may be empty or private.');
  } else {
    info(`Found ${videos.length} videos in playlist`);
  }

  return videos;
}

/**
 * Navigate the ytInitialData structure to extract video entries.
 * Handles both legacy playlistVideoRenderer and new lockupViewModel layouts.
 */
function extractVideosFromData(data: unknown): PlaylistVideo[] {
  const videos: PlaylistVideo[] = [];

  try {
    const root = data as Record<string, unknown>;
    const contents = getNestedValue(root, [
      'contents',
      'twoColumnBrowseResultsRenderer',
      'tabs', '0',
      'tabRenderer',
      'content',
      'sectionListRenderer',
      'contents', '0',
      'itemSectionRenderer',
      'contents', '0',
      'playlistVideoListRenderer',
      'contents',
    ]) as unknown[] | undefined;

    if (contents) {
      for (const item of contents) {
        const renderer = (item as Record<string, unknown>)?.playlistVideoRenderer as
          Record<string, unknown> | undefined;
        if (!renderer) continue;

        const videoId = renderer.videoId as string;
        const titleRuns = getNestedValue(renderer, ['title', 'runs']) as
          Array<{ text: string }> | undefined;
        const title = titleRuns?.map(r => r.text).join('') ?? 'Untitled';
        const index = parseInt(
          (getNestedValue(renderer, ['index', 'simpleText']) as string) ?? '0',
          10
        );

        if (videoId) {
          videos.push({ videoId, title, index: index || videos.length + 1 });
        }
      }
      if (videos.length > 0) return videos;
    }

    // New YouTube layout: items are lockupViewModel with contentId + metadata
    const lockupContents = getNestedValue(root, [
      'contents',
      'twoColumnBrowseResultsRenderer',
      'tabs', '0',
      'tabRenderer',
      'content',
      'sectionListRenderer',
      'contents', '0',
      'itemSectionRenderer',
      'contents',
    ]) as unknown[] | undefined;

    if (lockupContents) {
      for (const item of lockupContents) {
        const lockup = (item as Record<string, unknown>)?.lockupViewModel as
          Record<string, unknown> | undefined;
        if (!lockup) continue;
        const videoId = lockup.contentId as string;
        if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) continue;

        // Title is in metadata.lockupMetadataViewModel.title.content
        const meta = getNestedValue(lockup, ['metadata', 'lockupMetadataViewModel']) as
          Record<string, unknown> | undefined;
        const titleObj = meta?.title as Record<string, unknown> | undefined;
        let title = 'Untitled';
        if (titleObj) {
          if (typeof titleObj.content === 'string') {
            title = titleObj.content as string;
          } else if (Array.isArray((titleObj as { runs?: unknown }).runs)) {
            const runs = (titleObj as { runs: Array<{ text: string }> }).runs;
            title = runs.map(r => r.text).join('') || title;
          } else if (typeof (titleObj as { simpleText?: unknown }).simpleText === 'string') {
            title = (titleObj as { simpleText: string }).simpleText;
          }
        }

        if (videoId) {
          videos.push({ videoId, title, index: videos.length + 1 });
        }
      }
      if (videos.length > 0) return videos;
    }

    debug('Could not navigate to playlistVideoListRenderer.contents or lockupViewModel');
    return extractVideosFromDataFallback(data);
  } catch (e) {
    debug(`Error parsing ytInitialData: ${(e as Error).message}`);
    return extractVideosFromDataFallback(data);
  }
}

/**
 * Fallback: use regex to find video entries in the serialized data.
 * Extracts both videoId and title by finding playlistVideoRenderer or lockupViewModel blocks.
 */
function extractVideosFromDataFallback(data: unknown): PlaylistVideo[] {
  const json = JSON.stringify(data);
  const videos: PlaylistVideo[] = [];
  const seen = new Set<string>();

  // Try lockupViewModel pattern first (new YouTube layout)
  const lockupRegex = /"lockupViewModel"[^}]*?"contentId"\s*:\s*"([a-zA-Z0-9_-]{11})"[\s\S]*?"title"\s*:\s*\{\s*"content"\s*:\s*"([^"]+)"/g;
  let lockupMatch: RegExpExecArray | null;
  while ((lockupMatch = lockupRegex.exec(json)) !== null) {
    const videoId = lockupMatch[1];
    const title = lockupMatch[2];
    if (!seen.has(videoId)) {
      seen.add(videoId);
      videos.push({
        videoId,
        title: title || `Video ${videos.length + 1}`,
        index: videos.length + 1,
      });
    }
  }
  if (videos.length > 0) {
    debug(`Fallback lockup extraction found ${videos.length} videos`);
    return videos;
  }

  // Match playlistVideoRenderer blocks with videoId and title
  const rendererRegex = /"playlistVideoRenderer"\s*:\s*\{[^}]*?"videoId"\s*:\s*"([a-zA-Z0-9_-]{11})"[^}]*?"title"\s*:\s*\{[^}]*?"runs"\s*:\s*\[\s*\{[^}]*?"text"\s*:\s*"([^"]+)"/g;
  let match: RegExpExecArray | null;

  while ((match = rendererRegex.exec(json)) !== null) {
    const videoId = match[1];
    const title = match[2];
    if (!seen.has(videoId)) {
      seen.add(videoId);
      videos.push({
        videoId,
        title: title || `Video ${videos.length + 1}`,
        index: videos.length + 1,
      });
    }
  }

  // If the more precise regex didn't work, fall back to simple videoId extraction
  // with title extraction from nearby context
  if (videos.length === 0) {
    const simpleRegex = /"videoId"\s*:\s*"([a-zA-Z0-9_-]{11})"/g;
    while ((match = simpleRegex.exec(json)) !== null) {
      const videoId = match[1];
      if (!seen.has(videoId)) {
        seen.add(videoId);

        // Try to find the title near this videoId
        const contextStart = Math.max(0, match.index - 500);
        const contextEnd = Math.min(json.length, match.index + 500);
        const context = json.substring(contextStart, contextEnd);
        const titleMatch = context.match(/"title"\s*:\s*\{\s*"runs"\s*:\s*\[\s*\{\s*"text"\s*:\s*"([^"]+)"/);
        const title = titleMatch ? titleMatch[1] : `Video ${videos.length + 1}`;

        videos.push({
          videoId,
          title,
          index: videos.length + 1,
        });
      }
    }
  }

  if (videos.length > 0) {
    debug(`Fallback extraction found ${videos.length} videos`);
  }

  return videos;
}

/**
 * Safely navigate a nested object using a path of keys.
 */
function getNestedValue(obj: unknown, path: string[]): unknown {
  let current: unknown = obj;
  for (const key of path) {
    if (current === null || current === undefined) return undefined;
    if (Array.isArray(current)) {
      const index = parseInt(key, 10);
      current = current[index];
    } else if (typeof current === 'object') {
      current = (current as Record<string, unknown>)[key];
    } else {
      return undefined;
    }
  }
  return current;
}

/**
 * Create a URL-friendly slug from a video title.
 */
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .substring(0, 60);
}
