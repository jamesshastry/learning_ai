---
aliases: ["Reparameterization", "Location-Scale Transform", "reparameterization gradient", "pathwise gradient estimator", "reparameterization", "path-wise gradient estimator"]
tags: [policy-gradient, continuous-control, training, gradient-estimation, stochastic-policy, variational, VAE, differentiable-sampling, generative-models]
type: concept
first_seen: cs4756/09
sources:
  - course: cs4756
    lecture: "09"
    timestamps: []
  - course: cs4756
    lecture: "10"
    timestamps: []
  - course: cs4756
    lecture: "24"
    timestamps: []
  - course: mit-6s191
    lecture: "04"
    timestamps: ["28:50", "30:42"]
---
# Reparameterization Trick

A technique to compute low-variance gradients through stochastic sampling by expressing a sample from a parameterized distribution as a deterministic function of the parameters and external noise: a = μ_θ(s) + σ_θ(s) ⊙ ξ, ξ ~ N(0,I). The sampling operation is moved outside the gradient path, so ∇_θ a is well-defined. This converts an expectation over actions into an expectation over noise, enabling backpropagation through the sampled action into the policy parameters. Contrast with the REINFORCE (log-derivative) estimator, which treats the sample as a fixed constant and weights gradients by rewards — higher variance.

## Key Points from Sources

- **cs4756 Lecture 09**
- **cs4756 Lecture 10**
- **cs4756 Lecture 24**
- **mit-6s191 Lecture 04**

## Related Concepts

- [[Gaussian Policy]] (related to) — The Gaussian policy uses the reparameterization trick for differentiable action sampling
- [[Soft Actor-Critic]] (used in) — SAC uses reparameterization to train the stochastic actor via critic gradients
- [[DDPG]] (related to) — DDPG uses a deterministic policy to sidestep this problem entirely; SAC uses reparam instead
- [[VAE]] (used in)
- [[Variational Autoencoder]] (enables) — Without reparameterization, VAEs cannot be trained via backpropagation.
