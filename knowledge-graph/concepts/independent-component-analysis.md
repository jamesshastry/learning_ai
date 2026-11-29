---
aliases: ["ICA", "component analysis"]
tags: [independent-component-analysis, data-analysis, blind-source-separation, signal-separation]
type: concept
first_seen: scientific-computing/89
sources:
  - course: scientific-computing
    lecture: "89"
    timestamps: ["00:12", "04:48", "10:07"]
  - course: scientific-computing
    lecture: "90"
    timestamps: ["00:07", "10:48"]
  - course: scientific-computing
    lecture: "92"
    timestamps: ["00:19", "04:00"]
---
# Independent Component Analysis

A technique that separates observed mixtures of signals back into their statistically independent source components by imposing statistical independence, relying on non-Gaussian statistics of the sources.

## Key Points from Sources

- **scientific-computing Lecture 89**
- **scientific-computing Lecture 90**
- **scientific-computing Lecture 92**

## Related Concepts

- [[Proper Orthogonal Decomposition]] (contrasts with) — PCA finds dominant correlated directions; ICA finds statistically independent components.
- [[Statistical Independence]] (prerequisite for) — ICA relies on the assumption that the source signals are statistically independent.
- [[Blind Source Separation]] (related to) — ICA is the method used to perform blind source separation.
- [[Blind Source Separation]] (example of) — ICA is the method used to solve the blind source separation problem.
- [[Non-Gaussianity]] (prerequisite for) — ICA cannot separate purely Gaussian signals; it needs non-Gaussian sources.
- [[Mixing Matrix]] (related to) — ICA recovers a mixing matrix used to unmix data into independent signals.
- [[Non-Gaussianity]] (related to) — ICA relies on maximizing non-Gaussianity to identify independent components.
