---
aliases: ["multimodal actions", "action multimodality"]
tags: [robot-learning, behavior-cloning, multimodal, imitation-learning]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# multimodal_action_distribution

The phenomenon where a single robot observation corresponds to multiple valid expert actions (e.g., go left or right around an obstacle). MSE behavior cloning (min_theta E[||a - pi_theta(o)||^2]) averages across modes, producing physically invalid mean actions. Generative policies model the full distribution and avoid this mode-averaging problem.


## Key Points from Sources

- **cs4756 Lecture 24**

## Related Concepts

- [[stochastic_policy]] (motivates)
- [[diffusion_policy]] (motivates)
