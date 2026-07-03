# Learning AI: Product Brief

## Overview

Learning AI is a personal learning acceleration system for people studying large volumes of AI material across courses, papers, and lectures. It turns long-form technical content into searchable notes, structured concepts, a browsable knowledge graph, quizzes, exports, and a static website.

The product started as a command-line workflow for processing AI lectures, then expanded into a full study system: ingestion, synthesis, active recall, progress tracking, review planning, and a publishable web interface.

Live site: https://jamesshastry.github.io/learning_ai/

Repository: https://github.com/jamesshastry/learning_ai

## Problem

AI learning content is abundant, but difficult to operationalize. A motivated learner can quickly accumulate hundreds of hours of lectures, papers, and course resources, yet still struggle with three practical bottlenecks:

- Volume: watching every lecture end to end is slow, and re-watching to find one idea is inefficient.
- Fragmentation: related concepts are spread across universities, speakers, papers, and formats.
- Retention: passive notes do not help enough with recall, review prioritization, or long-term comprehension.

Generic note tools solve storage, not synthesis. Video platforms solve playback, not learning state. LLM chat solves one-off questions, but usually lacks a durable, structured corpus across many courses.

## Solution

Learning AI provides a local-first pipeline and study workspace for AI education:

- Ingest lectures from YouTube playlists, channels, single videos, or external transcript files.
- Transcribe, normalize, summarize, and extract concepts from each lecture.
- Store every lecture as durable local files: transcript, notes, concepts, annotations, and learner state.
- Build an Obsidian-compatible knowledge graph and an interactive D3 visualization.
- Search, ask questions, compare lectures, generate quizzes, export study guides, and publish a static site.

The product treats learning as a system rather than a one-time summarization task. Pipeline state and learner state are separate, so a lecture can be "processed" by the tool without being "understood" by the learner.

## Target Users

Primary users:

- AI learners managing multiple online courses at once.
- Engineers and product builders building a structured AI knowledge base.
- Self-directed students who want an owned, local archive rather than a SaaS-only workspace.

Secondary users:

- Study groups sharing generated guides, concept maps, and Anki decks.
- Portfolio reviewers who want evidence of AI product thinking, full-stack execution, and applied learning infrastructure.
- Researchers or operators tracking a topic across lectures, papers, and talks.

## Product Decisions

### Local-first content model

The system writes markdown, YAML, and text files instead of hiding data in an application database. This makes the corpus portable, diffable, scriptable, and compatible with Obsidian, GitHub Pages, and static hosting.

### CLI before app UI

The CLI was the fastest way to validate the core workflow: add content, process it, inspect output, and iterate. The static site came later as a consumption layer after the underlying data model was useful.

### Separate tool state from learner state

Pipeline fields such as `pending`, `transcribing`, `analyzing`, and `completed` describe what the system has done. Learner fields such as `watched`, `confidence`, `revisit`, and `personal_notes` describe the human learning journey. This separation keeps automation from being confused with comprehension.

### Structured concepts, not just summaries

Each lecture produces `concepts.yaml` in addition to `notes.md`. Concepts include aliases, definitions, tags, timestamps, and typed relations such as `related_to`, `enables`, `part_of`, `contrasts_with`, and `prerequisite_for`. This powers graph building, search, Anki export, and cross-course synthesis.

### Cost-aware model strategy

The system supports Gemini, Claude, and transcribe-only mode. Gemini can be used for bulk processing, while Claude can be reserved for deeper Q&A or reprocessing important lectures. Transcripts are saved before LLM analysis, so interrupted runs can resume without repeating expensive or slow work.

### Graceful fallback over perfect dependency

Primary transcription uses usetranscribe.io. If a video is too long or transcription fails, the pipeline can fall back to `yt-dlp` auto-captions. The transcript source is preserved so quality is visible downstream.

## Architecture

Learning AI is a TypeScript Node.js project built around a file-based learning corpus.

Core stack:

- TypeScript with ES modules
- Commander.js CLI
- Gemini and Claude SDK integrations
- Express for local interactive APIs
- D3.js for graph visualization
- GitHub Pages for static publishing
- Markdown, YAML, and plain text as the persistence layer

### Processing Pipeline

Per lecture, the pipeline follows this flow:

1. Resolve source metadata from a playlist, channel, video URL, or transcript import.
2. Detect video duration and decide whether primary transcription is viable.
3. Transcribe or import transcript content.
4. Normalize transcript into timestamped plain text.
5. Generate structured lecture notes with an LLM.
6. Extract structured concepts and relationships.
7. Write transcript, notes, concepts, and course state to disk.

### Data Model

Each course has a `course.yaml` file containing metadata, lecture list, pipeline status, and learner state. Each lecture directory can contain:

- `transcript.txt`
- `notes.md`
- `concepts.yaml`
- `annotations.md`

Global outputs include:

- `knowledge-graph/concepts/*.md`
- `knowledge-graph/index.html`
- `site/`
- `exports/`
- `courses/synthesis/`

### Interaction Layers

The product exposes multiple layers over the same corpus:

- CLI commands for ingestion, processing, search, review, export, quiz, and planning.
- Static HTML site for browsing notes, papers, visualizations, progress, and resources.
- Local Express server for interactive search, quiz, and AI-powered question answering.
- Obsidian-compatible concept files for users who prefer a personal knowledge management workflow.

## Design System

The generated site uses a restrained dark interface optimized for dense technical reading rather than marketing. The goal is to make lecture notes, concepts, and study state scannable for repeated use.

Design principles:

- Quiet, work-focused interface for long reading sessions.
- Left navigation for course and resource hierarchy.
- Sticky top bar for location and refresh controls.
- Compact cards for repeated items such as courses, lectures, resources, and quiz prompts.
- Badges and tags for status, content type, confidence, and topics.
- Monospace treatment for code, concepts, and structured content.
- Responsive single-column behavior on mobile.

Visual language:

- Background: near-black application shell.
- Surfaces: layered dark panels with subtle borders.
- Accent: indigo for primary navigation and selected state.
- Secondary accent: cyan for code and technical affordances.
- Semantic colors: green for progress/confidence, amber for caution, red for low confidence or errors.

## Current Capabilities

As of the current repo state, the system includes:

- 35 CLI commands across ingestion, study, discovery, review, export, and site generation.
- 9 course configurations.
- 113 generated lecture note sets.
- 585 concept files in the knowledge graph.
- Multi-source ingestion: playlists, channels, single videos, and transcript imports.
- Multi-provider LLM support with Claude, Gemini, and transcribe-only mode.
- Resume-friendly processing with transcript persistence before LLM analysis.
- Full-text search across notes, transcripts, and concepts.
- Lecture-level, course-level, and cross-course question answering.
- Cross-course topic synthesis command.
- Lecture comparison command.
- Progress tracking with watched state, confidence, revisit flags, and personal notes.
- Review and next-lecture workflows.
- Study session planning.
- Bookmarking, manual tagging, and reading/resource metadata.
- Transcript correction and reprocessing workflows.
- Translation for notes or transcripts.
- Markdown and Anki export.
- Interactive quiz mode.
- Obsidian vault setup.
- Static site generation and local server for interactive features.
- Interactive knowledge graph with D3 visualization.

## Roadmap

Near-term improvements:

- Add spaced repetition scheduling beyond simple Anki export.
- Improve concept deduplication with stronger semantic matching and review tools.
- Add richer topic coverage scoring for better learning-path recommendations.
- Expand non-video ingestion for PDFs, slides, notebooks, and web articles.
- Improve static-site interactivity without requiring the local server for more workflows.

Medium-term improvements:

- Add collaboration features for shared course libraries or study groups.
- Build a review dashboard that combines confidence, recency, quiz performance, and prerequisite gaps.
- Add richer provenance views showing which notes, timestamps, and concepts support each synthesized claim.
- Support incremental site and graph rebuilds for large corpora.
- Add lightweight evaluation of note quality, transcript quality, and concept extraction quality.

Long-term possibilities:

- Personalized curriculum generation across courses, papers, and prerequisites.
- Browser extension for capturing lecture moments, papers, and resources while studying.
- Hosted read-only portfolio mode for sharing selected courses, concepts, and synthesis documents.
- Multi-user knowledge graph with permissioned annotations.

## My Role

I designed and built Learning AI end to end as a solo product and engineering project.

Responsibilities included:

- Product strategy: identified the learning bottlenecks, defined the target workflow, and prioritized the roadmap from ingestion to retention.
- System design: created the file-based content model, course/lecture schema, pipeline stages, and separation between processing state and learner state.
- AI workflow design: implemented model-provider selection, prompt flows, concept extraction, synthesis, Q&A, translation, and reprocessing.
- Backend and CLI engineering: built the TypeScript CLI, ingestion pipeline, graph builder, export commands, server APIs, and recovery behavior.
- Frontend engineering: generated the static site, responsive layout, interactive toolbar, quiz/search surfaces, and D3 knowledge graph.
- UX and information architecture: designed the study workflow, navigation model, progress tracking, confidence states, review commands, and portfolio-friendly outputs.
- Quality and maintainability: added tests, type checking, structured data formats, and documentation to keep the project extensible.

## Portfolio Framing

Learning AI demonstrates applied AI product work across the full stack: LLM orchestration, data modeling, resilient pipelines, local-first architecture, information retrieval, knowledge graph generation, static publishing, and learning-focused UX.

The core product insight is that AI summarization becomes much more valuable when it is embedded in a durable learning system. The output is not just a summary of one video; it is a growing corpus that can be searched, questioned, compared, synthesized, reviewed, exported, and published.
