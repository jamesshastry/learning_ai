---
aliases: ["latent code", "latent z"]
tags: [generative-models, representation-learning]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# latent_variable

A compact hidden variable z in a generative model that captures the salient factors of variation in the data. Sampled from a simple prior p(z) (typically N(0,I)), then decoded to produce a data sample x. Acts as an index into the learned data manifold.


## Key Points from Sources

- **cs4756 Lecture 24**

## Related Concepts

- [[VAE]] (used in)
- [[GAN]] (used in)
- [[autoencoder]] (used in)
