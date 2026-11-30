---
aliases: ["state versus observation", "observation vs state"]
tags: [reinforcement-learning, formalism]
type: concept
first_seen: cs224r/01
sources:
  - course: cs224r
    lecture: "01"
    timestamps: ["17:42", "36:32", "30:32"]
---
# State vs Observation

State s is the complete description of the world, while observation o is what the agent sees and may miss information needed to decide, for example velocity in a LiDAR-only view. With states, a policy needs no memory. With observations, a history is needed to infer the state. The choice is often ambiguous, and a short history can be used as the state.

## Key Points from Sources

- **cs224r Lecture 01**

## Related Concepts

- [[Partially Observable Markov Decision Process]] (enables) — Observation-only setting
- [[Policy]] (related to) — Observation-only policies require memory
