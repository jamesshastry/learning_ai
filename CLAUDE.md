# learning_ai — Project Guide for Claude

Self-study tracker for AI/ML courses and books. Notes are generated from source
material (slides, transcripts, PDFs, and web books) and committed as markdown.

## Repository layout
- `courses/<name>/course.yaml` — course metadata (schema_version 1)
- `courses/<name>/lectures/<id>/notes.md` — lecture notes (YAML frontmatter + TL;DR → Key Takeaways → Detailed Notes)
- `courses/<name>/lectures/<id>/concepts.yaml` — concept graph (aliases, tags, relations)
- `books/*.pdf` — source PDFs (gitignored, never committed)
- `books/summaries/<kebab-title>.md` — committed chapter-by-chapter summaries
- `papers/`, `knowledge-graph/`, `templates/`, `scripts/`, `src/` — supporting material and tooling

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
YAML frontmatter, then per-chapter sections. Each section: `### TL;DR`,
`### Key Concepts`, `### Notable Techniques/Frameworks`, `### Key Takeaway`.

## Conventions
- Commit only generated notes/summaries, never copyrighted source PDFs.
- Match existing schema when adding a course or summary.
- The LLM note-generation key in `.env` may be invalid — prefer transcribe-only + self-generated notes when scripts fail.
