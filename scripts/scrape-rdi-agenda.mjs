#!/usr/bin/env node
/**
 * scrape-rdi-agenda.mjs — enrich a conference.yaml from a Berkeley RDI
 * summit agenda page.
 *
 * `learn conference add` can only infer what a YouTube title exposes: a
 * speaker name and a rough session type. The published agenda knows far more
 * — affiliations, which stage a talk ran on, which day, panel rosters — so
 * this script layers that over the top, matching on video ID.
 *
 * Usage:
 *   node scripts/scrape-rdi-agenda.mjs <conference-name> [--url <agenda-url>] [--dry-run]
 *
 * Defaults the URL to the `website` field in the conference's config.
 * Idempotent: re-running overwrites the enriched fields and nothing else.
 *
 * The parsing is tuned to RDI's agenda markup (`.agenda-tab`,
 * `.resource-container#agenda-track-N`, `.event`, `.speaker`). It's a
 * generated template reused across their summits, but it is still a scrape —
 * the script reports how many talks it matched so a silent drift in the
 * markup shows up as a low match count rather than quietly doing nothing.
 */
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/* ── args ───────────────────────────────────────────────────────────── */

const argv = process.argv.slice(2);
const name = argv.find(a => !a.startsWith('--'));
const urlFlag = argv.indexOf('--url');
const dryRun = argv.includes('--dry-run');

if (!name) {
  console.error('Usage: node scripts/scrape-rdi-agenda.mjs <conference-name> [--url <agenda-url>] [--dry-run]');
  process.exit(1);
}

const configPath = resolve(ROOT, 'conferences', name, 'conference.yaml');
if (!existsSync(configPath)) {
  console.error(`No conference at ${configPath}`);
  process.exit(1);
}

const conf = yaml.load(readFileSync(configPath, 'utf-8'));
const agendaUrl = urlFlag !== -1 ? argv[urlFlag + 1] : conf.website;
if (!agendaUrl) {
  console.error('No agenda URL — pass --url or set `website` in conference.yaml');
  process.exit(1);
}

/* ── tiny HTML helpers ──────────────────────────────────────────────── */

const ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'",
  nbsp: ' ', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘',
  ldquo: '"', rdquo: '"', hellip: '…',
};

const decode = s => s.replace(/&(#?\w+);/g, (m, e) => ENTITIES[e] ?? m);
const strip = s => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

/** All values of `<div class="X">…</div>` for a flat, non-nested class. */
function divText(html, cls) {
  const re = new RegExp(`<div class="${cls}"[^>]*>([\\s\\S]*?)</div>`, 'g');
  return [...html.matchAll(re)].map(m => strip(m[1])).filter(Boolean);
}

const VIDEO_RE = /youtu(?:be\.com\/watch\?v=|\.be\/)([A-Za-z0-9_-]{11})/g;
const videoIds = html => [...html.matchAll(VIDEO_RE)].map(m => m[1]);

/**
 * Split an HTML fragment on a top-level opening tag, returning the chunk
 * belonging to each occurrence. Chunks run to the next occurrence, which is
 * good enough here because sibling events never nest.
 */
function splitOn(html, openRe) {
  const starts = [...html.matchAll(openRe)].map(m => m.index);
  return starts.map((s, i) => html.slice(s, starts[i + 1] ?? html.length));
}

/* ── agenda parsing ─────────────────────────────────────────────────── */

/** "9:15 AM" → minutes since midnight, or null. */
function parseTime(text) {
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(text.trim());
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (/pm/i.test(m[3])) h += 12;
  return h * 60 + Number(m[2]);
}

/** Reduce "Chief Scientific Officer, Lambda" to just the org. */
function orgFromTitle(title) {
  if (!title) return undefined;
  // Affiliations are semicolon-separated when someone wears several hats;
  // the first one is their primary. The org is the last comma-separated part.
  const primary = title.split(';')[0].trim();
  const parts = primary.split(',').map(p => p.trim()).filter(Boolean);
  if (parts.length > 1) return parts.at(-1);
  // No comma — some entries read "Co-Founder of FlyingObject.ai".
  const of = /\bof\s+(.+)$/i.exec(primary);
  return (of ? of[1].trim() : primary) || undefined;
}

function sessionTypeFor(eventTitle, eventClass, talkTitle) {
  const t = `${eventTitle} ${talkTitle ?? ''}`;
  // Headers are inconsistent about the colon: "Fireside Chat: RSI…" on one
  // stage, a bare "Fireside Chat" on another. Match the leading word only.
  if (/^\s*panel\b/i.test(eventTitle)) return 'panel';
  if (/^\s*fireside\s+chat\b/i.test(eventTitle)) return 'fireside-chat';
  if (/^\s*workshop\b/i.test(eventTitle) || /\bworkshop\b/.test(eventClass)) return 'workshop';
  if (/startup\s+spotlight/i.test(eventTitle)) return 'startup-spotlight';
  if (/opening remarks|closing remarks|welcome remarks/i.test(t)) return 'opening-remarks';
  if (/\bkeynote\b/.test(eventClass) || /\bkeynote\b/i.test(eventTitle)) return 'keynote';
  return 'talk';
}

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * Parse the agenda into a map of videoId → metadata.
 */
function parseAgenda(html) {
  const meta = new Map();

  const tabs = [...html.matchAll(/<div class="agenda-tab[^"]*"[^>]*>([\s\S]*?)<\/div>/g)]
    .map(m => strip(m[1]));
  if (tabs.length === 0) throw new Error('No .agenda-tab elements found — markup changed?');

  // Each tab has a matching container, in order.
  const containers = splitOn(html, /<div class="resource-container[^"]*" id="agenda-track-\d+">/g);

  tabs.forEach((tab, i) => {
    const container = containers[i];
    if (!container) return;

    // "Plenary - Saturday" → track + weekday
    const [trackName, weekday] = tab.split(/\s+[-–]\s+/).map(s => s.trim());
    const track = slug(trackName);

    // Some events carry their title in a preceding `.session-header` sibling
    // rather than an inline `.event-title` — fireside chats are emitted this
    // way. Walk headers and events in document order and carry the most
    // recent header title forward to any event that lacks its own.
    let lastTitle = '';

    const chunks = splitOn(
      container,
      /<div class="(?:event(?:\s[^"]*)?|session-header)">/g
    );

    for (const event of chunks) {
      if (event.startsWith('<div class="session-header">')) {
        lastTitle = divText(event, 'session-title')[0] ?? lastTitle;
        continue;
      }
      const classMatch = /<div class="event(\s[^"]*)?">/.exec(event);
      const eventClass = (classMatch?.[1] ?? '').trim();
      if (/\bbreak\b/.test(eventClass)) continue;

      const time = divText(event, 'event-time')[0] ?? '';
      const minutes = parseTime(time);
      const half = minutes === null ? undefined : minutes < 12 * 60 ? 'morning' : 'afternoon';

      // The event title div contains an inline <a>, so match it before strip().
      const titleHtml = /<div class="event-title">([\s\S]*?)<\/div>/.exec(event)?.[1] ?? '';
      const ownTitle = strip(titleHtml);
      if (ownTitle) lastTitle = ownTitle;
      const eventTitle = ownTitle || lastTitle;
      const base = { track, weekday, time, half };

      // Panels and fireside chats publish as one video for the whole event, so
      // attribute it to every speaker on the roster rather than to whichever
      // speaker block the link happens to trail.
      const groupType = sessionTypeFor(eventTitle, eventClass);
      if (groupType === 'panel' || groupType === 'fireside-chat') {
        const ids = [...new Set(videoIds(event))];
        const names = divText(event, 'speaker-name');
        const affs = divText(event, 'speaker-title');
        const roster = divText(event, 'moderator').join(' ');
        const panelists = /Panelists?:\s*([^]*?)(?:Moderator:|$)/i.exec(roster)?.[1];
        const moderator = /Moderator:\s*([^(]+)/i.exec(roster)?.[1];
        const speakers = panelists
          ? panelists.split(',').map(s => s.trim()).filter(Boolean)
          : names;

        for (const id of ids) {
          meta.set(id, {
            ...base,
            agenda_title: eventTitle,
            session_type: groupType,
            ...(speakers.length > 0 && { speakers }),
            ...(speakers.length === 1 && { speaker: speakers[0] }),
            ...(!panelists && affs.length > 0 && {
              org: orgFromTitle(affs[0]), affiliation: affs[0],
            }),
            ...(moderator && { moderator: moderator.trim() }),
          });
        }
        if (ids.length > 0) continue;
      }

      // 1. Video links attached to the event title itself: panels, workshops,
      //    and any talk published as one video for the whole event.
      for (const id of videoIds(titleHtml)) {
        const roster = divText(event, 'moderator').join(' ');
        const panelists = /Panelists?:\s*([^]*?)(?:Moderator:|$)/i.exec(roster)?.[1];
        const moderator = /Moderator:\s*([^(]+)/i.exec(roster)?.[1];
        meta.set(id, {
          ...base,
          agenda_title: eventTitle,
          session_type: sessionTypeFor(eventTitle, eventClass),
          ...(panelists && {
            speakers: panelists.split(',').map(s => s.trim()).filter(Boolean),
          }),
          ...(moderator && { moderator: moderator.trim() }),
        });
      }

      // 2. Startup spotlights: one moderator line, many "Name [Video]" pairs.
      for (const line of [...event.matchAll(/<div class="moderator">([\s\S]*?)<\/div>/g)]) {
        if (!/Featured Startups?:/i.test(line[1])) continue;
        const body = line[1].replace(/^[\s\S]*?Featured Startups?:/i, '');
        // Each startup's name is the text preceding its [Video] anchor.
        for (const part of body.split(/(?=<a\s)/)) {
          const id = videoIds(part)[0];
          if (!id) continue;
          const label = strip(part.replace(/<a[\s\S]*$/, '')).replace(/^[,\s]+|[,\s]+$/g, '');
          meta.set(id, {
            ...base,
            session_type: 'startup-spotlight',
            ...(label && { org: label, agenda_title: label }),
          });
        }
      }

      // 3. Per-speaker blocks: the common case for individual talks.
      for (const block of splitOn(event, /<div class="speaker">/g)) {
        const ids = videoIds(block);
        if (ids.length === 0) continue;
        const speaker = divText(block, 'speaker-name')[0];
        const affiliation = divText(block, 'speaker-title')[0];
        const talkTitle = divText(block, 'event-title-2')[0];
        for (const id of ids) {
          meta.set(id, {
            ...base,
            ...(speaker && { speaker }),
            ...(affiliation && { org: orgFromTitle(affiliation), affiliation }),
            agenda_title: talkTitle || eventTitle,
            session_type: sessionTypeFor(eventTitle, eventClass, talkTitle),
          });
        }
      }

      // 4. Fireside chats: several speaker blocks, one video link outside them.
      const looseIds = videoIds(
        event.replace(/<div class="speaker">[\s\S]*?(?=<div class="speaker">|$)/g, '')
             .replace(/<div class="event-title">[\s\S]*?<\/div>/, '')
      );
      if (looseIds.length > 0) {
        const names = divText(event, 'speaker-name');
        const affs = divText(event, 'speaker-title');
        for (const id of looseIds) {
          if (meta.has(id)) continue;
          meta.set(id, {
            ...base,
            agenda_title: eventTitle,
            session_type: sessionTypeFor(eventTitle, eventClass),
            ...(names.length > 0 && { speaker: names[0], speakers: names }),
            ...(affs.length > 0 && { org: orgFromTitle(affs[0]), affiliation: affs[0] }),
          });
        }
      }
    }
  });

  return meta;
}

/* ── merge ──────────────────────────────────────────────────────────── */

const res = await fetch(agendaUrl, {
  headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)' },
});
if (!res.ok) {
  console.error(`Failed to fetch agenda: ${res.status} ${res.statusText}`);
  process.exit(1);
}

const meta = parseAgenda(await res.text());
console.log(`Parsed ${meta.size} agenda entries from ${agendaUrl}`);

// Weekday → ISO date, from the dates the conference config already knows.
const weekdayToDate = new Map();
for (const date of conf.dates ?? []) {
  const wd = new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
    weekday: 'long', timeZone: 'UTC',
  });
  weekdayToDate.set(wd, date);
}

// Session lookup so each talk can point at the recording it was cut from.
const sessionFor = (track, date, half) =>
  (conf.sessions ?? []).find(s => s.track === track && s.date === date && s.half === half);

let matched = 0;
const unmatched = [];

for (const talk of conf.talks) {
  const m = meta.get(talk.video_id);
  if (!m) { unmatched.push(talk); continue; }
  matched++;

  const date = weekdayToDate.get(m.weekday);
  const session = date ? sessionFor(m.track, date, m.half) : undefined;

  // Clear fields this script owns so a re-run can't leave stale values behind
  // (e.g. a speaker guessed from the video title on a talk the agenda now
  // reports as a panel).
  for (const key of ['speaker', 'org', 'speakers', 'track', 'session_video_id']) {
    delete talk[key];
  }

  if (m.speaker) talk.speaker = m.speaker;
  if (m.org) talk.org = m.org;
  if (m.speakers?.length > 1) talk.speakers = m.speakers;
  if (m.track) talk.track = m.track;
  if (date) talk.date = date;
  if (m.session_type) talk.session_type = m.session_type;
  if (session) talk.session_video_id = session.video_id;
}

console.log(`Matched ${matched}/${conf.talks.length} talks`);
if (unmatched.length > 0) {
  console.log(`\nUnmatched (kept as-is):`);
  for (const t of unmatched) console.log(`  ${t.id}  ${t.title}`);
}

if (dryRun) {
  console.log('\n--dry-run: no changes written');
  process.exit(0);
}

writeFileSync(configPath, yaml.dump(conf, { lineWidth: 120, noRefs: true, sortKeys: false }));
console.log(`\nWrote ${configPath}`);
