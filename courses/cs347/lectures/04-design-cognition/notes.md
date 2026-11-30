---
type: Lecture Notes
title: "Design Cognition"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "04"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/04-design-cognition.pdf
tags: [hci, design-cognition, design-fixation, analogical-transfer, gulfs-of-execution-evaluation, direct-manipulation, demand-characteristics, human-ai-co-creation]
timestamp: 2026-10-05T00:00:00Z
---

# Design Cognition

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/04-design-cognition.pdf)
**Source:** Slides only (no recording published)
**Readings:** Norman, *The Design of Everyday Things*, Ch. 2 (2013 ed.)

## TL;DR
This lecture opens Unit 2 (Design) by asking how our thinking shapes the design process and other people's reactions to our designs. It covers four cognitive themes. Design fixation and analogical transfer act directly on the designer. Gulfs of execution and evaluation and demand characteristics act on the designer indirectly, through their effect on the user. Each theme gives a precise vocabulary for why a design fails or why an evaluation misleads. A running thread is that generative AI makes fixation worse: it raises idea quality but narrows idea diversity.

## Key Takeaways
- **Design is a process that can be studied and improved.** The unit aims to move from adherence to one prescriptive process toward understanding what each stage is trying to achieve, so you can apply the right process at the right time [slides 6-9].
- **Fixation limits the breadth of ideation, and awareness does not fix it.** Designers stay near familiar, surface-similar concepts, and the slides stress that knowing it is happening does not help you escape [slides 14-20].
- **AI brainstorming trades diversity for quality.** Studies cited on the slides find AI-assisted ideas more novel and useful but less diverse, with a meta-analytic narrowing effect of about one third of a standard deviation [slide 21].
- **Cognitive forcing functions help.** Brainstorm alone first, and prefer AI that asks questions over AI that rewrites your ideas [slide 22].
- **Good analogies need deep features, and people default to surface features.** Schema-based transfer produced "Beyond Being Real" from "Beyond Being There", while 80% of recalled problems in one study matched on surface similarity [slides 24-30].
- **Gulfs split "it's not intuitive" into diagnosable pieces.** Each of the gulfs of execution and evaluation can be a semantic distance (meaning) or an articulatory distance (effort), so you ask which gulf a design closes, not whether it is "natural" [slides 33-51].
- **Study framing biases feedback.** Saying "a design that I made" and activating status differences inflated preference for the researcher's design, up to 5x for low-status participants [slides 54-55].

## Detailed Notes

### Framing the design unit [slides 1-11]
- Unit 1 covered ubiquitous and tangible computing, input and output, and activity sensing. Unit 2 covers design cognition, design process, and design tools.
- The design loop is drawn as Design, Implement, Evaluate. The slides state: "Design is not a static process. It can be studied, supported, and improved" [slide 6].
- Tools to support each stage include brainstorming and early-stage design tools, programming tools, WYSIWYG tools, rapid prototyping tools, study strategies, and cognitive modeling [slide 8].
- The unit's goal is to refocus from the process of design to the principles that guide it. The result is to "apply the right processes at the right time, and develop entirely new process innovations" [slide 9].
- Design cognition is split into processes that directly affect the designer (fixation, analogical transfer) and those that affect the designer through the user (gulfs, demand characteristics) [slide 10].

### Design fixation: ideal versus reality [slides 12-15]
- Ideally, ideation surfaces many ideas, both proximal and distal to the problem. In practice designers stay near concepts they have used before or that are surface-level similar ("I always like this one anyway").
- Fixation in cognitive psychology means self-imposed barriers to problem solving [Maier 1931; Luchins 1942]. Design fixation is limiting the breadth of the design process by adhering to a small set of concepts [Jansson and Smith 1991].
- It operates unconsciously and also consciously, even when we know we are doing it.

### Classic example and the IKEA effect [slides 16, 19]
- Duncker and Lees (1945) candle problem: attach a candle to a wall so wax will not drip on the floor, using only a book of matches and a box of thumbtacks. The solution pins the tack box to the wall as a holder. We are biased toward using objects only in the ways we have seen them used.
- IKEA effect [Norton, Mochon, Ariely 2012]: people value things they helped create. Those who assembled IKEA furniture were willing to pay a 63% premium over a group given it pre-assembled.
- It backfires in two ways. We tend to ignore others' ideas, and an AI-written idea feels less like ours even when it is better [Choi and Thompson 2005; Maier, Schneider, Feuerriegel 2026].

### Fixation and AI brainstorming [slides 17-18, 20-21]
- Designers sketching with an AI image generator fixated more on the example they started from and produced fewer, less varied, less original ideas than those sketching without it [Wadinambiarachchi et al. 2024]. The slide shows near-identical generated robots next to the varied hand sketches.
- Accentuated when the AI's output is "average": a post by Andy Allen shows Figma's Make Designs producing near-copies of Apple's Weather app, three tries in a row [@asallen 2024, slide 18].
- Evidence of a fundamental tension [slide 21]:
  - AI-brainstormed ideas are more novel and useful but less diverse [Doshi and Hauser 2024].
  - A meta-analysis of 19 studies puts the narrowing effect at about one third of a standard deviation [de Rooij and Biskjaer 2026].
  - AI plus human performs better at brainstorming, for example in a field experiment at Procter & Gamble [Dell'Acqua et al. 2026]. But this comes at the cost of idea diversity [Meincke, Nave, Terwiesch 2025; Dong and Yakura 2026].

### Escaping fixation: cognitive forcing functions [slide 22]
- Brainstorm solo before reaching out. The design process's emphasis on quantity helps push through initial fixations.
- Writers who ideate alone before using an LLM have more original ideas than those who start with it [Qin et al. 2025].
- An AI that asks questions about your ideas keeps ideas diverse, while one that rewrites them narrows them [Maier, Schneider, Feuerriegel 2026].
- Such mechanisms are called cognitive forcing functions [Bucinca, Malaya, Gajos 2021]: stop yourself from turning to the AI until the difficult thinking is done.

### Analogical transfer [slides 23-30]
- Translating a solution is easy when surface features match (a worked textbook solution and a test problem in the same format). Major innovations instead map deep features between problems. Slide examples are folding a solar array to one tenth size via origami [Zirbel et al. 2013] and studying bacterial mutation via slot machines [Murray 2016].
- Mechanism: we abstract problems and solutions into schemas that drop surface features and make comparison possible.
- Worked example [slides 26-27]. The problem is that objects far from the user's avatar are hard to work with in embodied VR. Surface transfer adapts the laser-pointer metaphor. Schema transfer starts from "Beyond Being There" [Hollan and Stornetta 1992], whose schema is "adherence to reality is unsatisfying, so stop trying to be realistic". The result is "Beyond Being Real" [Abtahi et al. 2022]: VR interactions that break from realistic self-representation, such as body warping (a stretched virtual arm) and space warping.
- Barriers: fixation biases us toward surface features. In Ross (1984), 80% of recalled problems matched on surface similarity (for example both about shopping lists) rather than probability-theory principles.
- Without scaffolding people miss deep features. Gentner et al. (2003) compare "read examples one at a time" with "compare these examples" on how many participants transfer a negotiation principle. The bars were not visible in the exported slide, so no numbers are recorded here.
- Design implication: bad ideas often come from poor analogical transfer. This opens opportunities for techniques that extract schemas at scale and help apply them to new problems [Kittur et al. 2019; Kang et al. 2025 (BioSpark)]. The Kittur diagram runs Problem, then Abstract Schema, Find Analogies, and Generate Solutions, with a kindergarten-chair example (movable, doesn't tip over, spill-proof cups, egg-shaped chair that rights itself) [slide 30].

### Gulfs of execution and evaluation [slides 31-37]
- Goal: a cognitive account of why a design is poor, and more than "it just feels natural" when it is good [slide 33].
- Hutchins, Hollan and Norman (1985): how many cognitive resources are needed to translate goals into instructions to the system and to interpret its output? Gulf of execution: "How do I tell it?" Gulf of evaluation: "What is it telling me?" [slide 34].
- The cycle starts from the user's goals. Execution runs through intention to act, planning an action sequence, and executing it. Evaluation runs through perceiving the state of the world, interpreting the perception, and evaluating the interpretation [slides 35-36].
- Each gulf has two distances [slides 37-38]:
  - Semantic distance is a distance of meaning: can I express what I want, and what is the system telling me?
  - Articulatory distance is a distance of effort: how much work is it to enter input or parse the response symbols?

### Applying the gulfs [slides 39-50]
- Flame graph [Gregg 2016]: a trained performance engineer tracing one faces an articulatory evaluation gulf. Someone who does not know what the widths mean faces a semantic evaluation gulf [slide 40].
- Command line: not knowing how to convert a video file is a semantic execution gulf. Knowing to use ffmpeg but being frustrated typing all the parameters is an articulatory execution gulf [slide 41].
- Classification exercise placing designs on a 2x2 (gulf x distance): Google autocomplete, at-a-glance data summaries, London Tube map, and DSLs such as `df.groupby('column').mean()` in pandas [slides 42-49]. The placements were animated in the deck and are not stated in the slides.
- In practice [slide 50]. Gestural interaction may leave the execution gulf wide, either because it is hard to remember which gesture to use (semantic) or hard to get recognized (articulatory). AI+HCI tools may reduce the gulf of execution but not the gulf of evaluation (how to interpret AI errors) or the next gulf of execution (how to tweak the previous result).

### Direct manipulation [slide 51]
- Modern GUIs often act directly on the object of interest [Hutchins, Hollan and Norman 1985]. Instead of scripts and code, we act on the object. Instead of interpreting code output, the object itself changes. This reduces both gulfs.
- Rather than aiming for "natural" interfaces, ask which gulf an interface is closing and how.

### Demand characteristics [slides 52-55]
- Bad interface ideas also launch because our feedback-gathering triggers psychological processes that skew what we learn.
- Demand characteristics [Dell et al. 2012] are response bias from signals that reveal what the researcher hopes to see, activating status differences. Saying "a design that I made" rather than "this design" made the researcher's design 2.5x more preferred overall.
- With a foreign researcher via a translator, it was 5x more preferred among low-status participants. In that condition half preferred the researcher's lower-quality video over a higher-quality alternative [slides 54-55].

### Summary [slide 56]
- Cognitive accounts explain challenges (fixation, demand characteristics) and also tell us how to improve design: which gulf to reduce, and what we see as related inspiration (analogical transfer).

## Concepts Introduced
- [[Design Fixation]] — limiting design breadth through adherence to a small set of familiar concepts
- [[Cognitive Forcing Function]] — an intervention that makes you think before turning to AI
- [[IKEA Effect]] — overvaluing things we helped create
- [[Idea Homogenization]] — AI-assisted ideation narrows the diversity of ideas
- [[Analogical Transfer]] — mapping deep structure from one problem to another
- [[Schema-Based Transfer]] — abstracting problems into schemas that drop surface features
- [[Surface Feature Bias]] — retrieving prior problems by surface similarity rather than deep structure
- [[Gulf of Execution]] — the effort and meaning gap in telling a system what you want
- [[Gulf of Evaluation]] — the gap in interpreting what a system shows you
- [[Semantic Distance]] — distance of meaning between person and system
- [[Articulatory Distance]] — distance of effort in producing input or reading output
- [[Direct Manipulation]] — acting directly on the object of interest, which reduces both gulfs
- [[Demand Characteristics]] — study cues that bias participants toward pleasing the researcher

## Connections to Other Lectures
- **Lecture 05 (Design Process)** and **06 (Design Tools):** the rest of Unit 2. Fixation and analogy motivate process choices such as quantity-first brainstorming.
- **Lecture 02 (Input and Interaction)** and **01 (Ubiquitous and Tangible Computing):** gestures and tangible interfaces are analyzed through the gulf of execution.
- **Lecture 10 (Human-Centered AI)** and **12 (Content Creation):** AI co-creation, homogenization, and the gulf of evaluation for AI errors.
- **Lecture 15 (Methodology):** demand characteristics are a threat to the validity of design evaluation.
- **Lecture 14 (Cognitive Models):** the gulf model is an early cognitive account of interaction.
- **Other courses:** cme295 (LLMs) and cs329z (agents) cover the model behavior behind AI idea homogenization and agent interfaces.

## Open Questions
- Can AI tools give the quality benefits of AI-human brainstorming without the narrowing effect, and does the question-asking versus rewriting distinction generalize beyond the cited experiments?
- How should a team enforce cognitive forcing functions in practice, when knowing about fixation does not prevent it?
- Can LLMs extract the right schemas for analogical transfer at scale, or do they inherit the same surface-feature bias?
- For AI-powered tools, how do you measure the gulf of evaluation when errors are probabilistic?
- How can demand characteristics be reduced when the evaluator is also the designer?
