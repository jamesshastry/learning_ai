---
aliases: ["simulation to reality", "sim2real", "sim-to-real transfer", "distribution shift adaptation", "transductive transfer learning", "Reality Gap", "Domain Randomization", "zero-shot sim-to-real", "simulation transfer"]
tags: [robotics, training, methodology, domain-adaptation, sim-to-real, distribution-shift, transfer-learning, simulation]
type: concept
first_seen: cs294-agentic-f25/11
sources:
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
---
# Sim-to-Real Transfer

A form of transfer learning where source domain D_S (e.g., simulation) has labeled data but target domain D_T (e.g., real world) does not, and the marginal distributions differ: p_S(x) ≠ p_T(x). The goal is to learn a model that performs well on p_T(x, y). Having access to unlabeled target data during training (transductive learning) distinguishes domain adaptation from standard transfer learning. Three variants: unsupervised (no target labels), semi-supervised (some target labels), and supervised (full target labels).

## Key Points from Sources

- **cs294-agentic-f25 Lecture 11**
- **cs4756 Lecture 22**
- **cs4756 Lecture 22**
- **llm-agents-f24 Lecture 09**
- **agentic-ai-summit-2026 Lecture 23**

## Related Concepts

- [[SLAC]] (enabled by) — SLAC provides a framework for efficient sim-to-real transfer
- [[Transfer Learning]] (part of) — Domain adaptation is transfer learning with target domain data available at train time.
- [[Adversarial Domain Classifier (DANN)]] (enables) — DANN is the canonical feature-alignment algorithm for unsupervised domain adaptation.
- [[Sim-to-Real Transfer]] (related to) — Sim-to-real is the dominant domain adaptation application in robotics (simulation as source, real world as target).
- [[Domain Adaptation]] (part of) — Sim-to-real is the principal application of domain adaptation in robot learning.
- [[DrEureka]] (automated by) — DrEureka uses LLMs to automate sim-to-real domain randomization.
- [[Physical Intelligence]] (enables) — Transfer from simulation is how RL policies reach real-world physical tasks.
- [[AI Agent Factory]] (enabled by) — Reuses the same training infrastructure built for Gran Turismo.
