---
type: Talk Notes
title: "Figma Deep Dive: Agents"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "02"
speaker_org: Figma
session_type: talk
video: https://youtube.com/watch?v=0HqSSIPZkbI
tags: [ai-workflow, figma-agent, agent-skills, model-context-protocol, design-systems, parallel-prompting, multiplayer-collaboration, ai-ux-patterns, live-demo]
timestamp: 2026-11-29T00:00:00Z
---

# Figma Deep Dive: Agents

**Conference:** Config 2026 (Figma)
**Speaker:** Figma team (a product designer and a product manager from the Figma Agent team; introduced by first name only)
**Video:** [YouTube](https://youtube.com/watch?v=0HqSSIPZkbI)
**Format:** ~25 min talk + live demo (27 min session including host intro/outro)

## TL;DR
A product designer and a PM from the team behind the **Figma Agent** (launched in Figma Design about a month before Config, described as an agent that "knows your canvas, knows your context, knows Figma") present the newest capabilities: **web search**, **file attachments**, read/write **MCP connectors** (Notion, Slack, Hex, Granola, Asana, GitHub, plus any connectors already published in Figma Make), **custom skills** that are portable from other agents and composable (skills can call skills and use connectors), **shareable chats**, and one-click canvas actions like **constrained variations**. The design philosophy has two parts. First, *which use cases to support*: everyone wants AI to "do the laundry and dishes", but each designer hates different chores (pixel-fiddling vs. systems and flows), and an **open prompt box implies the AI can do anything**, so one unsupported use case can break trust in the whole tool. The team's answer was to cover as many use cases as possible. Second, *how to fit the workflow*: they argue that current AI tools push design toward converging on one high-fidelity idea and lock work in silos on one person's machine, while real design is a messy, divergent, multiplayer process. Their thesis is an **AI collaborator on a multiplayer canvas** that supports going deep or wide, solo or together. The demo of a hiking-meetup app shows the agent's workflow in practice: generating from a Notion spec plus a connected design-system library, **parallel prompting** (several agent jobs running while the designer edits live), re-binding detached colors and type to design-system variables, editing code layers and motion, building a page from a CSV, auto-addressing a teammate's comments, and running a **personal critique skill** in which a designer has codified her "greatest hits" feedback and the agent annotates designs with it. The sharpest workflow insight is the **foundational-skill pattern**: a large, rarely changed "create documentation" skill sits underneath a small "spec up" skill, so an org scales expertise by layering thin task skills on shared foundations. As they put it, writing one needs no AI expertise; it's "just taking your best practices from your head."

## Key Takeaways
- **The agent's value claim is context.** Figma pitches its agent as knowing your canvas, your context and Figma itself, and working "right alongside you" rather than in a separate tool.
- **Web search is underrated.** It lets you do product and design research without leaving the canvas, and it pulls real-world content into designs. In the demo the agent looked up that day's San Francisco weather to localize copy.
- **Attachments turn data into designs.** Local files (spreadsheets, docs, CSVs) can be dropped into the chat. The PM built a hike-tracking page from a CSV of location, heart rate, time, distance and elevation.
- **MCP connectors are read *and* write.** Generate designs from a brief in a doc tool, then write changes back to the PRD with references to the new frames. Connectors published in Figma Make carry over automatically.
- **Custom skills are the steering primitive.** They encode conventions and preferences, can be shared across a team to scale expertise, and skills built for other agents can be ported into Figma in seconds, since "skills are just markdown files."
- **Skills compose.** A skill can call other skills and use connectors. A thin "spec up" skill (how to write an eng spec on a design) builds on a large foundational "create documentation" skill that was built up iteratively.
- **Foundational skills scale orgs.** A base skill changes rarely, others build on it without duplicating it, and that's how a larger org spreads expertise.
- **Writing a skill requires no AI expertise.** It means turning best practices in your head into instructions. The tacit-knowledge-capture idea recurs across Config.
- **Shareable chats make AI work collaborative.** Teammates can see how others prompt and learn their practices, and a chat can be made private in one click for the questions you'd rather keep to yourself.
- **One-click canvas actions beat retyping.** Common actions like "create variations" sit right on the canvas, and you can constrain them: keep the style and fonts, explore only layout, add European examples.
- **The AI should do the chores you dislike, and the chores differ by person.** Some designers love pixel-level detail, others love systems and flows, so "the most helpful and supportive AI collaborator" is one that does the parts *you* don't like.
- **An open prompt box sets the expectation that the AI can do anything.** If one expected use case is unsupported, the whole tool can feel useless, which pushed the team to support "as many use cases humanly possible."
- **Today's AI tools converge too early.** They push toward the highest fidelity and functionality on one idea, while design lives in the divergent "messy middle" of exploration, feedback and refinement.
- **Today's AI tools also silo work.** Output gets stuck on one person's computer, which kills open riffing. Figma's bet is that the agent should live on the shared multiplayer canvas.
- **Parallel prompting is the core interaction pattern.** You fire off several agent tasks on different selections and keep editing by hand while they run. The agent is treated as asynchronous collaborators, not a blocking chat.
- **Output is real design layers, "all the way down."** Generated screens use actual design-system components and stay directly editable, which is what makes agent output fit into normal design work.
- **The agent handles tedious hygiene work.** It can re-bind detached typography and color fills to the closest design-system variables, the kind of tedious work people want to hand off.
- **The agent can act on comments.** After a teammate leaves canvas comments, an "address comments" action makes the agent carry out the feedback itself.
- **Code layers and motion are agent-editable too.** Code-backed interactive objects take prompts like "make this vertical", "make this a grid" or "make the title bigger", and the agent can animate an illustration (a rotating compass).
- **Live demos showed honest failure modes.** Some runs were still going or partly wrong (a variations run "made a couple of mistakes"), so the presenters switched to earlier successful threads. Deep links in chat jump to the exact frames the agent produced.

## Detailed Notes

### 00:00 — Host intro
Two Figma hosts (product and research) frame the session as focused on "the people who are building with it" rather than the underlying technology, and introduce the designer and PM who were central to the Figma Agent launch.

### 01:05 — What the agent is and what's new
The Figma Agent launched in Figma Design about a month earlier. The session covers newly shipped extensions and "how you can shape it to the way that you and your team work," plus how the team itself works with agents.

### 01:42 — Feature tour: web search, attachments, connectors
- **Web search** ("don't sleep on this one") handles product and design research from the canvas and pulls in real-world examples and content.
- **Attachments**: drop local files in to build designs from spreadsheets or documentation.
- **MCP connectors**: pull in documents, data and code from frequently used tools, and write back. The canonical loop is brief → designs in Figma → write changes back to the PRD with references to the designs. The connector set was recently expanded (Hex, Slack, Granola and others), and connectors already published in Figma Make are available here.

### 02:59 — Custom skills, shareable chats, canvas actions
- **Custom skills** (announced in the morning keynote) steer the agent with your conventions and preferences and can be shared org-wide. Skills from other agents port in "in seconds." The system is composable: skills call skills and can use connectors.
- **Shareable chats** let you see how teammates work, learn their practices and share yours. A private toggle is one click away.
- **Canvas shortcuts** handle the most common actions, such as creating multiple variations, directly from the canvas.

### 04:16 — Philosophy 1: which use cases should the AI support?
The team invokes the widely shared line that we want AI to do laundry and dishes so we can do art and writing. Design is personal, though: some people love the tiny details (exact color, motion spec), others love systems and end-to-end flows. The most helpful collaborator does what *you* don't like, which differs for everybody. This is "especially hard when you are designing an open prompt box, which kind of implies that AI can do anything": different expectations mean any unsupported case can ruin the experience. The conclusion was to support as many use cases as possible.

### 06:00 — Philosophy 2: how should the AI adapt to your workflow?
The best tools "melt away," embedded seamlessly but present when needed. Design is non-linear and messy: you prototype, hate it, throw it out, try again, and the process runs on exploration, feedback and refinement. Figma's multiplayer canvas was built for that "messy middle." The critique of current AI tools has two parts: (1) they shift toward high fidelity and zeroing in on one idea instead of fast divergence, and (2) they create silos where work is stuck on one machine. The stance is "both, at different times": solo vs. shared, deep vs. wide. The goal is "an AI collaborator on a multiplayer canvas that can help you when you need it."

### 07:54 — Demo tour: entry points and context menu
The agent sits in a left-rail tab with a history of all chats. It also has an **on-canvas entry point**: select a design and a prompt box appears beside the selection. A **plus menu** adds context: images, files, web search, libraries, connectors and skills. The demo product is a fictional hiking-meetup app, and the task is a new search results page specified in Notion.

### 09:03 — Generating from spec + design system
The designer selects two reference designs, uses the on-canvas entry point, and pastes a prepared prompt. She **@-mentions Notion** to pull the spec via connector (@-mentions also work for design systems) and confirms the app's **library is connected** so the output uses real components. Other connectors shown include Asana and GitHub, with more under "manage."

### 10:25 — Parallel prompting and design-system hygiene
While that runs, she demonstrates **parallel prompting**: selecting LA-themed content and asking the agent to rewrite it for SF using today's weather, asking another job to vary duplicated profile pictures, and asking a third to convert a duplicate to light mode, all while making manual tweaks. Then comes a "tedious stuff" task: a design whose typography and fills had become detached gets a prompt to attach the closest matching color and text styles from the design system.

### 12:18 — Constrained variations and building from a CSV
The PM takes an earlier agent-generated search page and uses **create variations** with constraints: don't touch style or fonts, only try layout changes, and add European examples because many customers are in Europe. Next, as "a PM working within our design system," he prototypes a hike-tracking feature: he opens a new chat, selects a reference design, and drops in a CSV of hike data (location, heart rate, time, distance, elevation) with the prompt "make a tracking page for my previous hikes based on this data."

### 14:31 — Reviewing results; editable output
The search page result shows the chat trace: it fetched from Notion and used design-system components. The result "doesn't look amazing," but because it's "design layers all the way down" and connected to the library, it can be edited directly. The parallel jobs completed: the copy is now about SF (the trace shows a web search for the temperature), the images are updated, and light mode is in progress. A previously successful thread shows detached text layers and fills re-bound.

### 16:05 — Motion and code layers
Tying into the keynote's motion and code-layer launches, she prompts the agent to make a compass illustration swing or rotate. Code-backed interactive objects on canvas are also agent-editable. She runs three prompts on three objects: "make this vertical," "make this a grid," and "make the title bigger."

### 17:21 — Comments → agent addresses them
She reviews the PM's tracking page and leaves canvas comments (make the pills bigger, remove the colored card borders). The PM triggers the agent to **address the comments itself**.

### 18:36 — Personal critique skill
Rather than "bug" the designer again, the PM runs a skill she wrote that reviews designs and returns "the greatest hits" of her feedback. Under the hood, skills are managed in a panel and are "just markdown files" you can paste in. This one contains her designer-lens interpretation and tells the agent to **annotate the design**. The lesson: "You do not need to think of yourself as an AI expert in any way to write one. It's just taking your best practices from your head and giving those as instructions."

### 20:11 — Skill composition: Spec Up on top of Create Documentation
A **Spec Up** skill writes an engineering spec explaining complex interactions and the reasons behind them. It's small ("here's how to write an eng spec on a design") but calls a large, iteratively built **Create Documentation** skill that holds the team's best practices for documentation in general and "has nothing to do with specs." Foundational skills rarely change, others build on them without repetition, and that's how a larger org scales expertise. Chat entries include **deep links** to the exact frames. The variations run "made a couple of mistakes," which he asks it to fix.

### 22:12 — Results roundup
From a prior successful thread, the motion prompt rotated the compass and updated the matching copy. The code-layer edits landed (vertical, grid, bigger text). The comment-addressing pass removed the borders and enlarged the text. The critique skill added live **annotations** on typography, hierarchy and accessibility. A completed Spec Up output shows annotations plus documentation sections illustrated with UI pieces, an example of "creating something a little bit generic" and reusing it for many purposes. The left panel shows the teammate's still-running agent work, so presence carries over to agent activity.

### 23:03 — Zoom out and close
The demo covered every mode of working: starting from nothing via connectors, riffing from small designs, refining, code and motion, solo and together, and with feedback. Exploration is "cheaper and easier than ever," and anyone can duplicate a teammate's idea and riff on it. Design Agent is in beta on Pro, Org and Enterprise plans and is coming to FigJam and Slides. The host closes by saying the agent was "purpose-built to ensure that designers and product builders are always in the driver's seat," and that the goal is the outcome, not lots of options.

## Notable Quotes
- "This becomes especially hard when you are designing an open prompt box, which kind of implies that AI can do anything." [05:32]
- "The most helpful and supportive AI collaborator is one that can actually do the stuff that maybe you don't like." [05:17]
- "Our AI tools have created silos where the work is stuck in maybe one person's computer." [07:03]
- "It's all design layers all the way down." [14:54]
- "You do not need to think of yourself as an AI expert in any way to write one. It's just taking your best practices from your head and giving those as instructions." [19:57]

## Concepts Introduced
- [[Figma Agent]] — Figma's in-canvas design agent with context on your canvas, libraries and connected tools
- [[Open Prompt Box Problem]] — a free-form prompt implies unlimited capability, so any unsupported use case breaks trust
- [[Laundry-and-Dishes Principle]] — AI should take the chores, but which tasks count as chores varies per designer
- [[AI Collaborator on a Multiplayer Canvas]] — the thesis that AI should support divergent, shared work rather than siloed convergence
- [[Parallel Prompting]] — running several agent jobs on different selections while continuing to edit by hand
- [[On-Canvas Entry Point]] — invoking the agent from a selection with a plus menu of context sources
- [[Model Context Protocol]] — the standard behind the agent's read/write connectors
- [[MCP Connector]] — read/write integrations (Notion, Slack, Hex, etc.) that bring external context in and push changes back
- [[Agent Skill]] — markdown instructions that steer the agent and are portable across agents and shareable across teams
- [[Skill Composition]] — skills calling other skills and connectors
- [[Foundational Skill]] — a large, stable base skill that thin task skills build on
- [[Personal Critique Skill]] — a designer's codified feedback that the agent applies as annotations
- [[Constrained Variations]] — one-click variation generation with explicit keep/change constraints
- [[Design System Reattachment]] — agent re-binding detached colors and type to the closest library variables
- [[Agent Comment Resolution]] — the agent implementing canvas comments directly
- [[Shareable Agent Chat]] — agent conversations visible to teammates so prompting practice spreads
- [[Agent-Editable Code Layers]] — code-backed interactive canvas objects the agent can modify via prompts

## Connections to Other Talks
- **01 Figma Deep Dive: Agentic Workflows and the MCP**: the MCP and connector side of the same platform. This talk shows connectors from inside the in-canvas agent.
- **07 Figma Deep Dive: Make** and **08 Figma Deep Dive: Agent-Built Plugins**: sibling deep dives. Make's published connectors carry over into the agent.
- **12 Skill Issue: How We Built an OS for PMs at Figma** and **16 Best Practices Are Trapped in Your Head and Your AI Has No Idea**: skills as codified tacit expertise, and layering foundational skills.
- **09 Designed to Be Read: Making a System AI Can Actually Use**: why a connected, well-structured design system is what makes agent output use real components.
- **19 Designing the Product That Can Do Anything**: the same open-ended-capability expectation problem as the open prompt box.
- **13 AI Will Upend Your Process** and **10 Designing in the Age of the 10x Engineer**: role shifts as PMs prototype directly in the design system.
- **cs347 (HCI)**: mixed-initiative interaction, direct manipulation of AI output, and collaborative tools. **cs329a / agentic-ai-summit-2026**: agent skills, tool connectors, and asynchronous parallel agents.

## Open Questions
- How does the agent decide which design-system components and variables are "closest"? How often does a mismatch happen, and how would a team evaluate this at scale?
- With parallel prompting on a multiplayer canvas, what happens when two agent jobs (or a human and an agent) edit overlapping layers?
- How do teams govern shared skills (versioning, ownership, drift) once foundational skills like "create documentation" are depended on org-wide?
- Does supporting "as many use cases as humanly possible" fix the open-prompt-box expectation problem, or would better capability signposting work better?
- Does a personal critique skill risk freezing one person's taste into team-wide defaults? How does it compare with live critique?
- Shareable chats expose prompting practice. What's the privacy and psychological-safety default, given the explicit "keep it private" toggle?
