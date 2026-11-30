---
aliases: ["AdamW weight decay"]
tags: [optimization, weight-decay, adamw]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["12:48", "12:58"]
---
# Decoupled Weight Decay

Weight decay applied directly in the parameter update, $-\eta\lambda W$, rather than added to the loss where it would pass through the momentum and preconditioner. This is the W in AdamW. It lets weight decay act as a clean pull on the norm, independent of the gradient statistics.

## Key Points from Sources

- **cs312 Lecture 05**

## Related Concepts

- [[Weight Decay]] (example of) — One way of implementing weight decay
- [[Adam Optimizer]] (component of) — Defining feature of AdamW
