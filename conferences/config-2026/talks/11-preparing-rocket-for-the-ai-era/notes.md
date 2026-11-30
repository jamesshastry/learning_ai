---
type: Talk Notes
title: "Preparing Rocket for the AI Era"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "11"
speaker_org: Rocket
session_type: talk
video: https://youtube.com/watch?v=TThJrINckys
tags: [ai-workflow, design-systems, design-tokens, figma-mcp, code-connect, agent-skills, design-to-code, figma-make, design-handoff]
timestamp: 2026-11-29T00:00:00Z
---

# Preparing Rocket for the AI Era

**Conference:** Config 2026 (Figma)
**Speaker:** Will Habeck (design engineering lead) and Emily (design leader for the design system and AI chat experiences), both of Rocket Design (Rocket)
**Video:** [YouTube](https://youtube.com/watch?v=TThJrINckys)
**Format:** ~20 min talk with live demo

## TL;DR
Rocket's design org (Rocket Mortgage, Redfin, Rocket Money and others) argues that the hard part of going AI native is not getting the tools but **giving the tools something solid to build on**. Their foundation runs bottom-up. **Semantic tokens** live as Figma variables and are named for why they exist, not what value they hold. **Nova**, the design system, has every property resolving to a token, intent and edge-case annotations, and production code attached through **Code Connect**. Because all of it lives in Figma, the **Figma MCP** server can read it, so agents can build pages from Nova, pull a component's tokens and verify code against design. A live demo follows one component, a pre-approval letter card for the **Rocket Assist** AI chat, through the whole lifecycle. It starts with a PRD and a draft. The team then runs blue-vs-green **variant research inside a shared Figma Make chat prototype** and embeds the results on the canvas. Next comes a **design-system drift check** (detached colors and dimensions, plus a contrast failure) and an **MCP skill that auto-annotates** layers with export, accessibility and overflow questions. A VS Code agent then **implements the component in staged passes** (draft, then annotations, then design-system substitution) from one chat message, using Nova buttons, icons and utilities. A final **Playwright + Storybook + Figma skill** compares the build with the design. The sharpest insight is about structure: the value comes from the pieces working together as one connected workflow, not from any single tool, and agent quality is set by the foundation and the context discipline. They attribute a **$1B increase in incremental monthly origination volume in Q1 2026** to faster experimentation. They close on the role shift: when building is fast, the designer's job is deciding what should happen and what is true to the brand.

## Key Takeaways
- **Scale forces AI.** In 2025 Rocket's servicing book went from 2M to 10M homes (Mr. Cooper acquisition) and Redfin added 50M monthly active users. The AI platform handles about 800K chats, 1.8M texts and 160M calls a year, and they say serving that without AI is impossible.
- **Shipping 5x faster than two years ago**, with AI adoption spread beyond a few early adopters.
- **Legacy is both foundation and drag.** Forty years of systems, tooling and institutional knowledge give AI a lot to draw on but make transformation harder than starting from scratch.
- **Tokens should encode intent, not values.** A token's name says why it exists. Designers make semantic choices in Figma variables rather than picking hex codes, and the same choices drive illustrations and light/dark switching.
- **Every component property resolves to a named decision.** That is what makes Nova portable across platforms, themes and AI agents.
- **Annotate what a screenshot loses.** Intent, development requirements, interaction states and content guidelines are captured on components because agents (and engineers) can't infer them from pixels.
- **Code Connect plus MCP turns the design system into agent context.** An agent can fetch the right snippet, compose pages from real components, list a component's tokens and check code against design.
- **Prototype research beats static screenshots.** The team tests even a small color variant (blue vs green), because when you serve one in six US homeowners people respond differently. They test it inside a live chat prototype.
- **Give everyone a prototyping sandbox.** A Figma Make chat prototype with a node editor lets any teammate assemble bot/user message flows and drop in new components without an engineer. Adding a component took two messages to Make's agent (component, then SVGs).
- **Keep research next to the design.** Results (via a user-testing plugin) and the embedded Make prototype sit on the Figma canvas so PMs and engineers see what was tested and why.
- **Check for drift before handoff, especially with AI in the loop.** Figma's Check Designs flagged detached colors, detached dimensions and a text fill failing contrast. Each comes with a suggested replacement.
- **Let an agent write the handoff questions.** A Rocket skill uses the MCP annotations tool to flag an off-system icon that needs exporting, accessibility issues, and how long numbers should wrap or scale. These are questions developers would otherwise send back later.
- **Don't feed the agent everything at once.** The implementation skill stages the work into a draft, then an annotations pass, then a pass replacing generic classes and utilities with design-system ones. Their reason: "context is very, very important".
- **Rich metadata enables one-shot builds.** The MCP payload carried the custom badge image, the annotation comments and design-system documentation. One chat message produced a Storybook component that matched visually and used Nova components and the annotated H2. They concede this won't always happen.
- **Close the loop with automated design review.** A skill uses Playwright to screenshot the Storybook component, gets the Figma frame via MCP, and compares code and visuals.
- **The blueprint is the integration, not the tools.** Make working, Code Connect on a few components, or a few people using MCP is not the point. The point is that a shared workflow makes expectations clear and handoffs fast without losing alignment.
- **Business outcome:** faster experimentation is credited with a $1B incremental monthly origination volume increase in Q1 2026.
- **Speed is no longer the differentiator; judgment is.** Someone must still decide what should happen, what matters to the user and what's true to Rocket. That is the designer's role in the new workflow.

## Detailed Notes

### 00:12 — Who Rocket Design is
Emily leads the design system and AI chat experiences; Will Habeck leads design engineering. Rocket Design serves Rocket companies, including Rocket Mortgage, Redfin and Rocket Money. The talk's frame is embedding Figma's ecosystem deep in the product development lifecycle to improve home ownership, under the mission "help everyone home."

### 00:55 — Why home ownership is a design problem
In 2026 only about 13% of Americans believe home ownership is within reach. The buying process averages 10 weeks, and about four months for first-time buyers. 61% of millennial and 65% of Gen Z buyers report crying at least once during it. Rocket supports one in six US homeowners through that process.

### 01:44 — Scale after acquisitions
In 2025 the challenge grew tenfold. The Mr. Cooper acquisition took the servicing book from 2M to 10M homes overnight, and Redfin added 50M monthly active users to the top of the funnel. Rocket became an end-to-end home ownership platform covering search, tours, offers, applications and inspections. The AI-powered platform handles about 800K chats, 1.8M text messages and 160M calls a year.

### 02:34 — Designing for uncertain moments
People experience home ownership as thousands of uncertain moments rather than one transaction: late-night questions, financial anxiety, confusing paperwork, waiting on approval, fear of a wrong decision. Design responds in four ways:
- **Feeling:** safety, community and nostalgia (the viewfinder homepage hero).
- **Clarity:** clear processes and timelines.
- **Trust:** real personalized estimates.
- **Lower cognitive load:** pre-filling information Rocket already has.

### 03:29 — Forty years of legacy, and the case for AI
Rocket was born in Detroit 40 years ago, and decades of systems and workflows at massive scale are both a strong foundation for AI and a reason transformation is harder than greenfield. "Home purchases happen at 11 p.m. on a Tuesday," and serving that many people across that many surfaces requires AI. Result: shipping 5x faster than two years ago, with adoption no longer limited to early adopters.

### 04:23 — Start small: semantic tokens
The smallest unit of design is a token. Every color, radius, shadow and motion curve carries semantic meaning, and the name says why the token exists, not just its current value. In Figma these are variables, so designers make semantic choices already bound to the right value per context. Variables apply to most system-related assets, including illustrations, and handle light/dark mode switching.

### 05:10 — Nova: a system built to be read
Nova, Rocket's design system, sits on the tokens. Inspecting any component shows every value resolving to a named decision, which makes it "portable across platforms, themes, and AI agents." Components are annotated for intent, development requirements, interaction states and content guidelines, "the things that don't survive a screenshot." Through **Code Connect**, every component has its implementation code attached, maintained by the systems team.

### 05:59 — The infrastructure layer: Figma MCP
Because all of this lives in Figma, the Figma MCP server can read it. An agent can grab the right snippet for a new surface, build a page from Nova components, retrieve a component's tokens, and verify whether a coded implementation matches the design file. They call this the invisible infrastructure layer that everything else depends on.

### 06:28 — Rocket Assist and the demo setup
Rocket Assist is the AI-powered chat where clients get real-time help, for example when wondering whether they'll qualify or what to do next. The demo follows one component, the **pre-approval letter** card shown in chat, from draft to shipped production component, with Figma's ecosystem as "the connective tissue the whole way through."

### 07:06 — From PRD to draft
Work starts with a PRD written with product, engineering, design and research partners. The designer's draft looks right (spacing, color) and uses Figma features like slots and tokens. This is where most teams would hand off to engineering, but Rocket goes further.

### 08:10 — Variant research in a Figma Make chat prototype
The team themes the component in blue and green variants (still slot-based) and researches which works better instead of presenting static screenshots. In Figma Make, the left side is the AI chat and the right side renders a **shared AI chat prototype** available to all Rocket teammates. It has a live chat preview and a basic node editor for adding bot and user messages, so anyone can build a chat flow and test new components without wiring up AI or an engineer. To add the new card they copied both variants from Figma into Make and asked its agent to add the component as a new node. That took two messages: the component, then the SVGs. In the node editor they can switch to the green variant, store flows in Airtable or elsewhere, and one-click publish to a research panel for more realistic results.

### 10:27 — Research results on the canvas
Back in Figma Design, results sit directly on the canvas via plugins (such as a user-testing plugin) or as frames, with the Make prototype embedded in the file. Any PM, engineer or stakeholder can see what was tested, the results and the prototype. Variant B (green) won. They note new Figma features would make this embedding faster.

### 11:25 — Drift check before handoff
Rather than "passing it over the wall," they protect the design system, which they call especially important when using AI. Right-click and **Check Designs** reveals detached colors, a text fill failing accessibility contrast, and detached dimensions. Hovering shows where each occurs and offers a replacement token, so the designer swaps out hard-coded hex values and dimensions.

### 12:25 — Agent-written annotations
Rocket built a **skill on the Figma MCP** that analyzes the design and uses the new MCP annotations tool to annotate layers automatically. Examples: an icon flagged as not part of the design system, so it must be exported or added; accessibility notes; and how a number behaves when it's long (wrap or scale down?). Normally a designer would hand off and then field questions. Here the designer double-clicks each annotation and resolves it up front, adding notes on the custom icon, character overflow and min/max width.

### 14:00 — Staged implementation in VS Code
In VS Code, earlier agent conversations had created a blank React project, installed the design system and set up Storybook. One chat message invokes a skill that tells the agent **not to do everything with the MCP output at once**: first implement a draft, then review the annotations and adjust, then do a final pass replacing classes and utilities with design-system equivalents. The MCP metadata automatically included the custom badge image, the annotation comments and the design-system documentation, so the agent "has everything it needs."

### 15:37 — The one-shot result
They concede it won't always go this way, but the one-shot output in Storybook matched the design, with icons at the right size. In code it uses the Nova button, Nova icons and Rocket utilities, and it honors annotations such as an H2 for the largest number.

### 16:22 — Automated design review
A final skill uses **Playwright** to open Storybook and screenshot the component, does the same on the Figma side via MCP, and compares code and visuals for a match. Only minor visual notes remained.

### 17:12 — The lifecycle recap and business result
The full flow was: PRD, then draft, then prototype research, then handoff prep (drift check and annotations), then agent implementation, then review against the Figma design. Faster experimentation is credited with a **$1B increase in incremental monthly origination volume in Q1 2026**, which they call "what a connected system produces."

### 18:18 — Three closing principles
1. **Start small.** The naming, structure, components, decisions and context are "what gives AI something trustworthy to amplify."
2. **It's a blueprint, not a toolset.** The value is that Make, Code Connect and MCP work together, so the workflow is shared, expectations are clear and handoffs are faster without losing alignment.
3. **Design is at the center.** Speed is no longer the differentiator. Someone must decide what should happen, what matters to the user and what's true to Rocket. Building faster matters only if it is the right thing, built the right way, with the team aligned.

They close by returning to the crying statistic. Design can't remove the emotion from buying a home and shouldn't, but it can make sure those moments are supported by tools that are smart, fast and consistent enough.

## Notable Quotes
- "The token name tells you why it exists, not just the value it holds right now." [00:37]
- "We annotate for intent, development requirements, interaction states, content guidelines, the things that don't survive a screenshot but absolutely matter in production." [05:37]
- "The hardest part of going AI native isn't getting access to the tools. It's making sure the tools have something solid to build on." [18:22]
- "As AI and new tools make it easier to build these new experiences quickly, speed alone is no longer the differentiator." [19:17]

## Concepts Introduced
- [[AI-Ready Design Foundations]] — naming, structure, components and context as the thing AI amplifies
- [[Semantic Design Tokens]] — tokens named for intent, stored as Figma variables
- [[Design System]] — Nova, with token-resolved properties, annotations and attached code
- [[Code Connect]] — production code attached to each Figma component
- [[Model Context Protocol]] — Figma MCP as the agent's read/write path into the design system
- [[Agent Skill]] — Rocket's packaged MCP workflows for annotating, implementing and reviewing
- [[Context Engineering]] — staging and enriching what the coding agent sees
- [[Design System Drift]] — detached values and off-system assets caught by Check Designs
- [[Agent-Generated Design Annotations]] — an agent pins handoff questions onto layers
- [[Multi-Pass Component Implementation]] — draft, then annotations, then design-system substitution
- [[Design-to-Code Visual Verification]] — Playwright/Storybook vs Figma comparison
- [[Prototype-Based Variant Testing]] — blue vs green tested in a live chat prototype
- [[Shared Chat Prototyping Sandbox]] — company-wide Figma Make chat prototype with a node editor
- [[Rocket Assist]] — Rocket's AI chat surface
- [[Designing for Uncertain Moments]] — feeling, clarity, trust and lower cognitive load
- [[Connected Product Development Lifecycle]] — PRD-to-review flow where the tools work as one
- [[Designer as Judgment Layer]] — design decides what should happen once speed is cheap

## Connections to Other Talks
- **01 Figma Deep Dive: Agentic Workflows and the MCP** — the Figma MCP capabilities (component reads, annotations) that Rocket's skills are built on.
- **09 Designed to Be Read: Making a System AI Can Actually Use** (Harvey Whiting, Meta) — the same thesis that semantic, annotated design systems are the prerequisite for agent output.
- **07 Figma Deep Dive: Make** — Make as a prototyping and research surface, here a shared chat-flow sandbox.
- **12 Skill Issue: How We Built an OS for PMs at Figma** and **16 Best Practices Are Trapped in Your Head and Your AI Has No Idea** — encoding team know-how as agent skills.
- **06 How Structured Thinking Gives Your AI Superpowers** — structure before generation, mirrored in the staged implementation skill.
- **10 Designing in the Age of the 10x Engineer** and **13 AI Will Upend Your Process, for the Better** — role and process shifts when implementation gets cheap.
- **cs347 (HCI)** — prototyping, user research and design handoff fundamentals; **cs329a (agents)** — task decomposition and context management for coding agents; **own-your-intelligence-2026** talk 02 — context, not the model, as the usual cause of agent failure.

## Open Questions
- How often does the one-shot implementation actually succeed, and what does the failure path look like when the staged skill falls short?
- Who maintains Code Connect mappings and annotations as Nova evolves, and how is MCP-visible drift caught in code rather than just in Figma?
- How reliable is screenshot-based visual verification at catching interaction-state or responsive bugs that don't show in a single static capture?
- How was the $1B origination lift attributed to faster experimentation rather than to the acquisitions or market conditions?
- Does a two-variant color test in a simulated chat prototype predict behavior in the live Rocket Assist experience?
