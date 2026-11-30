---
aliases: ["discounted future state distribution"]
tags: [theory, policy-search]
type: concept
first_seen: cs234/06
sources:
  - course: cs234
    lecture: "06"
    timestamps: ["46:55", "47:53", "56:02"]
---
# Discounted State Distribution

d^pi(s) = (1-gamma) times the sum over t of gamma^t P(s_t = s | pi), the normalized, discounted visitation frequency of states under a policy. The discount makes the sum a proper distribution. The lecture approximates d^pi' by d^pi to get a surrogate computable from old data.

## Key Points from Sources

- **cs234 Lecture 06**

## Related Concepts

- [[Performance Difference Lemma]] (component of) — Appears in the state-action form of the lemma
- [[Discount Factor]] (uses) — Gamma makes the distribution normalize
