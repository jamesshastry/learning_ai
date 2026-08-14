---
type: Talk Notes
title: "Combining Experiments, LLMs, and Theory to Discover Quantum Materials"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "38"
speaker: Ekin Dogus Cubuk
speaker_org: Periodic Labs
track: plenary
session_type: talk
video: https://youtube.com/watch?v=I-OlxZ7h2s0
tags: [ai-for-science, materials-discovery, superconductivity, scientific-method, machine-learning-force-fields, autonomous-labs, agentic-ai]
timestamp: 2026-08-13T00:00:00Z
---

# Combining Experiments, LLMs, and Theory to Discover Quantum Materials

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Ekin Dogus Cubuk (Periodic Labs)
**Video:** [YouTube](https://youtube.com/watch?v=I-OlxZ7h2s0)

## TL;DR
Cubuk argues that no amount of pure reasoning — "thinkism," where an AGI locks itself in a room with every textbook, paper, and patent — can zero-shot the next physics breakthrough, because a genuine breakthrough is by definition absent from the training set and the universe is too complex to reason your way through. He walks the history of superconductivity to make the case empirically: Kamerlingh Onnes discovered superconductivity in 1911 as a side effect of a helium-liquefaction capability (and won his Nobel for the liquefaction, not the discovery); MgB2, the best conventional superconductor found post-BCS, came out of screening tens of thousands of materials rather than deducing from theory; and Alex Müller found the first cuprate high-Tc superconductor in 1986 while actually hunting for a conventional one. The constructive conclusion is that agents and LLMs should be inserted *into* the centuries-old experimental loop — simulation, characterization, literature search, design of experiments — rather than expected to replace it. His advice to science students is the inverse of discouragement: master fundamentals and experimental technique, because new measurement tools generate the data that makes AI's "thinkism" skill actually productive.

## Key Takeaways
- A scientific breakthrough must be achieved **zero-shot** — it cannot be in the training set by definition — which is why benchmark-style reasoning progress does not imply discovery capability.
- "Thinkism" (perfect knowledge of all prior literature + unlimited reasoning) is insufficient for complex systems: physics, chemistry, materials science. Cubuk explicitly exempts math and theoretical CS as "a different regime."
- Superconductivity (1911) was a byproduct of Onnes's lab building a new *capability* — cooling below any prior record, reaching ~1.8 K, with mercury superconducting around 4 K. The Nobel was awarded for liquefying helium, not for superconductivity.
- Even after BCS theory (Bardeen and collaborators, ~1958) explained conventional superconductivity, the biggest subsequent win — MgB2, the "SOTA" of conventional superconductors — came from trying tens of thousands of materials, not from theory-driven design.
- Alex Müller's 1986 cuprate discovery was accidental in direction: his Nobel speech makes clear he was searching for a *conventional* superconductor and didn't know unconventional superconductivity existed.
- The fix is to inject AI at multiple nodes of the standard hypothesis → experiment → result → revise loop, not to replace the loop.
- Machine-learned force fields (approximate ground-state quantum mechanics) have already permanently changed simulation — Cubuk says he cannot imagine going back even through another AI winter. AlphaFold is the analogous protein-folding case.
- Force fields and AlphaFold are **tools**, not discoveries: they don't hand you the next drug or superconductor, but they compress the loop.
- Other high-leverage AI insertion points: automated characterization (interpreting experimental data), robotic-arm powder synthesis (frontier work at Berkeley), literature search for candidate ideas, and design of experiments (DOE) to pick the next run.
- Advice to students: focus on fundamentals and on inventing new experimental methods and measurement tools — new instruments generate new data, which is what lets AI's reasoning strength compound.

## Detailed Notes

### 00:03 — Framing: can AGI zero-shot a breakthrough?
Cubuk introduces himself as co-CEO and co-founder of Periodic Labs, a company combining simulations, experiments, and LLMs to accelerate physical R&D. The talk's central question: could today's or future AI capability simply zero-shot the next big scientific breakthrough? He insists the "zero-shot" qualifier is not optional — a breakthrough is by construction something not previously demonstrated, so it cannot appear in a training set and must be produced without prior demonstration.

### 00:50 — "Thinkism" and why it fails
He names the position he is arguing against: thinkism, the idea that you lock an intelligence — human, AGI, or a swarm of agents — in a room with all textbooks, prior experiments, papers, and patents, and it thinks its way to an advance in physics. His answer is no, on the grounds that the universe is simply too complex for any intelligence to reason its way to a scientific advance. The alternative is the method used for centuries: form a hypothesis, try it, usually fail, learn from the failure, iterate. He frames this as *iterating with the universe*.

### 01:47 — Superconductivity 1911: the capability came first
The history of superconductivity serves as the case study. Superconductivity was discovered in 1911 not because someone reasoned that cooling mercury would let electrons feel an attractive force through phonons, but because Kamerlingh Onnes's lab built the first capability to reach temperatures below any prior record — around 4 K, ultimately 1.8 K — and mercury happened to superconduct there. Crucially it was a side project of the main effort, which was to liquefy helium, and the Nobel Prize Onnes received a few years later was for the liquefaction, not the superconductivity.

### 03:30 — Post-BCS: MgB2 and the cuprates
Around 1958 John Bardeen and collaborators produced BCS theory, giving humans an actual understanding of conventional superconductivity — in principle enough to design new superconductors. Cubuk points out the record from 1958 to ~2000 doesn't look like theory-driven design. The standout conventional superconductor, magnesium diboride (MgB2), the "SOTA" in deep-learning parlance, emerged from screening tens of thousands of materials, with that one happening to be excellent. The 1986 cuprate discovery by Alex Müller and collaborator is even sharper: his Nobel speech reveals he was trying to find a *conventional* superconductor, having no notion of what an unconventional one would be.

### 04:44 — Scope of the claim
He generalizes beyond superconductors to materials science, chemistry, and solid-state physics, while explicitly bracketing math and theoretical computer science as a different regime. In complex physical systems, most things were found by accident or by substantial trial and error.

### 05:06 — Where agents actually fit
Given that, what does it mean for agents and LLMs? Cubuk's answer is optimistic: the job is to figure out how to use agents within the scientific method we already have. He sketches the loop — observations, hypothesis, experiment, result, diagnose the failure, retry — and argues AI/ML can be inserted at many nodes.

### 05:46 — Simulation, characterization, literature, DOE
Simulation is already revolutionized: machine-learned force fields approximate ground-state quantum mechanics, and Cubuk says even another AI winter wouldn't make him give them up. AlphaFold is the protein-folding equivalent. He is careful to classify both as tools — they don't produce the next drug or superconductor by themselves. Other insertion points: characterization (highly technical interpretation of experimental data, which AI can automate and scale, and the obvious complement to Berkeley's frontier work on robotic arms synthesizing powders), literature search over the paper corpus to surface ideas worth trying, and design of experiments — choosing the next experiment given everything run so far. In practice, he notes, the diagram is not clean but a spaghetti plot where all these components interact; still, the whole method accelerates if AI is placed into it intentionally and carefully.

### 07:26 — Closing advice to science students
The universe is too complex for thinkism alone to innovate — which Cubuk reads as a reason for optimism rather than discouragement. Rather than being demoralized by LLM progress, science students should treat this as an exciting time and fully focus on the fundamentals: theory of superconductivity and solid-state chemistry for physicists, the corresponding core for biologists. He stresses experimentation specifically, since much historical progress came from new experimental methods, techniques, and measurement tools — areas where humans can contribute directly. New experimentation methods produce more data, AI applies its thinkism skill to make sense of it faster and at larger scale, and the next experiment becomes more successful and more intelligent.

## Notable Quotes
- "The universe is too complex for any intelligence, whether it's humans or machines, to think their way into the scientific advance."
- "It has to be zero-shot because the breakthrough, by definition, can't be in the training set."
- "Nobel Prize was not given to superconductor discovery, it was given to the fact that he could liquefy helium."
- "Force fields, AlphaFold, these are all tools, right? They don't actually give us the next big drug or the next big superconductor, but they're very useful tools."

## Concepts Introduced
- [[Thinkism]] — the claim that an intelligence with all prior literature and unlimited reasoning can advance physics without new experiments
- [[Zero-Shot Scientific Breakthrough]] — the requirement that a genuine discovery be produced without prior demonstration, since it cannot be in any training set
- [[Iterating With the Universe]] — the hypothesis-experiment-failure-revision loop as the actual engine of physical discovery
- [[Machine-Learned Force Fields]] — ML approximations of ground-state quantum mechanics that have replaced hand-built potentials in simulation
- [[Automated Characterization]] — AI-driven interpretation of raw experimental data, the natural complement to robotic synthesis
- [[Design of Experiments]] — choosing the next experiment given all prior results, an AI insertion point in the discovery loop
- [[Capability-First Discovery]] — the pattern where breakthroughs follow from new measurement or fabrication capabilities rather than from theory
