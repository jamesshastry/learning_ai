---
aliases: ["decoding-only SHRED", "no-encoder architecture", "decoding-only", "decoding only strategy"]
tags: [architecture, robustness, shred, decoder-only]
type: concept
first_seen: scientific-computing/109
sources:
  - course: scientific-computing
    lecture: "109"
    timestamps: ["12:51", "13:08"]
  - course: scientific-computing
    lecture: "87"
    timestamps: ["03:05", "16:03"]
---
# Decoder-Only Strategy

Learning the latent embedding from sensor time histories and decoding to the state, rather than encoding to a latent space, building a SINDy model, then decoding; it is more robust and requires almost no hyperparameter tuning.

## Key Points from Sources

- **scientific-computing Lecture 109**
- **scientific-computing Lecture 87**

## Related Concepts

- [[SHRED Latent Space Regularization]] (component of) — Describes how the constrained latent space is obtained without an encoder.
- [[Shallow Decoder Network]] (related to) — Implemented by the shallow decoder mapping latent state to full state.
- [[SHRED]] (part of) — Gives SHRED fast, stable training with little hyperparameter tuning.
