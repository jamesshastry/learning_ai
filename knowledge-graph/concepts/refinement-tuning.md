---
aliases: ["fine-tuning", "refinement", "fine tuning"]
tags: [fine-tuning, transfer-learning, deep-learning, foundation-models, large-language-models]
type: concept
first_seen: cs4756/22
sources:
  - course: cs4756
    lecture: "22"
    timestamps: []
  - course: scientific-computing
    lecture: "116"
    timestamps: ["03:18", "05:05", "06:12", "07:05"]
---
# Refinement Tuning

A transfer learning approach that initializes a model with pre-trained source weights θ_a and continues gradient updates using target task data D_b: θ_b ← θ_a - α∇_θ L(θ, D_b)|_{θ=θ_a}. Design choices: use a smaller learning rate (1/10 of original), freeze early layers (generic low-level features), reinitialize the final task-specific head, and gradually unfreeze more layers as target dataset size grows.

## Key Points from Sources

- **cs4756 Lecture 22**
- **scientific-computing Lecture 116**

## Related Concepts

- [[Transfer Learning]] (part of) — Fine-tuning is the core mechanism of transfer learning.
- [[Catastrophic Forgetting]] (related to) — Unconstrained fine-tuning on a new task may overwrite representations from the source task.
- [[MAML]] (contrasts with) — MAML explicitly optimizes the initialization for fast fine-tuning, rather than assuming generic pre-training transfers.
- [[Value, Key, and Query Matrices]] (composes) — Every strategy reduces to computing an update to these matrices.
- [[Selective Refinement]] (instance of) — One concrete refinement strategy.
- [[Additive Refinement]] (instance of) — One concrete refinement strategy.
- [[LoRA]] (instance of) — One concrete refinement strategy.
