---
aliases: ["one flipped token sensitivity"]
tags: [noise, chaos, training-dynamics]
type: concept
first_seen: cs312/04
sources:
  - course: cs312
    lecture: "04"
    timestamps: ["28:22", "29:19", "29:30"]
---
# Initialization Perturbation Sensitivity

A tiny change such as one flipped training token, or one bit of one initial parameter in Summers and Dinneen 2021, gives a large share of the full seed variance. Here a one-token flip gave about half the usual std (peak train gap about 0.09, mostly early), larger at higher LR.

## Key Points from Sources

- **cs312 Lecture 04**

## Related Concepts

- [[Run-to-Run Seed Variance]] (related to) — Explains why one noise source is enough
