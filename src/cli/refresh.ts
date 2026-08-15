import { Command } from 'commander';
import { resolve } from 'path';
import { loadConfig } from '../utils/config.js';
import { readYaml, writeYaml } from '../utils/files.js';
import { resolvePlaylist } from '../pipeline/playlist.js';
import { success, error, info, warn } from '../utils/logger.js';
import type { ConferenceConfig, CourseConfig } from '../types.js';
import {
  artifactConfigPath,
  findArtifact,
  readArtifactConfigAt,
  writeArtifactConfigAt,
} from '../utils/artifacts.js';
import { resolvePlaylistEntries, splitConferencePlaylist } from '../pipeline/conference.js';

/**
 * Register the `learn refresh` command.
 *
 * Re-resolves a course's YouTube playlist and adds any new videos
 * that aren't already in course.yaml.
 */
export function refreshCommand(program: Command): void {
  program
    .command('refresh <course>')
    .description('Check for new lectures in a course playlist')
    .action(async (courseName: string) => {
      try {
        const config = loadConfig();
        const courseYamlPath = artifactConfigPath(config.projectRoot, courseName);
        const courseConfig = readArtifactConfigAt(courseYamlPath);

        if (!courseConfig) {
          error(`Course "${courseName}" not found.`);
          process.exit(1);
          return;
        }

        if (!courseConfig.playlist) {
          error('No playlist URL configured for this course.');
          process.exit(1);
          return;
        }

        // Continue numbering past the highest existing id rather than using
        // the item count, so a gap in the sequence can't cause a collision.
        const nextIdAfter = (items: Array<{ id: string }>): number =>
          items.reduce((max, i) => Math.max(max, parseInt(i.id, 10) || 0), 0) + 1;

        const ref = findArtifact(config.projectRoot, courseName);

        if (ref?.kind === 'conference') {
          // Conferences mix full-length stage recordings with the individual
          // talks cut from them. Dedupe against BOTH — the recordings live
          // under `sessions:` and are deliberately never transcribed, so
          // matching only against talks would re-add them as talks and double
          // every concept in the graph.
          // Normalized configs keep talks on `.lectures`; this view is just for
          // the conference-only fields (`sessions`, `year`).
          const conf = courseConfig as unknown as Omit<ConferenceConfig, 'talks'>;
          const entries = await resolvePlaylistEntries(courseConfig.playlist);
          const split = splitConferencePlaylist(entries, conf.year);

          const known = new Set<string>([
            ...courseConfig.lectures.map(l => l.video_id),
            ...(conf.sessions ?? []).map(s => s.video_id),
          ]);

          const newSessions = split.sessions.filter(s => !known.has(s.video_id));
          const newTalks = split.talks.filter(t => !known.has(t.video_id));

          if (newSessions.length === 0 && newTalks.length === 0) {
            info('No new talks found in playlist.');
            return;
          }

          if (newSessions.length > 0) {
            conf.sessions = [...(conf.sessions ?? []), ...newSessions];
            info(`Recorded ${newSessions.length} new session recording(s) as provenance (not transcribed).`);
          }

          let talkId = nextIdAfter(courseConfig.lectures);
          for (const talk of newTalks) {
            courseConfig.lectures.push({
              ...talk,
              id: String(talkId).padStart(2, '0'),
              status: 'pending',
            });
            talkId++;
          }

          writeArtifactConfigAt(courseYamlPath, courseConfig);
          success(`Added ${newTalks.length} new talk(s):`);
          for (const talk of newTalks) info(`  + ${talk.title}`);
          info(`Run \`learn ingest ${courseName} --auto\` to process them.`);
          return;
        }

        // Resolve current playlist
        const videos = await resolvePlaylist(courseConfig.playlist);
        const existingIds = new Set(courseConfig.lectures.map(l => l.video_id));

        // Find new videos
        const newVideos = videos.filter(v => !existingIds.has(v.videoId));

        if (newVideos.length === 0) {
          info('No new lectures found in playlist.');
          return;
        }

        // Add new lectures with sequential IDs
        let nextId = nextIdAfter(courseConfig.lectures);
        for (const video of newVideos) {
          courseConfig.lectures.push({
            id: String(nextId).padStart(2, '0'),
            title: video.title,
            video_id: video.videoId,
            status: 'pending',
          });
          nextId++;
        }

        writeArtifactConfigAt(courseYamlPath, courseConfig);
        success(`Added ${newVideos.length} new lecture(s):`);
        for (const video of newVideos) {
          info(`  + ${video.title}`);
        }
        info(`Run \`learn ingest ${courseName} --auto\` to process them.`);
      } catch (e) {
        error(`Refresh failed: ${(e as Error).message}`);
        process.exit(1);
      }
    });
}
