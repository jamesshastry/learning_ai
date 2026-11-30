---
aliases: ["local convergence of policy gradient", "local optima", "suboptimal convergence"]
tags: [reinforcement-learning, optimization, policy-gradients, challenges, exploration]
type: concept
first_seen: cs234/05
sources:
  - course: cs234
    lecture: "05"
    timestamps: ["24:46", "25:19", "28:57"]
  - course: cs4756
    lecture: "08"
    timestamps: []
---
# Local Optima in Policy Gradients

Policy gradient ascent optimizes a non-convex objective and can converge to local optima. The Ring of Fire example illustrates this: an agent near a small consistent reward (value +1) will quickly reinforce that behavior; a large but risky reward (+100 inside a dangerous region with -10 entry cost) may never be discovered if exploration does not expose it early. Once the policy concentrates probability on the safe small reward, the gradient signal from the risky region becomes negligible. Mitigation: randomize the reset distribution (start states) to expose the agent to different regions of the state space, including near high-value but hard-to-reach goals.

## Key Points from Sources

- **cs234 Lecture 05**
- **cs4756 Lecture 08**

## Related Concepts

- [[Policy Gradients]] (related to) — The convergence guarantee that these methods offer
- [[Deep Q-Network]] (contrasts with) — DQN has no such convergence guarantee
- [[Initial State Distribution]] (mitigated by) — Randomizing start states exposes the agent to diverse gradient signals
- [[REINFORCE]] (affects) — REINFORCE is a local method and inherits this limitation
