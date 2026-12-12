# learning_ai — Project Guide for Claude

Self-study tracker for AI/ML courses, books, conferences, papers, and technical
platforms. Notes are generated from source material (slides, transcripts, PDFs,
and web books) and committed as markdown.

## Repository layout
- `courses/<name>/course.yaml` — course metadata (schema_version 1)
- `courses/<name>/lectures/<id>/notes.md` — lecture notes (YAML frontmatter + TL;DR → Key Takeaways → Detailed Notes)
- `courses/<name>/lectures/<id>/concepts.yaml` — concept graph (aliases, tags, relations)
- `conferences/<name>/conference.yaml` — conference metadata (tracks, sessions, talks)
- `conferences/<name>/talks/<id>/` — same per-item layout as a course lecture
- `books/*.pdf` — source PDFs (gitignored, never committed)
- `books/summaries/<kebab-title>.md` — committed chapter-by-chapter summaries
- `platforms/<name>/*.pdf` — platform source PDFs (gitignored, never committed)
- `platforms/<name>/*.md` — curated platform overviews, summaries, and learning plans
- `platforms/<name>/extracted-text/*.txt` — searchable text extracted from the source PDFs
- `papers/`, `knowledge-graph/`, `templates/`, `scripts/`, `src/` — supporting material and tooling

## Artifact kinds

There are two video-backed artifact kinds: **courses** (`courses/`, items are
`lectures`) and **conferences** (`conferences/`, items are `talks`). They share
one pipeline. Do not hardcode `'courses'` paths or `readYaml<CourseConfig>` —
go through `src/utils/artifacts.ts`:

- `loadArtifact(root, name)` / `saveArtifact(a)` — preferred; gives you a `ref`
  with `configPath`, `itemsDir`, and user-facing `label` / `itemLabel`
- `loadAllArtifacts(root, kind?)` / `artifactNames(root)` — replaces
  `readdirSync(coursesDir)` loops
- `artifactConfigPath` / `artifactItemsDir` / `readArtifactConfigAt` /
  `writeArtifactConfigAt` — path-keyed drop-ins for existing call sites

Loaded configs are **normalized**: items are always on `.lectures`, whatever the
kind, and `TalkEntry extends LectureEntry` so conference-only fields (speaker,
org, track, session_type) ride along untouched. `saveArtifact` renames back to
`talks` on write and throws if handed a non-normalized config.

`platforms/` is a reference collection, not a video-backed artifact kind. Do
not add it to `ArtifactKind` or route it through the lecture/talk pipeline.

### Folder READMEs (links to the originals)
Each course and conference folder has a `README.md` that GitHub shows under the
file list. It links each lecture or talk to its notes, transcript, video, and
slides. `courses/README.md` and `conferences/README.md` list them all. These
files are made by a script, so do not edit them by hand. Run
`node scripts/gen-readmes.mjs` after you add, refresh, or rename lectures.
Put links in the config (`video_id`, `slide_url`, `website`, `playlist`) so the
script can find them.

### Adding a conference
1. `learn conference add <playlist-url> --name … --year …` — splits full-length
   stage recordings (kept under `sessions:` as provenance, not transcribed)
   from the individual talks, and infers speaker/session type from titles.
2. Enrich from the published agenda where one exists. For Berkeley RDI summits:
   `node scripts/scrape-rdi-agenda.mjs <name>` (add `--dry-run` first; it
   reports a match count so markup drift is visible).
3. `learn ingest <name> --auto` to process the talks.

## Book summaries

### PDF books (in `books/`)
1. PDFs live in `books/` and are gitignored via `books/*.pdf` (so `books/summaries/*.md` stays tracked).
2. Read the first 8–12 pages to extract the full Table of Contents (chapter titles + page ranges).
3. Dispatch parallel agents; give each **explicit page ranges** (~15–20 pp/chapter) to avoid timeouts.
4. Write to `books/summaries/<kebab-case-title>.md`.
5. Only ever commit summaries — verify `git diff --cached --name-only | grep -c ".pdf"` returns 0.

### HTML / web books (e.g. mlc.ai online books)
Some books are hosted as multi-page HTML sites rather than PDFs. Approach:
1. **Fetch the index/TOC page** with `WebFetch` and ask it to return every chapter
   title plus the exact relative URL/href (e.g. `chapter_*/index.html`). The per-chapter
   URLs replace page ranges as the unit of work.
2. **Dispatch parallel `general-purpose` agents**, each assigned a small batch of chapter
   URLs (2–3 dense technical chapters per agent). Each agent uses `WebFetch` per URL and
   returns markdown only (no file writes) — the orchestrator assembles the final file.
3. Give agents the **exact absolute URLs** to fetch (base URL + relative href). Bounding
   each agent to specific URLs is the HTML equivalent of explicit page ranges.
4. **Assemble** all agent outputs into one `books/summaries/<kebab-title>.md` with YAML
   frontmatter (title, author, publisher/source, year, url, tags) then per-chapter sections.
5. No PDF to gitignore — web books have no local binary, so just commit the summary.

### Summary file format (both types)
YAML frontmatter (include a `url:` to the book's official page), then a line
`**Original:** [label](url)` under the title, then per-chapter sections. Each section: `### TL;DR`,
`### Key Concepts`, `### Notable Techniques/Frameworks`, `### Key Takeaway`.

## Conventions
- Commit only generated notes/summaries and searchable text extracts, never
  copyrighted source PDFs.
- Match existing schema when adding a course or summary.
- The LLM note-generation key in `.env` may be invalid — prefer transcribe-only + self-generated notes when scripts fail.

## Writing Style
- Use plain, simple English in all text. This includes chat messages, code comments, docs, task descriptions, and every other kind of written text.
- Aim for a fifth-grade reading level.
- Use common words. Do not make up terms. Do not use analogies. Do not use a fancy word when a simple word will work.
- Use simple grammar and short sentences.
- Write for a reader who may not speak English as their first language and may have ADHD. Avoid long or dense sentences.
