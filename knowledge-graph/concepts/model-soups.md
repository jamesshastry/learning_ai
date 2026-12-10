---
aliases: ["Uniform Soup"]
tags: [weight-averaging, fine-tuning]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["09:16", "11:12", "12:20", "16:36"]
---
# Model Soups

Averaging the weights of many models fine-tuned from one pre-trained model (e.g. CLIP fine-tuned on ImageNet) with different seeds, learning rates, or augmentation. The uniform soup is close to the best single model and best out of distribution. Larger angles between members give larger gains, which is why soups vary hyperparameters. Ensembles win slightly in distribution, soups slightly out of distribution.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Weight Averaging]] (related to) — Averaging applied across fine-tuning runs
- [[Greedy Soup]] (related to) — Filtered variant
- [[Model Ensembling]] (contrasts with) — Prediction averaging baseline at k times the inference cost
