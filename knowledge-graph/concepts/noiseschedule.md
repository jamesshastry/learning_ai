---
aliases: ["beta schedule", "variance schedule"]
tags: [diffusion, forward-process, hyperparameter]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# noise_schedule

The sequence beta_1, ..., beta_K that controls how much Gaussian noise is added at each forward diffusion step. Typically monotonically increasing so that x_K ~ N(0,I). Defines alpha_k = 1 - beta_k and alpha_bar_k = prod_{s=1}^k alpha_s, which appear in the closed-form marginal and reverse-process mean.


## Key Points from Sources

- **cs4756 Lecture 24**

## Related Concepts

- [[Diffusion Models]] (parameter of)
- [[forward_process]] (parameter of)
