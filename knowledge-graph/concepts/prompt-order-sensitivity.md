---
aliases: ["Fantastically Ordered Prompts"]
tags: [few-shot, prompting, optimization]
type: concept
first_seen: cs329z/09
sources:
  - course: cs329z
    lecture: "09"
    timestamps: ["11:45", "14:01", "15:05", "16:43"]
---
# Prompt Order Sensitivity

Few-shot performance can change a lot depending on the order of the examples. Lu et al. (2022) permute orderings and score each on an unlabeled probing set using global and local entropy of the predicted labels, approaching the oracle ordering and gaining around 8% over random on some datasets.

## Key Points from Sources

- **cs329z Lecture 09**

## Related Concepts

- [[Bootstrap Few-Shot]] (prerequisite for) — Motivates searching over what goes into the prompt
- [[In-Context Learning]] (related to) — The behavior being optimized
