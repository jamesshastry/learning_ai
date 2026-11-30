---
type: Lecture Notes
title: "Cognitive Models"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "14"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/14-cognitive-models.pdf
tags: [cognitive-models, model-human-processor, goms, klm, fitts-law, generative-agents, llm-simulation, embodied-cognition, distributed-cognition, attention]
timestamp: 2026-11-16T00:00:00Z
---

# Cognitive Models

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/14-cognitive-models.pdf)
**Source:** Slides only (no recording published)
**Readings:** Raskin, *The Humane Interface*, Ch. 4; Park et al., "Generative Agents: Interactive Simulacra of Human Behavior" (UIST 2023)

## TL;DR
The lecture treats cognitive models as computational proxies for human behavior that let designers predict how people will use a technology. It starts with the classic engineering tradition: Card and Moran's Fitts's Law analysis of the mouse, the Model Human Processor (perceptual, cognitive, and motor processors plus memory stores), and the GOMS/KLM family that sums operator times to predict task duration. It then turns to the modern "high-dimensional realism" alternative, LLM-driven generative agents, covering Smallville, interview-grounded agents of 1,000 people, and uses (policy "what if" exploration, community prototyping, conflict rehearsal) alongside the risks of stereotyped and misleading simulations. It closes by widening the lens to cognition in the world (embodied and distributed cognition) and to cognitive limits: information overload, Yerkes-Dodson, and the cost of multitasking and interruption.

## Key Takeaways
- **Modeling can solve problems engineering cannot.** Engelbart and English's alternative devices never beat the mouse on target acquisition. Card and Moran showed mouse performance fits Fitts's Law, and the mouse's constant (b = 0.96 s/bit, about 10.4 bits/s) matches the bare hand, so the mouse is near optimal [slides 5-6].
- **The Model Human Processor turns psychology into an "algorithm" for users.** Perceptual (about 100 ms), cognitive (about 70 ms), and motor (about 70 ms) cycle times plus sensory, working, and long-term memory let you predict time and accuracy. It can also serve as a constrained simulated user for evaluating designs [slides 10-20].
- **GOMS and KLM predict task time by summing operators.** KLM (Keystroke-Level Model) needs no prototype: six operators (K, P, H, D, M, R) plus Raskin's placement rules for mental-prep M operators. Absolute numbers are less trustworthy than relative comparisons, and results depend heavily on which operators and methods you define [slides 21-29].
- **Low-level models fell out of favor but stay useful.** They cost more effort than prototyping, yet remain valuable for low-level optimization and as an example of grounding design in psychology [slide 30].
- **LLMs offer a complementary, high-dimensional kind of model.** Bruch & Atwell distinguish low-dimensional realism (interpretable, like the MHP) from high-dimensional realism (broad but uninterpretable). Generative agents with memory, reflection, and planning produce believable behavior, and interview-anchored agents replicate survey answers at 0.85 of self-consistency versus 0.70 to 0.71 for persona and demographic agents [slides 31-52].
- **Simulation is useful but risky.** Uses include policy exploration, pre-launch community design, and soft-skill rehearsal (conflict-rehearsal users cut bad strategies by two thirds). Risks include caricature, misportrayal of identity groups, and results that do not replicate ground truth [slides 54-59].
- **Cognition extends beyond the head and has limits.** We think with our bodies (epistemic action), and intelligence can emerge across people and artifacts (distributed cognition). Attention is scarce, performance rises with load only up to a point, and interruptions are expensive [slides 61-70].

## Detailed Notes

### Why model people: the mouse story [slides 5-7]
- Doug Engelbart and Bill English saw their mouse as an interim device, but none of their other inventions improved target-acquisition speed. Stu Card and Tom Moran tested the mouse on a variety of pointing tasks [Card and Moran 1988].
- Performance followed Fitts's Law, T = a + b log(D/S + 0.5), with D the distance and S the target size. Fitts's Law is about human pointing, not about mice. The mouse's b (0.96 s/bit, 10.4 bits/s) matched hand-only pointing, so the device could not be improved much. "Here, modeling solved a problem that engineering couldn't."
- Slide 7 quotes Card and Moran on the need for a "scientific base of user technology" that explains why interaction techniques succeed or fail and helps invent new ones.

### The Model Human Processor [slides 8-20]
- Proposed by Card, Moran and Newell (1983) as a unified, low-level engineering model of task completion, built from empirical psychology. It has internal processors for perception, cognition, and motor movement, plus empirically estimated working and long-term memory. Two uses: predict the time and accuracy of using an interface, or act as a constrained simulated user. The lecture stresses tracing how empirical results become engineering decisions rather than memorizing numbers.
- **Perceptual processor:** Tp = 100 ms (the "quantum of experience"). It explains the roughly 10 fps needed for film to look continuous and the rate needed to imply causality, illustrated with Michotte's 1946 perception-of-causality displays [slides 12-15].
- **Memory:** the sensory store decays in 200-1500 ms and holds small units such as letters. Chunked items enter working memory, which decays in 5-225 s depending on content and holds 7 +/- 2 chunks. Semantically recoded items go to non-decaying long-term memory [slide 16].
- **Cognitive processor:** Tc = 70 ms to observe working memory and operate on it (for example, check whether two chunks match). It is fundamentally serial, with one locus of attention at a time [slide 17].
- **Motor processor:** Tm = 70 ms to take a command from cognition and execute it (a pianist manages up to 16 finger movements per second) [slide 18].
- **Pen experiment:** moving a pen back and forth between two lines gave 74 ms per reversal in open-loop mode (5 s / 68 reversals). Closed-loop correction needs perceive, decide, and move, so predicted time is Tp + Tc + Tm of about 240 ms, against an empirical 250 ms (5 s / 20 corrections) [slide 19].
- **Worked example:** flash two symbols and press a key if both are digits. The model charges Tp once, Tc four times (recognize, classify, match, initiate), and Tm once, giving about 450 ms (range 180-980) [slide 20].

### GOMS and KLM [slides 21-26]
- GOMS = Goals, Operators (low-level operations), Methods (compositions of operators), and Selection rules (choosing among methods). Given such a spec, a system can trace the user's path to a goal and report how long it takes [slide 21].
- KLM (Card, Moran, Newell 1980; Raskin 2000) is a quick GOMS-family model that needs no prototype. Six operators with typical times: Key/Click 0.20 s, Point 1.1 s, Homing 0.4 s, Draw (0.9 nD + 0.16 lD), Mental 1.35 s, and System response (depends) [slide 22].
- **Example (minimize a window):** clicking the button is M + P + K = 1.35 + 1.1 + 0.2 = 2.65 s. The keyboard shortcut (hands start on the mouse) is H + M + K + K, listed as 2.15 s [slide 23]. Raskin's rules for placing M: R0 inserts M before every K and before Ps that select a command; R1 removes M between fully anticipated operators (PMK becomes PK); R2/R3 drop all but the first M when the Ms and Ks form a cognitive unit (typing "4564.23"); R4 drops M before a terminator K for a frequently used fixed string [slide 24].
- **Temperature converter:** with focus on the dialog, the F-to-C direction needs about 3.7 s and C-to-F about 7.15 s, with an average of 5.4 s, showing how a model can compare designs without building them [slide 25].

### Critiques and today's state of the models [slides 27-30]
- Suchman (1987) argued plans cannot succeed in complex environments that need constant reflection and reorientation. The slides frame this as a critique of "inhuman" models of how people act, via an anthropological comparison of wayfinding [slide 27].
- GOMS is sensitive to the operators and methods the developer defines. "There's no accounting for taste": it will not object to a baroque operator set users never employ [slide 28].
- It is relatively quantitative and can be less work than a user study, but absolute numbers are less reliable than relative ones [slide 29].
- Today these models are out of favor because they cost more to build than a prototype, but remain useful for low-level optimization and as a model of grounding design in psychology [slide 30].

### AI models of human attitudes and behavior [slides 31-34]
- Bruch & Atwell (2015) describe two strategies: low-dimensional realism (specific, interpretable, like the MHP) and high-dimensional realism (broad, uninterpretable). Since LLMs have absorbed much about human cognition and attitudes from training data, can they power the second type?
- Social Simulacra (Park et al. 2022) prompts an LLM with a name, a description, and a situation ("how would they react?") to take on varied backgrounds and traits [slide 33].

### Generative agents (Smallville) [slides 35-46]
- Generative agents (Park et al. 2023) use generative models to simulate believable human behavior, for example a student athlete who wakes, brushes teeth, runs, cooks, and heads to class [slide 35].
- Each agent starts from a sprite and a natural-language paragraph describing identity and relationships (for example John Lin, a pharmacy shopkeeper living with his wife Mei and son Eddy), which become seed memories [slide 36].
- The agent outputs a natural-language action statement ("Isabella Rodriguez is drinking coffee"), which the environment translates into concrete movements [slide 38]. Users interact through dialogue (a reporter asks who is running for office), through an "inner voice" that plants an intent, or by manipulating the game world [slides 39-40].
- Behavior shows memory: John and Eddy's morning chat about Eddy's music composition later resurfaces when Mei asks John about it [slides 41-42].
- **Valentine's Day party:** seeded only with Isabella's intent to host a party from 5 to 7 p.m. on February 14. Nothing in the architecture (agent definitions, memory, reflection, planning) guarantees success, since agents must remember, spread the invitation, and decide to attend. Yet Isabella invited friends and customers and decorated with help; of 12 agents who heard, 5 came, 3 cited conflicts (Rajiv, a painter, had a show to prepare), and 4 were interested but did not come. Maria, initialized with a crush on Klaus, invited him [slides 43-45].

### Replicating people: demographic, persona, and interview agents [slides 47-53]
- Follow-on work includes Choi et al. 2025 ("Infected Smallville") and the slides' framing question of whether simulated agents can replicate human behavior [slide 47].
- Two common methods: **demographic agents** (age, ethnicity, location, occupation; Argyle 2023, Horton 2023, Ashokkumar 2026) and **persona agents** (free-text descriptions; Park 2022, 2023). Both can produce simplified, stereotyped behavior (Cheng et al. 2023, Wang et al. 2025) [slide 48].
- **Interview-anchored agents** (Park et al. 2024): a 2-hour qualitative interview ("Tell me the story of your life") serves as the agent's memory. The agent is prompted with the transcript and asked to predict the participant's multiple-choice survey answers [slides 49-51].
- **Results**, adjusted so 1.0 equals people replicating themselves, on the General Social Survey: random 0.33, self-authored personas 0.70, demographic agents 0.71, interview agents 0.85. Big Five (BFI-44) adjusted correlation r = .80, behavioral economic games r = 0.66 [slide 52].

### Using and questioning simulation [slides 54-60]
- **WhatIf** (Li et al. 2026): planners steer an LLM simulation of 12,278 people leaving a stadium; forking runs and interviewing agents surfaced gaps such as a lone accessible exit [slide 54].
- **Risks:** the slides cite "Simulacrum of Stories" (Kapania), "The Illusion of Artificial Inclusion" (Agnew et al., with an example where agents fail to reproduce ground truth), Wang et al.'s misportrayal of identity groups, Wang et al.'s "Not yet" on psychometric respondents, and Zhou et al. on the misleading success of simulating social interactions [slides 55-56].
- **Look before you launch:** Social Simulacra helped experts iterate on rules and moderation before launching an online community; experts said a failed launch with real people feels much worse [slide 57].
- **Soft-skill training:** Rehearsal (Shaikh et al. 2024) randomized people into a conflict lecture or lecture plus simulation. Both groups did equally on a test, but only the simulation group did better in an actual conflict, reducing bad strategies by two thirds [slides 58-59].
- **Mini-me models** (Shaikh et al. 2025, "Creating general user models from computer use") are shown as a related direction [slide 60].

### Cognition in the world [slides 61-66]
- Recalling Victor's "Pictures Under Glass" (2011), the lecture asks which cognitive models fit ubiquitous computing [slide 63].
- **Embodied cognition** (Dourish 2004; Klemmer, Hartmann, Takayama 2006): we learn through interaction, use our environments to be smarter, and communicate intent through far more than fingertips (musicians, dancers, construction workers) [slide 64].
- **Epistemic action** (Kirsh and Maglio 1994): Tetris experts rotate pieces more than needed to position them, acting in the world to reveal information that is hard to compute mentally [slide 65].
- **Distributed cognition** (Hutchins 1995): ethnography of Navy ship navigation bridges shows intelligence emerging from people coordinating through structured codes and from their tools, not from any single person. When analyzing a system, look for cognition between people and artifacts [slide 66].

### Cognitive limitations [slides 68-70]
- Herb Simon (1971): a wealth of information creates a poverty of attention, so attention must be allocated efficiently [slide 68].
- **Information overload:** more information can stop improving, or worsen, decisions. Yerkes-Dodson (1908): performance rises with cognitive load only to a point (bored at low load, stressed at high) [slide 69].
- **Multitasking:** people have about 10 working spheres a day and spend 11.5 min per sphere before switching (Gonzalez and Mark 2004). After an interruption it takes about 25 minutes on average to resume (Mark et al. 2005). Heavy self-reported multitaskers are worse at multitasking, possibly from weaker filtering of irrelevant stimuli (Ophir et al. 2009) [slide 70].

## Concepts Introduced
- [[Model Human Processor]] — Card, Moran and Newell's engineering model with perceptual, cognitive, and motor processors and memory stores
- [[GOMS]] — Goals, Operators, Methods, Selection rules framework for predicting task paths and times
- [[Keystroke-Level Model]] — quick GOMS variant that sums six operator times, with Raskin's mental-operator rules
- [[Fitts's Law]] — pointing time as a function of target distance and size
- [[Generative Agents]] — LLM agents with memory, reflection, and planning that simulate believable human behavior
- [[Interview-Based Agent Simulation]] — agents conditioned on a 2-hour interview transcript to replicate a person's survey responses
- [[Persona Agents]] — LLM agents defined by a free-text identity description or demographic attributes
- [[Social Simulacra]] — populated prototypes of social systems using LLM-generated users, for testing rules before launch
- [[Low-Dimensional vs High-Dimensional Realism]] — Bruch and Atwell's tradeoff between interpretable and broad models
- [[Situated Action]] — Suchman's view that plans are resources for improvised action rather than programs people execute
- [[Embodied Cognition]] — thinking that depends on our bodies and interaction with the world
- [[Epistemic Action]] — acting in the world to uncover information that is hard to compute mentally
- [[Distributed Cognition]] — intelligence emerging across people, tools, and environments
- [[Yerkes-Dodson Law]] — performance rises with arousal or cognitive load only up to a point
- [[Information Overload]] — abundant information that consumes attention and degrades decisions
- [[Interruption Cost]] — the long recovery time and performance cost of task switching and multitasking

## Connections to Other Lectures
- **Lecture 13 (Visualization):** perception limits determine which encodings work; the Model Human Processor supplies the low-level perceptual and memory constants behind that reasoning.
- **Lecture 02 (Input and Interaction):** Fitts's Law and the KLM operators (point, key, home) quantify the pointing and input techniques studied there.
- **Lecture 04 (Design Cognition) and Lecture 05 (Design Process):** models give a predictive counterpart to designers' own cognition, and simulation echoes prototyping as a way to learn before launching.
- **Lecture 01 (Ubiquitous and Tangible Computing):** embodied and distributed cognition justify tangible, environment-based interaction (the "Pictures Under Glass" critique).
- **Lecture 07 (Social Media) and Lecture 08 (Collaboration):** social simulacra for community design and Hutchins's coordination across people and artifacts.
- **Lecture 10 (Human-Centered AI):** simulating users with LLMs raises questions of representation, caricature, and replacing human participants.
- **Lecture 15 (Methodology):** when simulation or a model can stand in for a user study, and when it cannot.
- **Other courses:** cs329z and llm-agents-f24 (agent architectures with memory, reflection, planning), cme295 (the LLMs that power the simulations).

## Open Questions
- When can an LLM simulation substitute for human participants, and how do we detect caricature or misportrayal before acting on results?
- Interview-based agents match survey answers well; do they also predict behavior in novel situations, or only reproduce what the person would say?
- Can interpretable low-dimensional models and black-box agents be combined, using GOMS-like structure to constrain LLM simulations?
- If low-level models lost to prototyping on cost, will cheap LLM users make simulated evaluation cheaper than user studies?
- How should interfaces for ubiquitous, embodied computing be modeled when the MHP assumes a serial, screen-bound user?
