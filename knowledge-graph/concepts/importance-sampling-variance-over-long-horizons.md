---
aliases: ["Curse of Horizon"]
tags: [offline-rl, variance]
type: concept
first_seen: cs234/10
sources:
  - course: cs234
    lecture: "10"
    timestamps: ["1:04:28", "1:04:44", "1:05:03"]
---
# Importance Sampling Variance Over Long Horizons

The importance weight is a product over time steps, so its range, and hence the concentration bounds, scale exponentially with horizon. With a per-step ratio of 10 the maximum weighted return is $10^H$. Marginalized importance sampling and doubly robust estimators address this.

## Key Points from Sources

- **cs234 Lecture 10**

## Related Concepts

- [[Importance Sampling]] (related to) — Main weakness of IS
- [[Doubly Robust Estimation]] (related to) — One mitigation
