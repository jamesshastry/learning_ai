---
aliases: ["noising process", "diffusion forward process"]
tags: [diffusion, forward-process]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# forward_process

In a diffusion model, the fixed (non-learned) Markov chain that progressively adds Gaussian noise to data over K steps: q(x_k|x_{k-1}) = N(sqrt(1-beta_k)*x_{k-1}, beta_k*I). Starts at clean data x_0 ~ p(x_0) and ends at approximately isotropic Gaussian noise x_K ~ N(0,I). Has a closed-form marginal for any intermediate step.


## Key Points from Sources

- **cs4756 Lecture 24**

## Related Concepts

- [[Diffusion Models]] (part of)
- [[reverse_process]] (reversed by)
