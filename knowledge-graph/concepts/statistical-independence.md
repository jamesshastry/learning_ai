---
aliases: ["independent directions", "decoupled directions", "statistically independent", "non-Gaussianity", "statistically independent signals"]
tags: [statistics, diagonalization, statistical-independence, non-gaussianity, independence, blind-source-separation]
type: concept
first_seen: scientific-computing/80
sources:
  - course: scientific-computing
    lecture: "80"
    timestamps: ["06:00", "06:23", "07:00"]
  - course: scientific-computing
    lecture: "89"
    timestamps: ["04:19", "06:20"]
  - course: scientific-computing
    lecture: "90"
    timestamps: ["01:13", "11:34"]
  - course: scientific-computing
    lecture: "91"
    timestamps: ["00:56"]
---
# Statistical Independence

The assumption that source signals have different statistical distributions and are independent of each other; it is what makes source separation solvable, since two Gaussian sources would be indistinguishable.

## Key Points from Sources

- **scientific-computing Lecture 80**
- **scientific-computing Lecture 89**
- **scientific-computing Lecture 90**
- **scientific-computing Lecture 91**

## Related Concepts

- [[Diagonalization]] (example of) — Statistical independence is the payoff of diagonalizing the covariance.
- [[Independent Component Analysis]] (prerequisite for) — ICA exploits the differing distributions of statistically independent sources.
- [[Mixing Matrix]] (related to) — Statistical independence is used to approximate the unknown mixing matrix.
- [[Independent Component Analysis]] (related to) — ICA maximizes directions to make signals as statistically independent as possible.
- [[Crossover Pollution]] (contrasts with) — Residual correlations break independence and cause crossover pollution.
