---
aliases: ["neural scaling laws", "Scaling Deep Learning", "AI Model Scaling", "compute-performance relationship", "compute-optimal scaling", "Neural Scaling Laws", "Power Law Scaling", "foundation scaling"]
tags: [scaling, training, theory, architecture, optimization, infrastructure, compute, scaling-laws, pretraining, foundation-models]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["19:57", "20:45"]
  - course: cs153
    lecture: "13"
    timestamps: ["05:40", "08:33", "10:49", "27:44"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["43:00", "45:00"]
  - course: cs336
    lecture: "01"
    timestamps: ["45:28", "46:20"]
  - course: mit-6s191
    lecture: "09"
    timestamps: ["05:51", "07:00"]
  - course: agentic-ai-summit-2026
    lecture: "22"
    timestamps: ["00:38"]
---
# Scaling Laws

Empirical power-law relationships (2020) showing that test cross-entropy loss falls predictably as training tokens, model parameters and compute grow. They also show that larger models are more token-efficient, reaching a given loss with fewer tokens. These findings drove the 2020-2022 push toward ever-larger models.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs153 Lecture 13**
- **cs294-agentic-f25 Lecture 01**
- **cs336 Lecture 01**
- **mit-6s191 Lecture 09**
- **agentic-ai-summit-2026 Lecture 22**

## Related Concepts

- [[Compute-Optimal Training]] (prerequisite for) — compute-optimal allocation refines how to spend compute under these laws
- [[Scale as Systems Lever]] (example of) — Model scaling is the canonical example of scale providing returns beyond consensus.
- [[Compute Shortage]] (related to) — Continued scaling and inference demand drive persistent compute shortages.
- [[Identity Trap in Science]] (contrasts with) — Certainty about scaling limits, tied to identity, held back a generation of scientists.
- [[Compute-Optimal Training]] (related to) — Chinchilla uses scaling laws to derive optimal data-to-parameter ratios
- [[Bitter Lesson]] (supports) — Scaling laws empirically validate that more compute yields better performance
- [[Hyperparameter Transfer]] (enables) — Scaling laws require predictable hyperparameter behavior across scales
- [[Data Parallelism]] (motivates) — Scaling laws motivate the need for distributed training to handle more data.
