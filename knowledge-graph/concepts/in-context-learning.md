---
aliases: ["ICL", "Few-Shot Learning", "learning to learn", "few-shot learning"]
tags: [theory, application, meta-learning, few-shot, transfer-learning, robotics]
type: concept
first_seen: MIT15.773/09
sources:
  - course: MIT15.773
    lecture: "09"
    timestamps: ["20:00"]
  - course: cs4756
    lecture: "22"
    timestamps: []
---
# In-Context Learning

A learning paradigm that explicitly optimizes for transferability across many training tasks. Given training tasks T_1,...,T_N, meta-learning finds an inductive bias (shared initialization, context encoder, etc.) that enables fast adaptation to new tasks from small D_i^tr. Two main paradigms: optimization-based (MAML) and context-based (one-shot imitation, PEARL). Contrasts with standard transfer learning, which hopes pre-trained weights generalize without explicitly training for transferability.

## Key Points from Sources

- **MIT15.773 Lecture 09**
- **cs4756 Lecture 22**

## Related Concepts

- [[Large Language Model]] (related to) — In-context learning is an emergent ability of sufficiently large LLMs
- [[Prompt Engineering]] (related to) — Effective prompt design is key to leveraging in-context learning
- [[Transfer Learning]] (related to) — Meta-learning is a principled extension of transfer learning that explicitly optimizes for fast adaptation.
- [[MAML]] (enables) — MAML is the canonical optimization-based meta-learning algorithm.
- [[PEARL]] (enables) — PEARL is a context-based probabilistic meta-RL algorithm.
- [[One-Shot Imitation Learning]] (enables) — One-shot imitation is a context-based nonparametric meta-learning approach.
