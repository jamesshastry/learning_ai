---
type: Talk Notes
title: "The Metacognitive Design Loop"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "18"
speaker: Jenny Au & Mike Green
speaker_org: Epsilon
session_type: talk
video: https://youtube.com/watch?v=360gz1lqWt0
tags: [ai-workflow, design-systems, design-qa, metacognition, model-context-protocol, code-connect, self-correcting-agents, requirements-agents, design-governance]
timestamp: 2026-11-29T00:00:00Z
---

# The Metacognitive Design Loop

**Conference:** Config 2026 (Figma)
**Speaker:** Jenny Au (lead, UX QA engineering) & Mike Green (UI design lead) (Epsilon)
**Video:** [YouTube](https://youtube.com/watch?v=360gz1lqWt0)
**Format:** ~19 min talk

## TL;DR
Epsilon's small UX QA and UI design team governs more than 60 enterprise applications (audience builder, campaign management, loyalty programs) built on its Core UI design system. That system has 50+ components, 30+ sub-components, 200+ style tokens and 100+ rules, which the speakers multiply out to about 4 billion possible combinations. At that scale manual QA cannot keep up, and AI-generated UI makes the problem worse because generation is fast and cleanup is slow. They describe the failure as a **pendulum**: over-governance stalls the team, under-governance lets the product drift. Their answer is not a smarter model but an AI that **audits itself**. The **Metacognitive Design Loop** runs six steps: ingest, plan, build, self-check against Core UI, loop until every rule passes, then *solidify* each correction as a new rule committed to git. Standard AI stops at step three. Two tools support the loop. A **Core UI MCP server** gives the agent live Figma tokens, the current component catalog and an embedded UX QA tool grounded in a design-system knowledge base. A **BRD agent** interviews the product owner, maps plain-English requirements to Core UI components, flags gaps as "concept slots", and waits for explicit PO approval. Building Code Connect files exposed a naming mismatch between code and Figma ("two-tier" vs "double-tier" site header), which they treat as a prompting failure waiting to happen. When the agent still gets something wrong, they use the **IEU framework** (Identify, Evaluate, Update). They ask the agent *why* it made the choice, check that reasoning against the written standard, and encode a permanent rule, so a correction like "table header slots must match the data columns" only has to be given once. The sharpest point is that a "fix this" prompt repairs one instance, while a **metacognitive prompt** repairs the rule that produced it. They claim projects that took two months to build and QA now take two hours, and frame the role shift as moving from QA *gatekeepers* to *architects* of a shared QA mind.

## Key Takeaways
- **The problem is cleanup, not generation speed.** AI mockups built with a design system often take twice as long to fix (broken spacing, wrong tokens) as they saved. The talk sets out to remove that cleanup job.
- **At design-system scale, manual QA is impossible.** 50+ components × 30+ sub-components × 200+ tokens × 100+ rules gives about 4 billion combinations, "4 billion ways for something to go wrong."
- **The gatekeeper model breaks when you are outnumbered.** One small QA team against 20+ product designers and a dozen engineering teams (about 100:1) cannot be the final checkpoint before launch.
- **The pendulum of failure.** Over-governance means paralysis, pixel micromanagement and handoff friction. Under-governance means drift: small inconsistencies stack, developers make judgment calls, designers lose confidence. The goal is an equilibrium that keeps both speed and precision.
- **Move QA to the front of the workflow.** Requirements and design-system rules are enforced during generation, not in review after the build.
- **The fix is self-audit, not a smarter model.** "We didn't even need smarter AI. We needed an AI that could audit itself." In other words, metacognition: reflect on a mistake, diagnose it and rewrite the rule.
- **Six-step loop.** Ingest, plan, build, check against Core UI, loop until all rules pass, solidify new rules. Steps 4-6 are the additions. Step 6 turns every correction into a git commit, so the process improves with each use.
- **Ground the agent in a design-system MCP server.** The Core UI MCP pulls live Figma tokens and the latest component catalog ("no approximation, no assumptions"), runs every learned rule and self-corrects before a human sees output.
- **An embedded UX QA tool and knowledge base keep reviews anchored** to the source of truth, so the AI's reviews do not drift.
- **Lock in strategy early with a BRD agent.** "Core UI MCP protects the code; the BRD agent protects the strategy." The worst time to find out you are building the wrong thing is after design and development have started.
- **Interview the PO, don't start from a blank doc.** The BRD agent asks structured questions (who are the users, what is out of scope), or accepts an uploaded draft.
- **Flag gaps rather than hallucinate components.** When no Core UI component fits a requirement, the agent marks a "concept slot" on the code prototype or Figma file for designers to resolve later.
- **Explicit human approval gates handoff.** The BRD is only ready for prototyping once the PO has explicitly approved the plan.
- **Naming parity is a precondition for precise prompting.** Writing Code Connect mappings revealed the same component carried different names in code and in Figma/Storybook. Consistent naming is about predictability, not style.
- **IEU: identify, evaluate, update.** "We stopped fixing bugs and we started mentoring logic." Ask the AI why, compare its reasoning with the standard, and update the rules engine. It works like mentoring a junior assistant who only needs to be told once.
- **Ungoverned agentic workflows can leave you worse off than before.** A broken table grid creates mistrust and "can set governance back further than where we started."
- **Invisible rules get lost in handoff.** Table-grid alignment and modal button hierarchy are the kind of tacit knowledge the loop needs to make explicit.
- **Generated output can go back to Figma.** The pipeline can turn a PM concept, a whiteboard photo, a BRD or a single prompt into coded prototypes, and then push them to Figma with auto layout, theming and accessibility already applied.
- **Claimed impact: two months down to two hours** for build plus QA, "without sacrificing a single pixel of precision."
- **The architect's challenge:** treat the design system as code, mentor your AI (ask *why* it chose that spacing), and build an immune system so the same bug doesn't come back every sprint.

## Detailed Notes

### 00:00 — The cleanup problem
They open with a show of hands: who has used AI to generate a UI mockup with their design system, then spent twice as long fixing spacing and design tokens? Most of the room raises a hand. AI brings speed but leaves "a massive cleanup job." Jenny leads Epsilon's UX QA engineering team and Mike is UI design lead. Their goal is to remove generative design issues by changing how production works.

### 01:01 — Why gatekeeper QA stops working
QA is usually the final gate before launch, and it slows everything down. Epsilon's team is tiny compared with 20+ product designers and a dozen product engineering teams, "outnumbered a hundred to one". It oversees UI governance for 60+ complex applications. Add fragmented workflows (BRD to Figma, code to Figma, various daily AI tools) across a portfolio that size and the gatekeeper model breaks. A design system is supposed to make teams fast, but their design-to-dev handoff had become "a place where speed went to the graveyard."

### 02:10 — Core UI by the numbers
Epsilon unifies its portfolio on the **Core UI** design system: 50+ components, 30+ sub-components, 200+ style tokens and 100+ strict rules and patterns. Multiplied together, that is about 4 billion possible combinations. Checking every detail by hand doesn't just get harder at that scale, it becomes impossible, and when manual QA fails the whole product pipeline fails with it.

### 03:06 — The pendulum of failure
- **Over-governance leads to paralysis.** Hand-checking every rule and micromanaging pixels halts the workflow, innovation fades and handoff turns into friction.
- **Under-governance leads to chaos.** Inconsistent enforcement causes subtle drift. Spacing feels off, components behave differently, edge cases are missed. Developers end up making judgment calls and designers lose confidence. "It's not one huge failure, but a thousand tiny ones."
- They want neither speed alone nor control alone, but an **equilibrium**: move fast without losing precision. The way to get there is to move QA to the very front of the workflow and train agents to enforce rules automatically, so designers can "stop playing the design police."

### 04:52 — The insight: metacognition
The problem wasn't AI capability or tooling. What they needed was an AI that could audit itself. They define metacognition as "thinking about thinking," the ability to reflect on a mistake, diagnose it and rewrite the rules so it doesn't recur.

### 05:22 — The six-step Metacognitive Design Loop
1. **Ingest**, 2. **Plan**, 3. **Build**: the familiar steps. "Standard AI stops at step three" and throws its output over the fence for humans to fix.
4. **Check**: the AI audits its own work against Core UI.
5. **Loop**: it iterates automatically until every rule passes.
6. **Solidify**: new rules are made permanent. Every correction triggers a **git commit**, so the process gets smarter and more reliable each time it runs.

Their framing: "We aren't just generating UI. We are building a shared QA mind."

### 06:28 — Tool 1: the Core UI MCP and its UX QA tool
- A custom **MCP server** with direct access to live Figma tokens ("no approximation, no assumptions").
- It builds only from the latest Core UI component catalog, runs every rule it has learned and self-corrects repeatedly before a human sees the first output.
- Inside the MCP sits a dedicated **UX QA tool**. Every review is grounded in an embedded **Core UI knowledge base**, so the AI never drifts from the source of truth. They call this "proactive architecture."

### 07:17 — Tool 2: the BRD agent
"Core UI MCP protects the code. The BRD agent protects the strategy." Strategy has to be locked in early because the costliest moment to find a wrong requirement is after design and development start. AI speeds up exploration but "doesn't replace the rigor." The team still iterates, verifies and tests against concrete requirements, with no "prompting, walking away, and calling it done."

Three-step BRD workflow:
1. **Set up**: the agent interviews the product owner with structured, focused questions (who the users of this feature are, what is explicitly out of scope). The PO can upload an existing draft instead.
2. **Generation**: the agent assembles a plan and translates plain English into specific Core UI components. Where no component matches a feature, it flags a **concept slot** on the code prototype or Figma file for designers to review later.
3. **Review and approve**: the human-in-the-loop step. Only after the PO explicitly approves is the BRD ready for prototyping handoff to designers.

### 09:53 — Code Connect exposes a naming mismatch
They use Figma's **Code Connect** to sharpen the MCP workflow. Writing the Code Connect files showed that the coded library and the design files "were not speaking the same language." The coded library called a component the *two-tier site header*, while Figma and Storybook called it the *double-tier site header*. One component had two names, which is "a prompting failure just waiting to happen, and it actually did." Consistent naming is what makes precision and predictability possible.

### 10:44 — The IEU framework
Even with everything aligned, the AI will sometimes misread intent. That is when they apply **IEU**:
- **Identify** the heuristic by asking the AI "why did you do that?"
- **Evaluate** the gap between its reasoning and the exact design standard.
- **Update** the rules engine so the same mistake never happens again.

"We stopped fixing bugs and we started mentoring logic." It is like mentoring a junior assistant, except you only have to correct them once.

### 11:33 — Worked example: the broken table grid
An agent-built table looked "finished" to the AI, but it had treated the header and the data rows as two separate layout problems. The columns don't line up and the grid is broken, which anyone who knows the system spots at once. Errors like this create friction and mistrust, and ungoverned agentic workflows "can set governance back further than where we started."
- **Gatekeeper response:** update the design file, or leave a Jira/PR comment for a developer. That fixes one instance.
- **Architect response:** find out *why* it failed so it never happens again. The standard is that a table is one continuous vertical grid and header slots must match the content slots beneath them.
- **Non-metacognitive prompt:** "Hey AI, fix this header alignment." The AI eventually guesses a fix, but the bug keeps coming back.
- **Metacognitive prompt (IEU):** identify why the agent used the wrong number of header slots, evaluate by explaining that header columns must match data columns, then update by encoding a permanent rule for all layout distribution. Making the AI reflect on the grid is what stops the bug from recurring.

### 13:48 — Invisible rules and handoff debt
Rules range from simple (table header alignment) to nuanced (**modal button hierarchy**). These are the invisible rules that get lost in development handoff. Mike knows the visual logic behind modals and Jenny knows how to validate the UX intent in QA. When product teams assemble pages from Core UI components without that governance layer, they "generate classic tech debt fast, and it compounds," and the designers are back to being gatekeepers. Encoding these rules for agents breaks the back-and-forth cycle, reduces human error at the source, and means "less time correcting and more time perfecting."

### 14:50 — Self-governance and the browser as canvas
The loop moves the team to "true self-governance": design intent is validated programmatically against the standard before an engineer sees it. Any starting point works, whether a PM's conceptual prototype, a whiteboard photo, an updated BRD or a single prompt. The pipeline produces coded prototypes and can also send them **back to Figma** with auto layout, theming and accessibility applied, so the work starts from precision instead of from scratch. The **browser becomes the canvas** for final adjustments. When the agent works with Core UI and live CSS custom properties, design decisions stop being theoretical. For people who work at the design-engineering boundary, they describe Code Connect and A2UI as the means of closing the loop between what gets designed and what gets built.

### 16:12 — Impact and the blueprint
Claimed result: projects that took **two months** to build and QA now take **two hours**, with no loss of pixel precision. The blueprint:
1. Build a **BRD agent** to standardize strategy and bring QA to the front of the line.
2. Ground AI in an **absolute source of truth**, which for them meant their own Core UI MCP plus Code Connect so design and code use identical names.
3. Stop checking every detail and let the **loop** do the self-correction. Treat the **browser as your canvas** so output is production-ready.
4. **Mentor your AI with IEU** so rules are encoded and bugs don't repeat.

### 17:30 — From gatekeepers to architects
Combined, these tools create a **shared QA mind**: the team is no longer outnumbered 100:1 or playing design police. Designers stop handing off intentions and hoping they survive translation. They generate real front-end screens that prove design intent before engineering is involved, closing "a huge gap that has existed in our industry for a long time." The team becomes the human in the loop and gets its focus on craft back.

### 18:25 — The architect's challenge
You don't need 60 apps to start, only a change in how you think about your tools:
1. Treat your **design system as code**, not static pages.
2. **Mentor your AI**: instead of "fix the spacing," ask *why* it used that spacing.
3. Build an **immune system** so the same bug doesn't come back every sprint, and encode your corrections.

They point attendees to a QR code for their prompts, templates and an internal tool for building your own IEU framework.

## Notable Quotes
- "We didn't even need smarter AI. We needed an AI that could audit itself. We needed metacognition." [04:59]
- "Standard AI stops at step three. It builds and then it throws the output across the fence for us to fix." [05:32]
- "Core UI MCP protects the code. The BRD agent protects the strategy." [07:23]
- "We stopped fixing bugs and we started mentoring logic." [10:56]
- "When agentic workflows run without governance, they just don't produce mistakes. They can set governance back further than where we started." [12:02]

## Concepts Introduced
- [[Metacognitive Design Loop]] — six-step ingest/plan/build/check/loop/solidify pipeline in which the agent audits and improves itself
- [[Metacognition]] — "thinking about thinking": reflecting on a mistake, diagnosing it and rewriting the rule
- [[IEU Framework]] — Identify, Evaluate, Update: the method for turning one correction into a permanent rule
- [[Metacognitive Prompt]] — a correction prompt that asks the model why it erred and encodes the fix as a rule
- [[Pendulum of Failure]] — the swing between over-governance (paralysis) and under-governance (drift)
- [[Shift-Left Design QA]] — enforcing design-system and requirement rules at generation time instead of at the launch gate
- [[Design System MCP Server]] — Epsilon's Core UI MCP that feeds live tokens, components and rules to agents
- [[Business Requirements Document Agent]] — agent that interviews the PO, maps requirements to components and waits for approval
- [[Concept Slot]] — a flagged placeholder where no existing component fits a requirement
- [[Code Connect]] — Figma's code-to-component mapping, used here to enforce design/code naming parity
- [[Design-Code Naming Parity]] — the same component carrying the same name in code, Figma and Storybook
- [[Committed Rule Learning]] — each correction saved as a versioned rule (git commit) that the agent applies from then on
- [[Invisible Design Rules]] — tacit standards (grid alignment, modal button hierarchy) lost in handoff unless written down
- [[Shared QA Mind]] — accumulated, team-wide rule memory that replaces manual design policing
- [[Gatekeeper-to-Architect Shift]] — the QA and design role moving from end-of-line checks to designing the governance system
- [[Design System as Code]] — treating the design system as machine-readable, enforceable code rather than static documentation pages

## Connections to Other Talks
- **01 Figma Deep Dive: Agentic Workflows and the MCP**: Figma's own MCP and Code Connect, the platform pieces Epsilon builds its Core UI MCP on top of.
- **09 Designed to Be Read: Making a System AI Can Actually Use (Harvey Whiting, Meta)**: also about making a design system legible to agents. Naming parity and an embedded knowledge base are Epsilon's version of this.
- **11 Preparing Rocket for the AI Era**: another case of getting a design system ready for agents, including design-system drift.
- **16 Best Practices Are Trapped in Your Head and Your AI Has No Idea (Harald Kirschner)**: the same theme as "invisible rules". Tacit standards have to be written down for agents, and IEU is one way to capture them one correction at a time.
- **14 Own the Loop (Setor Zilevu, Figma)**: designers owning the evaluation loop. Epsilon's self-check step works like a rules-based eval inside generation.
- **13 AI Will Upend Your Process (Justin Meyer, Bitovi)** and **10 Designing in the Age of the 10x Engineer (Andy Zhang)**: process and role shifts in AI-driven design-to-code.
- **06 How Structured Thinking Gives Your AI Superpowers (Atlassian)**: structured requirements up front, comparable to the BRD agent's interview step.
- **Repo links**: self-critique and Reflexion-style loops in agent courses (cs329a); agent governance talks in agentic-ai-summit-2026 (e.g. governance as code); human-AI interaction and the gulf of evaluation in cs347 (HCI).

## Open Questions
- How is the "loop until every rule passes" check implemented: deterministic linting against tokens and layout, an LLM judge, or both? And how do they handle rules that conflict or that the loop can't satisfy?
- What stops the committed rule set from growing into an unmaintainable or contradictory pile? Is there review, pruning or regression testing of learned rules?
- Is the "two months to two hours" figure measured end to end, including human review and engineering integration, or only prototype generation?
- How reliable is asking the model "why did you do that?" Self-explanations can be post-hoc rationalizations, so a rule encoded from a wrong diagnosis could fix the symptom and miss the cause.
- How do concept slots get resolved, and do new components then go back into Core UI and the MCP catalog?
- How does the approach scale across 60+ apps with product-specific exceptions to global Core UI rules?
