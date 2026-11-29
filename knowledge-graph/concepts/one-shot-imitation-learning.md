---
aliases: ["one-shot IL", "nonparametric meta-imitation"]
tags: [meta-learning, imitation-learning, one-shot, robotics, attention]
type: concept
first_seen: cs4756/22
sources:
  - course: cs4756
    lecture: "22"
    timestamps: []
---
# One-Shot Imitation Learning

A context-based meta-learning approach (Duan et al., NeurIPS 2017) that learns to imitate a task from a single demonstration at test time. Trained with many demonstrations across many training tasks. Architecture: Demonstration Network (temporal convolution + neighborhood attention + temporal dropout) encodes the demo; Context Network (attention over demo) produces a context embedding; Manipulation Network (attention over current state + context) outputs actions. At test time no gradient update is required — the demonstration is the context.

## Key Points from Sources

- **cs4756 Lecture 22**

## Related Concepts

- [[In-Context Learning]] (part of) — One-shot imitation learning is a context-based, nonparametric meta-learning method for robot manipulation.
- [[PEARL]] (related to) — Both are context-based meta-learning; one-shot imitation uses demonstrations as context, PEARL uses RL transitions.
- [[MAML]] (contrasts with) — MAML adapts via gradient steps; one-shot imitation adapts via a forward pass conditioned on a demonstration.
