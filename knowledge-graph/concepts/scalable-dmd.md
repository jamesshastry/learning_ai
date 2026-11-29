---
aliases: ["randomized DMD", "dynamic mode decomposition at scale"]
tags: [dmd, scalable-svd]
type: concept
first_seen: scientific-computing/85
sources:
  - course: scientific-computing
    lecture: "85"
    timestamps: ["00:23", "01:45"]
---
# Scalable DMD

Dynamic mode decomposition applied to large-scale data by relying on a scalable (randomized) SVD, since direct DMD becomes computationally infeasible as matrices grow to millions or billions of states.

## Key Points from Sources

- **scientific-computing Lecture 85**

## Related Concepts

- [[Randomized SVD]] (prerequisite for) — Scalable DMD depends on a scalable SVD as its core decomposition step.
- [[Randomized Linear Algebra]] (related to) — Both are motivated by the need to keep decomposition methods usable at scale.
