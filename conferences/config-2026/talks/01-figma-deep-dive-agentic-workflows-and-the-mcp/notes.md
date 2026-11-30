---
type: Talk Notes
title: "Figma Deep Dive: Agentic Workflows and the MCP"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "01"
speaker_org: Figma
session_type: talk
video: https://youtube.com/watch?v=D5WUW9X_-L0
tags: [ai-workflow, model-context-protocol, code-connect, design-systems, design-tokens, agent-skills, cognitive-surrender, spec-driven-development, figjam]
timestamp: 2026-11-29T00:00:00Z
---

# Figma Deep Dive: Agentic Workflows and the MCP

**Conference:** Config 2026 (Figma)
**Speaker:** Figma team (Figma)
**Video:** [YouTube](https://youtube.com/watch?v=D5WUW9X_-L0)
**Format:** ~32 min talk

## TL;DR
A Figma design-systems engineer argues that **AI speeds up execution, not clarity**, and that the main risk of agentic design workflows is **cognitive surrender**: taking an LLM's judgment as your own and skipping both the validation and the work of forming a point of view. Polished output used to signal that someone had thought hard, because you couldn't reach high fidelity without making decisions. Now it is "built on averages" and can pull you off course. His answer is a **consideration imperative**: put clarified intent at the front of the process, treat **design as a specification** rather than a preview (spec-driven development), and give agents **precise context instead of verbose context**. The central technical claim is that design systems are a precise language that "fits more intent into less surface area". By default, Figma's MCP server describes a table component as pages of React and Tailwind (an "encyclopedia of cheese"). A **Code Connect** snippet says the same thing in a few lines of production Svelte. With the precise version, agents write a larger share of the code, the total code shrinks, AI usage drops, and less tech debt piles up. He then sketches **hyper-tokens**: named, semantic style fragments, generalized from text styles, that sit between tokens and components. These live in a strongly typed schema (built on the DTCG token spec) that compiles deterministically into Figma libraries, CSS, Svelte components, Storybook, Code Connect and skills. For skills, he says you should not hand-edit agent-written markdown. Keep a human-maintained **source of truth in FigJam** and let each agent compile its own skill from it, after a "homework assignment" with an answer key. Over MCP, FigJam also becomes an **agentic interface**: agents post plans and results back onto the canvas. He closes with a one-night build of an interactive site for his audio-encoded-in-images project, which used Figma's design agent, hyper-token analysis, three Make explorations and coding agents coordinated through a FigJam board.

## Key Takeaways
- **AI accelerates execution, not clarity.** If anything, AI can get in the way of clarity. Clarity has to come from you at the start of the process.
- **Cognitive surrender** means adopting an LLM's judgment as your own, which spares you validation and the effort of a distinct point of view. The speaker admits it hit him while preparing this very talk: he burned tokens and time waiting for LLMs to give him conviction, then pivoted the talk a week out.
- **Polish is no longer a quality filter.** High fidelity used to require decisions about the surrounding problem. A model given no context produces polish "built on averages", and its completeness can pull you off your intended path.
- **"What are you 100xing?"** Without up-front clarity, AI speed-up is "at best multiplication by zero."
- **The software lifecycle is hitting the same wall.** A Google white paper he cites says low-investment vibe coding creates long-term maintenance friction and dead-ends complex systems. The alternative is upfront platform design: APIs, deterministic layers and structured agentic context.
- **Shipping the wrong thing is the biggest threat in design.** His framework runs from *could exist* (divergent) to *should exist* (converge on intent) to *does exist* (execute). The talk focuses on making the should-to-does step efficient.
- **Design is a specification, not a preview.** He says spec-driven development has improved his LLM results, especially for design work. Good specs are precise, and design systems are a precise language.
- **Abstraction compresses intent.** Raw values become design tokens, which carry both light and dark modes and so hold twice the information. Tokens become a component, and one short name stands in for the focus ring and all of the interactivity.
- **Code Connect gives agents the production component** over MCP. The snippet can include a literal string label so the agent infers the right kind of message, and a stubbed event handler that reminds the LLM the code is representational and still needs wiring.
- **Verbose context wastes tokens.** By default, MCP describes a Figma table faithfully as React and Tailwind, so much code that he had to set the font to 7pt to fit it on a slide. Almost none of it helps with generating design-system-backed code.
- **Precise context gives leaner code and lower AI usage.** With Code Connect snippets, agents write more of the code, there is less code in total, and sometimes less AI is needed. The extra code produced from vague context is tech debt.
- **Precise context makes agents affordable.** The general lesson goes beyond Code Connect: precise context lets agents do more of the work, write better code and use less compute.
- **Code Connect updates this year:** a framework-agnostic template API, slot rendering for complex components, MCP tools to publish Code Connect and to understand a library in Code Connect terms, and a Code Connect skill.
- **Hyper-tokens fill the gap between tokens and components.** They are semantic style fragments, like text styles extended to shape, layout, surface effects, transforms and motion. Agents can refer to a whole bundle of styles by one name instead of inferring each property.
- **Compile the design system from one schema.** A strongly typed, form-agnostic JSON schema (DTCG tokens plus hyper-token structures plus component recipes) compiles deterministically into Figma variables, styles, components, icons, Code Connect, CSS, Svelte components, Storybook stories, rules and skills.
- **Hyper-tokens act as an index of design thinking.** You can see which components share a style fragment and bind many properties to variables in a few clicks.
- **"Skills don't replace your expertise, they deploy it."** Editing agent-written skill markdown by hand is like editing minified code. Handing the edits back to the agent is cognitive surrender again.
- **Keep one context source and let agents compile their own skills.** Agents have different requirements and biases, so each compiles a skill aimed at itself from a single human-curated source, and you can regenerate whenever the model or skill conventions change.
- **Give the agent homework before it writes the skill.** It writes Code Connect for three components, compares its work with an answer key, and then writes the skill from what it learned. The aim is experience, not perfect output.
- **Use FigJam as an agentic interface.** Agents read a prompt section, work in Figma and the codebase, and write plans and results back to the board. Specific onboarding code blocks cut the amount the agent has to infer.

## Detailed Notes

### 00:19 — Framing: design context everywhere
The talk covers good design context across design systems, Figma's MCP server and design agent, Code Connect, Make and FigJam. The starting point is that good things take time, while everyday pressure to move faster leaves little room for real design thinking and creates uncertainty. He recaps the past year: the MCP server launched and gave LLMs context from Figma Design, Make and FigJam. It was then combined with the plugin API so agents can **write** to Figma and FigJam. Now Figma's design agent works on the canvas too. Output went up, but the uncertainty stayed: do I need to learn an IDE or CLI, can I afford the latest model, "am I just a command line spinner designer now?"

### 02:15 — Cognitive surrender
He defines **cognitive surrender** as adopting an LLM's judgment as your own, which relieves you of validation and of the work needed for a distinct point of view. He says it is not just theory and that he slipped into it more than he expected, both at Figma and in his creative practice. Preparing this talk, he went down the wrong path waiting for LLMs to give him "clarity and conviction" before he pivoted. He offers possible reasons: fear that his ideas aren't good enough, fear of falling behind, wanting to fit in. The line he keeps coming back to is that **AI accelerates execution, not clarity**.

### 03:42 — The polish trap
In his illustrated example, someone sits at a prompt box with "the back of a napkin and a dream," types "computer, make this good," and gets something polished back. We have learned to trust polish as a sign of consideration, because polish used to be a natural quality filter: you couldn't reach that fidelity without deciding things about the problem. Unless you give the LLM that context, it can't make similar decisions. The result is built on averages and leaves out everything you haven't considered yet, so it is polished on the surface and much less meaningful underneath. The biggest risk is that polish seduces you onto a different path than you would have taken after time with your own ideas. He shows his own first attempt at generating an image with its flaws, and notes that a more descriptive prompt did better than adding an image reference.

### 05:39 — The same tension across the SDLC
He cites a recent Google white paper on intent in agentic coding. It says low-investment vibe coding leads to high friction for long-term maintenance and to a dead end for complex systems. The alternative it gives is **upfront platform design**, meaning investment in APIs, deterministic layers and structured agentic context. That costs more up front but pays off in maintainable software. For design, he asks "what are you 100xing?" Without clarity up front, the speed-up is multiplication by zero. He proposes a **consideration imperative**: put clarified intent at the front of the process to resist cognitive surrender.

### 07:12 — Could, should, does
The hardest part has always been shipping the *right thing*, not the right code. Rolling back a feature or making the wrong impression on users is expensive. His process model:
- **What could exist**: maximize divergent thinking.
- **What should exist**: refine intent together and converge. This is where you describe what you mean to make real.
- **What does exist**: execute the plan and take the intent to production.

Each step has friction, some good and some bad. Design systems and LLMs can help at every step, but the talk concentrates on going from should to does: **intentionality about what should exist, and efficiency in translating it to production**. He credits **spec-driven development** with improving his LLM results, especially in design work. "Design is so much more than a preview. It's a specification."

### 08:53 — The shape of design-system context
Good specs are precise, and design systems are a precise language that fits more intent into less surface area. He uses a button as the example of explaining something to an LLM:
1. **Raw values**: hex colors, padding and so on.
2. **Design tokens**: a bigger payload but more precise. In his system tokens encode both light and dark mode, so the same space carries twice the information.
3. **A reusable component**: one short description that covers the focus ring and all the interactive states.

The production code he wants the agent to write does not hard-code "hello world". It loads a greeting from the data layer and has a click handler that appears nowhere in the design. **Code Connect** provides production component context over MCP. Its templates compile snippets that are close to production code but deliberately not identical: a literal string label helps the agent infer what kind of message belongs there, and a **stubbed event handler** reminds the LLM that the snippet is representational and work remains.

### 10:51 — The table example: encyclopedia vs. sandwich
For a more complex component, he shows a table built with **slots** in Figma. The production Svelte has a currency formatter and rows that come from the codebase's data layer. By default, when MCP gives this design to an agent, it describes the Figma components faithfully as **React and Tailwind** with every visual style included. It is a huge amount of context, and outside the header text very little of it helps produce design-system-backed code, because the reusable elements aren't described in production terms. His analogy: asking for a cheese sandwich and receiving encyclopedias on bread, the history of cheese and the math of stacking things. The Code Connect version is the sandwich recipe. It is a Svelte snippet that turns the static Figma rows into a data array, describes the header columns accurately, and names the code component to import and how to feed it data.

### 12:38 — Precise context gives leaner code
He describes what Figma has seen across teams:
- **Verbose context**: agents write most of the code, but people have to fill in a lot to ship.
- **Precise context** (Code Connect snippets): agents write a much larger share, *and* there is less code in total. Sometimes so little that less AI is needed to get a better result. Figma calls this **leaner code and lower AI usage**.
- The code that didn't need to exist is still sitting in the output from the less precise context. That is **tech debt**.

The general point is that precise context helps agents do more of the work, write better code and be more efficient, and that is what makes them affordable. Code Connect investments this year: a **framework-agnostic template API**, **slot rendering** in the Code Connect API, **MCP tools for publishing Code Connect** and for understanding a Figma library through Code Connect, and a **Code Connect skill**.

### 14:22 — Hyper-tokens
Design abstraction goes beyond components. He asks whether layout, typography and motion can get similar treatment. Between tokens and components there is a seldom-discussed layer of **semantic style fragments** that cuts down inference when groups of styles are applied together. He calls this **hyper-tokens**, while noting the pattern is old. Figma **text styles** already work this way: one style holds many decisions and maps onto a CSS declaration block. Instead of recreating it property by property in Tailwind or inline styles (another "encyclopedia of cheese"), you refer to it by one name. That is easier for people and greatly reduces inference for LLMs. "Agents love reliable and clear abstraction." Hyper-tokens would extend the idea to shape, layout, typography, surface effects, transformation and change over time.

### 16:02 — Deterministic compilation from a typed schema
His exploratory work at Figma: a **strongly typed, form-agnostic schema** for a design system's visual language that **compiles deterministically** from a single source of truth into every library, document, rule, skill and piece of context a team and its tools need. In his demo:
- A JSON schema built on the **DTCG design-token spec**, plus a separate file of hyper-token structures that combine into **recipes** for components.
- Compiled into Figma text styles bound to variables that alias each other and carry code syntax by default. The component library and the icon library come from the same source, and Code Connect is created and published in the same pass.
- Compiled into code as well: a base CSS layer and a base Svelte presentation layer that can be wrapped in a functional library. This covers a date picker, a table and charts, not only buttons.
- Downstream, the compiled **Storybook** stories show which style fragments a component uses and which other components share them. On the design side, hyper-tokens become "an index for your design thinking" and let you bind several properties to variables in a few clicks.

He says Figma wants to build this in the open and invites people to an informal design-systems session later that day.

### 18:25 — Skills: deploy expertise, don't surrender it
"Skills don't replace your expertise, they deploy it." A well-described skill adds to what an LLM understands so it can act more specifically. Skills can run to thousands of lines, so people often use another agent to maintain them. That breaks down when a person edits the skill by hand: editing agent-written markdown is like **editing minified code**, and the diffs mix arbitrary agent wording and human wording. Leaving everything to the agent removes the friction, but it is cognitive surrender, because the most important judgment goes to an agent that may lack the needed context.

His alternative: keep a **contextual source** you control, and whenever it changes, let an agent turn it into the latest skill, since transformation is what agents do best. Agents differ in their requirements and biases, so rather than one shared skill, **each agent compiles its own skill from the same source**, aimed at its own type.

### 20:47 — FigJam as the skill's source of truth
He took about two-thirds of the Code Connect skill's markdown and laid it out in FigJam. Markdown suits LLMs, but he found it hard to see exactly how his expertise was encoded. On a canvas it was easier to read, and being more aware of what he was asking the LLM to do made the context clearer. The board contains:
- An **onboarding section** that tells the agent its job is to create a skill in the codebase and explains how to use the FigJam to do it.
- The main **Code Connect content**: a step-by-step guide, a quick reference, rules and pitfalls, and advanced examples.
- A detailed **API section**, written as a skill *reference* that is loaded only when needed rather than every time (progressive disclosure).
- A **homework assignment**: the agent pulls three purpose-built components over MCP, writes Code Connect for them, commits it to the FigJam, then retrieves an **answer key** of Code Connect templates and compares. The goal is for the agent to *experience* what helps an agent write Code Connect, look at the gap between its work and good work, and then write its own version of the skill.

Skills can be regenerated whenever the model changes, skill-structuring guidance changes or the content changes. That leaves one source of contextual truth in FigJam that people and agents maintain together, with each agent translating it for its own use.

### 23:49 — FigJam as an agentic interface
Since external agents can reach FigJam over MCP, he tried using the board as the interface to them. An agent reads a prompt section, does work in Figma and then in the codebase, and posts results back into the section. The useFigma and useFigJam skills already explain the plugin API, but he wanted specific behaviour, so he added **onboarding code blocks** for how to refit a section and how to place images at particular aspect ratios. Those are board-specific and would not belong in a global skill, and they reduce how much the agent has to infer. The task was building the earlier table and a pie chart in Figma and code at once, using **schema compilation with hyper-tokens**, with an example of the Svelte he wanted to write at the end. The agent **split the task into plans for sub-agents and wrote them into FigJam** for him to read and correct. He then sent sub-agents to execute and report back, and watched the board fill in while he worked on his talk.

### 25:55 — Case study: one night from idea to site
For eight and a half years he has worked on **encoding audio into images** that can be played back as sound. He played a recorded greeting decoded from a still image. His project takes frames from live-music videos and encodes audio from those performances into the frame, using his own library (transcribed as "Stegaset"). He built an interactive explainer site in one evening:
1. **Figma's design agent**: he supplied a frame of the images *and pasted the encoding library's source code*, which "got me so much further than I anticipated" and produced a strong first design.
2. **FigJam prompt crafting**: he wrote the coding agent's brief on a FigJam board. The brief covered hyper-tokens and the schema ideas, especially for typography, and the agent used the board to talk back to him. He describes tending his **"human context window"** by grouping stickies and bringing in links, images and code examples.
3. **Analysis, then plan, then build**: the coding agent pulled the design over MCP and proposed design-system patterns expressed as hyper-tokens. He reviewed and changed the plan, then had the agent use MCP to build the system in Figma and the codebase. It updated the rough draft and brought in before/after screenshots.
4. **Three Make files** for the animated and interactive sections, again given the algorithm source so the visuals would be accurate.
5. **Make files as context, not code**: Make is React-based and the site was vanilla JS, so the agent was told to interpret the Make files for *how to visualize* the algorithm rather than reuse their code. A handoff note let another agent pick up the work and implement it.

The result: a full page based on the design agent's draft, animations and an interactive playground drawn from the Make explorations, and images that run the real decoder when clicked (a blue waveform drawn as pixels disappears as it plays). He came away with a design file, a mini design system, a codebase and a FigJam board that records the whole process, which he can show as his work or analyze later with FigJam's agent.

### 30:56 — Close: don't let go
The way you bring intent and consideration will change as the tools change. For this talk his own consideration imperative was to hand-draw every figure, arrow and letter with the pencil tool in Figma Slides, which was outside his comfort zone and took a lot of his limited prep time, so that a talk about AI would feel personal. His request: **"Don't let go."** Consideration is the most important part, and your intent is what makes working with AI make sense.

## Notable Quotes
- "Cognitive surrender is when we adopt an LLM's judgment as our own." [02:23]
- "AI accelerates execution, not clarity." [03:33]
- "Not having clarity up front is at best multiplication by zero." [06:33]
- "Design is so much more than a preview. It's a specification." [08:46]
- "Skills don't replace your expertise, they deploy it." [18:28]

## Concepts Introduced
- [[Cognitive Surrender]] — adopting an LLM's judgment as your own and skipping validation and a distinct point of view
- [[Consideration Imperative]] — putting clarified intent at the front of an AI-assisted process
- [[Seductive Polish]] — AI output that looks considered but is built on averages and pulls you off your intended path
- [[Spec-Driven Development]] — treating design as a precise specification for agents rather than a visual preview
- [[Design Tokens]] — named abstractions over raw values, carrying more information (light and dark mode) in less space
- [[Code Connect]] — Figma's mapping from design components to production code snippets, served to agents over MCP
- [[Precise Design Context]] — compact, production-terms context that yields leaner code, lower AI usage and less tech debt
- [[Hyper-Tokens]] — named semantic style fragments between tokens and components
- [[Deterministic Design System Compilation]] — one typed schema compiled into Figma libraries, code, docs, Code Connect and skills
- [[Agent Skill]] — a packaged bundle of expertise that agents load to act more specifically
- [[Per-Agent Skill Compilation]] — a human-maintained context source that each agent compiles into its own skill
- [[Skill Homework Assignment]] — an exercise with an answer key that agents complete before writing a skill
- [[FigJam as Agentic Interface]] — a FigJam board used over MCP as a shared prompt, plan and results surface with agents
- [[Human Context Window]] — the designer's own curated pool of stickies, links, images and code that sharpens intent
- [[Model Context Protocol]] — the protocol through which agents read from and write to Figma, Make and FigJam

## Connections to Other Talks
- **02 Figma Deep Dive: Agents**: Figma's design agent on the canvas, which this talk uses for the first draft of the case-study site.
- **07 Figma Deep Dive: Make**: Make files used as visualization context for a coding agent rather than as reusable code.
- **08 Figma Deep Dive: Agent-Built Plugins**: the MCP plus plugin API write path and the useFigma/useFigJam skills mentioned here.
- **09 Designed to Be Read: Making a System AI Can Actually Use (Meta)**: the same thesis that design systems need to be machine-legible, precise context.
- **12 Skill Issue: How We Built an OS for PMs at Figma** and **16 Best Practices Are Trapped in Your Head and Your AI Has No Idea**: skills as a way to deploy expertise to agents.
- **06 How Structured Thinking Gives Your AI Superpowers** and **18 The Metacognitive Design Loop**: clarifying intent before prompting, which counters cognitive surrender.
- **10 Designing in the Age of the 10x Engineer** and **13 AI Will Upend Your Process**: role and process shifts when execution gets cheap.
- **agentic-ai-summit-2026, talk 117**: Front-Loaded Specification, the engineering-side version of the should-exist step.
- **own-your-intelligence-2026, talk 02 (Harrison Chase)**: "agents fail from bad context, not bad models", which matches the precise-vs-verbose context result.
- **cs347 (HCI)**: overreliance and the gulf of evaluation behind cognitive surrender. **cs329a / cs329z**: context engineering, skills and sub-agent planning.

## Open Questions
- How did Figma measure "agents write more of the code" and "lower AI usage"? Was it a share of lines, tokens or tasks, and across how many teams?
- Will MCP's default output change from verbose React and Tailwind to design-system-aware output when there is no Code Connect?
- Can hyper-tokens be standardized (for example as a DTCG extension), or will each team's schema be bespoke?
- Do per-agent compiled skills drift apart in what they say, and how would you evaluate one compiled skill against another?
- Does the homework-and-answer-key pattern measurably improve skills compared with a direct "write a skill from this source" prompt?
- When the agent splits work into sub-agent plans on a canvas, what review load can a human realistically sustain before review itself turns into cognitive surrender?
