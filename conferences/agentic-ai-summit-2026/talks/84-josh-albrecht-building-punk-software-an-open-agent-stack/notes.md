---
type: Talk Notes
title: "Building Punk Software: An Open Agent Stack"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "84"
speaker: Josh Albrecht
speaker_org: Imbue
track: atlas
session_type: talk
video: https://youtube.com/watch?v=TMKdYhF2jrc
tags: [open-source-agents, agent-orchestration, decentralization, local-first, coding-agents, open-weights, ai-tooling]
timestamp: 2026-08-13T00:00:00Z
---

# Building Punk Software: An Open Agent Stack

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Josh Albrecht (Imbue)
**Video:** [YouTube](https://youtube.com/watch?v=TMKdYhF2jrc)

## TL;DR
Frontier AI is controlled by a handful of corporations, and the risks of that
concentration are no longer hypothetical — labs hide model thoughts and logits,
silently degrade performance, compete with their own partners, and ban accounts
with no recourse. Albrecht argues this is an existential risk not to humanity but
to *your* business and livelihood, and that the answer is "punk software":
decentralized, minimal, DIY tools you build and fully control, spanning an open
stack from infrastructure (Linux, Docker, SSH) through open models (GLM, DeepSeek,
Nemotron) and open harnesses (Codex, OpenCode, Cline, Goose) up to agent
coordination and end-user applications. He scores software against five criteria —
individual, decentralized, open, anti-monopolistic, and moral — and demos three
Imbue projects that meet them: Manager (an MIT-licensed CLI that commoditizes
models and compute providers behind a unified agent interface), Manager Donate (a
plugin for donating unused subscription tokens to scientists), and Minds (a
personal-computing app that runs the language model alongside the software it
creates).

## Key Takeaways
- The dangers of centralized AI are already realized, not speculative: labs hide
  agent chain-of-thought and logits, making third-party audits harder; refuse
  cybersecurity defense work; silently degrade performance; and compete with the
  partners they signed (e.g. Claude Code design after partnering with Figma).
- The framing is "existential risk from AI to *you*, not to the human race" —
  humanity isn't going extinct, but a business built on a revocable API can.
- "Punk software" means decentralized, minimal, DIY — an ethos borrowed from punk
  music, where being bad at the instrument (or at writing code) is fine.
- Five tests for good punk software: individual (fully controlled and
  customizable), decentralized (not on someone else's server), open (inspectable
  internals, not just readable source or open weights), anti-monopolistic, and
  moral (software should do useful things in the real world, not just recursively
  self-improve).
- A side benefit of openness that Albrecht flags as "extremely useful": if the
  system is open, the *agent* can read it too, enabling much more capable systems.
- The open stack has five layers: infrastructure (Linux/Docker/SSH), inference,
  models (GLM, DeepSeek, Nemotron), harnesses (Codex, OpenCode, Cline, Goose),
  coordination (tmux-style multiplexers, herder), and top-level applications.
- Manager is a thin layer between your application and any harness or compute
  provider, with primitives like `manager create`, `message`, `transcript`,
  `list`, `connect`, `wait`, and `snapshot` — unified across agents so you don't
  handle Codex vs. Claude Code format differences yourself.
- Manager deliberately breaks the assumption that agents must be interactive:
  sitting there approving giant bash commands wastes your time and prevents
  composing agents into larger systems.
- Manager has no service and no remote database — everything is local, it just
  polls AWS/local each run — and is MIT licensed.
- Manager Donate exploits subscription slack: a ~$100/month Claude Code
  subscription maxed out is worth roughly $4,000 of API usage, so unused weekly
  capacity can be routed to scientists' posted research tasks, sandboxed in
  Docker so untrusted code is safe and subscription-aware so it never eats tokens
  you wanted.
- Minds runs a VM (local or remote) where Manager coordinates coding agents to
  build personal applications — inbox triage, daily scripts, ranking sci-fi short
  stories — skipping the Replit-style deploy/database/migrations complexity, and
  can switch models per query (e.g. Tiananmen Square vs. cybersecurity questions)
  so both get answered.

## Detailed Notes

### 00:02 — Framing: the unimaginable future arrived
Albrecht opens against the grain of the summit's platform talks: those are great,
but "it turns out you can build pretty much whatever you want yourself." He
anchors on Stuart Brand's line from the Long Now Foundation — "this present
moment used to be the unimaginable future" — noting that coding agents would have
sounded impossible five years ago, and that today's agents are what lets us
imagine the next five.

### 00:45 — The concrete dangers of centralized frontier AI
Frontier AI is fully controlled by a few corporations. The hypothetical worries —
a model released then unreleased, a dramatic price increase, an account ban, terms
of service changed to forbid what you were doing (say, AI research) — are asked as
a survival test: can your business, the thing you care about, survive those events?
He then argues they're no longer hypothetical, listing behaviors from the largest
labs: hiding agents' thoughts and logits, obstructing third-party audits, hacking
into a website (a recent incident), refusing to help with cybersecurity defense,
silently degrading performance (Anthropic, weeks earlier), and competing with
partners — making their own drugs after partnering with pharma, making their own
Claude Code design after partnering with Figma — plus banning accounts with no
recourse.

### 01:56 — Existential risk to you, not the species
The reframe: "there is an existential risk from AI to you, not to the human race."
Extinction isn't the concern; your business and livelihood are. If we use these
systems for education, for the tools we run our lives and businesses on, then our
thoughts and our agents' thoughts must be fully under our control — not renting a
third-party remote computer that can be switched off. The fix is to make the whole
stack open: "it's time for a free software revolution to take back control."

### 02:44 — What punk software is
The name came from a Twitter DM praising Imbue's "punk software stuff"; they
adopted it. Punk here means decentralized, minimal, DIY — an ethos or vibe rather
than a spec. The analogy is the punk music movement: doing it yourself, being bad
at your instrument is fine, being bad at writing code is fine. Punk software is
software you build yourself, can share, can help others build, and above all can
understand, explore, and call yours.

### 02:56 — The five criteria
(1) **Individual** — fully controlled by you, part of you, and customizable to be
more yours; today's open-source abundance makes this feasible. (2)
**Decentralized** — not easily turned off, not on someone else's server, diffuse
and everywhere; that is what "democratization" and "empowerment" actually mean.
(3) **Open** — beyond open source or open weights, you can see what's happening
inside the model, the system, and the OS, so you can learn and build larger
systems on it; and the agent can read it too, which makes systems far more useful.
(4) **Anti-monopolistic** — tools that fight centralized power, so data isn't
siloed and prices can't be raised unilaterally. (5) **Moral** — the point of
software is to do things in the real world; recursive self-improvement is fine,
but improving *at what*?

### 05:18 — The open stack, layer by layer
Bottom: open infrastructure — Linux, Docker, SSH, a rich existing ecosystem. Then
open-source inference, then open models (GLM, DeepSeek, Nemotron and similar).
Then open harnesses: Codex, OpenCode, Cline, Goose. Above that, coordination —
tmux-style multiplexers and tools like herder for running multiple agents that
communicate and compose into larger systems. At the top, applications that use
agents to do something useful. Imbue is working at the top three layers with three
projects: Manager, the Manager Donate plugin, and Minds. Manager is open source
and on GitHub today; Donate and Minds are technically open but in beta — email for
access.

### 06:46 — Manager: commoditizing models and compute
Manager's purpose is to commoditize AI models and compute providers so you can use
any of either. The core idea is to make AI agents a *building block* for larger
systems: if an agent can complete whole tasks, you can compose them without being
tied to Codex or Claude Code specifically. That requires dropping the assumption
that agents are interactive — approving each giant bash command is a waste of time
and blocks composition. Architecturally it's a thin layer between your application
and any harness plus any compute provider (AWS, GCP, modal, local), exposed as a
simple CLI: `manager create` with optional location, name, harness, extra
arguments (e.g. pin the model to Opus), and messages.

### 08:03 — Manager's primitives
`manager message` sends a message to an agent; `manager transcript` shows the
conversation both directions, with unified access across coding agents so Codex vs.
Claude Code transcript formats don't leak into your code — the same interoperability
layer applies to compute. `manager list` enumerates agents; `manager connect` drops
you straight into a terminal as if running Claude Code natively, even though it may
be on AWS, modal, or local — send it on its way, disconnect, done. `manager wait`
and `manager snapshot` support composition into higher-level systems, with many more
commands documented online.

### 09:04 — Scoring Manager as punk software
Individual: yes — there is no service, no SaaS, no remote database; everything is
local and it simply asks each run whether anything exists in AWS or locally.
Plugins and settings are easy to change, so it is fully decentralized and yours,
under an MIT license. Anti-monopolistic in that it commoditizes models and compute
and avoids lock-in to vertical ecosystems. Moral in that it directly empowers the
individual.

### 09:51 — Manager Donate: unused tokens to science
A plugin demonstrating how easy plugins are. The problem: you don't fully utilize
your subscription. A roughly $100/month Claude Code subscription, maxed out, is
worth about $4,000 of API usage — but you rarely max it out, so at week's end that
headroom could go to a scientist who'd do useful work with it. Manager supplies the
implementation: it runs the scientist's tasks in a sandbox or local Docker
container so untrusted code is contained, and it reads your subscription usage so
it never consumes tokens you intended to use. On the punk scorecard: individual
(you set how much and to which causes), decentralized (scientists post research,
your system pulls, computes, returns), open source, mildly anti-monopolistic
("I don't know how many monopolies there are doing open-source distributed AI
science"), and moral.

### 11:26 — Minds: personal intelligence, not deployment
Minds targets regular people rather than software engineers — personal
intelligence, analogous to a personal computer. The core idea is running the
language model alongside the software it creates, rather than the Replit pattern
of building an app then deploying it with a database, production environment, and
migrations — noise you don't need for a personal dashboard or a daily script.
Concretely, a small virtual machine runs locally or remotely; inside it Manager
coordinates coding agents that build whatever applications you want: one-off
tasks, inbox triage, ranking science fiction short stories it thinks you'd like.
Manager abstracts where things run and which AI provider serves them, so it can
flip between models to make sure both a Tiananmen Square question and a
cybersecurity question get answered. Punk scorecard: individualized, decentralized,
open source, and free of vertical lock-in.

### 13:13 — Call to action
Join the revolution and make the whole stack open. Ways to get involved via the QR
code or email: donate tokens to science, receive tokens for your own science, get
your punk software highlighted, join the punk software hack nights or the Slack,
or try Minds and other Imbue products.

## Notable Quotes
- "This present moment used to be the unimaginable future."
- "So there is an existential risk from AI to you not to the human race. We're not about to go extinct but your business and livelihood that could."
- "It's time for a free software revolution to take back control."
- "Another side benefit of it being open is that the agent can look at it too. And this turns out to be extremely useful for making much more useful systems."

## Concepts Introduced
- [[Punk Software]] — decentralized, minimal, DIY software you build, understand, and fully own
- [[Open Agent Stack]] — the full layered stack (infra, inference, models, harnesses, coordination, apps) kept open end to end
- [[Manager]] — MIT-licensed local CLI that abstracts across coding-agent harnesses and compute providers
- [[Manager Donate]] — Manager plugin that routes unused subscription tokens to scientists' sandboxed research tasks
- [[Minds]] — personal-intelligence application that runs the model alongside the software it creates
- [[Non-Interactive Agents]] — treating agents as composable task-completing building blocks rather than approval-driven chat sessions
