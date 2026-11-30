---
type: Talk Notes
title: "Designed to Be Read: Making a System AI Can Actually Use"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "09"
speaker: Harvey Whiting
speaker_org: Meta
session_type: talk
video: https://youtube.com/watch?v=TQaYwH6f4DA
tags: [ai-workflow, design-systems, model-context-protocol, golden-sets, context-engineering, agent-skills, figma-make, ai-slop, design-agents]
timestamp: 2026-11-29T00:00:00Z
---

# Designed to Be Read: Making a System AI Can Actually Use

**Conference:** Config 2026 (Figma)
**Speaker:** Harvey Whiting (Meta)
**Video:** [YouTube](https://youtube.com/watch?v=TQaYwH6f4DA)
**Format:** ~15 min talk

## TL;DR
Harvey Whiting of Meta's design organization tells the story of a Figma and Meta partnership that took AI-generated design for Meta's ads products from **"AI slop"** (fast but wrong) to output that meets Meta's design-system bar. Across every model and tool, the early output failed the same three ways: **low fidelity** (wrong type, inconsistent color, missing or malformed components), **low repeatability** (the same prompt gives a different result each time, which erodes trust) and **collapse under complexity** (a single form is fine, a full Ads Manager flow falls off a cliff). The team traced this to three root causes: **proprietary dependencies** that a model trained on the open web cannot know about, a **design system with hundreds of components** and do's and don'ts that are hard even for humans to hold in their heads, and the **unrealistic expectation that AI should one-shot** what an experienced designer iterates on several times. The fix began by getting scientific. They built **golden sets** of test cases with metrics and set a goalpost of 80% "high accuracy" (production-ready, using every component it should). Through iterative reprompting they rebuilt components pixel-exactly and captured strict usage guidelines in a **Figma Make template**, which reached 87%. Manual loops don't scale, so they then built an early **Model Context Protocol** server that exposes every dimension of the design system (tokens, components, documentation, content standards, illustrations) so any AI tool can pull exactly the context it needs when it needs it. Integrated into Figma Make, this gave design-system-aligned output in one shot with no template. His forward model is a three-layer stack, **context → skills → agents**, and his sharpest line is that "anything that is not specified is randomized," or falls back to a web convention you never agreed to. The practical advice is to audit your design system for machine readability, treat iteration as the workflow rather than a workaround, and have context and skills ready before agents become production-ready.

## Key Takeaways
- **AI slop is "fast but wrong."** Generated designs look plausible, with sensible layouts and close-enough spacing, but next to a real design system they show missing states, components that don't exist and content that breaks every guideline.
- **"Close enough" doesn't cut it at Meta's scale.** Every surface, from Instagram to Ads Manager, serving millions of businesses and billions of people, has to meet the design-system bar.
- **Failure mode 1, low fidelity.** Wrong typography, inconsistent color, missing or malformed components: things any design review would flag. This held regardless of model or tool.
- **Failure mode 2, low repeatability.** The same prompt yields a different result every time, and that unpredictability erodes trust.
- **Failure mode 3, collapse under complexity.** AI handles a single form acceptably, but quality falls off a cliff on a full Ads Manager experience.
- **The adoption barrier is quality, not speed.** "Designers will not use a tool where speed comes at the cost of quality." Without quality control, faster generation just means more rework, more engineer confusion and more cost. "Speed without quality is just expensive noise."
- **Root cause 1, proprietary dependencies.** Meta products use internal code libraries that an agent trained on the open web cannot bridge to: "it doesn't know what it doesn't know."
- **Root cause 2, design-system complexity.** There are hundreds of components and primitives across type, color, spacing, patterns, interactions and content design, with do's, don'ts and intentional tension between simplicity and sophistication.
- **Root cause 3, the one-shot fallacy.** Teams expected AI to one-shot what an experienced designer would iterate on through several rounds of feedback. If iteration is how designers reach quality, give the model the same chance.
- **Golden sets make quality measurable.** A golden set is a large collection of test cases. Run the system through them repeatedly, attach metrics, then isolate where it went wrong, reprompt and get it back on track.
- **Set an explicit goalpost.** The pilot bar was at least 80% "high accuracy", meaning perfect, production-ready and using every component it should. The template approach reached 87%.
- **Pixel-exact component rebuilds plus strict guidelines, packaged as a Figma Make template,** gave the first output that matched the target. The model also learned from its mistakes within a session and course-corrected.
- **Manual feedback loops don't scale, so context delivery has to.** Meta built an early Model Context Protocol server covering color, type, spacing, components, component documentation, content standards and illustrations.
- **MCP in Figma Make produced aligned output in one shot, with no template.** It was co-developed as a new capability, and connectors and MCP are now broadly available in Figma.
- **Context reaches past code into judgment.** MCP let the model use content standards, an area that needs a large amount of context and judgment.
- **The stack is context, then skills, then agents.** Context is knowledge, and skills are knowing how to apply it. "A model that knows your color tokens is useful, but a model that knows exactly when to use them and why is powerful." Agents combine the two.
- **Get the context foundation right or you build on sand.** If the design system isn't structured so AI can consume it, everything above it is unstable.
- **Unspecified means randomized.** Anything not specified is either random or follows a web convention you never defined.
- **Agents expand scope rather than replace designers.** You can hand an agent a task in the evening and review results in the morning, or spin up ten directions with an agent per screen and get a whole feature from about six words. "The designers on our teams aren't doing less. They're thinking bigger."
- **Design is becoming multimodal through translation.** Swift, HTML and Figma designs are "all just code," and LLMs can translate between them with little context loss, so work can move between prototype, Figma and product in both directions.

## Detailed Notes

### 00:12 — Opening: the slop problem at Meta's bar
Whiting, from Meta's design organization, frames the talk around what "everyone in this room is quietly wrestling with": AI slop. A few months earlier, Meta had capable models that held "the knowledge of the entire internet" but lacked taste. They didn't know how Meta's design systems work or the difference between close enough and right. At Meta's scale every surface has to meet the design-system bar, and AI couldn't do that out of the box. The talk follows a Figma and Meta design partnership to improve Figma Make's ability to work within a design system, from "wobbly early iterations" to results near the quality bar, and then the foundations for agentic design.

### 01:40 — Why now: the vibe-coding explosion
Vibe coding has gone mainstream. People build whole apps from a prompt, AI design tools ship faster than predicted, and each week brings a tool that promises to turn a napkin sketch into production UI. The catch is that most of this output doesn't hold up at scale. It looks plausible, but next to an actual design system the gaps are everywhere: missing states, invented components and content that violates guidelines. He calls this both the most exciting and the most dangerous era for AI design tools. AI is already in the workflow; the real question is "whether we let it ship slop, or we teach it taste."

### 02:55 — "Fast but wrong": three failure modes
Meta experimented with AI-generated design for its ads products. Regardless of model or tool, the output failed in the same three ways:
1. **Low fidelity:** wrong typography, inconsistent color, missing or malformed components.
2. **Low repeatability:** the same prompt gives a different result every time, which erodes trust.
3. **Context collapse under complexity:** acceptable on a single form, a cliff on a full Ads Manager experience.

### 03:53 — The speed-quality paradox
The third failure creates an adoption barrier, which he repeats for emphasis: designers will not use a tool where speed costs quality. The paradox is that AI generates faster, but without quality control that speed becomes rework for designers, confusion for engineers and cost for the company. Hence "speed without quality is just expensive noise," and the conclusion that **quality has to be solved first**.

### 04:35 — Three root causes
- **Proprietary dependencies.** Products are built on internal code libraries, and a model trained on the open web has no way to bridge that gap.
- **Design-system complexity.** There are hundreds of components and sprawling primitives across type, color, spacing, patterns, interactions and content design, plus do's and don'ts and deliberate tension between simplicity and sophistication. That is hard for a human to hold in their head, let alone a model.
- **Unrealistic expectations.** Teams expected a one-shot result for work that an experienced designer would iterate on with multiple rounds of feedback.

He calls the third the key insight: if iteration is how designers get to quality, give AI the same opportunity.

### 05:47 — Getting scientific: golden sets and a goalpost
They set up **golden sets** ("a fancy word for lots of test cases"), ran the system through the same cases repeatedly and attached a metric to each. With measurement in place you can give feedback, reprompt, isolate exactly where it went wrong and get it back on track. They also fixed a goalpost: if prototypes reached at least **80% high accuracy**, where high accuracy means perfect and using every component it should, the output was good enough to take seriously. This is eval-driven development applied to design generation.

### 06:40 — Pixel-exact components and the Make template (87%)
Using this loop they **rebuilt components pixel-exactly** ("not close enough, exact"), and the model learned from its mistakes within a session and course-corrected. They took the iterated components, added **strict guidelines** on how the agent should use them and captured it all in a **Figma Make template**. The pilot hit **87%**, above the bar, where high accuracy means free of issues and production-ready. The slide showed a target design on the left and successive iterations on the right: wobbly at first, then matching the target.

### 07:44 — Scaling context delivery with MCP
Manual feedback loops don't scale, so Meta needed "a context delivery system that could operate at Meta scale." They began building on what was then a new protocol, MCP, and asked whether **every dimension of the design system** could be captured in it: color, type, spacing and components, but also the documentation around components, content standards and illustrations. The goal was for any AI tool to get exactly the context it needed at the moment it needed it. Working with Figma, they integrated this into Figma Make as a newly co-developed capability. The result was design-system-aligned output **in one shot, without a template**. It also extended past component code into content standards, where a lot of context and judgment is needed. Connectors and MCP are now generally available in Figma.

### 09:17 — The layered stack: context, skills, agents
He presents a three-layer model he sees as the industry's path forward:
- **Context (foundation).** "If you get nothing else from this talk, get this": get your context foundations right, because everything depends on them. A design system that AI can't consume means "you are building on sand."
- **Skills.** Figma is launching skills natively. Context is knowledge and skills are how to apply it, as in his color-token line about knowing when and why to use them.
- **Agents.** Agents take the skills and the foundational context together, and "some magical things start to happen."

### 10:50 — What agents unlock
His framing is that this expands what's possible rather than replacing designers. You can give an agent a task in the evening and get results in the morning, or jam with it to align on expectations and form a plan. If you want ten directions, you can have an agent on every screen. The demo produced the design for an entire feature from about six words. The workflow becomes seed idea, full concept, then iterate and give feedback at a pace that wasn't possible before. "The designers on our teams aren't doing less. They're thinking bigger."

### 11:48 — Cheat sheet: three things to take home
1. **Audit your context.** Ask whether an AI could consume your design system. Are tokens documented? Are components structured with clear rules? Anything unspecified is randomized or falls back to a web convention you never agreed on. This is the top priority.
2. **Embrace the feedback loop.** Don't expect one-shot perfection; treat the model like a collaborator. You wouldn't tell a new designer "go do this." You would explain the customer, the problem, the context they need and how to proceed. Reprompting and correcting is "not a workaround. That's the workflow." Models trained on imperfect humans are imperfect too.
3. **Prepare for agents.** The teams with context and skills ready will move fastest when agents become production-ready.

### 13:17 — From slop to quality at scale
They went from AI slop to quality at scale "not overnight," through deliberate, unglamorous work on foundations. The designers' early skepticism "was earned." Now design intent flows from design to prototype to product and back again: "not perfectly, not everywhere, not yet," but the context, skills and agents are real and improving every week.

### 14:05 — Design becomes multimodal
The paradigm shift is that **design is becoming multimodal**. LLMs are very good at translation, and Swift, HTML and Figma designs are "all just code" that can move between media with little to no context loss. You can bring a web prototype back into Figma design, or gather comments on a design and push the changes back into the prototype. His closing image: if the wobbly lines in his diagram were straight, you could pull a version of the production product out "like a ball of clay," reshape it and put it back. He says this already works at Meta and improves daily.

## Notable Quotes
- "The question is whether we let it ship slop, or we teach it taste." [02:47]
- "Designers will not use a tool where speed comes at the cost of quality." [03:57]
- "Speed without quality is just expensive noise." [04:25]
- "Anything that is not specified is randomized, or aligns to some web convention that you didn't define or agree upon." [12:10]
- "That's not a workaround. That's the workflow." [12:51]

## Concepts Introduced
- [[AI Slop]] — AI design output that is fast and plausible but wrong against a real design system
- [[Speed-Quality Paradox]] — faster generation without quality control just creates rework and cost
- [[Generation Repeatability]] — whether the same prompt gives consistent output; low repeatability erodes trust
- [[Context Collapse Under Complexity]] — quality holds on a single form but falls off a cliff on full product flows
- [[Proprietary Dependency Gap]] — internal libraries that a model trained on the open web cannot know about
- [[Golden Set]] — a large set of test cases run repeatedly with metrics to measure generation quality
- [[Iterative Refinement]] — reprompting and correcting as the route to quality instead of expecting a one-shot result
- [[Pixel-Exact Component Rebuild]] — iterating components until they match the source exactly, not "close enough"
- [[Figma Make Template]] — rebuilt components plus strict usage guidelines packaged for the agent
- [[Model Context Protocol]] — the protocol Meta used to deliver design-system context to any AI tool on demand
- [[Design System MCP Server]] — an MCP server exposing tokens, components, docs, content standards and illustrations
- [[AI-Readable Design System]] — a design system structured and documented so a model can consume it
- [[Context-Skills-Agents Stack]] — a three-layer model with context at the base, skills above it and agents on top
- [[Skills Layer]] — knowing how and when to apply design-system knowledge, on top of the knowledge itself
- [[Under-Specification of Requirements]] — anything unspecified gets randomized or defaults to web conventions
- [[Multimodal Design Translation]] — LLMs translating designs across Swift, HTML and Figma with little context loss

## Connections to Other Talks
- **01 Figma Deep Dive: Agentic Workflows and the MCP** — Figma's side of the MCP and connector capability that this talk says Meta co-developed.
- **07 Figma Deep Dive: Make** — Figma Make is the tool where both the 87% template and the one-shot MCP results were reached.
- **02 Figma Deep Dive: Agents** and **08 Agent-Built Plugins** — the agent layer at the top of Whiting's stack.
- **12 Skill Issue: How We Built an OS for PMs at Figma** — the skills layer in practice.
- **16 Best Practices Are Trapped in Your Head and Your AI Has No Idea** and **06 How Structured Thinking Gives Your AI Superpowers** — the same thesis that unwritten knowledge has to be made explicit for models.
- **11 Preparing Rocket for the AI Era** — another design-system team getting ready for AI consumption.
- **14 Own the Loop: How Designers and Researchers Win with AI Evals** — golden sets and accuracy goalposts are an eval loop run by designers.
- **own-your-intelligence-2026, talk 02 (Harrison Chase)** — "bring context to the model at the right point in time" is the same principle as Meta's MCP context delivery, and both locate failures in bad context more than bad models.
- **agentic-ai-summit-2026** — the Skills Layer concept and Under-Specification of Requirements also appear there.
- **cs329a / cs329z (agents)** — context engineering and agent skills; **cs347 (HCI)** — design systems, trust and iterative design.

## Open Questions
- How was "high accuracy" scored on the golden set: by human designers, automated visual diffing, or a model judge? And how many cases made up the 80% and 87% figures?
- Does the one-shot MCP result hold up on the full Ads Manager flows where quality originally collapsed, or mainly on smaller screens?
- How does Meta keep the MCP server's context in sync as the design system changes, and who owns the content standards it exposes?
- Where exactly is the line between context and skills? Is a usage guideline such as "when to use this token" context or a skill?
- If design moves freely between Swift, HTML and Figma, which artifact is the source of truth, and how are conflicting edits reconciled?
- Does low repeatability go away with better context, or does it need sampling controls or verification on top?
