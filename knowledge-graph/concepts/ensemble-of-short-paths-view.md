---
aliases: ["Residual Networks Behave Like Ensembles of Shallow Networks"]
tags: [resnet, interpretability, depth]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["18:39", "19:24", "20:04", "21:05", "24:59"]
---
# Ensemble of Short Paths View

Veit et al. unroll a ResNet into many paths, one for each choice of going through or skipping each block. Most of the signal and gradient comes through short paths, so a 100-layer ResNet is "shallow in a way". Dropping one ResNet block barely changes test error, while dropping any VGG layer breaks the model. The picture needs an extra assumption (no path dominates) to explain why dropping is safe.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Unraveled View of Residual Networks]] (related to) — Same unrolled-paths picture used in the quiz review
- [[Curse of Depth]] (related to) — Both show that many layers contribute little
