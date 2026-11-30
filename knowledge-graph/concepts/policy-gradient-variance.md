---
aliases: ["high-variance gradients"]
tags: [reinforcement-learning, optimization]
type: concept
first_seen: cs224r/03
sources:
  - course: cs224r
    lecture: "03"
    timestamps: ["30:00", "41:40", "50:42"]
---
# Policy Gradient Variance

The sampled policy gradient depends strongly on which few trajectories were drawn and on the scale and sign of the reward. In the humanoid example a small batch pushes the policy to fall forward, and with all-positive rewards even stumbling is reinforced. Large batches, dense rewards, reward-to-go and baselines mitigate this.

## Key Points from Sources

- **cs224r Lecture 03**

## Related Concepts

- [[Sparse Reward]] (related to) — With sparse reward and no success in the batch the gradient is zero
- [[Policy Gradients]] (component of) — A central practical weakness
