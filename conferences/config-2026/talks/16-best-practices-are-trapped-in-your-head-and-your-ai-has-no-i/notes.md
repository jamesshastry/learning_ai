---
type: Talk Notes
title: "Best Practices Are Trapped in Your Head and Your AI Has No Idea"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "16"
speaker: Harald Kirschner
session_type: talk
video: https://youtube.com/watch?v=oTtaFABsVDE
tags: [ai-workflow, agent-skills, context-engineering, ai-prototyping, agents-md, progressive-disclosure, dogfooding-agents, design-systems, vs-code]
timestamp: 2026-11-29T00:00:00Z
---

# Best Practices Are Trapped in Your Head and Your AI Has No Idea

**Conference:** Config 2026 (Figma)
**Speaker:** Harald Kirschner (PM on VS Code)
**Video:** [YouTube](https://youtube.com/watch?v=oTtaFABsVDE)
**Format:** ~21 min talk with live demos

## TL;DR
Harald Kirschner, a PM on VS Code who calls himself a lapsed PRD writer, argues that AI prototyping is now fast but its output still doesn't *feel like your product*, because your taste, your design system and your team's working norms live in your head rather than somewhere the agent can read them. His fix is to write that context down as plain markdown files in a prototyping repo, in three layers. **AGENTS.md** is always loaded and holds the project brief (here: "this is a VS Code prototyping repo; this is throwaway code; move fast"). **Skills** are loaded on demand when a workflow matches their description (a design-system skill built from the VS Code theme tokens and the Codicon icon set). **File-scoped instructions** are loaded when the agent touches matching files (for example, the rules for a per-prototype `design.md` log). Skills and instructions are **progressively disclosed**, so token size matters. He demos the payoff: a Kanban board for orchestrating agents that first came out with the familiar generic look (gradients, glowing green buttons). He saved the conversation as a `spec.md`, pasted it into the skill-equipped repo, and got a prototype that looks like VS Code. He then pushes on three more points. Share skills through **team plugin marketplaces** and treat them as **infrastructure**: they drift as models and harnesses change, so you need evals rather than "philosophical discussions on prompt crafting." Give the agent **eyes** on what it builds (VS Code's built-in browser, XcodeBuildMCP, any MCP or CLI). Make it review the result as a **persona**, ideally a brutally honest dogfooder grounded in your vision doc. His sharpest line is the closer: teams don't win by using more AI tools; they win by making their context and taste visible to the agent.

## Key Takeaways
- **Prototypes beat specs for driving decisions.** PRDs record decisions, but people show up without having read them. A prototype (or even a PR landed directly in VS Code) gives the meeting something real to react to, and AI can then apply the meeting's decisions to the next iteration.
- **Fast AI prototypes still don't feel like your product.** Without your context, agents fall back on generic defaults, much like a design handoff where the engineer picks lookalike colors instead of the real tokens.
- **Every agent session without your context starts from scratch**, for every person on the team. Writing taste down once stops you repeating yourself.
- **Tokens make it look like your app; a design skill makes it feel like your app.** Spacing, typography, depth, corners and iconography together produce instantly recognizable product design.
- **Three building blocks, all plain markdown in the repo:** AGENTS.md (always loaded), skills (loaded by workflow) and instructions (loaded by file pattern).
- **Progressive disclosure keeps context lean.** The agent knows skills and instructions exist and when to load them, but reads the full file only on a match. Every file still costs tokens, so keep AGENTS.md minimal.
- **Tell the agent it is prototyping.** Agents are biased toward production-ready code: migrations, backward compatibility, support for both old and new behavior. A few lines saying "this is throwaway code, be iterative" removed that friction.
- **Build skills by having the agent save a workflow you just did**, then tweak it. Skills become a reusable, shareable library of knowledge and workflows.
- **The cheapest design-skill win: point the agent at the source.** He pointed it at the GitHub folder for VS Code's latest theme to extract tokens and spacing, and gave it the Codicon icon library.
- **Save the conversation, not a spec.** His `spec.md` is the long form of "make me a Kanban board" plus every assumption and decision made along the way, so it can move to a new repo.
- **Keep a design.md log per prototype.** It records the hidden journey (misunderstandings, feedback, pivots) that the finished output doesn't show, and it informs the next conversation.
- **Share skills at team and company scale with plugin marketplaces.** VS Code lets you browse marketplaces in the UI; his team publishes an open-source "VS Code Team Kit" (code review, GitHub triage) that any coding agent can discover, and updates reach everyone.
- **Treat skills as infrastructure.** Skills are prompts that harnesses and models interpret, so they get better or worse as models update. Without evals, "I changed this line to *you must always*" turns into an unprovable argument.
- **Give the agent eyes.** The single most powerful practice for front-end work is a feedback loop in which the agent can use the app: VS Code's built-in browser, XcodeBuildMCP for native iOS, or an MCP or CLI for other platforms.
- **Automate visual verification in CI too.** On VS Code PRs that fix front-end bugs, an agent takes screenshots and reports what changed and what got fixed.
- **Review in two modes:** "does it work" (QA, accessibility, broken buttons) and persona-based (how would a new user with this background experience it?), drawing on your user research.
- **Brutal honesty gets deeper feedback.** A "critical dogfooder" grounded in your vision or pitch doc follows up more and dives deeper than a polite reviewer.
- **The product brain compounds.** Research evidence, prototypes, decisions, skills and specialized agents (design partners, feedback agents) in one repo get better over time.

## Detailed Notes

### 00:15 — From PRDs to prototypes
Kirschner introduces himself as a VS Code PM who dabbles in design, code and data analysis and who used to write many PRDs. Specs can drive and capture decisions, but in practice nobody reads them before the meeting, and the meeting turns into a walkthrough. When AI reached the team about two years ago, prototypes became cheap; he even started landing PRs in VS Code to make a point ("here's the idea, and a PR you can try"). A prototype gives the meeting something tangible to decide on, the decisions can be carried into the next meeting, and AI can apply the discussion directly. Designers iterate faster in their tools, engineers spike things in the codebase, and PMs make "rough" (actually AI-polished) sketches.

### 02:17 — The gap: fast output that isn't your product
Even with fast AI prototyping, the output rarely looks and feels like the actual product, and that nuance is what drives decisions about craft. The talk's thesis: get your taste, your eye and your team's deep context into the prototypes. These compound, because once the AI understands your taste each iteration builds on the last. It starts with writing down what's in your head.

### 03:09 — Why a design skill
Prototyping without a design skill produces generic results with the wrong colors, like a handoff where the recipient approximates instead of using tokens. Every session without the skill starts from scratch for every teammate. Many prototyping tools produce good-looking output and may even apply design tokens, but the result "still doesn't feel like your app." A design skill carries the spacing and the rest of the system, which makes daily reviews deeper. The reviews really are daily: the VS Code team moved from a **monthly to a weekly release cycle**, partly on the strength of daily check-ins and faster prototypes.

### 04:25 — Demo: the generic Kanban board
His idea: a Kanban-style board for orchestrating the many agents now working for us. He used a custom agent biased toward research and clarifying questions; after four questions (including what "Kanban" means here) it made a plan and implemented it. The board works: agents run with dependencies, finish tasks and move to "needs input" for clarification. But it looks generically AI-made, with gradients, the light colors "Opus so loves" and big glowing green buttons. Cool, but nothing like VS Code.

### 05:45 — Conversation-derived spec and the rebuilt prototype
He saved the whole exchange (his questions and input, the agent's assumptions, the decisions) into a `spec.md`. "It's me not writing a spec": a one-pager that is the long form of "please make me a Kanban board." Pasted into a new repo that has design skills built in, the same spec produced, after some iteration, a larger prototype that looks like VS Code and goes further, with more input elements and visible dependencies between agents. That makes it a much better basis for discussion.

### 07:00 — The three building blocks
- **AGENTS.md** sits at the repo root and gives the brief: this is a VS Code prototyping repo, think VS Code, it's all about prototyping. It is in the agent's mind on every request.
- **Skills** are markdown files with a description at the top, loaded on demand when the agent sees a matching workflow. You can build a skill library for review, prototyping and other workflows that worked before. His habit is to have the agent "create a skill for this thing we just did," then tweak it.
- **Instructions** are like skills but are included based on *files* rather than workflow: they describe how to work in specific areas of the codebase.

AGENTS.md is always loaded; skills and instructions are **progressively disclosed**. The agent knows they exist and when to load them but reads the full file only on a pattern match. All of them consume tokens, so check that AGENTS.md is minimal and captures only what the agent needs every time.

### 09:04 — Inside AGENTS.md
Shown through VS Code's agent customization view (the files live in the `.github` folder for GitHub Copilot). The file is short. The valuable part is a few extra lines he added after repeated friction: the agent kept proposing migrations and support for both old and new behavior. His correction: this is a prototype, throw out the old behavior, all of this is throwaway code, move fast, be iterative, apply a prototyping mindset. Over time he added development principles: don't think about shipping, don't plan too far ahead, focus on the UI, the experience and the problem, as in a brainstorm or a design-thinking workshop. Without this the agent is biased toward shipping production-ready code.

### 10:33 — The design-system skill
It's deliberately simple. It doesn't capture all of VS Code's design system, only enough to make prototypes look right. He pointed the agent at the GitHub folder for the latest VS Code theme, and it extracted tokens, spacing and other essentials. He also gave it the **Codicon** library (the icons behind VS Code's icon system), which he calls an instant win for making prototypes feel like VS Code. The skill covers the color palette, typography, heading hierarchy and depth (recently added shadows, corners and translucency). Together these give "instantly recognizable VS Code design. Not perfect, but close enough."

### 11:37 — File-based instructions and the design.md log
Talking through a prototype involves a lot of course correction ("you misunderstood me, we're solving the other problem"), and that journey is invisible if you only show the output. So every prototype gets a `design.md`, a "transmission log" of what was decided, how the agent understood him and what feedback he gave. It informs the next conversation, which need not be another prototype. A file-based instruction defines the log's structure, contents and update rules. He calls the result "a real ecosystem."

### 12:53 — Sharing: repos, plugin marketplaces, skills as infrastructure
Step one: the skills live in the repo, which is open source, so anyone who clones it gets the skills and AGENTS.md working out of the box. To spread skills beyond one team, use **team-level plugin marketplaces**. In VS Code: Plugins → Browse Marketplace shows built-in Copilot plugins, "awesome Copilot" and his team's **VS Code Team Kit** (open source: code review, GitHub triage and other team productivity workflows). Marketplaces work with other coding agents for discovery, and updates reach everyone.

Maintenance matters. Treat skills as **infrastructure**: they are prompts that harnesses and models interpret, so as models and agents update, skills work better or worse. Without evals, as with any agentic infrastructure, a user's "I changed this line to *you must always do this* and it fixed everything" leads to "philosophical discussions on prompt crafting." Maintain skills, prevent drift across model and harness updates (teammates may use different harnesses) and have a proper conversation about quality.

### 15:06 — Giving the agent eyes
Once the agent knows your design, let it see what it builds. VS Code has a **built-in browser** for previews that the agent can drive. His top recommendation for any user-facing or front-end work is to build **feedback loops in which the agent uses the application**. VS Code does this in automation: on PRs that fix front-end bugs, an agent takes multiple screenshots of VS Code (it's a web app) and reports what changed and what was fixed. For native apps, **XcodeBuildMCP** lets the agent bootstrap an app, open it, browse it, screenshot it and critique its own work ("and tells itself how amazing it did"). For other platforms there's probably an MCP server or CLI. Invest in this both in CI and locally, so you stop testing your own app by hand.

### 16:52 — What to ask the agent to look for
Beyond "please look at my app, does it look right?":
1. **Does it work?** The functional, QA-style check: accessibility, broken buttons, things that feel like bugs.
2. **Persona review.** How would a new user with a particular background experience this? LLMs are good at adopting personas (the early "you're an expert engineer / expert designer" prompts are the same trick). Feed in your user research so the agent critiques from real user needs and opens new lines of thinking.
3. **Mindset framing.** His favorite: give it your vision or pitch document ("what is my promise with this application?") and tell it to be a critical, brutally honest dogfooder that roasts the app. It gives better feedback, follows up more and dives deeper.

### 18:37 — Demo: the dogfooding skill
His favorite skill in the prototypes repo is "a sharp, independent dogfooder," grounded in the prototype's `design.md`. It first reads the log to reason about the problem, the user and the context, then opens the app, takes screenshots, walks through the user journey it extracted from design.md and structures its feedback. The demo session showed the screenshot trail and multiple run-throughs, finishing with a visual summary instead of a long chat. The first run was "pretty rough," but the feedback was honest.

### 19:56 — The product brain and close
Put it all in one repository: research evidence, prototypes, decisions and specialized agents (design partners, feedback agents that push back). It compounds over time through agents, skills and evidence. The formula is "your taste, your eyes, and your context." Teams don't win by using more AI tools; they win on context and on making their taste visible to the agent. His homework: write an AGENTS.md, create a skill for your designs, keep iterating.

## Notable Quotes
- "Every session you do in these agents that don't have your design skills, they start from scratch for every person in your team." [03:31]
- "They make really good-looking prototypes... but they still don't feel like your app." [03:41]
- "It's me not writing a spec. It's just me kind of saving the conversation and saving all the decisions we made into something I can transfer." [06:01]
- "You will have these philosophical discussions on prompt crafting if you don't have evals in place." [14:35]
- "The teams are not winning by using more AI tools. It's all about the context and making your taste visible to the agent." [20:31]

## Concepts Introduced
- [[Design Skill]] — an agent skill encoding a product's tokens, spacing, typography, depth and icons so prototypes feel native
- [[Agent Skill]] — on-demand markdown workflow files, discovered through their description
- [[AGENTS.md]] — always-loaded root brief that frames every agent request in the repo
- [[File-Scoped Instructions]] — guidance loaded only when the agent works on matching files
- [[Progressive Disclosure]] — the agent sees only skill and instruction metadata and loads full files on a match
- [[Context Engineering]] — writing team taste and norms into files the agent can read
- [[Prototyping Mindset Directive]] — AGENTS.md lines that override the agent's bias toward production code
- [[Conversation-Derived Spec]] — a spec.md captured from the agent conversation rather than written up front
- [[Design.md Collaboration Log]] — a per-prototype log of decisions, misunderstandings and feedback
- [[Generic AI Aesthetic]] — the default model look (gradients, glowing green buttons) that appears when design context is missing
- [[Team Plugin Marketplace]] — distribution channel that shares and updates skills across teams
- [[Skills as Infrastructure]] — skills maintained and evaluated so they don't drift as models and harnesses change
- [[Agent Visual Feedback Loop]] — the agent drives and screenshots the running app to verify its own work
- [[Critical Dogfooding Agent]] — a persona-driven reviewer grounded in the vision doc and told to be brutally honest
- [[Product Brain]] — one repo that holds evidence, prototypes, decisions, skills and agents, which compound over time
- [[Prototype-Driven Decision Making]] — using working prototypes instead of PRDs to drive meeting decisions

## Connections to Other Talks
- **09 Designed to Be Read: Making a System AI Can Actually Use (Harvey Whiting, Meta)** covers the same problem of making a design system legible to agents. Kirschner's design skill is a lightweight, prototype-scoped version.
- **12 Skill Issue: How We Built an OS for PMs at Figma** is a close parallel: PM workflows packaged as skills, and a repo-as-brain idea like his "product brain."
- **01 Figma Deep Dive: Agentic Workflows and the MCP** and **08 Figma Deep Dive: Agent-Built Plugins** cover MCP-based context and tooling for agents, comparable to his XcodeBuildMCP and plugin marketplace points.
- **14 Own the Loop: How Designers and Researchers Win with AI Evals (Setor Zilevu, Figma)** backs his claim that skills need evals rather than arguments about prompt wording.
- **13 AI Will Upend Your Process (Justin Meyer, Bitovi)** and **10 Designing in the Age of the 10x Engineer (Andy Zhang, Google)** discuss process and role shifts such as weekly releases and PMs landing PRs.
- **06 How Structured Thinking Gives Your AI Superpowers (Atlassian)** makes a similar point that writing down your thinking is what makes the AI useful.
- **cs153 lecture 03 (AI-native company)** defines Progressive Disclosure for skill loading in the same sense. **cs347 (HCI)** offers background on personas and prototyping, and **cs329a** on agent harnesses and tool use.

## Open Questions
- How do you write evals for a design skill? Is visual similarity to the real product measurable, or does it need LLM-as-judge or human review?
- Where is the line between a minimal AGENTS.md and an under-specified one, and how do you measure the token cost against the quality gain?
- How should conversation-derived specs and design.md logs be versioned and reconciled when several people iterate on the same prototype?
- Persona-based agent reviews can produce stereotyped feedback. How well do they correlate with real user testing?
- Who owns team plugin marketplaces, and how do you prevent skill sprawl and conflicting skills across teams?
