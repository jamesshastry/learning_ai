---
aliases: ["Looped Layers"]
tags: [architecture, data-efficiency]
type: concept
first_seen: cs312/17
sources:
  - course: cs312
    lecture: "17"
    timestamps: []
---
# Layer Looping

Reuses the same layers repeatedly to raise program runtime while keeping the description length fixed. In the one-pass regime unique layers beat looped ones. In the data-efficient multi-epoch regime looping can beat scaling unique parameters, with a reported 2.2x compute-efficiency gain.

## Key Points from Sources

- **cs312 Lecture 17**

## Related Concepts

- [[Mixture of Experts]] (contrasts with) — MoE adds description length at fixed runtime
- [[Pause Tokens]] (related to) — Both add runtime without parameters
