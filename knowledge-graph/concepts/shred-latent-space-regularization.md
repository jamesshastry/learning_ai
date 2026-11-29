---
aliases: ["latent space constraint", "SINDy-SHRED", "Koopman-SHRED"]
tags: [shred, latent-space, regularization]
type: concept
first_seen: scientific-computing/109
sources:
  - course: scientific-computing
    lecture: "109"
    timestamps: ["00:22", "10:32"]
---
# SHRED Latent Space Regularization

Accessing the representation produced by SHRED's sequence model before the decoder and adding a loss term that forces it to obey a chosen dynamical model, turning a black-box reconstruction network into an interpretable dynamical system.

## Key Points from Sources

- **scientific-computing Lecture 109**

## Related Concepts

- [[SHRED]] (extends) — Adds one loss term to the existing sensor-to-state architecture.
- [[SINDy]] (enabled by) — The sparse regression supplies the parsimony loss imposed on the latent variable z.
- [[Koopman/Linear Latent Constraint]] (enabled by) — The linear-dynamics constraint is the alternative latent regularization.
