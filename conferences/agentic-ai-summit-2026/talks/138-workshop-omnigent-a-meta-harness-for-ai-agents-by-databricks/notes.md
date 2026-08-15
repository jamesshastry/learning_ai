---
type: Talk Notes
title: "Workshop: Omnigent - A Meta Harness for AI Agents"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "138"
speaker: Arvin, Dhruv
speaker_org: Databricks
session_type: workshop
video: https://youtube.com/watch?v=9BVwdHAqvXg
tags: [meta-harness, agent-orchestration, multi-agent, agent-governance, sandboxing, cost-control, open-source, developer-tools]
timestamp: 2026-08-13T00:00:00Z
---

# Workshop: Omnigent - A Meta Harness for AI Agents

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Arvin, Dhruv (Databricks)
**Video:** [YouTube](https://youtube.com/watch?v=9BVwdHAqvXg)

## TL;DR
Two Databricks engineers present Omnigent, an open-source "meta harness" — a layer that sits above coding harnesses like Claude Code, Codex, Cursor, and OpenCode. Their premise is that adopting agents is easy but operating them is not: the harness space is crowded and fragmented, each harness locks in its own agents/skills/tools/policies, sessions are trapped on a personal laptop, and enterprises have no way to govern spend or tool access. Omnigent splits the world into a *server* (sessions, policies, MCP servers, skills, custom agents) and a *runner* (laptop, dev box, Kubernetes pod, or cloud sandbox) connected by one API that every surface — terminal, web UI, native desktop app — speaks, which buys composition across harnesses, real-time session sharing/collaboration, and session-wide policy enforcement for cost and security. The live demo shows Poly (a multi-agent orchestrator fanning GitHub issues out to Claude Code, Codex, Cursor, and OpenCode in parallel), a shared session where a teammate comments on artifacts and hits "address all", smart routing that picks GPT-5 Nano for a trivial question and Opus for a codebase-explanation task, and a $0.10 session budget policy denying further work. Seven weeks after open sourcing, the project reports ~8,000 stars, 3,000 merged PRs, and 360+ community contributors.

## Key Takeaways
- The core thesis: "adopting agents is pretty easy, but operating them is not." Databricks hit this with over 3,000 engineers using different AI tools and no unified ecosystem.
- Five named problems with the status quo: the harness space is *crowded* (new harnesses weekly), *fragmented* (switching means rewriting agents, skills, tools, policies), *personal* (agents and memory live on one laptop, nobody else can see or steer sessions), hard to *govern* (no enterprise spend caps or tool-access rules), and *tethered* (close the laptop and work stops).
- The architecture is deliberately two-part: a server holding session history, policies, MCP servers, skills, and custom agents; and a runner (laptop, dev box, Kubernetes pod, cloud sandbox) where the agent actually executes. One common API is spoken by the terminal, web UI, and native desktop app.
- Because the server sits in the middle, a session is not trapped in one terminal on one machine — close the laptop, pick the session back up from your phone.
- Omnigent speaks to over a dozen harnesses out of the box with no migration: it picks up your existing subscriptions, MCP servers, and skills. A harness plug-in SDK lets third parties integrate without touching core Omnigent — Atlassian integrated their own harness, Robo, that way.
- Custom agents are plain YAML (system prompt, model, tools) and can take *other agents as tools*, including agents built on different harnesses. Poly, a shipped example, is a multi-agent coding orchestrator that fans tasks out across harnesses in parallel; Debbie runs the same prompt across multiple harnesses so you can compare outputs.
- Policies see the whole session — the data that came in plus the action requested — rather than judging one command in isolation. Enforcement is allow / deny / ask-for-human-approval, policies are written in Python, and Red Hat engineers wrote policies that detect agents stuck in loops and stop them.
- Cost control uses the same machinery: budget policies give soft checkpoints (at $20 of a $100 limit, prompt to continue) and can act as a *downgrade gate* to cheaper open-source models rather than a hard stop; there are per-session and per-user daily caps enforceable server-wide.
- Smart routing ("auto") uses a lightweight classifier to pick harness and model per task — in the demo it chose GPT-5 Nano for "what is the capital of France" and Opus for "explain this complete codebase and give me a diagram."
- Sandboxing is layered: cloud sandbox providers (Modal, Daytona, E2B, plain Kubernetes, and a Databricks sandbox running in your workspace) plus Omnibox, a built-in OS-level sandbox native to Linux, macOS, and Windows, with credentials injected at a proxy so agents never see raw secrets.
- Q&A clarifications: all model inference runs on your own machine, not the server — the server only orchestrates hosts over a websocket connection; compaction is left entirely to the underlying harness, but the server stores conversations and rehydrates a dead session from its database.
- Adoption and community numbers: thousands of sessions per day at Databricks; ~8,000 GitHub stars, 3,000 merged PRs, and 360+ community members with a merged PR at week seven post-open-source, with roadmap discussions, PR reviews, and design docs all public.

## Detailed Notes

### 00:02 — Framing the workshop
Arvin opens with Dhruv beside him; both work on Omnigent at Databricks. Attendees are pointed at omnigent.ai to download and install via quick start and follow along live. The format is a demo-driven workshop rather than a lecture.

### 00:43 — Why one harness isn't enough
Starting from a Claude Code screenshot everyone recognizes, Arvin grants that it is an amazing harness shipping features weekly, then makes the pivot: it is not the only harness, harnesses are easy to build, and lots of people have built them. A show of hands covers Claude Code, Codex, Kiro, and Pi.

### 01:30 — The five operating problems
Databricks saw the pain firsthand with 3,000+ engineers on different AI tools. Arvin enumerates: the space is **crowded** (infinite harness × model combinations, new entrants weekly); **fragmented** (each harness locks you into its own format, so switching means rewriting custom agents, skills, tools, policies, and configuration); **personal** (agents and memory live on your laptop; nobody can see, steer, or contribute to your sessions); hard to **govern** (local policies exist, but enterprise spend caps and tool-access rules are very hard); and **tethered** (walking between meeting rooms with the laptop half open, finger wedged in, so Claude Code keeps running). The three needs distilled from this: compose agents across harnesses for the same task, collaborate across humans and agents, and control cost and security. Concrete symptoms at Databricks included sending CLAUDE.md files over Slack, committing pseudo-code to private work trees just to share sessions, and reconfiguring every MCP server when moving to Codex. The conclusion: a new open layer above the harness level — a *meta harness*.

### 04:45 — Server / runner architecture
Dhruv takes over on the "what". The model has two halves. The **server** holds sessions, session history, policies, MCP servers, skills, and custom agents in one place. The **runner** is where the agent does its work: a laptop, dev box, Kubernetes pod, or cloud sandbox. Between them is one common API that the terminal, web UI, and native desktop app all speak. The consequence is that a session is no longer trapped in one terminal on one machine — close the laptop, resume from your phone. Three properties fall out of this single architectural choice: composition (every harness plugs into the same layer, so you can combine agents across harnesses and models or switch harnesses mid-project without rewriting), collaboration (server-side sessions are shareable, so a teammate can watch, steer, or comment on the files and artifacts), and control (the server sees every prompt, tool call, and file touched, enabling genuinely smart cost and security policies plus a strong OS sandbox).

### 06:31 — Harness support and extensibility
Out of the box Omnigent speaks over a dozen harnesses including Claude Code and Codex. Three things matter: no migration (it picks up existing subscriptions, MCP servers, and skills already on your machine); cross-harness orchestration (if Claude Code has a capability Codex lacks, you request it from the same session — have one model implement and another review); and extensibility via a harness plug-in SDK, so an integration ships without touching the core package. Atlassian built a custom harness called Robo and integrated it without any Omnigent changes.

### 07:37 — Custom agents as YAML
An agent in Omnigent is just a YAML file: system prompt, model, tools. The interesting part is that other agents can be listed as tools, and those agents can be built on different harnesses. Shipped examples include **Poly**, a multi-agent coding orchestrator that fans tasks out across Claude Code, Codex, Cursor, and more in parallel to implement and review code. Because agents are plain YAML they are portable — shareable with a team or publishable server-wide — and the same policies and sandboxing apply to them.

### 08:29 — Session-aware policies
Most tools evaluate one action in isolation: is this command allowed, yes or no. Omnigent policies see the whole session — the data that came in and the action requested, together. Enforcement is granular: allow, deny, or ask for human approval. A library of built-in policies ships, and policies are defined in Python so they are easy to extend. Red Hat engineers wrote policies that identify agents stuck in loops and stop them.

### 09:10 — Budgets and smart routing
The same machinery that watches security watches cost. **Budgets** provide soft checkpoints inside a session, where you otherwise have no sense of spend: with a $100 limit, at $20 it prompts whether to keep going. Crucially it need not be a hard limit — it can be configured as a downgrade gate that shifts from frontier models to cheaper, smaller, open-source ones. Per-session and per-user daily caps can be enforced server-wide. **Smart routing** addresses the habit of reaching for the biggest model at the highest effort for the smallest task: an "auto" option runs a lightweight classifier over the task and picks the harness and model — frontier for a big design task, fast and cheap for a small fix or easy question.

### 10:33 — Collaboration
Dhruv's most-used feature. Any session can be shared read-only or in full edit mode so someone can co-drive. The recurring pattern resembles on-call: someone spends an hour building context with an agent, hits a blocker, and needs a teammate — instead of pasting history or a final Claude response into Slack, you pull the teammate into the session with all context in place. Artifacts can be commented on Google-Docs style — code, markdown, HTML, PDFs — and an "address all" button injects the accumulated comments into a prompt for the agent.

### 11:32 — Sandboxes and Omnibox
Everything runs wherever you want. Cloud sandbox providers are reached through one interface: Modal, Daytona, E2B, plain Kubernetes, and a Databricks sandbox that runs the agent inside your Databricks workspace. Cloud sandboxes are what deliver the always-on story. Providers are plugins too, so an existing dev box setup can be brought in without PR review from the Omnigent team. For defense in depth, **Omnibox** is a built-in OS sandbox containing the agent at OS level, native to Linux, macOS, and Windows, with credentials injected at a proxy so agents never see real credentials or raw secrets — and it applies inside cloud sandboxes as well, keeping blast radius small.

### 13:21 — Live demo: omni claude and the shared UI
The demo repo is a note-taking app Claude built in 30 minutes, with filed GitHub issues (dark mode, put important notes on top). Where you would previously run `claude`, you now run `omni claude`: this starts a runner (the laptop), connects it to the configured server, and opens the familiar Claude terminal. The one addition is a URL that opens the Omnigent UI (desktop app or web). The UI offers a host picker (laptop or any sandbox), a working directory and work tree selection, and a harness picker covering Claude Code, OpenCode, Codex, Cursor, or custom agents. Two custom agents ship: Poly for multi-agent orchestration and **Debbie**, a "debating" agent that runs the same prompt across multiple harnesses so you can compare and pick. The same session can be driven three ways — chat UI, web terminal, or the original local terminal — all synced. `omni setup` is how harnesses get configured; the demo has Claude, Codex, Cursor, and OpenCode set up.

### 18:30 — Poly fanning out across harnesses
Arvin points Poly (with the Claude SDK as its main harness) at the repo's GitHub issues and tells it to use Claude, Codex, OpenCode, and Cursor sub-agents to solve all of them. Poly starts the sessions, monitors them, and orchestrates. Returning later, Poly has orchestrated five sub-agents: Codex on the edit-notes PR, Claude Code, Cursor on a live-search issue, and OpenCode running Kimi via OpenRouter — with each sub-agent's native terminal viewable and interactable from the UI.

### 19:14 — Embedded browser and comment-driven iteration
The dark-mode issue's output is inspected in Omnigent's embedded browser at localhost. Arvin comments directly on a UI element ("I don't like this, let's change this to a toggle") and the agent picks it up and starts working.

### 20:07 — Live session sharing
Arvin shares the session with Dhruv, granting edit and approve access. Dhruv, on a separate laptop, finds it under "shared with me", sees Arvin online in the session, browses changed files, leaves comments ("this code is sloppy"), and clicks address all — which sends a message on his behalf to Arvin's agent running live on Arvin's laptop. Back on Arvin's machine the comments appear immediately. No GitHub round trip, no Slack.

### 22:06 — Smart routing demo
Switching Poly's harness selection from Claude SDK to "auto" engages the lightweight classifier. "What is the capital of France" is classified as a simple task and routed to GPT-5 Nano; "explain this complete codebase and give me a diagram of how everything works" is classified as complex and routed to Opus. Smart routing is becoming pluggable, so external routing/gateway providers can be integrated.

### 23:47 — Policy demo
With a Claude Code agent running "explain this repo", Arvin adds a policy mid-session. The policy menu includes limiting tool calls per session, blocking specific skills, enforcing a sandbox, and denying PII. He adds a session cost budget of 10 cents; the next follow-up question is denied by the policy once the budget is hit. Policies can be set per session or server-wide.

### 26:55 — Automations
An automations panel runs scheduled tasks on any host or sandbox: give a prompt and a frequency, and either target the host online at that time or a specific host. Internal uses include a morning PR sweep that reviews all PRs and adds comments, and a company news digest.

### 27:47 — Databricks sandbox
Switching to the Databricks server, the Databricks sandbox takes a GitHub repository (pre-configured with GitHub credentials), provisions a host, and runs "explain this repo" entirely off the laptop — so you can close the laptop and continue from your phone.

### 28:51 — Community traction
Dhruv shows community Discord and internal Slack reactions: teams sharing sessions to gather whole-team feedback, and usage patterns the team hadn't anticipated. At about week seven post-open-source: roughly 8,000 stars, 3,000 merged PRs, and over 360 community members who have merged a PR. Openness is emphasized as substantive, not a marketing checkbox — roadmap discussions, PR reviews, and design docs are all public on GitHub, with dozens of community PRs merged daily and no process beyond normal review.

### 30:25 — Q&A: enterprise policy enforcement
Asked whether policies can be enforced company-wide so people can't do things unnoticed: yes, admins configure server-wide policies when setting up the server for a company or team, applied to every user and every session, and enforced on any host that connects to that server.

### 31:36 — Q&A: self-improvement and harness optimization
On extensibility and optimizing per-harness configurations, the team says they are learning from Pi, which they believe did extensibility beautifully. Harnesses, sandboxes, and smart routing should all be plug-in points; they don't claim to be at Pi's level yet but call it the gold star they're striving for.

### 32:33 — Q&A: adoption scale and architecture
Databricks has 3,000+ engineers with a wide rollout underway; usage is thousands of sessions per day, and when Omnigent goes down users ping faster than PagerDuty. On the "brains/hands separation" architecture other companies use (LLM loop on a server, terminal commands in a separate sandbox): Omnigent runs the agent on the same host/sandbox as the commands, but wraps it in Omnibox for OS-level protection, and implements policies as a tool hook on every harness, evaluated before the harness runs. No harness-level optimizations yet.

### 34:18 — Q&A: context and compaction over long runs
Asked what happens to context when agents run over a weekend: compaction is delegated natively to each harness — a Claude session compacts with Claude's algorithm, a Codex session with Codex's. In the demo the top-level orchestrator was Claude, so top-level compaction used Claude's logic; swapping Poly's main harness to Codex would compact more frequently. Omnigent deliberately has no compaction or clearing logic of its own. Separately, the server stores conversations, so a dead agent can be rehydrated from the database days later with all prior information. Pressed on context rot degrading generated code across many compactions, the answer is candid: you need a lot of confidence in the harness, and the discussion is taken offline.

### 37:22 — Q&A: data and privacy boundaries
Clarifying an important point: all model calls and inference happen on your local laptop, not on the server — credentials are configured during `omni setup`, and the server makes no LLM calls. The server is an orchestration layer that knows how to talk to each host; both laptops open a websocket to the server, which knows which pod holds which laptop's connection and dials through. It can be deployed on whatever infrastructure you choose, including multi-tenant. Policies can also restrict which models a harness is allowed to reach.

### 39:36 — Q&A: building your own custom agents
Custom agents are YAML — the same file shape as Poly. Deterministic logic is added by building tools the way you would for any agent, and Omnigent additionally exposes a REST API usable from deterministic workflows. The question of exactly how the YAML is compiled down to a running harness is deferred to the booth and to the open-source code.

## Notable Quotes
- "Adopting agents is pretty easy, but operating them is not."
- "You are always walking around meeting rooms with like your laptop half open with your finger in the middle to make sure the cloud code is still working."
- "A session is no longer trapped to one terminal on one machine. So you can close your laptop and this agent keeps working."
- "Policies in most tools look at one action in isolation... In Omni, policies see the whole session."

## Concepts Introduced
- [[Meta Harness]] — an open layer above individual coding harnesses that unifies composition, collaboration, and control across them.
- [[Omnigent]] — Databricks' open-source meta harness, split into a server holding sessions/policies/agents and a runner where agents execute.
- [[Server-Runner Architecture]] — the split between a server owning session state and a runner (laptop, pod, or cloud sandbox) executing the agent, joined by one common API.
- [[Poly]] — a shipped custom agent that acts as a multi-agent coding orchestrator, fanning tasks out across harnesses in parallel.
- [[Session-Aware Policies]] — Python-defined allow/deny/ask rules evaluated against the whole session context rather than a single isolated action.
- [[Smart Routing]] — a lightweight classifier that inspects a task and selects the harness and model, e.g. GPT-5 Nano for trivia and Opus for codebase analysis.
- [[Budget Policy]] — a cost control giving soft in-session spend checkpoints, optionally acting as a downgrade gate to cheaper models rather than a hard stop.
- [[Omnibox]] — Omnigent's built-in OS-level sandbox with proxy-injected credentials so agents never see raw secrets.
