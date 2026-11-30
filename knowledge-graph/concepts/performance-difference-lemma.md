---
aliases: ["relative policy performance identity"]
tags: [theory, policy-search]
type: concept
first_seen: cs234/06
sources:
  - course: cs234
    lecture: "06"
    timestamps: ["44:05", "45:00", "46:26"]
---
# Performance Difference Lemma

For policies pi and pi prime, J(pi') - J(pi) equals the expected discounted sum of advantages A^pi along trajectories of pi', or equivalently 1/(1-gamma) times the expectation of A^pi(s,a) over s from d^pi' and a from pi'. It breaks the value gap into per-step gains and is proved in homework 2.

## Key Points from Sources

- **cs234 Lecture 06**

## Related Concepts

- [[Advantage Function]] (uses) — Expressed through the old policy's advantages
- [[Importance Sampling Ratio]] (prerequisite for) — Reweighting makes the lemma estimable from old data
- [[Discounted State Distribution]] (uses) — The state expectation is over d^pi'
