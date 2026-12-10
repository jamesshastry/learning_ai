---
aliases: []
tags: [fine-tuning, sharpness, pretraining]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["01:06:31", "01:07:35"]
---
# Sharpness-Aware Pretraining

Pretraining a language model with SAM (or a higher learning rate) to land in a flatter region. Pretraining loss is slightly worse than with AdamW, but the model forgets less of its pretraining task after fine-tuning, giving a Pareto-better trade-off. It shows that pretraining loss alone can mislead.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Catastrophic Forgetting]] (related to) — Reduces forgetting during fine-tuning
- [[Learning Rate]] (related to) — A higher learning rate gives a similar effect
