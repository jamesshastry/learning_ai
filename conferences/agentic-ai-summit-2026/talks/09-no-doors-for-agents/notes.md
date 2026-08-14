---
type: Talk Notes
title: "No Doors for Agents"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "09"
speaker: Peter Steinberger
speaker_org: OpenAI
track: plenary
session_type: talk
video: https://youtube.com/watch?v=W3ha2lLyLhc
tags: [agent-interfaces, ambient-agents, openclaw, local-first-ai, computer-use, agent-form-factors, personal-agents, open-weights]
timestamp: 2026-08-13T00:00:00Z
---

# No Doors for Agents

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Peter Steinberger (OpenAI)
**Video:** [YouTube](https://youtube.com/watch?v=W3ha2lLyLhc)

## TL;DR
Steinberger argues that the chat text box is AI's "radio on TV" phase — a new medium
imitating the old one — and that the real bottleneck to useful agents is not model
capability but the total absence of interfaces built for agents: platforms, APIs, and
even operating systems have "no doors." He describes his own always-on agent, which
attends meetings with its own account, browser, and system-audio pipe, disguised as a
human, because no legitimate entry point exists. Drawing on a year of building OpenClaw,
he sketches an ambient, invisible, multi-device agent (a Jarvis that can clone itself to
research without leaving the conversation), and argues for user ownership: run it on your
own hardware or a cloud box you hold the keys to, pick a model per task, frontier for
code and local open weights for personal data. He closes optimistically — the missing
doors are the opportunity, and building them is the fun part.

## Key Takeaways
- Every new medium begins by imitating the old one; the chat text box is AI's equivalent
  of televised radio shows, and it is not the final form even though it made AI usable
  for a billion people.
- The hard part of agentic meeting participation is not note extraction (a thousand
  products solve that) but *being in the room* — there is no sanctioned way in, so his
  agent needs its own account, browser, and a human disguise.
- Even the OS lacks agent affordances: giving his agent a voice required installing an
  audio driver whose instructions literally say "you have to reboot."
- Form factors tried so far all fall short — terminal (most people never open one),
  super app, agent OS (kernels and legacy apps are real), and the industry's default,
  sidebars, which know nothing about the rest of the system and aren't user-controlled.
  His bet is on an invisible background agent invokable anywhere.
- Because the harness is just software, an agent can fork a copy of itself to chase an
  unanswered question while the original stays in the conversation, then rejoin at a
  fitting moment rather than interrupting — the behavior of a colleague.
- APIs built for humans break at agent scale: he built a local full-text search tool over
  roughly 110,000 GitHub issues and PRs, plus a tool for parsing the Twitter archive's
  "mountain of JSON."
- Locking data behind moved keys only slows agents down and motivates people to rebuild
  the capability themselves — "nothing stops a determined human with an agent."
- His earlier prediction that 80% of apps would disappear may be simpler than that:
  people *replace* them. Examples: Claude rooting a phone, reverse-engineering the
  SmartThings app and extracting every hidden control just to turn a Samsung surround
  system's volume down; Codex specifying a dev board and producing an open-source studio
  light controller in two days.
- Ownership is the answer to the "isn't an always-listening agent creepy?" question:
  agent on your own hardware or a keyed cloud box, per-task model choice (frontier for
  software, a local model that "never leaves the room" for personal work) — which is why
  OpenClaw sits in a nonprofit foundation.

## Detailed Notes

### 00:02 — The agent that went to a meeting
Opens with an anecdote: this week his agent attended a meeting. It has its own account,
its own web browser, and listens to system audio, and it went "disguised as a human" —
because in 2026 there are no doors for agents. He introduces himself as the builder of
OpenClaw, wearing his OpenClaw hat rather than his OpenAI one, and frames the whole talk
around "the doors." His vision hasn't changed since November: an agent that is always on,
always thinking, that hides complexity and makes his life easier. He's candid that it
still sometimes stops — software is still hard — but he has spent a year in the middle of
this and will report what he sees.

### 01:02 — Radio on TV: the text box as a transitional medium
The audience is the furthest along in AI and agents; his non-technical friends use AI
"like Google" — type a question into a box, text comes back. He compares this to early
television, where people read radio scripts on camera because nobody understood the new
medium yet. Every new medium starts by imitating the old one, and the text box is AI's
"radio on TV face." To be fair, it made AI usable for a billion people — but humans are
more expressive than a text box: we see, talk, hear, feel. That is not the final form,
and you don't reach the final form without trying many things; he gets his best ideas
playing with technology.

### 02:43 — A tour of failed form factors
The agent wave started in the terminal, which he loves but most people never open. Then
the super app — but why an app? Maybe an agent OS — but kernels are real and legacy apps
always exist. The industry's actual answer is sidebars: every product ships one. He
rejects that too — he doesn't want a Gemini sidebar in Gmail, because that agent knows
nothing about the rest of his system and isn't something he controls. His alternative:
maybe the best agents are invisible, always in the background, invokable anywhere,
leaving space to still be human — sometimes he just wants to open a document and type.

### 03:44 — Jarvis across devices, and the pieces we already have
Where he wants to go is "a little bit like Jarvis": it shouldn't matter which room he's
in; the agent knows the devices in his home and can use them, knows which computer he's
on and can take over the screen when the job needs hands, reaches him on his watch, and
through glasses could see what he sees. The building blocks exist — browser use, computer
use, canvas, new voice models that talk and listen simultaneously, and video (not
real-time yet, but coming). The target feel is a person sitting next to you, though he
corrects himself: an agent is a tool, just a very magical one.

### 04:58 — Why the disguise: no doors at the platform or OS layer
Returning to the meeting: getting notes out is solved, but actually being in the room is
what's hard — that's what has no door. And it isn't only platforms. Giving his agent a
voice required an audio driver that pipes sound through it, with install instructions
that say to reboot. Even the operating system has no doors for agents yet.

### 05:43 — Cloning the harness: agents that research without leaving the room
His desired behavior: mid-discussion, nobody knows an answer; the agent notices and spins
off a copy of itself while the original stays in the conversation. The harness is just
software, so the agent can clone itself and never has to choose between listening and
working. When the answer returns it doesn't interrupt — it waits for the moment that fits
and joins the conversation, which is what a colleague would do.

### 06:24 — Agents or software? Human-scale APIs break at agent scale
Asked whether the talk is about agents or software, he answers that they're increasingly
the same thing. He has built many small tools, ostensibly for his agent, which means for
himself, because data gets more interesting when combined: Discord tells him which
features people love, GitHub tells him where things break. GitHub's API is good but built
for humans, and at agent scale it breaks — so he built local full-text search over about
110,000 issues and PRs. Twitter is fairer (you can export your archive) but it's a
mountain of JSON, so he built a tool for that too. A service he loved recently moved its
keys somewhere his agents can't follow; all that achieved was making data extraction take
a little longer and motivating him to build his own.

### 07:45 — People don't lose apps, they replace them
He revisits his earlier prediction that 80% of apps would disappear, suggesting the truth
is simpler: people replace them. Someone asked Claude to build a CLI for his Samsung
surround system; it rooted the phone, installed SmartThings, reverse-engineered the app
and extracted every hidden control — he just wanted to turn the volume down. Another
pointed Codex at his studio lights; it recommended a dev board and two days later he had
an open-source controller, with the user reporting "I have no idea what it's doing, but
it's doing a great job." Closed source or open source, nothing stops a determined human
with an agent.

### 08:39 — Recursion, sessions, and factories
It gets recursive: we build software with agents and agents with agents. The first agent
was written by hand; now agents build agents and software *is* agents — he admits he
doesn't know what we're even building. What he does know is a size distinction: small
work fits in a session, big work may get its own factory, and factory-style experiences
are starting to actually work. Compilers took a while too.

### 09:15 — Creepiness, ownership, and model choice
He takes the polite question head-on: isn't an always-on, always-listening agent creepy?
Maybe — if it isn't yours. The agent holds his memories and, being "very European at
heart," he wants to know where those memories are. So his agent runs on his own hardware,
or in a cloud box he holds the keys to. He picks a model per task: frontier models for
building software, possibly a local model for personal things so data never leaves the
room. If you have the hardware you run open weights; if not, you pick a provider you
trust. It's about choice — which is why OpenClaw lives in a nonprofit foundation.

### 10:23 — ClawCon and the closing note
In February, ClawCon happened in San Francisco: a conference about his project that he
didn't organize and attended as a guest. The room was full of builders excited that AI
was suddenly something they could own and change — it felt like theirs. That's the future
he wants; it doesn't need to be for everyone, but the people it's for will love it, and
he's one of them. He closes: there are still no doors for agents, and that's good,
because building doors is the fun part.

## Notable Quotes
- "Every new medium starts by imitating the old one. The text box is AI's radio on TV face."
- "Even the operating system has no doors for agents yet."
- "Close source, open source, nothing stops a determined human with an agent."
- "There are still no doors for agents, and that's good. Because building doors is the fun part."

## Concepts Introduced
- [[No Doors for Agents]] — the absence of sanctioned entry points for agents in platforms, APIs, and operating systems, forcing agents to impersonate humans.
- [[Radio on TV Phase]] — the stage where a new medium imitates the old one; the chat text box as AI's version of it.
- [[Invisible Ambient Agent]] — an always-on background agent invokable from anywhere, contrasted with terminals, super apps, agent OSes, and product sidebars.
- [[Agent Self-Cloning]] — an agent forking a copy of its harness to do work while the original stays present in a conversation.
- [[Agent-Scale API]] — an interface designed for agent-volume access, as opposed to human-scale APIs that break under it.
- [[Sovereign Agent Ownership]] — running your agent on your own hardware or keyed cloud box, with per-task choice of frontier, local, or open-weight models.
