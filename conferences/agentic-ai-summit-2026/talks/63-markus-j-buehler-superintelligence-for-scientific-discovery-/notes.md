---
type: Talk Notes
title: "Superintelligence for Scientific Discovery, Multi-Agent Swarms, and LRMs"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "63"
speaker: Markus J. Buehler
speaker_org: MIT
track: nexus
session_type: keynote
video: https://youtube.com/watch?v=gEm60kojFgA
tags: [ai-for-science, materials-science, multi-agent-swarms, open-ended-discovery, world-models, protein-design, decentralized-agents]
timestamp: 2026-08-13T00:00:00Z
---

# Superintelligence for Scientific Discovery, Multi-Agent Swarms, and LRMs

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Markus J. Buehler (MIT)
**Video:** [YouTube](https://youtube.com/watch?v=gEm60kojFgA)

## TL;DR
Buehler argues that genuine scientific discovery requires AI that can "break the world model" — not extend an existing paradigm, but change the grammar we use to describe reality. His MIT group builds agentic systems for open-ended discovery in materials science and biology: Sparks, an AI scientist that autonomously found interpretable scaling laws (including a theory for the B factor in proteins); a builder–breaker adversarial architecture where one agent constructs an externalized world model penalized for complexity and maximized for coverage, and another attacks it with fresh experimental and literature evidence; and Science Claw ∞, a decentralized swarm of hundreds of self-organizing agents with evolving skills, named after MIT's Infinite Corridor as a metaphor for serendipitous cross-disciplinary collisions. He stresses the bidirectional flow — biology's self-assembly and emergence inform swarm design, and the swarms in turn discover protein and metamaterial designs far outside the natural distribution that diffusion models merely sample. The end state he sketches is agents that write their own libraries, run on hardware distributed across labs worldwide, and log every failed experiment as reusable provenance.

## Key Takeaways
- The field has moved from regression models (decades ago) → generative AI sampling an existing landscape → a "discovery era" where systems generate new ideas *and* new training data, then test and validate them. Buehler's analogy: a jazz ensemble writing the musical score while playing.
- Real discovery means **breaking the world model** — forcing beliefs held to be true onto the table for validation. "AI really has to change my mind about something that I believe to be incorrect."
- **Sparks** is presented as one of the first proposed AI scientists for genuinely open-ended discovery (no predefined goal); it discovered scaling laws and principles, including a simple, interpretable theory predicting the B factor in proteins. Under peer review, expected in Science Advances.
- The **builder–breaker model** (on arXiv, and the version to read) pits a builder agent that constructs an externalized world model — penalizing complexity, maximizing coverage — against a breaker agent that collects new experimental and literature evidence to falsify it. Adding MDL (minimum description length) as a simplicity gate yields clean theoretical concepts.
- Agentic systems can embed **physics directly into retrieval and data generation**, and can write, compile, and run their own models — a shift from Buehler's own background writing first-principles models by hand.
- **Swarms are not pre-programmed**: agent roles and behaviors are discovered by the agents themselves, and the swarm need not live in one lab or one computer — the vision is globally decentralized, self-autonomous, evolving agents.
- Because swarms can **falsify** rather than just sample, they escape the distribution of natural biology that diffusion models reproduce — visualized as spikes protruding from the circle of evolution-generated proteins.
- **Science Claw ∞** comprises hundreds of agents with different skills and evolving tools; in one published example it identified an unoccupied region of metamaterial resonator design space *and* figured out how to design resonators there — choosing the problem, not just solving it.
- Every agent experiment is **traceable and stored**, including failures — unlike a Nature paper where an author selects the three experiments that worked. Buehler calls this the future of scientific publishing.
- Manufacturability can be a hard constraint: a recent paper wires the agents to a CAD/Grasshopper pipeline that emits G-code, in principle sendable straight to a machine with data returning to the loop.

## Detailed Notes

### 00:02 — Framing: open-ended discovery, not benchmark-chasing
Speaking without slides for the first minute, Buehler frames the talk around AI systems for *open-ended* discovery. He notes the impressive recent progress in math and coding, and positions his group's work as applying and extending those tools, algorithms, and models to material science. The program runs two ways: building agentic systems for engineering science and biology, and simultaneously mining biology for design principles that make better agentic swarms. The ambition is not to extend an existing paradigm or reapply it, but to arrive at "a totally new language in how we describe the world" — changing the grammar of description, which he identifies as breaking the world model.

### 02:00 — Three eras of scientific ML, and the jazz analogy
He sketches a community trajectory: simple regression-style machine learning 10–30 years ago; generative AI in the last few years, sampling an existing landscape learned from data; and now the discovery era, where models generate new ideas, generate new training data, and test and validate them. His metaphor is the jazz ensemble — writing the musical score while solving the problem. He grounds this in what science actually requires: proposing an idea that seems crazy, then proving it through verification steps.

### 02:48 — What the systems actually do
Validation is central: the group spins off simulations and experimentation, mines literature for new evidence, and hunts for "the hidden paper in the pile of gigantic things that have been ignored." What fascinates him most is that these agents can make other models. Having spent his career from his PhD onward — Caltech under Bill Goddard, then MIT — writing first-principles models of materials by hand, he now watches systems write, compile, and run their own. He returns to the theme of breaking the world: discovery requires putting believed-true things on the table, which is hard in science precisely because open-ended problems are not easily verifiable.

### 04:03 — Graph-native reasoning and physics-aware agents
Agentic systems, and especially swarms, are interesting because you design not just the model but how it interacts with other systems and with its environment — an echo of emergence in biology, where cells self-assemble into ecosystems and civilizations. His group builds graph-native reasoning models as the foundational technique for producing executable programs, mapping the complexity, noisiness, and incompleteness of experimental and biological data into programs that can be compiled, executed, verified, and falsified. A key advantage: agentic systems can incorporate physics into retrieval and generation of new data.

### 05:01 — Sparks: an AI scientist for open-ended discovery
Applied to new perovskite materials for energy applications, this line of work produced **Sparks**, which he describes as one of the first AI scientists proposed, built specifically for open-ended discovery — not designing toward a known goal but exploring something unknown. It discovers scaling laws and principles. The work is still in peer review (he jokes the journals are too slow for this field) and is expected in Science Advances.

### 05:50 — Builder–breaker: adversarial world-model construction
The follow-up **builder–breaker** paper — on arXiv, which he says is the source to read — details adversarial agents that propose ideas and build externalized world models of any kind, penalizing complexity while maximizing coverage so the model explains as much of the world as possible. A builder agent creates the model; a breaker agent tries to destroy it by collecting new data and evidence from experiment and literature. Adding MDL as a simplicity gate yields elegant theoretical concepts; he likens the search to "auto research," now in the open-ended space of scientific discovery. In protein science, as breaker agents accumulated experimental evidence the data grew more complex, forcing more work onto the builder — which ultimately produced a simple, interpretable scaling theory predicting the B factor in proteins.

### 06:52 — Swarms and escaping the natural distribution
The final example is decentralized collective agents, work by his student Fiona Wang. Here the agents are not described or assigned behaviors — they discover those on their own — and the swarms live not in one lab or computer but around the world. The vision is agentic systems of swarms: fully decentralized, self-autonomous, evolving. Applied to protein design, a plot shows spikes escaping the circle of evolution-produced proteins: diffusion models sample from the natural distribution, but the swarm can *falsify*, and so pushes into genuinely new territory.

### 08:19 — Science Claw ∞ and the Infinite Corridor
The system is called **Science Claw ∞**, the first half inspired by the Claude agent movement of a few months prior and the "∞" after MIT's Infinite Corridor — the magical place where everyone passes through to the coffee shop or the dorm, so the mathematician bumps into the biologist bumps into the philosopher and a new research idea falls out. Hundreds of agents with different skills and evolving tools live there and solve problems. The paper documents real scientific work: in one case, discovering new metamaterial resonators, where the agents identified a region at the top of the design space in which no resonator had yet been found and then worked out how to design them — determining both the design and where the most impactful research could be done.

### 09:31 — Traceability as the future of publishing
The system is decentralized and completely traceable: hundreds of agentic interactions can be followed and inspected. Buehler emphasizes that most agent experiments will fail and lead nowhere, but where a human writing for Nature selects the three experiments that worked, here every experiment ever run by any agent is stored and traceable, so a future agent can build on earlier results. He calls this the future of scientific publishing. He closes on the "world building machine": conventional AI is understood as a gigantic dictionary or library, but the goal is an AI that writes its own library, its own books, its own papers — ones that hopefully challenge what we believe to be true.

### 10:51 — Q&A: manufacturability, decentralized services, and the human role
On physical grounding: the resonator work included manufacturability as an explicit constraint, and a recent paper connects the agents to a CAD system (Grasshopper) that emits G-code directly from a design, giving both a manufacturability signal and, in principle, a direct path to a machine with data flowing back. His lab has 3D printers and protein synthesis facilities but not every capability needed, which motivates the decentralized architecture: labs offer services, and his agents talk to your agents to make things and return feedback. He calls this close at hand — "a matter of scaling and resources."

On the human–agent relationship, he answers that it can be anything. At one end you supply the question ("give me a peptide that binds to this receptor"); at the other, as in Sparks' protein scaling work, the prompt is essentially "here's a bunch of tools, you can make your own, figure out something interesting" and something profound, and the agents tell you what to do. Either way you become part of the ecosystem — you can be one of the agents, review work, and inject constraints on manufacturability, ethics, or economics. Industry collaborators do exactly this ("we don't work with this material" / the company lacks IP for that chemical), and the swarm reformulates. Because the swarms self-organize rather than being pre-programmed, humans can join the discussion, contributing intuition and questions the agents have not considered. He closes on **problem selection**: PIs and students accumulate conference-honed intuition about which topics are exciting, but almost no papers discuss problem selection — deciding what to steer the swarm toward remains a distinctly human and largely unstudied contribution.

## Notable Quotes
- "We're changing the grammar in how we describe the world, fundamentally breaking what we call the world model."
- "I use the jazz ensemble as an analogy, really sort of writing the musical score while we're solving a problem."
- "Unlike in human papers, where I might write a paper for Nature and I'm going to select the three experiments that worked, here every experiment ever done by any agent is completely traceable and stored."
- "We want, of course, to build an AI that can write its own library and it writes its own books and its own papers that hopefully challenge what we believe to be true."

## Concepts Introduced
- [[Breaking the World Model]] — treating discovery as invalidating currently believed-true descriptions rather than extending them.
- [[Builder-Breaker Model]] — adversarial pair where one agent constructs an externalized world model and another tries to falsify it with new evidence.
- [[Sparks]] — an AI scientist system for open-ended discovery that autonomously found interpretable scaling laws in materials and protein science.
- [[Science Claw Infinity]] — a decentralized swarm of hundreds of self-organizing scientific agents with evolving skills and full interaction traceability.
- [[Graph-Native Reasoning Model]] — reasoning architecture that maps noisy, incomplete experimental data into executable, verifiable programs.
- [[Open-Ended Discovery]] — search with no predefined target, where the system chooses the problem as well as the solution.
- [[Agentic Traceability]] — storing every agent experiment, including failures, as reusable provenance for future agents.
