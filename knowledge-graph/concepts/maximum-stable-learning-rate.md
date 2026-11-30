---
aliases: ["stability limit", "2/h limit"]
tags: [optimization, stability, theory]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["30:03", "37:21", "53:01"]
---
# Maximum Stable Learning Rate

On a quadratic with top curvature $h_{\max}$, gradient descent diverges once the learning rate exceeds $2/h_{\max}$. It is a hard wall that no amount of batch size can move. Momentum can reach effective step sizes beyond it without diverging.

## Key Points from Sources

- **cs312 Lecture 05**

## Related Concepts

- [[Critical Batch Size]] (enables) — Hitting this wall is what makes extra batch show diminishing returns
- [[Momentum]] (contrasts with) — Momentum reaches effective LRs past the SGD limit
