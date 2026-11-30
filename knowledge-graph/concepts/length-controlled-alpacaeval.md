---
aliases: ["LC-AlpacaEval", "AlpacaEval LC"]
tags: [judge-bias, benchmarks, debiasing]
type: concept
first_seen: cs329z/15
sources:
  - course: cs329z
    lecture: "15"
    timestamps: ["01:12:25", "01:13:16"]
---
# Length-Controlled AlpacaEval

A debiasing method that fits a regression predicting the judge's preference from the model, instruction and length difference, then asks what it would prefer if lengths were equal. It is much harder to game by verbosity and raises Spearman correlation with Chatbot Arena from 0.94 to 0.98.

## Key Points from Sources

- **cs329z Lecture 15**

## Related Concepts

- [[Verbosity Bias]] (related to) — The bias it removes after the fact
- [[Chatbot Arena]] (related to) — Reference ranking used to validate it
