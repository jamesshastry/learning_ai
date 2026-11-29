---
aliases: ["Hankel embedding", "time delay", "time delay observables", "delay embedding"]
tags: [time-delay-embedding, dynamic-mode-decomposition, koopman-operator]
type: concept
first_seen: scientific-computing/83
sources:
  - course: scientific-computing
    lecture: "83"
    timestamps: ["11:48", "15:22", "16:31"]
  - course: scientific-computing
    lecture: "84"
    timestamps: ["07:16", "07:29", "08:00"]
---
# Time-Delay Embedding

A lifting strategy that constructs the Koopman data matrix from time-shifted copies of the original variable, enriching the space and representing the full system state via Takens' theorem.

## Key Points from Sources

- **scientific-computing Lecture 83**
- **scientific-computing Lecture 84**

## Related Concepts

- [[PyDMD]] (part of) — Implemented as the Hankel preprocessor in PyDMD.
- [[Dynamic Mode Decomposition]] (related to) — Improves DMD fits and handles standing waves.
- [[Takens' Theorem]] (related to) — Guarantees that the delay embedding faithfully represents the full state.
- [[Extended DMD]] (contrasts with) — A more interpretable alternative to lifting via nonlinear observables.
- [[Dynamic Mode Decomposition (DMD)]] (related to) — DMD is applied to the delay-embedded matrix Z.
