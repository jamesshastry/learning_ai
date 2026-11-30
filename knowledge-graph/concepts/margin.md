---
aliases: ["classification margin"]
tags: [classification, loss-functions]
type: concept
first_seen: cs221/03
sources:
  - course: cs221
    lecture: "03"
    timestamps: ["20:30", "21:59", "24:15"]
---
# Margin

The logit multiplied by the target label y in {-1, +1}. Its sign tells whether the prediction is correct (positive) or wrong (negative), and its magnitude is how correct it is. It is the classification analog of the residual in regression, and the loss functions in this lecture are all plotted against it.

## Key Points from Sources

- **cs221 Lecture 03**

## Related Concepts

- [[Zero-One Loss]] (prerequisite for) — Zero-one loss equals 1 when the margin is not positive
- [[Binary Cross-Entropy]] (prerequisite for) — Logistic loss is -log of the logistic function of the margin
