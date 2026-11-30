---
aliases: ["Quantile Dotplot"]
tags: [uncertainty, visualization, technique]
type: concept
first_seen: cs347/13
sources:
  - course: cs347
    lecture: "13"
    timestamps: []
---
# Quantile Dot Plot

A discrete display of a distribution built by taking draws at evenly spaced quantiles from the inverse CDF and plotting them as a Wilkinson dotplot. It avoids the noise of random draws and lets readers count dots to get intervals. For example, with 50 dots, counting 3 from the left gives a 94% one-sided prediction interval for a rider willing to miss the bus 3/50 times.

## Key Points from Sources

- **cs347 Lecture 13**

## Related Concepts

- [[Uncertainty Visualization]] (component of) — Proposed by Kay et al. 2016 for bus-arrival uncertainty
