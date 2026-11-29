---
aliases: ["Dataset Shift", "Domain Shift", "Distribution Shift", "Off-Policy State Distribution", "covariate shift", "label shift", "concept shift", "distributional shift"]
tags: [theory, generalization, off-policy, fundamentals]
type: concept
first_seen: cs4756/04
sources:
  - course: cs4756
    lecture: "04"
    timestamps: []
  - course: cs4756
    lecture: "09"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# State Distribution Mismatch

A mismatch between training and test data distributions, categorized by which factor is held fixed. Covariate shift: P_train(y|x) = P_test(y|x) but P_train(x) ≠ P_test(x) (e.g., day vs night driving). Label shift: P_train(x|y) = P_test(x|y) but P_train(y) ≠ P_test(y). Concept shift: P_train(y|x) ≠ P_test(y|x) but P_train(x) = P_test(x). Understanding which type occurs guides the mitigation strategy and is central to why imitation learning (BC) fails and why DAgger helps.

## Key Points from Sources

- **cs4756 Lecture 04**
- **cs4756 Lecture 09**
- **cs4756 Lecture 20**

## Related Concepts

- [[Overfitting]] (related to) — Both overfitting and distribution shift cause poor test performance; they have different causes
- [[Covariate Shift]] (is a) — Covariate shift is one of the three main types of distribution shift
- [[Concept Shift]] (is a) — Concept shift is the most severe form — the mapping from input to label changes
- [[Replay Buffer]] (related to) — Replay buffer is the source of the state distribution mismatch
- [[Off-Policy Actor-Critic]] (related to) — Off-policy actor-critic must accept this mismatch for the value and policy updates
- [[Behavior Cloning]] (related to) — BC suffers from covariate shift because errors move the agent off the training distribution
- [[DAgger]] (related to) — DAgger addresses distribution shift by collecting data on the learner's own state distribution
