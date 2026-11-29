---
aliases: ["conditional variational autoencoder", "conditional VAE"]
tags: [generative-model, variational-inference, imitation-learning]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# CVAE

A generative model that encodes data into a latent variable z conditioned on some context, and decodes z back to the data. In ACT, the CVAE encoder captures action style from demonstration trajectories; the decoder generates action chunks conditioned on observations and z.


## Key Points from Sources

- **cs4756 Lecture 25**

## Related Concepts

- [[action_chunking]] (used in)
