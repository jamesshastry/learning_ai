---
aliases: ["inequality in AI performance", "Model Bias", "Data Bias", "Fairness"]
tags: [ai-society, fairness, algorithms, auditing, ethics, limitation]
type: concept
first_seen: cs221/18
sources:
  - course: cs221
    lecture: "18"
    timestamps: ["14:30", "21:00", "24:30"]
  - course: cs347
    lecture: "09"
    timestamps: []
  - course: mit-6s191
    lecture: "06"
    timestamps: ["27:02", "27:15"]
---
# Algorithmic Bias

AI systems that work better for some groups than others, such as voice assistants with accents, face classifiers in Gender Shades, and a reward model that scores Western countries higher. Average metrics can hide these gaps. The lecture proposes more data for underrepresented groups, upweighting, and worst-group objectives.

## Key Points from Sources

- **cs221 Lecture 18**
- **cs347 Lecture 09**
- **mit-6s191 Lecture 06**

## Related Concepts

- [[Third-Party Auditing]] (related to) — Auditing exposed the Gender Shades disparity
- [[Distributionally Robust Optimization]] (related to) — A technical mitigation
- [[Spurious Correlation]] (related to) — Another route to uneven performance
- [[Algorithm Audit]] (related to) — Audits surface it from outside the system
- [[Density Estimation]] (relates to) — Biased training data leads to biased learned distributions.
