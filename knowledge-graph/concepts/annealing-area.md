---
aliases: []
tags: [lr-schedule, scaling-laws]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: ["11:07", "11:15", "12:58", "13:04"]
---
# Annealing Area

The area removed from the LR curve by a dip or cooldown. It controls the overshoot after the dip, while the depth of the LR cut (the transient) controls the trough. Deep-short and shallow-long dips with equal area give the same overshoot. The removed area is roughly the penalty paid. Tissue et al. model loss as $L_0+AS_1^{-\alpha}-CS_2$ with $S_1$ the summed LR and $S_2$ the annealing area.

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Learning Rate Rewarm]] (related to) — Rewarm shape changes the area removed
- [[Learning Rate]] (related to) — Area is taken from the LR schedule
