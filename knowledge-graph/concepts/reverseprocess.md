---
aliases: ["denoising process", "diffusion reverse process"]
tags: [diffusion, reverse-process, denoising]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# reverse_process

In a diffusion model, the learned Markov chain p_theta(x_{k-1}|x_k) that iteratively removes noise starting from x_K ~ N(0,I) to recover x_0 ~ p(x_0). Implemented by a neural network that predicts the noise epsilon_theta(x_k, k); the reverse mean is mu_theta(x_k, k) = (1/sqrt(alpha_t)) * (x_k - (1-alpha_k)/sqrt(1-alpha_bar_k) * epsilon_theta(x_k, k)).


## Key Points from Sources

- **cs4756 Lecture 24**

## Related Concepts

- [[Diffusion Models]] (part of)
- [[forward_process]] (reverses)
