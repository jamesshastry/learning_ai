---
type: Lecture Notes
title: "Human-Centered AI"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "10"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/10-human-centered-ai.pdf
tags: [human-centered-ai, intelligence-augmentation, direct-manipulation, interface-agents, mixed-initiative, human-ai-complementarity, overreliance, prompting, end-user-programming, design-guidelines]
timestamp: 2026-10-26T00:00:00Z
---

# Human-Centered AI

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/10-human-centered-ai.pdf)
**Source:** Slides only (no recording published)
**Readings:** Shneiderman & Maes, "Direct Manipulation vs. Interface Agents" (1997); Lam et al., "Just-in-Time Objectives" (CHI 2026)

## TL;DR
AI capability and AI products are both growing fast, but successful AI products are not. The slides locate the gap in people: AI "lives or dies" in how it is handed off to, and combined with, human users. The lecture frames AI vs. intelligence augmentation (IA), shows that human+AI teams often fail to beat the better of human or AI alone (overreliance, algorithm aversion), and then walks through the long-running debate between delegating to agents and keeping direct manipulation. It resolves the debate with Horvitz's mixed-initiative framework, where an expected-utility calculation decides whether to act, ask, or stay quiet. It closes with end-user authoring of AI (from Crayons to prompting to just-in-time objectives) and with why AI is hard to design, ending on Amershi et al.'s human-AI design guidelines.

## Key Takeaways
- **The seam is where AI products fail.** The slides argue the action is at the handoff between AI and person. In the distracted-driver example, a perfect AI would have been fine and a fully attentive human would have been fine, but the error sat at the transition between them [slide 11]. Adar's line: "Don't let your UI write a check that your AI can't cash" [slide 12].
- **Augment, don't replace.** IA (Engelbart) places AI in the context of amplifying human ability. The slides show Christin's ethnography, where trying to replace instead of augment leads people to "buffer" algorithms with foot-dragging, gaming, and open critique [slide 19].
- **Human+AI is not automatically better.** Vaccaro et al.'s meta-analysis (106 studies, 370 effect sizes) finds combinations do worse on average than the best of human or AI alone, with the biggest losses on decision-making and the biggest gains on content creation [slide 23].
- **Two failure modes pull in opposite directions.** Overreliance means following wrong AI suggestions, even with explanations unless they are nearly free to verify. Algorithm aversion means abandoning a better algorithm, especially after seeing it err [slide 26].
- **Agents vs. direct manipulation is a false dichotomy.** Maes argues for delegating to proactive agents, Shneiderman for always keeping users in control. Horvitz's mixed-initiative view treats it as a decision problem under uncertainty [slides 30, 36–45].
- **Whether to act is an expected-utility computation.** Compare P(G)·u(A,G)+P(¬G)·u(A,¬G) with the no-action value, and add an "ask" option that has lower risk and lower payoff. This yields inaction, ask, and act zones along P(G). Miscalibrated P(G) or utilities produce Clippy [slides 39–47].
- **Authoring AI behavior is hard for non-experts.** People prompt LLMs like people and overgeneralize from single outcomes. The gulf of envisioning precedes the gulf of execution. Direct manipulation (DirectGPT) and induced objectives (just-in-time objectives) both try to shrink it [slides 53–60].

## Detailed Notes

### Why human-centered AI [slides 8–12]
- Opening graphic: AI progress and the number of AI products and services both climb steeply over time, but successful AI products and services stay nearly flat. The slide asks "Why?" [slide 8].
- Answer: "People: where AI lives or dies." Illustrated with Breazeal's sociable robots (2004) and Dragan, Lee & Srinivasa's legible and predictable robot motion (2013) [slide 9].
- Counterpoint: "but we need to think carefully." Mok et al. (2015) show distracted drivers of automated vehicles failing to retake control in time [slide 10].
- The seam: the handoff between AI and person is where errors occur. Neither a perfect AI nor a fully in-control human would have erred [slide 11, citing Ehsan 2024, the "Seamful XAI" paper].
- Eytan Adar (Stanford HCI Seminar, 2018): "Don't let your UI write a check that your AI can't cash." [slide 12]

### AI vs. IA [slides 13–19]
- Intelligence augmentation (IA) was a reaction to the claim "AI will replace human intelligence." AI replaces human intelligence with artificial intelligence. IA augments it, drawn as a person and robot in a feedback loop [slides 14–15].
- Lineage: Engelbart (SRI) and his 1962 report "Augmenting Human Intellect: A Conceptual Framework," shown with the demo footage [slides 16–17].
- Usage evidence: Handa et al. analyzed requests sent to Anthropic's Claude system. The highlighted abstract says 57% of usage suggests augmentation (learning or iterating on output) and 43% suggests automation. The slide summarizes this as "over half of LLM usage is intelligence augmentation today" [slide 18].
- Christin (2017), ethnography of web journalism and criminal justice: algorithms show "decoupling" between intended and actual effects. Workers buffer them through foot-dragging, gaming, and open critique. Slide's moral: "if you try to replace instead of augment..." [slide 19].
- Yang, Steinfeld & Zimmerman (CHI 2019), "Unremarkable AI": a clinical decision support tool for deciding on a ventricular assist device (artificial heart) generated slides for clinicians' existing decision meetings with subtly embedded ML prognostics. Slide caption: "AI must be unobtrusive to be accepted as part of clinical decision making" [slide 20].

### Complementarity and why teams underperform [slides 21–27]
- Goal: human+AI > human, called "complementarity" [slides 21, 24]. The evidence is mixed [slide 22 collage]:
  - Stanford HAI piece (Lynch): generative AI helps, but mostly if you are not already great at your job (call-center study).
  - Dell'Acqua et al. "jagged frontier": 90% of participants improved at creative ideation with generative AI, but on business problem solving, those who took the AI's misleading output at face value did 23% worse than those who did not use the tool.
  - Topol's tweet on the MASAI mammography trial (>100,000 women): AI led to 29% higher cancer detection, no increase in false positives, and reduced workload.
  - Barnes (METR) RCT: early-2025 AI coding assistants made experienced open-source developers slower even though they and experts predicted a speedup.
  - Fortune on an MIT report: 95% of generative-AI pilots at companies are failing.
- Vaccaro, Almaatouq & Malone (Nature Human Behaviour, 2024): 106 studies, 370 effect sizes. The forest plot shows 58% (n=213) of effects with the human-AI group underperforming the better of human or AI alone, 42% (n=157) outperforming. The average effect is g = -0.23 (95% CI -0.39 to -0.07) [slide 23].
- Outcome when it fails: human+AI ≈ human, "not great" [slide 25].
- Why: **overreliance** (Buçinca, Malaya & Gajos 2021, cognitive forcing functions; Vasconcelos et al. 2023, explanations help only if nearly effortless to verify) and **algorithm aversion** (Dietvorst, Simmons & Massey 2015: people prefer human decisions even when the algorithm is better, especially after seeing it err) [slide 26].

### Agents vs. direct manipulation [slides 28–35]
- Frame: Shneiderman & Maes 1997. "Should your agent wait for you?" Microsoft Office's Clippy ("It looks like you're writing a letter. Would you like help?") repeated until it becomes comic [slides 28–29].
- Software agents (Pattie Maes, MIT Media Lab): delegate to proactive AI systems. Direct manipulation (Ben Shneiderman, U. Maryland): users should always have full control, even as automation increases [slide 30].
- The debate resumes at UIST 2026 in Detroit: keynote "Direct Manipulation vs. Interface Agents: The Debate Continues," moderated by Cliff Lampe, now framed around generative AI, autonomous agents, copilots, and mixed-initiative tools [slide 31].
- Cultural thread: Apple's 1987 Knowledge Navigator concept video, then a 2026 wave of personal agents (press coverage of Instinct, Meta's Muse, OpenAI's Dots, Anthropic's Claude Duet preview), some raising privacy and trust questions [slides 32–33].
- Shneiderman (2022): high control and high automation can coexist. A 2x2 of control vs. automation places bicycle and piano (high control, low automation), camera (high, high), music box (low, low), airbag and pacemaker (low control, high automation) [slide 34].
- Heer's "agency plus automation" (PNAS 2019): systems that suggest alternatives (Voyager-style alternative visualizations) and generalize user inputs (selecting the text "Alabama") into data-transformation scripts [slide 35].

### Mixed-initiative interaction [slides 36–47]
- Horvitz decides the debate is "a false dichotomy." Intuition: automate what the system can, hand control to the user for what it can't, and ask when unsure. Today the term mostly means suggesting an action and letting the user confirm. Examples: maps rerouting, Siri suggestions, Gmail's missing-attachment prompt, inline autocomplete, Apple Watch workout detection [slides 36–37].
- Horvitz (CHI 1999) formalizes this with utilities, numbers for benefit or harm. A 2x2 of {take action, no action} x {desired goal G, not desired}: u(A,G) positive, u(A,¬G) negative, and likewise u(¬A,G), u(¬A,¬G) [slide 38].
- Expected value of acting: P(G)·u(A,G) + P(¬G)·u(A,¬G). Expected value of not acting: P(G)·u(¬A,G) + P(¬G)·u(¬A,¬G) [slide 39].
- Plotted against P(G) from 0 to 1, the two are lines that cross. Below the crossing, inaction has higher utility. Above it, action wins [slides 40–43].
- Adding "ask": its line is flatter (lower risk, lower utility). It splits the axis into an **inaction zone**, an **ask zone** in the middle, and an **act zone** at high P(G) [slides 44–45].
- Wu et al. (CollabLLM, ICML 2025) learn the utilities rather than estimating them directly, moving LLMs from passive responders to active collaborators. In a study with 201 people: 17.6% higher satisfaction and 10.4% less time [slide 46].
- Failure: when P(G) cannot be assessed accurately, or utilities are wrong (e.g., asking has too much utility if the user lacks the goal G). Result: "Are you writing a letter right now?" Clippy [slide 47].

### End-user authoring of AI [slides 48–55]
- Running example: a private smart doorbell that admits only friends and family. How should you author its behavior, and what about edge cases like someone you only sort of know, or a liked visitor who should not see your messy room? [slides 48–51]
- Crayons (Fails & Olsen, IUI 2003), a camera-based interactive-ML tool: the user paints accept and reject regions directly on the image. The slide calls it "the one that started it all" for direct-manipulation training [slide 52].
- Prompting as the new end-user programming (Zamfirescu-Pereira et al., CHI 2023, "Why Johnny can't prompt"): non-experts instruct the LLM as they would a person and overgeneralize from single successes and failures [slide 53].
- Gulf of envisioning (Subramonyam et al. 2024): before crossing Norman's gulf of execution you must form the intention. With LLMs people don't know what the task should be, how to instruct the model, or what to expect back. Their diagram extends Norman's cycle with intention, mental simulation, and system mental model [slide 54].
- DirectGPT (Masson et al., CHI 2024): select objects and drag them into the prompt instead of describing them in chat. The slide reports about 50% faster with 50% fewer prompts [slide 55].

### Just-in-time objectives [slides 56–60]
- Lam et al. (CHI 2026): observe the user's context in real time, induce an objective from it with a generate-objective step and an evaluate-objective step in a loop, then generate a specialized AI interaction on the fly. Examples on slide: a trip research tracker (objective: decide trip destination), a character arc visualizer (strengthen character dialogue), a scientific palette generator (improve figure color palette) [slide 56].
- Walkthrough: the user is editing a slide deck and asks only "Can you help me?" A generic chat reply lists options like content feedback, slide design, and speaker notes [slide 57].
- The system instead induces the objective "Finalize outline for CS undergrads" and builds a tailored interface: brainstorm formats as selectable cards, then an editable outline (story arc with per-slide minutes), then an alternative outline to try [slides 58–60].
- Contrast with chat: the user does not need to articulate the objective, which targets the gulf of envisioning.

### Designing with AI [slides 61–64]
- Yang et al. (CHI 2020) on why human-AI interaction is uniquely difficult to design: how do we know what AI can and cannot do and how it will err, how do we rapidly prototype AI-powered systems, and how do we control unpredictable output?
- Added on the slide: people are risk averse and avoid AI interactions once they hit a limit (algorithm aversion). Example: if "Alexa, play a reggae song by Beyoncé" returns the wrong thing, or dictation errs, users back off to simpler interactions [slide 62].
- Amershi et al. (CHI 2019): guidelines for human-AI interaction, analogous to Nielsen's heuristics. Shown groups include Initially (make clear what the system can do, and how well) and During interaction (time services based on context) [slide 63].
- Summary: IA amplifies abilities. Autonomy debates span agents to direct manipulation. Mixed initiative splits the difference by asking, acting, or doing nothing based on confidence and benefit. End users and designers seek to work with these tools [slide 64].

## Concepts Introduced
- [[Intelligence Augmentation]] — using AI to amplify human ability rather than replace it (Engelbart's lineage)
- [[Human-AI Seam]] — the handoff between AI and person, where the slides locate most failures
- [[Human-AI Complementarity]] — human+AI outperforming either alone, often not achieved in practice
- [[Overreliance]] — accepting wrong AI suggestions, even when explained
- [[Algorithm Aversion]] — preferring human judgment over a better algorithm, especially after errors
- [[Direct Manipulation]] — Shneiderman's view: users keep full control even as automation increases
- [[Interface Agents]] — Maes's proactive software agents that act on the user's behalf
- [[Mixed-Initiative Interaction]] — automate, hand over, or ask, depending on confidence and benefit
- [[Expected Utility of Action]] — Horvitz's act-vs-ask-vs-inaction calculation over P(G) and utilities
- [[Interactive Machine Learning]] — training models via direct user feedback, as in Crayons
- [[Gulf of Envisioning]] — difficulty forming an intention and expectations when working with LLMs
- [[Just-in-Time Objectives]] — inducing the user's current objective from context to generate specialized AI interactions
- [[Unremarkable AI]] — AI embedded unobtrusively in existing workflows to be accepted
- [[Human-AI Interaction Guidelines]] — Amershi et al.'s Nielsen-style design heuristics for AI systems

## Connections to Other Lectures
- **Lecture 01 (Ubiquitous and Tangible Computing)**: Unremarkable AI echoes Weiser-style calm technology that fades into routines.
- **Lecture 04–06 (Design Cognition, Process, Tools)**: the gulf of envisioning builds on Norman's gulfs, and Amershi's guidelines extend heuristic evaluation to AI.
- **Lecture 09 (Societal Computing)**: the recap links modeling human-centered objectives to this lecture's utilities, and the decoupling in Christin's study is an algorithmic-impact story.
- **Lecture 11 (Programming and Toolkits)**: end-user authoring of AI continues into programming by prompting and toolkits.
- **Lecture 12 (Content Creation)**: content creation is where the meta-analysis found the biggest human-AI wins.
- **cs329z and llm-agents-f24**: the agents-vs-control debate maps onto agent autonomy and human-in-the-loop design.
- **cme295**: CollabLLM and DirectGPT sit on top of LLM post-training and prompting.

## Open Questions
- How should the utilities and P(G) be estimated or learned for LLM agents, and who should set the cost of a wrong action or an unnecessary question?
- When should a system show explanations if verification effort decides whether they reduce overreliance?
- Can tasks be allocated so humans do the content-creation and generation work where complementarity is strongest, rather than final decisions where losses are largest?
- Do induced objectives risk the same miscalibration the lecture shows with Clippy, and how can users cheaply correct a wrong inference?
- How do designers help people find an AI's limits without triggering lasting algorithm aversion?
