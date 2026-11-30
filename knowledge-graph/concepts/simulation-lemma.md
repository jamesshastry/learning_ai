---
aliases: []
tags: [theory, pac, model-based]
type: concept
first_seen: cs234/13
sources:
  - course: cs234
    lecture: "13"
    timestamps: ["20:30", "30:12"]
---
# Simulation Lemma

For a fixed policy and two MDPs whose rewards differ by at most alpha and whose dynamics differ by at most beta per next state, the value functions differ by at most (alpha + gamma V_max beta) / (1 - gamma). Proved with the triangle inequality and an add-and-subtract step that yields a recursion in the worst-case error. It lets PAC proofs turn accurate learned models into accurate value estimates.

## Key Points from Sources

- **cs234 Lecture 13**

## Related Concepts

- [[Probably Approximately Correct RL]] (component of) — Key step in PAC proofs
- [[Model-Based Interval Estimation with Exploration Bonus]] (prerequisite for) — Used to prove its PAC guarantee
