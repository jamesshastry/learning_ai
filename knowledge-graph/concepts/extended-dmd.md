---
aliases: ["eDMD", "lifting to observables"]
tags: [extended-dmd, koopman-operator]
type: concept
first_seen: scientific-computing/84
sources:
  - course: scientific-computing
    lecture: "84"
    timestamps: ["05:20", "06:44"]
---
# Extended DMD

A practical Koopman approximation that stacks many nonlinear observables of the state (including the state itself) into a lifted data matrix and then applies DMD to it.

## Key Points from Sources

- **scientific-computing Lecture 84**

## Related Concepts

- [[Observables]] (composes) — Built by stacking multiple observables of the state variable.
- [[Dynamic Mode Decomposition (DMD)]] (related to) — Applies DMD to the lifted observable matrix.
- [[Time-Delay Embedding]] (contrasts with) — An alternative lifting strategy that uses nonlinear functions instead of delays.
