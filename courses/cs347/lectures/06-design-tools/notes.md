---
type: Lecture Notes
title: "Design Tools"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "06"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/06-design-tools.pdf
tags: [design-tools, reflective-practitioner, reflection-in-action, sketching, prototyping, fidelity, design-space-exploration, ai-feedback, design-fixation]
timestamp: 2026-10-12T00:00:00Z
---

# Design Tools

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/06-design-tools.pdf)
**Source:** Slides only (no recording published)
**Readings:** Schön, *The Reflective Practitioner*, Ch. 3 (optional Ch. 2); Duan et al., Automatic Feedback on UI Mockups with LLMs (CHI 2024)

## TL;DR
The lecture builds a single argument for what a design tool is for. Following Donald Schön's *reflective practitioner*, design is not "plan, then do" but an ongoing conversation with the design: you act, observe the result, and reflect. Good tools therefore tighten the design, implement, evaluate loop, so the designer reflects more often and more informatively. The slides walk the loop one stage at a time with canonical systems: sketch-based input (Teddy, DreamSketch, SILK-style UI sketching) for ideation, rapid construction tools (Makey Makey, Arduino, d.tools, Sauron, Midas, and prompt-driven prototyping) for implementation, and design galleries, parallel alternatives, and AI critique (DesignScape, Bylinskii's importance maps, LLM heuristic feedback) for evaluation. The recurring caveat is that tools which jump to high fidelity, or hand you an AI draft to edit, can short-circuit the reflection they were meant to speed up.

## Key Takeaways
- **Design is a conversation, not a plan.** Schön's theory says the designer can only reflect after seeing the result of an action. The loop of trying an idea and reflecting on it is *reflection-in-action* [slides 7, 12].
- **Tools improve designs by tightening the loop.** To improve the process, encourage more rapid or higher-quality reflection. To improve the tools, make reflection easier to do or more informative. The recipe: find the part of the loop that feels loose (reflection is slow or hard) and tighten it [slides 13, 19].
- **Hartmann's three goals for design tools.** Decrease construction time, isolate designers from implementation details, and let designers explore technology previously reserved for engineers [slide 20].
- **Each loop stage has its own tool goal.** Ideation tools get an idea out of the head as the most rapid externalized representation. Prototyping tools cut construction time. Comparison tools make exploring many alternatives cheap. Evaluation tools give better or faster feedback [slides 23, 30, 37, 47].
- **Fidelity shapes feedback.** Low-fidelity prototypes draw "does this address the need?" feedback. High-fidelity ones signal the design is settled and draw micro-feedback. So pixel-perfect generators like Figma Make have a cost [slide 27].
- **AI can backfire in prototyping.** Leading with AI suggestions causes design fixation: people edit instead of generate and explore less. The slides ask what AI-augmented prototyping tools should look like instead [slide 31].
- **AI feedback works best when constrained.** The LLM critique shown is not open-ended. It is grounded in specific design guidelines such as Nielsen's heuristics [slide 46].

## Detailed Notes

### Framing and Recap [slides 1–4]
- Announcements (skipped here): a quiz covers Design Cognition, Design Process, Design Tools, and Social Media.
- Last time: the design process is a set of structured activities for generating and developing ideas. It suits **wicked problems** (contradictory or conflicting goals). Participatory design decenters the designer's power, and design patterns avoid reinventing the wheel. Interventions such as **parallel prototyping** and comparing multiple designs reduce **design fixation** and demand characteristics [slide 3].
- Today's arc: Schön's reflective practitioner, then "empowering design reflection through tools and technology" across Ideation (low-fidelity input), Implementation (rapid construction), and Evaluation (feedback), each with examples [slide 4].

### Schön's Reflective Practitioner [slides 5–13]
- The guiding questions are "How does design work? Why does it work?" Donald Schön (1983) studied a variety of professionals, designers included, and produced a theory of the how and why that has stayed influential [slide 5].
- Core claim: design is not a "plan, then do" praxis. The designer is in an ongoing conversation with the design, and only by observing the result of the doing can they reflect, reorient, and solve the problem better [slide 6].
- A five-frame animation makes this concrete [slides 8–12]:
  - The designer imagines a shape and externalizes it as a model.
  - The designer's thought is now "???" about how it will turn out, and the model feeds back to them.
  - The designer's mental image changes to a refined version.
  - The model changes to a rougher, hand-sketched object with cut-outs.
  - The designer's thought becomes a thumbs-up: "we learned something that we couldn't have without testing it in the real world." Schön calls this **reflection-in-action**.
- **Implication [slide 13].** To improve the process, encourage more rapid reflection or improve its quality. To improve the tools, create alternatives that make reflection easier or more informative.

### Tightening the Design–Implement–Evaluate Loop [slides 14–21]
- A cycle diagram of Design → Implement → Evaluate is shown with a hand-drawn circle that shrinks in the animation. The punchline: the tighter the loop, the more reflection happens and the better the designs [slides 14–18].
- **Design tools improve reflection-in-action.** To create one, find a loose part of the loop where reflection is slow or difficult and tighten it [slide 19].
- **Hartmann (2009): design tools should** (a) decrease construction time, (b) isolate designers from implementation details, and (c) enable designers to explore an interface technology previously reserved for engineers or other technology experts [slide 20].
- The remaining sections each spotlight one stage of the loop (slides 22, 29, 43 are section dividers).

### Design: Low-Fidelity Sketching [slides 22–27]
- **The open loop in design** is translating an idea from the designer's head into a sketch, the most rapid externalized representation possible. A time-coded video of someone sketching a UI on paper (Matt Corrall, edited by Bernstein) illustrates how quick paper is [slide 23].
- **Rapid, uncommitted sketching.** Teddy (Igarashi, Matsuoka, and Tanaka, SIGGRAPH 1999) lets a designer sketch a 3D freeform shape to convey an idea, and the output stays sketchy rather than looking final [slide 24].
- **Computational sketches.** DreamSketch (Kazi et al., UIST 2017) imbues the sketch with computational properties: the designer sketches while the system helps visualize potential physical constraints (early-stage 3D design with generative design) [slide 25].
- **Low-fidelity UI prototypes.** Landay and Myers (1995) did sketch recognition of UI components (the demo shows a sketched scrollbar being recognized as a widget). It led to many projects on low-fidelity UI prototyping [slide 26].
- **Fidelity mismatch** (Rettig 1994, "Prototyping for tiny fingers"). Fidelity changes what feedback you get. Low-fi draws "does this address the need?" High-fi signals the design is settled and draws micro-feedback (Schumann et al. 1996). The provocation, shown over a Figma Make prompt box ("Create a sign-up modal, add a way to store user accounts"): what is the consequence of tools that generate pixel-perfect designs? [slide 27]

### Implement: Decreasing Construction Time [slides 29–36]
- **Goal:** if we can realize an idea or sketch into a prototype faster, we reach the reflection stage faster [slide 30].
- **Prototyping with Prompts.** Many industry practitioners now focus rapid prototyping on agentic tools (Subramonyam et al. 2025; Kobiella et al. 2026b). But recalling last lecture, leading with AI suggestions locks people into design fixation: they edit instead of generate and explore less (Kobiella et al. 2026a). "Ask yourself: what should AI-augmented prototyping tools look like?" [slide 31] The slide references list a 2026 CHI paper on GenAI and vibe coding for prototyping across skill levels, but the slides do not summarize its findings.
- **Rapid, simple controls: Makey Makey** (Beginner's Mind Collective and Shaw 2012). All you need is alligator clips (the demo uses a banana as a space bar). It can't do complex interaction but gets you off the ground quickly [slide 32].
- **Arduino:** a maker board for artists, programmers, and hobbyists [slide 33].
- **Prototyping physical computing: d.tools** (Hartmann et al. 2006). Plug-and-play hardware plus visual statechart authoring, shown in an Eclipse-based editor with input and output palettes (buttons, sliders, sensors, LEDs, screens) [slide 34]. The reference title is "Reflective physical prototyping through integrated design, test, and analysis," which echoes Schön.
- **Replacing electronics with cameras: Sauron** (Savage et al. 2013). 3D print the envisioned device, screw a camera into the back, and use computer vision instead of electronics [slide 35].
- **Prototyping touch-sensitive UIs: Midas** (Savage et al. 2012). Make touch-sensitive physical devices in minutes: create the UI layout and the software takes it from there (the demo shows copper-tape pads on a phone) [slide 36].

### Comparison: Facilitating Exploration of Design Spaces [slides 37–41]
- **Goal:** if we can generate many alternatives quickly, we can explore a design space more rapidly [slide 37].
- **Design galleries** (Marks et al. 1997). Automatically generate perceptually varying alternatives within a design space, helping the designer explore other feasible approaches. The slide notes it is now widely adopted inside design tools. The figure shows a grid of rendered variants arranged around a scatter of the design space [slide 38].
- **Inducing design galleries from LLMs** (Suh et al. 2024, Luminate). The UI shows generated story variants plotted on user-chosen dimensions (e.g., Genre on one axis, Setting on the other) [slide 39].
- **Explore alternatives** (Hartmann et al. 2008, "Design as exploration: creating interface alternatives through parallel authoring and runtime tuning"). Tighten the loop by exploring design spaces and alternatives on a live version of the application, with linked tuning sliders and snapshots [slide 40].
- **Inventing on Principle** (Victor 2012). The demo shows an illustration edited live beside the code that draws it, so changes show up immediately [slide 41].

### Evaluate: Better and Faster Feedback [slides 43–46]
- **AI-driven visual feedback** (Bylinskii et al. 2017, "Learning visual importance for graphic designs and data visualizations"). A magazine-cover editor has a "Show Importance" toggle that overlays a learned importance view of the design [slide 44].
- **What would a designer say?** DesignScape (O'Donovan et al. 2015) offers interactive layout suggestions. The UI has a "Tweak Your Design" panel of refinements and a "Brainstorm New Designs" panel of alternatives, plus lock, randomize, and undo controls [slide 45].
- **AI feedback with LLMs** (Duan et al. 2024a, 2024b). Inputs are a UI screenshot plus design guidelines (the figure uses Nielsen's ten usability heuristics). Outputs are text design comments (each states the expected standard, the problem in the current design, and a suggested fix) plus bounding boxes grounding each comment on the screenshot. The framing is critique against specific guidelines, not open-ended feedback [slide 46]. This is the assigned CHI 2024 reading. The second Duan reference is "Visual Prompting with Iterative Refinement for Design Critique Generation" (arXiv 2024).

### Summary [slide 47]
- Designers think in cycles of action then reflection, so make the designer better by enabling more and better reflection.
- Tools accelerate components of reflection-in-action: early-stage design (idea out of the head into the most rapid externalized representation), implementation (realize the sketch as a prototype faster), and evaluation (better or more rapid feedback to support iteration).
- **The catch:** tools that jump straight to high fidelity, or hand you a draft to edit, can short-circuit reflection.

## Concepts Introduced
- [[Reflective Practitioner]] — Schön's (1983) view of professional practice as ongoing action and reflection rather than plan-then-do
- [[Reflection-in-Action]] — learning something by trying an idea in the world and reflecting on the result, impossible without testing
- [[Design-Implement-Evaluate Loop]] — the cycle that design tools aim to tighten so that more reflection happens
- [[Design Tool]] — a system that accelerates or enriches part of the reflection loop (Hartmann's three goals)
- [[Low-Fidelity Sketching]] — the most rapid externalized representation of an idea, kept sketchy and uncommitted
- [[Computational Sketch]] — a sketch with computational properties, e.g., DreamSketch's physical-constraint visualization
- [[Fidelity Mismatch]] — prototype fidelity shapes the kind of feedback received (Rettig 1994)
- [[Prototyping with Prompts]] — agentic, prompt-driven rapid prototyping in industry, and its fixation risk
- [[Physical Computing Prototyping]] — rapid physical prototypes: Makey Makey, Arduino, d.tools, Sauron, Midas
- [[Design Fixation]] — locking into an early idea; AI suggestions make people edit rather than generate
- [[Design Gallery]] — automatically generated, perceptually varying alternatives within a design space
- [[Design Space Exploration]] — generating and comparing many alternatives, including live parallel authoring and runtime tuning
- [[Inventing on Principle]] — Victor's (2012) talk, cited for live, immediate-feedback creation
- [[Nielsen's Usability Heuristics]] — ten usability guidelines used as the basis for specific design critique
- [[LLM Design Critique]] — LLM-generated, guideline-grounded feedback on UI mockups, with bounding-box grounding

## Connections to Other Lectures
- **Lecture 04 (Design Cognition) and 05 (Design Process):** the slides reuse **design fixation**, parallel prototyping, and demand characteristics. Slide 31 explicitly recalls "the previous lecture" on how AI suggestions cause fixation.
- **Lecture 01 (Ubiquitous and Tangible Computing) and 02 (Input and Interaction):** the physical prototyping systems (d.tools, Sauron, Midas, Makey Makey) are tools for building tangible and sensor-based interfaces.
- **Lecture 10 (Human-Centered AI) and 11 (Programming and Toolkits):** AI-generated drafts and critique reappear as human-AI collaboration and toolkit design questions.
- **Lecture 12 (Content Creation):** sketching, galleries, and generative tools carry over to creative tooling.
- **Other courses in the repo:** the prompt-driven prototyping and LLM critique pipeline relate to agentic tool use in `cme295` (LLMs and agents) and `cs329z` (agents). They also connect to the repo's existing "Vibe Coding" concept.

## Open Questions
- If high-fidelity AI output short-circuits reflection, what would an AI prototyping tool look like that preserves "sketchy and uncommitted" output?
- Does LLM critique grounded in Nielsen's heuristics tighten the evaluation loop for real designers, or does it only produce plausible-sounding comments? (Check the assigned Duan et al. paper for its own evaluation; the slides give no numbers.)
- How should a tool decide which part of the loop is "loose" for a given designer or domain?
- Can generative design galleries widen the explored design space, or do they narrow it around the model's defaults?
