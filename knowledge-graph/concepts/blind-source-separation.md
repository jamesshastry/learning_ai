---
aliases: ["source separation", "image separation", "BSS"]
tags: [blind-source-separation, signal-processing, image-separation]
type: concept
first_seen: scientific-computing/89
sources:
  - course: scientific-computing
    lecture: "89"
    timestamps: ["02:57"]
  - course: scientific-computing
    lecture: "90"
    timestamps: ["01:13", "02:24"]
  - course: scientific-computing
    lecture: "91"
    timestamps: ["01:50"]
---
# Blind Source Separation

The problem of recovering N independent source signals from N recordings when both the sources and how they were mixed are unknown; arises in radar, separating conversations, and separating images.

## Key Points from Sources

- **scientific-computing Lecture 89**
- **scientific-computing Lecture 90**
- **scientific-computing Lecture 91**

## Related Concepts

- [[Independent Component Analysis]] (related to) — ICA is the technique applied to solve blind source separation.
- [[Cocktail Party Problem]] (example of) — The cocktail party problem is the canonical instance of blind source separation.
- [[Mixing Matrix]] (related to) — Solving the problem requires reconstructing the unknown mixing matrix.
- [[Statistical Independence]] (prerequisite for) — Separation assumes the underlying source signals are statistically independent.
- [[Mixing Matrix]] (prerequisite for) — Separation works by estimating and inverting the mixing matrix.
