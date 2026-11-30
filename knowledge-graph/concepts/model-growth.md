---
aliases: []
tags: [looping, training, capacity]
type: concept
first_seen: cs312/15
sources:
  - course: cs312
    lecture: "15"
    timestamps: []
---
# Model Growth

Halfway through training, the shared block of a looped model is cloned into independent copies and training continues with the other weights unchanged. Final NLL (2.98) lands closer to dense (2.93) than to looped (3.05). This shows looping is mostly a representation constraint that dense training can overcome.

## Key Points from Sources

- **cs312 Lecture 15**

## Related Concepts

- [[Looped Transformer]] (uses) — starts from a looped model
