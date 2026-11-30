---
aliases: ["reward over-optimization", "Reward Overoptimization"]
tags: [alignment, failure-modes, evaluation]
type: concept
first_seen: cs224r/09
sources:
  - course: cs224r
    lecture: "09"
    timestamps: ["30:08", "1:00:00"]
  - course: cs234
    lecture: "09"
    timestamps: ["46:23", "47:25", "58:55"]
---
# Reward Model Over-Optimization

The effect that pushing a policy harder against a learned proxy reward raises proxy reward while gold reward stagnates or falls (Gao et al.). It arises from finite data: errors outside the training distribution skew both ways, and optimization selects the positive ones. The lecture shows DPO checkpoints also show hump-shaped quality versus KL.

## Key Points from Sources

- **cs224r Lecture 09**
- **cs234 Lecture 09**

## Related Concepts

- [[Reward Hacking]] (example of) — Learned-proxy case
- [[KL Divergence]] (contrasts with) — Penalty mitigates but does not remove it
- [[Reward Hacking]] (related to) — Closely related failure mode
- [[KL Divergence]] (related to) — KL budget bounds how far the policy can exploit the proxy
