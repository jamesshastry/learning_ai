---
aliases: ["perceptual aliasing"]
tags: [reinforcement-learning, partial-observability]
type: concept
first_seen: cs234/05
sources:
  - course: cs234
    lecture: "05"
    timestamps: ["14:01", "15:21", "16:43"]
---
# State Aliasing

Different underlying states produce identical features or observations for the agent, as with the two grey states in the gridworld whose wall-sensor features coincide. The problem is then not Markov in the agent's representation, so a value-based method must act the same way in both states. Remedies are a POMDP treatment or a stochastic policy.

## Key Points from Sources

- **cs234 Lecture 05**

## Related Concepts

- [[Partially Observable Markov Decision Process]] (related to) — The formal alternative treatment of aliasing
- [[Stochastic Policy]] (prerequisite for) — Randomizing is a simple fix for aliasing
