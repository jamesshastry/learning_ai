---
aliases: ["vmapping"]
tags: [efficiency, hyperparameters, systems]
type: concept
first_seen: cs312/03
sources:
  - course: cs312
    lecture: "03"
    timestamps: ["23:23", "23:37", "23:53"]
---
# Vmap Hyperparameter Batching

Fusing several runs that differ only in a hyperparameter such as learning rate into one batched computation, using vmap in JAX or PyTorch. Because matrix shapes are unchanged, GPU kernels launch once instead of once per run. It rescues the hardware efficiency of small models in large hyperparameter sweeps.

## Key Points from Sources

- **cs312 Lecture 03**

## Related Concepts

- [[Hyperparameter Tuning]] (component of) — An efficiency trick for large grids over small models
