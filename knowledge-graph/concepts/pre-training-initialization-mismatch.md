---
aliases: []
tags: [fine-tuning, transfer]
type: concept
first_seen: cs312/18
sources:
  - course: cs312
    lecture: "18"
    timestamps: []
---
# Pre-training Initialization Mismatch

When pre-training data is unrelated to the fine-tuning task, lower pre-training loss does not yield lower fine-tuning loss. Nucleotide-noise pre-training wins at 30 samples because it gets token frequencies right, but scratch wins at 30,000 samples. Related pre-training wants the lowest fine-tuning learning rate.

## Key Points from Sources

- **cs312 Lecture 18**

## Related Concepts

- [[Learning Rate]] (related to) — Better-matched features need a smaller fine-tuning LR
