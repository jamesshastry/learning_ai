---
aliases: ["deep generative model", "latent variable model"]
tags: [generative-models, unsupervised-learning, latent-variable]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# generative_model

A model that learns a probability distribution p(x) over high-dimensional data and can draw novel samples from it. Operates by introducing a latent variable z sampled from a simple prior, then decoding z into data x via a learned neural network x = g_theta(z). Contrasts with discriminative models that learn p(y|x).


## Key Points from Sources

- **cs4756 Lecture 24**

## Related Concepts

- [[VAE]] (subtypes)
- [[Generative Adversarial Network]] (subtypes)
- [[Diffusion Models]] (subtypes)
- [[normalizing_flow]] (subtypes)
- [[Stochastic Policy]] (used as)
- [[Dynamics Model]] (used as)
