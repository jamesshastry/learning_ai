---
aliases: ["plan warm start"]
tags: [planning, efficiency]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["57:30", "58:08"]
---
# Warm-Starting Plans

Initialize the plan at t+1 with the previous plan minus its first action and a randomly initialized last action. This shortens the optimization and helps commit to the earlier plan, reducing oscillation between modes. Noise can be added to the sampling distribution to avoid collapsing onto the old plan.

## Key Points from Sources

- **cs224r Lecture 11**

## Related Concepts

- [[Model Predictive Control]] (component of) — Makes per-step replanning cheaper
