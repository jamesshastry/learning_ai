---
aliases: []
tags: [loss-landscape, optimization, adam]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: ["20:53", "21:42", "22:45"]
---
# Top Hessian Subspace Gradient Projection

Keeping or removing only the component of a step in the top-k Hessian eigenspace. The top-10 directions hold very little gradient energy, so SGD in that space does nothing. Projecting the gradient (not the update) before AdamW makes the validation loss climb to about 7 (3.32 to 6.86). These are high-curvature, oscillating directions; progress along the river lives in low-curvature directions.

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Adam Optimizer]] (related to) — Second-moment normalization amplifies the tiny gradient
- [[Edge of Stability]] (related to) — Top eigenspace is where sharpness lives
