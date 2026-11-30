---
aliases: ["raw score"]
tags: [classification, linear-models]
type: concept
first_seen: cs221/03
sources:
  - course: cs221
    lecture: "03"
    timestamps: ["04:06", "09:54", "21:03", "34:52"]
---
# Logit

The raw real-valued output w·x + b of the linear part of a classifier, ranging from minus to plus infinity. Its sign is the predicted class and its magnitude is how confident the prediction is. It is also the log odds of the positive class under the logistic model.

## Key Points from Sources

- **cs221 Lecture 03**

## Related Concepts

- [[Margin]] (prerequisite for) — Margin is the logit times the target
- [[Sigmoid]] (prerequisite for) — The logistic function maps logits to probabilities
