---
aliases: []
tags: [noise, training-dynamics]
type: concept
first_seen: cs312/04
sources:
  - course: cs312
    lecture: "04"
    timestamps: ["04:48", "05:09", "09:52"]
---
# Training Loss Jitter

Step-to-step fluctuation of the training loss within a late-training window, measured at about 0.04 for the course setting. It is much larger for train loss than validation loss, so most of it comes from the batch samples changing each step, not from the model or the LR schedule.

## Key Points from Sources

- **cs312 Lecture 04**

## Related Concepts

- [[Batch Size Jitter Scaling]] (related to) — Jitter is controlled mainly by batch size
- [[Run-to-Run Seed Variance]] (contrasts with) — Much larger than validation noise
