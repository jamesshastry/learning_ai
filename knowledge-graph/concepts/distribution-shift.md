---
aliases: ["data distribution mismatch", "Data Distribution Shift", "Dataset Shift", "Domain Shift", "covariate shift", "label shift", "concept shift", "distributional shift"]
tags: [reinforcement-learning, offline-rl, failure-mode, data-coverage, imitation-learning, theory, off-policy, generalization, fundamentals]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: ["17:25", "18:04"]
  - course: cs224r
    lecture: "11"
    timestamps: ["10:36", "49:51", "50:08"]
  - course: cs234
    lecture: "07"
    timestamps: ["57:45", "58:18"]
  - course: cs234
    lecture: "16"
    timestamps: ["52:48", "55:33", "56:11"]
  - course: cs4756
    lecture: "04"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# Distribution Shift

A mismatch between training and test data distributions, categorized by which factor is held fixed. Covariate shift: P_train(y|x) = P_test(y|x) but P_train(x) ≠ P_test(x) (e.g., day vs night driving). Label shift: P_train(x|y) = P_test(x|y) but P_train(y) ≠ P_test(y). Concept shift: P_train(y|x) ≠ P_test(y|x) but P_train(x) = P_test(x). Understanding which type occurs guides the mitigation strategy and is central to why imitation learning (BC) fails and why DAgger helps.

## Key Points from Sources

- **cs224r Lecture 07**
- **cs224r Lecture 11**
- **cs234 Lecture 07**
- **cs234 Lecture 16**
- **cs4756 Lecture 04**
- **cs4756 Lecture 20**

## Related Concepts

- [[Offline Q-Value Overestimation]] (enables) — Shift leads to queries at actions the data does not support
- [[Model Exploitation]] (related to) — Both arise when the model is queried off-distribution
- [[Compounding Error]] (enables) — Shift causes errors to snowball over a trajectory
- [[Imitation Learning]] (related to) — Behavior cloning ignores it
- [[Offline Reinforcement Learning]] (related to) — Primary setting where it bites
- [[DAgger]] (related to) — Mitigates it with more expert labels
- [[PPO]] (related to) — Mitigates it with clipping
- [[Overfitting]] (related to) — Both overfitting and distribution shift cause poor test performance; they have different causes
- [[Covariate Shift]] (is a) — Covariate shift is one of the three main types of distribution shift
- [[Concept Shift]] (is a) — Concept shift is the most severe form — the mapping from input to label changes
