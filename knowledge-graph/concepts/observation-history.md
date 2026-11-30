---
aliases: ["frame stacking", "observation stacking", "history horizon", "observation window", "history conditioning", "observation_history"]
tags: [history, temporal, input, partial-observability, robot-learning, policy]
type: concept
first_seen: cs4756/19
sources:
  - course: cs4756
    lecture: "19"
    timestamps: []
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# Observation History

Using a stack of recent observations rather than a single frame as policy input, for example images [H_o, W, H, 3] and proprioception [H_o, D_proprio]. This shifts the policy from pi(a_t | o_0) to pi(a_t | o_{t-H_o+1:t}), giving the network temporal context to partially compensate for partial observability. A larger history horizon H_o provides richer context but is harder to train.

## Key Points from Sources

- **cs4756 Lecture 19**
- **cs4756 Lecture 24**

## Related Concepts

- [[History-Dependent Policy]] (example of) — Observation stacking is a practical, finite-horizon history-dependent policy
- [[Partially Observable Markov Decision Process]] (related to) — History helps recover hidden state under partial observability
- [[Diffusion Policy]] (used in)
