import { Command } from 'commander';
import { existsSync } from 'fs';
import { loadConfig } from '../utils/config.js';
import { ensureDir } from '../utils/files.js';
import {
  artifactRef,
  listArtifactRefs,
  loadArtifact,
  loadArtifactAt,
  saveArtifact,
  asConference,
} from '../utils/artifacts.js';
import {
  resolvePlaylistEntries,
  splitConferencePlaylist,
} from '../pipeline/conference.js';
import { error, formatDuration, info, success, warn } from '../utils/logger.js';
import type { ConferenceConfig, CourseConfig, SessionType, TalkEntry } from '../types.js';

const TYPE_LABELS: Record<SessionType, string> = {
  'keynote': 'Keynote',
  'talk': 'Talk',
  'panel': 'Panel',
  'fireside-chat': 'Fireside chat',
  'workshop': 'Workshop',
  'startup-spotlight': 'Startup spotlight',
  'opening-remarks': 'Opening remarks',
};

/**
 * Register the `learn conference` command group.
 *
 * Conferences are the second artifact kind alongside courses. They share the
 * processing pipeline — `learn ingest`, `learn notes`, `learn ask` and the
 * rest all accept a conference name — so this group only covers what is
 * genuinely conference-specific: creating one from a playlist, and viewing it
 * grouped by track and session type.
 */
export function conferenceCommand(program: Command): void {
  const conference = program
    .command('conference')
    .description('Manage conferences (summits, symposia) ingested from YouTube playlists');

  conference
    .command('add <playlist-url>')
    .description('Add a conference from a YouTube playlist')
    .requiredOption('--name <name>', 'Short name (e.g. agentic-ai-summit-2026)')
    .option('--title <title>', 'Human-readable conference title')
    .option('--organization <org>', 'Hosting organization (e.g. UC Berkeley RDI)')
    .option('--location <location>', 'Where it was held (e.g. Berkeley, CA)')
    .option('--year <year>', 'Year the conference ran — used to resolve dates from titles')
    .option('--website <url>', 'Conference website')
    .option('--tags <tags>', 'Comma-separated tags', '')
    .option(
      '--include-sessions',
      'Also ingest full-length session recordings. Off by default: their ' +
      'content duplicates the individual talks cut from them.',
      false
    )
    .action(async (playlistUrl: string, opts: {
      name: string;
      title?: string;
      organization?: string;
      location?: string;
      year?: string;
      website?: string;
      tags: string;
      includeSessions: boolean;
    }) => {
      try {
        const config = loadConfig();
        const name = opts.name.toLowerCase().replace(/\s+/g, '-');
        const ref = artifactRef(config.projectRoot, 'conference', name);

        if (existsSync(ref.configPath)) {
          error(`Conference "${name}" already exists at ${ref.dir}`);
          process.exit(1);
        }

        const year = opts.year ? Number.parseInt(opts.year, 10) : undefined;
        if (opts.year && !Number.isFinite(year)) {
          error(`Invalid --year: ${opts.year}`);
          process.exit(1);
        }

        const entries = await resolvePlaylistEntries(playlistUrl);
        if (entries.length === 0) {
          error('Playlist resolved to zero videos. Is it private or empty?');
          process.exit(1);
        }

        const split = splitConferencePlaylist(entries, year);

        // Promote session recordings to talks when explicitly asked for.
        let talks = split.talks;
        if (opts.includeSessions && split.sessions.length > 0) {
          const promoted: TalkEntry[] = split.sessions.map((s, idx) => ({
            id: String(talks.length + idx + 1).padStart(2, '0'),
            title: s.title,
            video_id: s.video_id,
            status: 'pending' as const,
            session_type: 'talk' as const,
            ...(s.track && { track: s.track }),
            ...(s.date && { date: s.date }),
            ...(s.duration_seconds !== undefined && {
              duration_seconds: s.duration_seconds,
            }),
          }));
          talks = [...talks, ...promoted];
        }

        const conferenceConfig: ConferenceConfig = {
          schema_version: 1,
          name,
          title: opts.title ?? name,
          ...(opts.organization && { organization: opts.organization }),
          ...(opts.location && { location: opts.location }),
          ...(year && { year }),
          ...(split.dates.length > 0 && { dates: split.dates }),
          ...(opts.website && { website: opts.website }),
          playlist: playlistUrl,
          tags: opts.tags ? opts.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
          added: new Date().toISOString().split('T')[0],
          ...(split.tracks.length > 0 && { tracks: split.tracks }),
          ...(!opts.includeSessions && split.sessions.length > 0 && {
            sessions: split.sessions,
          }),
          talks,
        };

        ensureDir(ref.dir);
        ensureDir(ref.itemsDir);

        // saveArtifact works on the normalized shape (items on `lectures`) and
        // renames back to `talks` on write, using keyOrder to keep the key in
        // the position it was declared.
        const { talks: items, ...rest } = conferenceConfig;
        saveArtifact({
          ref,
          config: { ...rest, lectures: items } as unknown as CourseConfig,
          keyOrder: Object.keys(conferenceConfig),
        });

        success(`Added conference "${name}" with ${talks.length} talks`);
        if (!opts.includeSessions && split.sessions.length > 0) {
          const skipped = split.sessions.reduce(
            (sum, s) => sum + (s.duration_seconds ?? 0), 0
          );
          info(
            `Recorded ${split.sessions.length} full session recordings as ` +
            `provenance only (${formatDuration(skipped)} not transcribed — ` +
            `their content is covered by the individual talks). ` +
            `Use --include-sessions to ingest them too.`
          );
        }
        if (split.tracks.length > 0) {
          info(`Tracks: ${split.tracks.map(t => t.name).join(', ')}`);
        }
        info(`Conference directory: ${ref.dir}`);
        info(`Run \`learn ingest ${name} --auto\` to process all talks`);
      } catch (e) {
        error(`Failed to add conference: ${(e as Error).message}`);
        process.exit(1);
      }
    });

  conference
    .command('list')
    .description('List all conferences')
    .action(() => {
      const config = loadConfig();
      const refs = listArtifactRefs(config.projectRoot, 'conference');

      if (refs.length === 0) {
        info('No conferences yet. Add one with `learn conference add <playlist-url>`');
        return;
      }

      for (const ref of refs) {
        const loaded = loadArtifactAt(ref);
        if (!loaded) continue;
        const conf = asConference(loaded);
        const done = loaded.config.lectures.filter(l => l.status === 'completed').length;
        const total = loaded.config.lectures.length;
        const where = [conf.organization, conf.location].filter(Boolean).join(' · ');
        console.log(`\n  ${conf.title}  (${ref.name})`);
        if (where) console.log(`    ${where}`);
        if (conf.dates?.length) {
          console.log(`    ${conf.dates[0]}${conf.dates.length > 1 ? ` → ${conf.dates.at(-1)}` : ''}`);
        }
        console.log(`    ${done}/${total} talks processed`);
      }
      console.log();
    });

  conference
    .command('show <name>')
    .description('Show a conference agenda, grouped by track')
    .option('--track <track>', 'Only show one track')
    .option('--type <type>', 'Only show one session type (panel, workshop, talk, …)')
    .option('--speaker <speaker>', 'Only show talks matching a speaker name')
    .action((name: string, opts: { track?: string; type?: string; speaker?: string }) => {
      const config = loadConfig();
      const loaded = loadArtifact(config.projectRoot, name);

      if (!loaded) {
        error(`Conference "${name}" not found.`);
        process.exit(1);
        return;
      }
      if (loaded.ref.kind !== 'conference') {
        error(`"${name}" is a ${loaded.ref.kind}, not a conference. Try \`learn status ${name}\`.`);
        process.exit(1);
        return;
      }

      const conf = asConference(loaded);
      const trackNames = new Map((conf.tracks ?? []).map(t => [t.id, t.name]));

      // Items are normalized onto `.lectures`; for a conference they are talks.
      let talks = loaded.config.lectures as TalkEntry[];
      if (opts.track) talks = talks.filter(t => t.track === opts.track);
      if (opts.type) talks = talks.filter(t => t.session_type === opts.type);
      if (opts.speaker) {
        const needle = opts.speaker.toLowerCase();
        talks = talks.filter(t =>
          [t.speaker, ...(t.speakers ?? [])]
            .some(s => s?.toLowerCase().includes(needle))
        );
      }

      console.log(`\n  ${conf.title}`);
      if (conf.organization) console.log(`  ${conf.organization}`);
      console.log();

      if (talks.length === 0) {
        warn('No talks match those filters.');
        return;
      }

      // Group by track, preserving the declared track order. Talks with no
      // track land in a trailing "Unassigned" group.
      const groups = new Map<string, TalkEntry[]>();
      for (const talk of talks) {
        const key = talk.track ?? '';
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push(talk);
      }

      for (const [trackId, group] of groups) {
        console.log(`  ── ${trackNames.get(trackId) ?? (trackId || 'Unassigned')} ──`);
        for (const talk of group) {
          const mark = talk.status === 'completed' ? '✓' : ' ';
          const who = talk.speaker
            ? `${talk.speaker}${talk.org ? ` (${talk.org})` : ''} — `
            : '';
          const meta = [
            talk.session_type && TYPE_LABELS[talk.session_type],
            talk.date,
            talk.duration_seconds && formatDuration(talk.duration_seconds),
          ].filter(Boolean).join(' · ');
          console.log(`   ${mark} ${talk.id}  ${who}${talk.title}`);
          if (meta) console.log(`         ${meta}`);
        }
        console.log();
      }
    });
}
