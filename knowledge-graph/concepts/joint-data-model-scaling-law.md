---
aliases: []
tags: [scaling, compute-allocation]
type: concept
first_seen: cs312/03
sources:
  - course: cs312
    lecture: "03"
    timestamps: ["34:25", "34:42", "34:58"]
---
# Joint Data-Model Scaling Law

A two-variable fit of error as a function of both data and model size, with an irreducible term. Rosenfeld et al. use $\mathrm{Err}=n^{-\alpha}+m^{-\beta}+C$ and Kaplan et al. use $[m^{-\alpha}+n^{-1}]^{\beta}$. They fit joint error surprisingly well and underpin the more-data-versus-bigger-model trade-off behind Chinchilla.

## Key Points from Sources

- **cs312 Lecture 03**

## Related Concepts

- [[Scaling Laws]] (example of) — The most common use of scaling laws
- [[Power Law]] (uses) — Each term is a power law
