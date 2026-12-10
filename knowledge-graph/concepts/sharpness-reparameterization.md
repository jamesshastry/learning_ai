---
aliases: []
tags: [sharpness, normalization, symmetry]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: ["18:46", "19:22"]
---
# Sharpness Reparameterization

In a normalized network you can scale one part down and another part up (for example matrices down, RMSNorm gains up) without changing the function, and this changes the sharpness at will. Weight decay on the matrices only uses this to raise sharpness; decaying every tensor blocks it.

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Sharpness]] (related to) — Sharpness is not invariant to this rescaling
- [[Weight Decay and Sharpness]] (enables) — Explains why decay raises sharpness
