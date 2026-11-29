---
aliases: ["CEM in Latent Space", "Structured Action Sampling"]
tags: [cross-entropy-method, planning, manipulation]
type: concept
first_seen: cs4756/11
sources:
  - course: cs4756
    lecture: "11"
    timestamps: []
---
# Latent-Space CEM

An extension of the Cross-Entropy Method (Fang et al., CoRL 2019) that performs CEM in a learned compact latent space z rather than the raw action space a. A learned action generator g(·|s, z) decodes latent codes into structured, feasible actions conditioned on the current state. CEM then optimizes over z ~ p(z), exploiting the structure of the latent space to improve search efficiency for complex tasks such as multi-step robot manipulation.

## Key Points from Sources

- **cs4756 Lecture 11**

## Related Concepts

- [[Cross-Entropy Method]] (extends) — Latent-space CEM is CEM applied in a learned compact space rather than raw action space, improving efficiency for high-dimensional structured action problems.
- [[Model Predictive Control]] (enables) — Latent-space CEM is used as the inner-loop optimizer in MPC for complex manipulation tasks.
