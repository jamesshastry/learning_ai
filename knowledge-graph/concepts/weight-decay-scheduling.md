---
aliases: ["AdamC"]
tags: [optimization, weight-decay, schedules]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["01:05:17", "01:06:08"]
---
# Weight Decay Scheduling

Defazio's proposal to vary weight decay over time as $\lambda_t=\lambda\,\alpha_t/\alpha_{\max}$ so the gradient-to-weight ratio, which equilibrates at about $\sqrt{2\lambda/\alpha}$, stays constant. This cancels the moving equilibrium and lets an LR schedule control the norm toward a constant target.

## Key Points from Sources

- **cs312 Lecture 05**

## Related Concepts

- [[Weight Norm Equilibrium]] (uses) — Keeps the equilibrium static
- [[Learning Rate Schedule]] (related to) — Weight decay tracks the schedule
