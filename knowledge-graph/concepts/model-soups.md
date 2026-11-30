---
aliases: []
tags: [weight-averaging, fine-tuning]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: []
---
# Model Soups

Averaging the weights of multiple fine-tuned models, differing in seed, learning rate or augmentation strength, improves accuracy with no added inference cost. More angular difference between weights gives more gain, and greedily keeping only members that help the soup appears important.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Weight Averaging]] (example of) — Applied across fine-tuning runs
