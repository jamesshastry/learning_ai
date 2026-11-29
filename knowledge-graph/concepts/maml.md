---
aliases: ["Model-Agnostic Meta-Learning"]
tags: [meta-learning, maml, optimization, few-shot, second-order]
type: concept
first_seen: cs4756/22
sources:
  - course: cs4756
    lecture: "22"
    timestamps: []
---
# MAML

An optimization-based meta-learning algorithm (Finn et al., ICML 2017) that learns a shared initialization θ such that one gradient step on D_i^tr yields good performance on D_i^ts for any task i in the training distribution. Meta-objective: min_θ Σ_i L(θ - α∇_θL(θ,D_i^tr), D_i^ts). Meta-training loop: (1) sample task T_i=(D_i^tr,D_i^ts); (2) compute φ_i ← θ - α∇_θL(θ,D_i^tr) [inner loop, function of θ]; (3) update θ ← θ - β∇_θL(φ_i,D_i^ts) [outer loop, requires second-order gradients]. Meta-testing: given new task, adapt φ ← θ - α∇_θL(θ,D^tr), predict on D^ts.

## Key Points from Sources

- **cs4756 Lecture 22**

## Related Concepts

- [[In-Context Learning]] (part of) — MAML is the seminal optimization-based meta-learning method.
- [[Transfer Learning]] (related to) — MAML optimizes the initialization so that fine-tuning from θ reaches good performance in one step.
- [[PEARL]] (contrasts with) — PEARL adapts via context inference (forward pass); MAML adapts via gradient steps.
