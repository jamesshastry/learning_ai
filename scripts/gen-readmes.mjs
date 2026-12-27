#!/usr/bin/env node
// Make a README.md for each course and conference folder.
// GitHub shows a folder's README.md under its file list, so each folder
// gets clickable links: course site, YouTube playlist, and for each
// lecture or talk its notes, transcript, video, and slides.
// Also makes courses/README.md and conferences/README.md as index pages.
//
// The files are made from course.yaml / conference.yaml and the folders
// on disk. Run it again after you add or refresh lectures:
//   node scripts/gen-readmes.mjs

import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const NOTE = '<!-- Made by scripts/gen-readmes.mjs. Do not edit by hand; run the script again. -->';

const KINDS = [
  { dir: 'courses', config: 'course.yaml', items: 'lectures', itemWord: 'Lecture', groupWord: 'Courses' },
  { dir: 'conferences', config: 'conference.yaml', items: 'talks', itemWord: 'Talk', groupWord: 'Conferences' },
];

const cell = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
// Folder names can have spaces or odd marks, so encode each path part.
const rel = (...parts) => parts.map(encodeURIComponent).join('/');
const isUrl = v => typeof v === 'string' && /^https?:\/\//.test(v);

// Turn a slide link into a short label, so the table stays narrow.
function slideLabel(url) {
  if (url.includes('drive.google.com') || url.includes('docs.google.com')) return 'Google Drive';
  if (/\.pdf($|\?)/i.test(url)) return 'PDF';
  return 'Slides';
}

// The "playlist" field is not always a YouTube playlist. Some courses
// point to a YouTube channel or to a page on the course site instead.
function playlistLabel(url) {
  if (/youtube\.com\/(playlist|watch)\?.*list=/.test(url)) return 'YouTube playlist';
  if (/youtube\.com\/(@|channel\/|c\/)/.test(url)) return 'YouTube channel';
  return 'Lecture videos';
}

function linkLine(cfg, isConf = false) {
  const links = [];
  if (isUrl(cfg.website)) links.push(`[${isConf ? 'Website' : 'Course website'}](${cfg.website})`);
  // Skip the playlist link if it is the same page as the website.
  if (isUrl(cfg.playlist) && cfg.playlist !== cfg.website) links.push(`[${playlistLabel(cfg.playlist)}](${cfg.playlist})`);
  if (isUrl(cfg.materials_url)) links.push(`[Course materials](${cfg.materials_url})`);
  if (isUrl(cfg.github)) links.push(`[GitHub](${cfg.github})`);
  if (isUrl(cfg.schedule)) links.push(`[Schedule](${cfg.schedule})`);
  return links;
}

function buildFolderReadme(kind, name, cfg) {
  const itemsDir = join(root, kind.dir, name, kind.items);
  const dirs = existsSync(itemsDir)
    ? readdirSync(itemsDir).filter(d => !d.startsWith('.') && statSync(join(itemsDir, d)).isDirectory())
    : [];
  // Same rule the site uses: the folder name starts with the item id.
  // If two folders match, pick the one that has notes.
  const findDir = id => {
    const matches = dirs.filter(d => d === id || d.split('-')[0] === id);
    return matches.find(d => existsSync(join(itemsDir, d, 'notes.md'))) ?? matches[0];
  };

  const items = cfg[kind.items] ?? [];
  const isConf = kind.dir === 'conferences';
  let done = 0;

  const rows = items.map(it => {
    const d = findDir(String(it.id));
    const hasNotes = d && existsSync(join(itemsDir, d, 'notes.md'));
    const hasTranscript = d && existsSync(join(itemsDir, d, 'transcript.txt'));
    if (hasNotes) done++;
    const slide = it.slide_url || it.slides_url;
    const cols = [
      cell(it.id),
      cell(it.title),
      ...(isConf ? [cell(it.speaker || it.org || '')] : []),
      hasNotes ? `[Notes](${rel(kind.items, d, 'notes.md')})` : 'Not yet',
      hasTranscript ? `[Transcript](${rel(kind.items, d, 'transcript.txt')})` : '—',
      it.video_id ? `[YouTube](https://www.youtube.com/watch?v=${it.video_id})` : '—',
      isUrl(slide) ? `[${slideLabel(slide)}](${slide})` : '—',
    ];
    return `| ${cols.join(' | ')} |`;
  });

  const head = isConf
    ? '| # | Talk | Speaker | Notes | Transcript | Video | Slides |\n|---|---|---|---|---|---|---|'
    : '| # | Lecture | Notes | Transcript | Video | Slides |\n|---|---|---|---|---|---|';

  const who = [cfg.university || cfg.organization, cfg.term || cfg.year, cfg.instructors ? [].concat(cfg.instructors).join(', ') : cfg.instructor]
    .filter(Boolean).join(' · ');
  const links = linkLine(cfg, isConf);

  const out = [
    NOTE,
    `# ${cfg.title || name}`,
    '',
    who ? `${who}\n` : null,
    links.length ? `**Links:** ${links.join(' · ')}\n` : null,
    `**Progress:** ${done} of ${items.length} ${kind.items} have notes.`,
    '',
    `Each row links to the original video or slides, so you can check the source. Notes and transcripts are in the \`${kind.items}/\` folder. The full list is in [${kind.config}](${kind.config}).`,
    '',
    head,
    ...rows,
    '',
  ].filter(x => x !== null);
  return { text: out.join('\n'), done, total: items.length };
}

for (const kind of KINDS) {
  const base = join(root, kind.dir);
  const names = readdirSync(base)
    .filter(n => !n.startsWith('.') && existsSync(join(base, n, kind.config)))
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));

  const indexRows = [];
  for (const name of names) {
    const cfg = yaml.load(readFileSync(join(base, name, kind.config), 'utf8'));
    const { text, done, total } = buildFolderReadme(kind, name, cfg);
    writeFileSync(join(base, name, 'README.md'), text);
    const links = linkLine(cfg, kind.dir === "conferences").filter(l => !l.startsWith('[Schedule')).join(' · ') || '—';
    indexRows.push(`| [${cell(cfg.title || name)}](${rel(name, 'README.md')}) | ${cell(cfg.university || cfg.organization || '')} | ${done} / ${total} | ${links} |`);
  }

  const index = [
    NOTE,
    `# ${kind.groupWord}`,
    '',
    `Click a name to see its ${kind.items}, with links to the notes and to the original videos and slides.`,
    '',
    `| Name | ${kind.dir === 'courses' ? 'School' : 'Organizer'} | Notes done | Links |`,
    '|---|---|---|---|',
    ...indexRows,
    '',
  ].join('\n');
  writeFileSync(join(base, 'README.md'), index);
  console.log(`${kind.dir}: wrote ${names.length} folder READMEs + index`);
}
