---
type: Talk Notes
title: "Solving Quantum Sci Problems with SMART: A Self-evolving Multi-Agent Research Tree"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "66"
speaker: Andrew Schoen
speaker_org: NEA
track: nexus
session_type: talk
video: https://youtube.com/watch?v=yEeXwZzkgj8
tags: [agentic-ai, quantum-computing, multi-agent-systems, neutral-atoms, scientific-discovery, benchmarking, human-ai-collaboration]
timestamp: 2026-08-13T00:00:00Z
---

# Solving Quantum Sci Problems with SMART: A Self-evolving Multi-Agent Research Tree

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Andrew Schoen (NEA)
**Video:** [YouTube](https://youtube.com/watch?v=yEeXwZzkgj8)

## TL;DR
Presented on stage by Mingyu Kang (joint work with Daniel Lee and Andrew Schoen), this talk introduces SMART — a Self-evolving Multi-Agent Research Tree — an agentic system built to drive real scientific discovery rather than the much simpler tasks that conventional "loop engineering" agents handle. The team picks quantum science as its "strategic Everest" because it is multi-disciplinary, demands extreme rigor (nothing works unless every piece is correct), and has a massive quality delta where experts are acutely allergic to AI slop; clearing that bar should generalize to any domain. SMART is a tree of nodes, each holding planner, worker, and verifier agents, whose verifier outputs feed a tree-planner that redesigns the workflow tree each step by splitting, merging, selecting, or adding tasks — structured but flexible, autonomous but interruptible by humans at any point. On OpenAI's Frontier Science reasoning benchmark, the alpha prototype hits the highest accuracy at one-fifth the cost of the second-best system (Codex 5.5), defining the Pareto frontier by pairing GLM 5.1 as the cheap underlying model with agent orchestration for accuracy. Applied to qubit allocation and routing in zoned-architecture neutral atom quantum computers, SMART cuts rearrangement (wall clock) time by 25–83% versus state of the art across four benchmark circuits.

## Key Takeaways
- Scientific discovery is framed as a three-pillar loop — intelligence, computation, and validation (real experiments) — and an agentic system that closes that loop is the path to transformative discovery.
- Quantum science is deliberately chosen as the first target because it is hard and multi-disciplinary (math, physics, CS, engineering, materials), demands extreme correctness, and has rare high-quality research, making it a strong generalization test.
- SMART's unit is a tree node containing planner, worker, and verifier agents; the verifier outputs feed a tree-planner agent that designs the next step's workflow tree. Nodes are goals or tasks, and tasks can be split, merged, selected, or added between steps.
- Three design principles: the workflow tree keeps updating as agents explore; the system is structured yet flexible; agents are autonomous yet allow human intervention at any time — explicitly a different architecture from "loop engineering."
- The UI surfaces human probing of agent outputs, context management, model choice, and cost tracking.
- On OpenAI's Frontier Science benchmark, the SMART alpha prototype achieved the highest accuracy at 1/5 the cost of the second-best system, Codex 5.5; low cost came from using GLM 5.1 as the underlying model and high accuracy from agent orchestration.
- The applied problem: given a quantum circuit and a zoned neutral-atom architecture, find the qubit allocation and routing that minimizes atom rearrangement time while satisfying laser-based movement constraints (e.g. the rows and columns defining one block of atoms cannot cross those of another block).
- SMART's solutions reduced rearrangement time by 83% down to 25% across four benchmark circuits versus state of the art; a simulated video showed the SMART solution exploiting circuit structure the baseline missed.
- Ablations show complementarity is the source of the gains: the graph-state circuit's 83% reduction came purely from exploiting circuit structure, while QPE-exact's 25% came from parameter tuning plus a redesigned A* search, where structure exploitation did not help at all.

## Detailed Notes

### 00:02 — Scope: starting with neutral atoms, not limited to them
Answering an audience question before the slides, the speaker clarifies that the team starts with neutral atoms because there is a particularly interesting atom-movement problem there, but the work is not limited to a single hardware platform — and, in fact, not limited to quantum science at all.

### 00:40 — Three pillars and why quantum is the strategic Everest
The talk opens on three pillars of scientific discovery: intelligence, computation, and validation through actual experiments; an agentic system that traverses this loop would lead to transformative discoveries. Quantum science is the first target domain and is called a "strategic Everest" for three reasons: it is challenging and multi-disciplinary, spanning frontier math, physics, computer science, engineering, and materials science; it demands extreme rigor, since a quantum experiment simply will not work unless every single piece is correct; and the quality delta in quantum research is massive, with high-quality work rare and domain experts very concerned about AI slop. Climbing that mountain should mean the system can lead discovery in any domain.

### 01:57 — One-slide primer on quantum computing
Quantum logic works with qubits rather than bits: a bit is a zero or one like a coin flip, but a qubit can be in a superposition of zero and one, corresponding to any point on a sphere. Quantum physics supplies the qubits — for example, two stable electronic energy levels of an atom. A quantum hardware platform then gives full control over that physics, illustrated by an array of atoms controlled with lasers. Building such a machine is an extremely demanding experiment resting on deep theory, which is precisely what makes it a proving ground for scientific discovery agents.

### 02:50 — Design principles for human-AI collaborative discovery
The team's conviction is that transformative discovery comes from human-AI collaboration, yielding three design principles: the workflow tree keeps getting updated as agents explore; the system is structured but also flexible; and the agents are autonomous but let humans intervene at any time. This demands a fundamentally different architecture from loop engineering, which is aimed at tasks far simpler than scientific discovery.

### 03:33 — SMART architecture and the workflow tree
SMART is a tree of nodes, each node comprising planner, worker, and verifier agents. Verifier outputs feed back into a tree-planner agent that designs the workflow tree for the next step. Each node is either a goal or a task, and between steps tasks can be split, merged, selected, or added. Two UI examples are shown: one for human intervention (motivated, self-deprecatingly, by the same unpredictability that makes slides fail and laptops crash mid-research), and one where a human researcher probes agent outputs, with key features being context management, model selection, and cost tracking.

### 04:44 — Frontier Science benchmark results
Against other scientific-discovery agent systems, SMART's differentiators are that it is both steerable and adaptive, a direct consequence of being structured and flexible at once. The alpha prototype was compared to frontier models and systems on OpenAI's Frontier Science scientific reasoning benchmark, where it achieved the highest accuracy at one-fifth the cost of the second-best system, Codex 5.5. Cost efficiency came from using GLM 5.1 as the underlying model; accuracy came from agent orchestration. Plotted as accuracy versus cost, SMART defines the Pareto frontier — and this is only a prototype, with further optimization expected to improve it.

### 05:53 — The real problem: speeding up neutral atom quantum computers
Quantum computing is about computing faster, so the objective is reduced wall clock time for executing quantum circuits on neutral atoms. In a circuit, horizontal lines are qubits and gates are applied to them; the blue entangling gates are performed by bringing two qubit atoms close together in the entanglement zone. In a zoned-architecture neutral atom machine, one first allocates qubit atoms into slots of the storage zone, then shuttles atoms in and out of the entanglement zone to perform entangling gates.

### 06:54 — Movement constraints and the optimization problem
Atoms cannot be moved arbitrarily: because laser beams do the moving, constraints apply — for instance, the rows and columns defining one block of atoms cannot cross the rows and columns of another block. The resulting question is: given a quantum circuit and a zoned architecture, what is the optimal allocation and routing of qubit atoms that minimizes rearrangement time while satisfying the movement constraints? The solution space is vast and the problem genuinely matters for neutral atom machines, which is why it was chosen as SMART's first discovery target.

### 07:50 — Results and ablations
Lower rearrangement time is better. Across four benchmark quantum circuits, SMART solutions achieved from 83% to 25% lower rearrangement time than the state of the art. Ablations, in which multiple agents explore different listed strategies, show that different circuits are improved by different combinations of strategies: the graph-state circuit's 83% reduction came solely from exploiting circuit structure, while the QPE-exact circuit's 25% reduction came from parameter tuning combined with a redesigned A* search, with structure exploitation contributing nothing there. This complementarity of strategies is what makes the multi-agent framework powerful.

### 09:00 — Demo and closing
SMART's usage on this problem is agents exploring different strategies, then splitting and merging tasks until a better solution is found. A simulated video of atom rearrangement shows the SMART solution clearly exploiting structure while the state-of-the-art baseline does not and takes much longer. The talk closes by pointing to other tremendously interesting quantum problems — notably error correction — as the proving ground for agents that lead to transformative discoveries across frontier domains.

## Notable Quotes
- "Unless every single piece is correct, the quantum experiments simply would not work."
- "The high quality research is very rare and the experts are very concerned about AI slop."
- "It's very clear that SMART defines the Pareto frontier with high accuracy and low cost."
- "This complementarity of different strategies is what makes the multi-agent framework so powerful."

## Concepts Introduced
- [[SMART (Self-evolving Multi-Agent Research Tree)]] — An agentic discovery system organized as a tree of planner/worker/verifier nodes whose workflow tree is redesigned each step by a tree-planner agent.
- [[Workflow Tree]] — The evolving plan structure of goal and task nodes that agents split, merge, select, or add between steps.
- [[Strategic Everest]] — The team's framing of quantum science as the hardest, most rigor-demanding first domain, so that success there generalizes elsewhere.
- [[Frontier Science Benchmark]] — OpenAI's scientific reasoning benchmark used to compare SMART's accuracy and cost against frontier models and systems.
- [[Zoned Architecture Neutral Atom Quantum Computer]] — A hardware platform where qubit atoms are stored in a storage zone and shuttled by lasers into an entanglement zone to run gates.
- [[Qubit Allocation and Routing]] — The optimization of where atoms sit and how they move to minimize rearrangement time under laser movement constraints.
