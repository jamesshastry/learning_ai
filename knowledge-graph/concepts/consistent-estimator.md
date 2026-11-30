---
aliases: []
tags: [statistics, estimation]
type: concept
first_seen: cs234/03
sources:
  - course: cs234
    lecture: "03"
    timestamps: ["29:45", "32:04"]
---
# Consistent Estimator

An estimator theta_n is consistent if for every epsilon > 0, Pr(|theta_n - theta| > epsilon) goes to 0 as the amount of data n goes to infinity. In the tabular case we want policy-evaluation algorithms to be consistent; an unbiased estimator need not be.

## Key Points from Sources

- **cs234 Lecture 03**

## Related Concepts

- [[First-Visit Monte Carlo]] (related to) — Unbiased and consistent
- [[Every-Visit Monte Carlo]] (related to) — Biased but consistent
