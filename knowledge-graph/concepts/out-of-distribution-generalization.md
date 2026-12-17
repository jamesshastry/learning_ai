---
aliases: ["OOD generalization"]
tags: [generalization, robustness, fine-tuning]
type: concept
first_seen: cs312/16
sources:
  - course: cs312
    lecture: "16"
    timestamps: []
  - course: cs312
    lecture: "20"
    timestamps: []
---
# Out-of-Distribution Generalization

Out-of-distribution accuracy is usually linearly correlated with in-distribution accuracy across many datasets (Recht 2019, Miller 2021), with exceptions such as iWildCam-WILDS. After many failed explicit methods, the most robust intervention is pre-training on more diverse data (Fang 2022), as with CLIP zero-shot.

## Key Points from Sources

- **cs312 Lecture 16**
- **cs312 Lecture 20**

## Related Concepts

- [[Overfitting]] (related to) — ID gains usually carry over to OOD
- [[Effective Data Transferred]] (related to) — Diverse pre-training data improves transfer
- [[Domain Randomization]] (contrasts with) — More start variety did not carry over to a different disturbance
