---
type: Talk Notes
title: "Designing with Confidence in an AI-Powered World"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "15"
speaker: Bobby Meixner
speaker_org: UserTesting
session_type: talk
video: https://youtube.com/watch?v=XOVcpvbblGY
tags: [ai-workflow, design-confidence, user-research, usability-testing, validation, human-judgment, figma-make, design-leadership]
timestamp: 2026-11-29T00:00:00Z
---

# Designing with Confidence in an AI-Powered World

**Conference:** Config 2026 (Figma)
**Speaker:** Bobby Meixner (UserTesting)
**Video:** [YouTube](https://youtube.com/watch?v=XOVcpvbblGY)
**Format:** ~17 min talk (includes a product demo)

## TL;DR
Bobby Meixner opens with "first-time moments": the 1967 Barclays ATM, the iPhone, Uber and swipe-based dating. He argues that none of them started with technology. Each started with someone who understood people well enough to imagine an unmet need and then *defend* that vision to skeptical stakeholders. AI tools now let one person ship what used to take a hundred. What gets lost is the pressure-testing those hundred people did for each other ("is anybody actually going to use this?"). UserTesting surveyed 183 design leaders and found a **speed-confidence gap**. 91% say their work moves faster with AI, but only 15% feel much more confident in its quality, a roughly six-to-one gap. Confidence is high in discovery and ideation (4.1/5) and drops at the ship decision (3.6-3.7/5). He calls this the **reversibility factor**: confidence holds while decisions are cheap to undo and falls as they become irreversible. 65% can't confidently say AI made their outcomes better, and nobody agrees on who is accountable when an AI-assisted design misses. The sharpest finding is that perceived risk splits 38/38, and the split tracks **validation behavior**. Designers who think risk went up lean on peer critique or skip validation. Those who think it went down cross-check with research, customer feedback, usability tests and analytics. Same tools, same speed, different outcomes. His prescription is to **protect human judgment** by feeding it customer insight that is fast (hours), trusted (the right participants) and embedded in the tools designers already use. He demos this as UserTesting's Figma plugin and an integration inside Figma Make that runs an analytics → why → past-research → implement → AI-designed test → implement → ship loop without leaving the tool. He closes by revealing that every historical photo in the deck was AI-generated and subtly wrong, as proof that human insight is still the scarce input.

## Key Takeaways
- **The design job hasn't changed.** It is still to understand how people think, feel and what they need, imagine what they don't yet know they need, and *defend* that vision until it exists. That craft is older than any tool.
- **Every first-time product needed a defender.** Someone had to convince conservative bankers that people would trust a wall to hand out cash. "Here is how I know that" is the core deliverable, not the artifact.
- **One person can now ship what took 100.** A founder with no engineers, a PM with no designer, a designer with no dev team can now build almost anything.
- **What the 100 people provided was friction.** They pressure-tested each other, challenged assumptions and asked whether anyone wanted the thing. Solo AI-assisted building removes that check, and fast.
- **The question is no longer "can we build faster?"** It is the ATM designer's question: can I trust this, can I defend it, and am I confident putting it into the market?
- **Survey: 183 designers.** It was UserTesting's report on how design leaders manage speed, risk and confidence when using AI.
- **Speed-confidence gap.** 91% say work moves faster in an AI-enabled environment. Only 15% feel *much* more confident in output quality, a ~6:1 ratio.
- **The flip.** The 1967 ATM team was painfully slow but knew they had done the work. Today teams are fast but unsure where they're going.
- **Confidence by stage.** Discovery and ideation score 4.1/5, because AI is a great brainstorming partner and synthesizer and solves the blank-page problem. The final ship call, where money is invested and users touch the product, drops to 3.6-3.7.
- **Reversibility factor.** Confidence holds when decisions are fast and cheap to undo and collapses when they aren't. Getting into a stranger's car (Uber) is irreversible, so someone had to be very sure.
- **Outcomes aren't clearly better.** 65% can't confidently say AI made outcomes better. 37% say results are the same, and 19% say they are sometimes worse.
- **Diffuse accountability.** Asked who is accountable when an AI-assisted outcome misses, respondents said design leaders (27%), PMs (20%) and executives (17%), with the rest scattered. The ATM had one person's name on it. Today nobody is sure whose name is on the decision.
- **Risk perception splits evenly.** 38% say risk decreased and 38% say it increased.
- **Validation explains the split.** "Risk went up" designers validate less: they rely on peer discussion and critique or skip validation altogether. "Risk went down" designers cross-check with research, get customer feedback, run usability tests and look at analytics.
- **Defensibility is the key variable.** It is not the tool or the model.
- **Protect human judgment by informing it.** Customer insight has to be *fast* (available in hours), *trusted* (from the right people) and *embedded* in the tools you work in all day.
- **Bring research into the agentic build tool.** Work has moved beyond the Figma canvas into Figma Make and other LLMs, so validation has to show up there too, not as a separate research project.
- **AI lowers the cost of running a study.** The designer states a learning goal in natural language, and AI sources participants and generates the test plan. The designer only reviews and launches.
- **The designer stays the decision-maker.** In the demo, AI proposes changes from research, and the designer uses her judgment to accept them before Make implements them.
- **AI images as a parable.** Every "historical" photo in the deck was AI-generated and each had small errors. "Human insight notices."

## Detailed Notes

### 00:17 — Throwback: the first ATM (1967)
June 27, 1967, North London: a crowd outside a Barclays branch. Sitcom actor Reg Varney (in a cardigan and golf hat) slides a piece of paper into a drawer in the wall, enters a four-digit PIN and gets £10. There was no teller, no signature and nobody checking identity. The paper was mildly radioactive so the machine could read it. Meixner's point is that someone had to *design* that moment, and before that someone had to *defend* it. They had to stand in a room of conservative bankers and argue that people would trust a wall-mounted machine with their money, "and here is how I know that."

### 02:05 — More first-time moments
- **2007:** Steve Jobs convincing the world that people would carry the internet in their pockets on a sheet of glass the size of a deck of cards.
- **2010:** Someone defending the idea that strangers would willingly get into each other's cars based on a photo and a rating (Uber).
- **Dating apps:** People deciding who to love, or meet, with their thumb.

None of these started with technology. Each started with someone who understood people deeply enough to imagine a need they didn't know they had, and who could defend that vision until it existed. That person was a designer or researcher, "probably somebody sitting in this room."

### 03:52 — Everything is changing: one person ships what took 100
Those moments took decades of networks, teams, research, designs, arguments and rewrites. That is no longer the timeline. AI tools mean a single person can ship what used to take 100: a founder with no engineers, a PM with no designer, a designer with no dev team. The catch is what the 100 people did together. They pressure-tested each other, challenged assumptions and asked "wait, is anybody actually going to use this?" That collective check is disappearing fast. So the real question isn't speed. It is the ATM designer's question: **can I trust this, can I defend this, and can I feel confident in what I'm putting into the market?**

### 05:27 — The survey: 183 design leaders
UserTesting published a report on how design leaders manage speed, risk and confidence in their outputs when using AI systems. Headline: **91%** say their work moves faster in an AI-enabled environment, but only **15%** feel *much* more confident in the quality of their output. That is a six-to-one gap between how fast teams move and how sure they are of where they're going. The 1967 team was slow by today's standards, but they knew they had done the work. "We flipped it."

### 06:48 — Confidence by stage and the reversibility factor
Broken down by stage, the picture sharpens:
- **Discovery and ideation: 4.1 / 5.** AI works well as a brainstorming partner and synthesizer and solves the blank-page problem.
- **Final call / pre-ship: 3.6-3.7 / 5.** This is when money gets invested and users will touch the design.

He names this the **reversibility factor**. Confidence holds when decisions are fast and cheap to undo, and it collapses further down the cycle when they aren't. The Uber decision (a stranger's car) was irreversible, so someone had to be very sure.

### 07:42 — Uncomfortable stats: outcomes and accountability
- **65%** of designers can't confidently say their outcomes are better because of AI. **37%** say results are the same and **19%** say they are sometimes worse. Teams are moving faster than ever to produce outcomes that, by their own reporting, are not necessarily better.
- **Who is accountable when it misses?** Respondents were split: design leaders 27%, product managers 20%, executives 17%, and the rest spread across the board. The ATM had one person's name on it. Today "we're not necessarily sure whose name is on the decision."

### 08:51 — Risk perception and the validation divide
You might expect designers to feel their work is riskier. Instead they split down the middle: **38%** say risk decreased and **38%** say it increased. The interesting part is what separates the groups:
- **Risk went up →** they validate *less*. They rely on peer discussion and critique or skip validation entirely.
- **Risk went down →** they validate *more*. They cross-check with research, get customer feedback, run usability tests and check analytics.

Same tools, same AI, same speed, different outcomes, depending on how people validate and defend their work. **Defensibility** is the key variable.

### 09:54 — What leaders should do: protect human judgment
The report lists several recommendations. He highlights one: **protect human judgment**. You do that by informing judgment with insight from customers. To make that seamless, insights need to be:
1. **Fast:** available in hours, not weeks.
2. **Trusted:** from the right set of people.
3. **Embedded:** inside the tools and work you're in every day, all day.

### 10:38 — UserTesting for Figma plugin
The recently launched plugin gives fast feedback on designs directly in the Figma canvas. You type what you want to learn as an AI prompt, a test launches, and insights come back into the canvas. There you can review themes, add them to the canvas and share them with collaborators. But work has spread beyond Figma into **Figma Make** and other LLMs, which motivates the live demo.

### 11:20 — Demo, part 1: diagnosing a funnel drop-off in Figma Make
The persona is Diana, a product designer at a fictional airline-style company, "Skyline." Her analytics show a **mid-funnel drop-off** in seat selection that has to be fixed before summer travel season. The natural question analytics raise is *why*. Working inside Figma Make, she asks UserTesting to review past user feedback and analyze the page for friction points. The integration draws on research already collected from UserTesting's participant panel. It recommends three changes: show seat cost in a tooltip, add information about seat type, and make the seat-map legend sticky. Diana uses her designer judgment, agrees, and tells Make to implement all three. Make updates the prototype with the price tooltip and a summary of what's included.

### 12:57 — Demo, part 2: validating before shipping
Before shipping, she wants fresh feedback from the target audience. UserTesting draws on a panel of **7M+ verified, authenticated participants**. Diana doesn't leave Make and doesn't need to know how to structure a test. She asks for feedback, and UserTesting's **AI participant sourcing and AI-generated test plan** design a study that matches her goals. She can review the plan, and she launches it. A few hours later a Slack notification says results are ready. Back in Make, she asks for a summary. Across **8 participants** the new recommendations are: show a running total above the CTA, be more descriptive about what each fare class includes, and strengthen the hidden exit-row notice. An auto-generated **highlight reel** lets her share participant clips with stakeholders so everyone aligns on customer evidence. She implements the three changes in Make and ships. The fictional analytics then show mid-flow abandonment resolved and completion **up 79%**. He stresses that the example is fictional but says real teams are doing this work.

### 15:14 — Closing: the job hasn't changed
Back to the wall in London. Someone in the room is working on the next ATM or iPhone, the thing we'll wonder how we lived without in 10 years, with tools that didn't exist two years ago. The speed and pressure are "unreal," but the job is the same as when Reg Varney walked up to that ATM. It is still to understand people deeply enough to imagine what they don't yet know they need, and to defend it until it exists. "That is not something that AI can do for you. That part is still yours."

### 16:26 — Reveal: the photos were AI-generated
Every photo of those first-time moments in the deck was AI-generated. They look real, some very real, but each has small things wrong with it. "Human insight notices." He frames this as proof that human judgment, the designer's judgment, is still the scarce resource. (This was followed by a booth contest to find the most imperfections.)

## Notable Quotes
- "None of these moments actually started with technology. They started with somebody who understood people deeply enough to imagine what they did not yet know that they needed." [02:57]
- "That's a six to one gap between how fast we're moving and how sure we actually feel about where we're going." [06:11]
- "Confidence holds when decisions are fast and cheap to undo, and it collapses as we get further down the cycle when they're not." [07:25]
- "Same tools, same AI, same speed, different outcomes, but it all varies depending on how folks validate and defend their work." [09:41]
- "That is not something that AI can do for you. That part is still yours." [16:20]

## Concepts Introduced
- [[First-Time Moment]] — products that asked people to trust something new; each needed someone to understand people and defend the vision
- [[Speed-Confidence Gap]] — AI makes 91% of designers faster, but only 15% are much more confident in output quality
- [[Reversibility Factor]] — confidence is high for cheap-to-undo early decisions and drops at irreversible ship decisions
- [[Design Defensibility]] — being able to show stakeholders "here is how I know that"; the variable that separates good AI-era outcomes
- [[Validation Divide]] — designers who validate more perceive lower risk; those who rely on critique or skip validation perceive higher risk
- [[Diffuse Accountability for AI-Assisted Decisions]] — no consensus on who owns an AI-assisted outcome that misses
- [[Loss of Collective Pressure Testing]] — one person shipping what took 100 removes the team's built-in assumption-challenging
- [[Protecting Human Judgment]] — keeping designers as decision-makers by feeding their judgment real customer evidence
- [[Embedded Customer Insight]] — research that is fast, trusted and delivered inside the design/build tool
- [[AI-Generated Test Plan]] — AI turns a natural-language learning goal into a structured study and sources participants
- [[Prompting Practice for Research]] — running studies through natural-language requests ("get feedback", "summarize the test")
- [[In-Tool Validation Loop]] — analytics → why → past research → implement → fresh test → implement → ship, all inside Figma Make
- [[Prototyping with Prompts]] — Figma Make implements research-driven changes from natural-language instructions
- [[Research Highlight Reel]] — auto-generated participant clips used to align stakeholders around customer evidence
- [[Human Insight as Flaw Detection]] — AI-generated photos that look real but are subtly wrong, as a parable for why human judgment stays scarce

## Connections to Other Talks
- **14: Own the Loop: How Designers and Researchers Win with AI Evals (Setor Zilevu, Figma).** Both argue that designers and researchers must own the validation loop. Talk 14 does this for AI features through evals, and this talk does it for AI-built designs through user testing.
- **13: AI Will Upend Your Process, for the Better (Justin Meyer, Bitovi)** and **10: Designing in the Age of the 10x Engineer (Andy Zhang, Google).** Both cover the "one person ships what took 100" role shift and what happens to process checkpoints.
- **07: Figma Deep Dive: Make.** This covers the build surface where the demo's research integration runs.
- **01: Figma Deep Dive: Agentic Workflows and the MCP.** This covers the mechanism for plugging external services like research tools into agentic design tools.
- **18: The Metacognitive Design Loop (Epsilon)** and **06: How Structured Thinking Gives Your AI Superpowers (Atlassian).** Both explore the theme of keeping human judgment and reflection in an AI-accelerated workflow.
- **cs347 (HCI).** Covers usability testing, evaluation methods, design fixation from prompt-based prototyping, and the Gulf of Evaluation.
- **cs153 (Frontier Systems).** Covers "Taste" as the durable human contribution in AI product development, and iteration speed as moat (the counterpoint to the speed-confidence gap).

## Open Questions
- The survey is self-reported confidence from 183 designers. Do teams that validate more actually ship measurably better outcomes, or do they only *feel* safer?
- If AI designs the test plan and summarizes the results, how much of the "validation" is still independent of the model's framing? Could AI-generated tests systematically confirm the AI-generated design?
- Eight participants and a few hours is fast. What is the right sample and study design before an irreversible ship decision?
- Who *should* own accountability for AI-assisted design decisions, and how should that be recorded in the artifact?
- How does the reversibility factor change when Figma Make makes even late-stage changes cheap to undo?
- The demo outcome (completion +79%) is fictional. What evidence exists from real teams?
