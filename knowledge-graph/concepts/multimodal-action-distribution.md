---
aliases: ["multimodal actions", "action multimodality"]
tags: [imitation-learning, data, robot-learning, behavior-cloning, multimodal]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["09:38", "13:41", "51:30"]
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# Multimodal Action Distribution

The phenomenon where a single robot observation corresponds to multiple valid expert actions (e.g., go left or right around an obstacle). MSE behavior cloning (min_theta E[||a - pi_theta(o)||^2]) averages across modes, producing physically invalid mean actions. Generative policies model the full distribution and avoid this mode-averaging problem.


## Key Points from Sources

- **cs224r Lecture 02**
- **cs4756 Lecture 24**

## Related Concepts

- [[Distribution Expressivity]] (prerequisite for) — Modeling it requires an expressive distribution class
- [[Stochastic Policy]] (motivates)
- [[Diffusion Policy]] (motivates)
