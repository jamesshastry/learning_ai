---
aliases: ["model hallucination", "Confabulation"]
tags: [reliability, language-models, grounding, limitation, llm]
type: concept
first_seen: cs224r/18
sources:
  - course: cs224r
    lecture: "18"
    timestamps: ["24:08", "24:20", "28:16"]
  - course: cs329a
    lecture: "04"
    timestamps: ["03:13", "19:54", "15:38"]
  - course: mit-6s191
    lecture: "06"
    timestamps: ["51:02", "51:08"]
---
# Hallucination

Confident mistakes by AI models, illustrated by a model misreading a kitchen scale. With a human recipient, errors are more manageable, but the human-AI interface is poorly optimized. Without a human checking (AVs, web agents), very high reliability is needed, and RL with online data is likely part of the solution.

## Key Points from Sources

- **cs224r Lecture 18**
- **cs329a Lecture 04**
- **mit-6s191 Lecture 06**

## Related Concepts

- [[Confidence Calibration and Abstention]] (related to) — Calibrated uncertainty helps users catch errors
- [[Grounding with Search]] (contrasts with) — Search observations reduce hallucination
- [[Next-Token Prediction]] (consequence of) — Hallucination arises from the probabilistic nature of next-token prediction.
