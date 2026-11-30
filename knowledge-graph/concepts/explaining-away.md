---
aliases: []
tags: [reasoning-patterns, graphical-models, probability, probabilistic-models, inference]
type: concept
first_seen: cs221/12
sources:
  - course: cs221
    lecture: "12"
    timestamps: ["42:17", "44:08", "55:56"]
  - course: cs221
    lecture: "13"
    timestamps: ["01:10:56", "01:11:10"]
  - course: cs221
    lecture: "14"
    timestamps: ["08:21", "10:13"]
---
# Explaining Away

When two causes positively influence an effect and the effect is observed, additionally observing one cause lowers the probability of the other, even if the causes are independent. In the alarm network P(B=1 | A=1, E=1) < P(B=1 | A=1). In the medical example observing itchy eyes raises allergies and thereby lowers cold.

## Key Points from Sources

- **cs221 Lecture 12**
- **cs221 Lecture 13**
- **cs221 Lecture 14**

## Related Concepts

- [[Bayesian Network]] (example of) — Qualitative pattern that follows from the math
- [[Probabilistic Inference]] (related to) — Visible in alarm and medical queries
- [[Conditional Independence]] (example of) — Conditioning on the effect makes the parents dependent
- [[Bayesian Network]] (related to) — Arises from collider structure
