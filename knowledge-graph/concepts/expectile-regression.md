---
aliases: ["Asymmetric L2 Loss", "expectile loss"]
tags: [math, offline-rl, regression, loss-function]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: ["57:13", "1:00:19", "1:00:36"]
  - course: cs224r
    lecture: "08"
    timestamps: ["02:47", "05:11", "05:57"]
---
# Expectile Regression

An asymmetric squared loss that weights negative errors by (1 minus lambda) and positive errors by lambda. Lambda of 0.5 recovers the mean (L2), and other values estimate higher or lower expectiles of a random variable. IQL uses it to fit a value above the behavior-policy mean, approximating the value of a better policy.

## Key Points from Sources

- **cs224r Lecture 07**
- **cs224r Lecture 08**

## Related Concepts

- [[Implicit Q-Learning]] (component of) — Used to fit V
