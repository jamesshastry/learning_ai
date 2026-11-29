---
aliases: ["Latent Variables", "Z", "Bottleneck", "latent representation", "latent variables"]
tags: [representation, generative-models, latent-space, dimensionality-reduction]
type: concept
first_seen: mit-6s191/04
sources:
  - course: mit-6s191
    lecture: "04"
    timestamps: ["12:14", "24:28"]
  - course: scientific-computing
    lecture: "86"
    timestamps: ["01:37", "11:41"]
---
# Latent Space

A low-dimensional representation space learned by autoencoders/VAEs that captures the core axes of variability in the data. A well-trained latent space is continuous (nearby points decode similarly) and complete (all regions produce meaningful outputs).

## Key Points from Sources

- **mit-6s191 Lecture 04**
- **scientific-computing Lecture 86**

## Related Concepts

- [[Variational Autoencoder]] (part of) — The latent space is the core learned representation in VAEs.
- [[Autoencoder]] (part of) — The latent space is the bottleneck between the encoder and decoder.
- [[Hyperparameters]] (related to) — The latent dimension is chosen through hyperparameter tuning.
