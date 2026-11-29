---
aliases: ["assistant loss masking"]
tags: [training, optimization, agents]
type: concept
first_seen: cmu-agents-f26/08
sources:
  - course: cmu-agents-f26
    lecture: "08"
    timestamps: ["10:00"]
---
# Assistant-Only Loss

Computing supervised cross-entropy only on assistant-generated spans while user, system, and observation tokens remain conditioning context.

## Key Points from Sources

- **cmu-agents-f26 Lecture 08**

## Related Concepts

- [[Trajectory Loss Mask]] (part of) — Assistant-only selection is the common base masking policy.
