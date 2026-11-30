---
aliases: ["effective data transfer"]
tags: [fine-tuning, scaling-laws, data-efficiency]
type: concept
first_seen: cs312/16
sources:
  - course: cs312
    lecture: "16"
    timestamps: []
---
# Effective Data Transferred

Kaplan et al (2021) measure how many extra target-domain samples pre-training is worth. The gap between pre-trained and from-scratch loss curves shows orders of magnitude of data efficiency. Stronger base models give steeper fine-tuning gains (over 100x in Han et al 2026).

## Key Points from Sources

- **cs312 Lecture 16**

## Related Concepts

- [[Supervised Fine-Tuning]] (related to) — Fine-tuning is where transferred data counts
- [[In-Context Learning]] (related to) — Both reweight pre-trained capabilities
