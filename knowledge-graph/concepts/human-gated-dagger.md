---
aliases: ["HG-DAgger"]
tags: [imitation-learning, interventions]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["01:03:44", "01:04:23", "01:05:39"]
---
# Human-Gated DAgger

The expert watches the learner's rollout and takes full control when it errs, providing a partial demonstration from the visited state onward, which is added to the dataset. This is a far more practical interface than labeling every visited state. The drawback is that mistakes can be hard to catch in time.

## Key Points from Sources

- **cs224r Lecture 02**

## Related Concepts

- [[DAgger]] (example of) — Variant using full-control interventions
