---
aliases: ["sim2real", "simulation to reality", "sim-to-real transfer", "distribution shift adaptation", "transductive transfer learning", "Reality Gap", "Domain Randomization", "zero-shot sim-to-real", "simulation transfer", "Domain Adaptation"]
tags: [robotics, reinforcement-learning, sim-to-real, training, methodology, domain-adaptation, distribution-shift, transfer-learning, simulation, robot-learning]
type: concept
first_seen: cs224r/05
sources:
  - course: cs224r
    lecture: "05"
    timestamps: ["1:08:30", "1:08:56"]
  - course: cs224r
    lecture: "17"
    timestamps: ["06:34", "06:45", "42:47"]
  - course: cs294-agentic-f25
    lecture: "11"
    timestamps: ["18:00"]
  - course: cs4756
    lecture: "22"
    timestamps: []
  - course: cs4756
    lecture: "22"
    timestamps: []
  - course: llm-agents-f24
    lecture: "09"
    timestamps: ["32:00", "35:00"]
  - course: agentic-ai-summit-2026
    lecture: "23"
    timestamps: ["09:22"]
  - course: config-2026
    lecture: "19"
    timestamps: ["09:50"]
---
# Sim-to-Real Transfer

A form of transfer learning where source domain D_S (e.g., simulation) has labeled data but target domain D_T (e.g., real world) does not, and the marginal distributions differ: p_S(x) ≠ p_T(x). The goal is to learn a model that performs well on p_T(x, y). Having access to unlabeled target data during training (transductive learning) distinguishes domain adaptation from standard transfer learning. Three variants: unsupervised (no target labels), semi-supervised (some target labels), and supervised (full target labels).

## Key Points from Sources

- **cs224r Lecture 05**
- **cs224r Lecture 17**
- **cs294-agentic-f25 Lecture 11**
- **cs4756 Lecture 22**
- **cs4756 Lecture 22**
- **llm-agents-f24 Lecture 09**
- **agentic-ai-summit-2026 Lecture 23**
- **config-2026 Lecture 19**

## Related Concepts

- [[PPO]] (uses) — Stable algorithm of choice in simulation
- [[Domain Randomization]] (uses) — Randomization is the basic transfer mechanism
- [[Rapid Motor Adaptation]] (enables) — Online adaptation closes the remaining gap
- [[SLAC]] (enabled by) — SLAC provides a framework for efficient sim-to-real transfer
- [[Transfer Learning]] (part of) — Domain adaptation is transfer learning with target domain data available at train time.
- [[Adversarial Domain Classifier (DANN)]] (enables) — DANN is the canonical feature-alignment algorithm for unsupervised domain adaptation.
- [[DrEureka]] (automated by) — DrEureka uses LLMs to automate sim-to-real domain randomization.
- [[Physical Intelligence]] (enables) — Transfer from simulation is how RL policies reach real-world physical tasks.
- [[AI Agent Factory]] (enabled by) — Reuses the same training infrastructure built for Gran Turismo.
- [[Embodiment Gap]] (related to) — both concern mismatch between training conditions and deployment
