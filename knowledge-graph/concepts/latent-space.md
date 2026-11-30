---
aliases: ["latent code", "latent z", "Latent Variables", "Z", "Bottleneck", "latent representation", "latent variables", "latent_variable"]
tags: [generative-models, representation-learning, representation, latent-space, dimensionality-reduction]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
  - course: mit-6s191
    lecture: "04"
    timestamps: ["12:14", "24:28"]
  - course: scientific-computing
    lecture: "86"
    timestamps: ["01:37", "11:41"]
---
# Latent Space

A compact hidden variable z in a generative model that captures the salient factors of variation in the data. Sampled from a simple prior p(z) (typically N(0,I)), then decoded to produce a data sample x. Acts as an index into the learned data manifold.


## Key Points from Sources

- **cs4756 Lecture 24**
- **mit-6s191 Lecture 04**
- **scientific-computing Lecture 86**

## Related Concepts

- [[VAE]] (used in)
- [[Generative Adversarial Network]] (used in)
- [[Autoencoder]] (used in)
- [[VAE]] (part of) — The latent space is the core learned representation in VAEs.
- [[Autoencoder]] (part of) — The latent space is the bottleneck between the encoder and decoder.
- [[Hyperparameters]] (related to) — The latent dimension is chosen through hyperparameter tuning.
