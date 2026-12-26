# Learning AI: Product Brief

## Overview

Learning AI is my own product. I built it to help me study AI.

The tool turns long courses and conference talks into notes I can search, review, and connect. It also holds summaries of papers and books, plus guides for technical platforms. A public website lets anyone read the notes, search them, take a quiz, and explore how the ideas link to each other.

You can see the live site at [jamesshastry.github.io/learning_ai](https://jamesshastry.github.io/learning_ai/). The code is in the [learning_ai repository](https://github.com/jamesshastry/learning_ai), which is public and uses the MIT license. The courses, talks, papers, and books belong to their own authors. My notes link back to the original work, and I don't publish the source PDFs.

## Problem

There's more good AI material than anyone can watch or read in full. Three problems kept getting in my way.

First, lectures take a long time. Watching one again just to find a single idea is slow. Second, related ideas sit in separate places. One course may explain a method, a conference talk may show how a company uses it, and a paper may test it. Third, notes by themselves don't help me remember much. I also need a way to mark what I know, what feels shaky, and what I should study next.

A video site is good at playing video. A notes app is good at storing text. A chat tool can answer one question at a time. None of them gave me one library that grows across many sources and stays under my control.

## Solution

Learning AI gives me one library and one set of tools for it.

I add a course or conference from YouTube, or I import a transcript file. A transcript is the spoken words written down, with the time each part starts. The tool then gets the transcript, asks an AI model for clear notes, and pulls out the main concepts. A concept is one idea, stored with a short meaning, other names for it, times when it comes up, and links to related ideas.

Each lecture or talk ends up as plain files on my computer. From there I can search the whole library, ask questions about it, compare two lectures, or ask for a report on one topic across every course. I can mark what I've watched and how well I know it. The tool uses those marks to suggest reviews and build a study session that fits the time I have.

The same files also feed a knowledge graph, flashcards, and the public website. A knowledge graph is a map of ideas and the links between them, so I can see that one idea depends on another instead of reading each note alone.

## Target Users

I built this for myself, and I'm still the main user. It has one person's progress in it, and it doesn't have accounts or sharing.

The tool may also suit other people who study AI on their own and want to keep their notes as files they own. A person needs to be at ease with a command line to add new material, though. Readers who don't want any of that can still use the public site.

I don't have user numbers or adoption figures to report, so this brief doesn't claim any. The library itself is the best proof that the tool gets used.

## Product Decisions

**Files instead of a database.** The tool writes Markdown, YAML, and plain text. Markdown is simple text with marks for headings and lists, and YAML is simple text for lists of facts. This choice matters because I can read, fix, search, and back up everything without the tool. Git shows me what changed, and Obsidian and GitHub Pages can both use the same files.

**One pipeline for courses and conferences.** A course has lectures, while a conference has talks, speakers, and stages. I added conferences in August 2026, after the first version of this brief. Instead of copying every command, the code reads both kinds into one shared shape and writes each back in its own form. Search, notes, quizzes, and the graph then work on talks without extra code for each one.

**Long stage recordings don't get processed.** Conference playlists often hold a whole morning on one stage, plus the single talks cut from it. Processing both would double the work and put every idea in the graph twice. The tool keeps the long recordings as a record of where the talks came from, and it processes only the talks. Refreshing a conference checks both lists, so it can't add a long recording by mistake.

**The tool's progress isn't my progress.** A lecture can be `completed` when the tool finishes it, but that says nothing about whether I watched or understood it. Separate fields hold what I've watched, how sure I feel, and whether I want to come back. This kept the review and planning commands honest as the library grew.

**Outside services can fail, so the work resumes.** The tool saves a transcript before it asks a model for notes. If a run stops or a service refuses a request, the next run picks up from the saved text. A second method gets captions when the main transcript service fails or a video is too long, and the files record which method was used. I can choose Claude or Gemini, or save transcripts with no model at all.

**Silent gaps are worse than loud errors.** YouTube's playlist page only shows the first 100 videos. Two collections were quietly cut off at exactly 100 before I caught it. The tool now uses `yt-dlp` to get the whole list, and it warns me when it has to fall back to the capped page. A video that's gone for good gets its own `unavailable` state, so it stops looking like a failure I should retry.

**Concept matching stays careful.** The graph joins ideas only on clear name or alias matches. Short or common aliases never join two ideas, because an early version joined ideas that weren't the same. Unclear pairs go into a log for me to check. A smaller, correct graph helps me more than a big one I can't trust.

## Architecture

The tool is written in TypeScript and runs on Node.js. A command-line program called `learn` does most of the work, and the library files sit in the middle of everything.

[![Diagram of Learning AI. Sources such as YouTube, papers, and books flow into the learn command-line tool and agent workflows on my computer. The tool sends transcript text to outside transcript and AI model services, while API keys and source PDFs stay private on my computer. The tool reads and writes library files in Git, which then feed a local server and exports on one side, and GitHub Actions and the public GitHub Pages site on the other. The public site has no keys, so it can't answer AI questions.](assets/learning_ai-architecture.svg)](assets/learning_ai-architecture.svg)

[Open the diagram at full size](assets/learning_ai-architecture.svg)

For each lecture or talk, the tool checks the video length, gets a transcript, and writes it to disk. It then makes two model calls. One call writes notes for a person to read. The other asks for concepts in a fixed form, which the code can check and reuse. Splitting the calls matters, because free text that's nice to read is hard for code to trust.

Books, papers, and platform guides don't go through the video pipeline. Written guides in the repository tell AI agents how to summarize them in a set form, with clear page ranges or page links for each part. The result is still Markdown, but I shouldn't claim the command-line tool made it.

Two parts read the finished library. A small Express server runs on my computer and answers requests for search, quizzes, flashcards, and AI questions. GitHub Actions builds the public site whenever I push to the main branch. The site carries its own search index and quiz data, so reading, searching, and quizzes work with no server. Asking an AI question needs a key, so that part only works with the local server.

Keys live in a local file that Git ignores. Source PDFs stay out of Git too. GitHub can't reach either one, which is why the public site can't answer AI questions. The tool does send transcript text to the transcript service and to the model I choose, so that text isn't private from those services.

There's no monitoring service, because nothing runs all the time. Instead, an audit command checks for missing files, repeats, and videos that can't be reached. A report shows what's finished, and the graph writes its unclear matches to a log. Thirteen test files cover the pipeline, conferences, graph matching, site, and server. When I checked on 2026-12-26, all 219 tests passed.

## Design System

The website is built for long reading, not for selling anything. It uses a dark background, light text, and quiet panels. Indigo marks links and the page I'm on, cyan marks code, and green, amber, and red show progress or warnings.

A left menu holds the courses, conferences, and papers. The text column stays narrow enough to read, and a bar at the top shows where I am. Cards hold repeated items, and small labels show status, type, and topics. On a phone the menu goes away and the cards stack in one column.

The notes follow a set shape too. Each one starts with a short summary, then the main points, then the full notes. That shape lets me scan a lecture in a minute or read it closely, and I always know where to look.

## Current Capabilities

On 2026-12-26, the library held 19 courses with notes for 389 of 406 lectures, and 3 conferences with notes for 187 of 188 talks. The rest are still to come, or the source is gone. It also held 27 paper summaries, 10 book summaries, and a Databricks platform guide with searchable text from 15 source documents. The graph held 4,147 ideas and papers, joined by 13,231 links.

The tool can do this work today:

- Add courses from playlists, channels, or single videos, and add conferences with speakers, stages, and talk types. A script can fill in more detail from a Berkeley RDI agenda.
- Refresh a course or conference to find new videos, without adding long stage recordings or private placeholders.
- Import transcript files, fix a transcript by hand, redo notes with a preview of the changes, and translate notes.
- Search notes, transcripts, and concepts, ask questions at three levels, compare lectures, and write a topic report across courses.
- Track watching, confidence, bookmarks with links into the video, tags, readings, and my own annotations, which the pipeline never overwrites.
- Suggest what to study next, list what needs review, and build a session for the hours I have.
- Build the graph, export Anki flashcards and Markdown study guides, run quizzes, and set up an Obsidian vault.
- Build the public site, run the local server, and make a README for each course and conference folder. Those pages link every set of notes to its transcript, video, and slides.

One limit is worth stating plainly. Book summaries and platform guides are easy to read on GitHub, but the website and the graph don't include them yet. The site covers courses, conferences, papers, progress, and the graph.

## Roadmap

- **Bring books and platform guides into the site and graph.** The files exist, but search and the graph skip them. This is the biggest gap between the library and what the site shows.
- **Add a way to settle unclear concept matches.** The graph already logs pairs it won't join on its own. I want a command that shows me each pair and saves my choice, so later builds respect it.
- **Remember quiz results.** Quizzes don't save how I did. Saved results would let review suggestions use what I got wrong, not just how sure I said I felt. Spaced review inside the tool would come after that, since Anki already covers part of it.
- **Check the quality of notes and concepts.** The audit checks that files exist and lists match. It doesn't check whether a summary is fair to its transcript, and that's the risk that grows with the library.
- **Show the source behind a topic report.** A report across courses should make it easy to jump to the note and time that support each claim.

I've taken collaboration, accounts, and a browser extension off this list. They appeared in early plans, but I haven't built toward them, and a one-person library doesn't need them yet.

## My Role

I designed and built Learning AI on my own. The repository isn't a fork, and I'm the only commit author in its history.

That work covered the product choices, the file formats, the command-line tool, the video pipeline, the conference support, the graph, the local server, the website, the tests, and the deploy setup. I also wrote the guides that tell AI agents how to summarize books, papers, and platform documents.

AI tools did real work here, and I won't pretend otherwise. Models write the first draft of most notes and concepts. Coding agents have helped me build features and process large collections. I set the formats and the rules, I review what comes back, and I fix what turns out wrong, such as the playlist cap and the graph matches that joined too much.

## Portfolio Summary

Learning AI shows what happens when a summary isn't the end of the job. A one-off summary helps once. A library with a known shape can be searched, questioned, compared, reviewed, exported, and published, and it gets more useful as it grows.

The hard parts weren't the model calls. They were the choices around them: files I own, one pipeline for two kinds of source, progress that doesn't lie, runs that resume, and errors that speak up instead of hiding. The library now holds notes for 576 lectures and talks, and the site built from it is live.

---

Created: 2026-07-03
Last updated: 2026-12-26
