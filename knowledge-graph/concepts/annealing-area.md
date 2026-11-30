---
aliases: []
tags: [lr-schedule, scaling-laws]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: []
---
# Annealing Area

The area removed from the LR curve by a dip (a dip's forward-area deficit), which in A2 was the key to overshoot after the dip. Deep-short and shallow-long dips of equal area give similar overshoot and different trough depth. Tissue et al. model loss as $L_0+AS_1^{-\alpha}-CS_2$ with $S_1$ the summed LR and $S_2$ the annealing area.

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Learning Rate Rewarm]] (related to) — Rewarms reshape the area and the transient
- [[Learning Rate]] (related to) — Area is taken from the LR schedule
