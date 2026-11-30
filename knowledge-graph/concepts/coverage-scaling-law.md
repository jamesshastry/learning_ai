---
aliases: ["Inference Scaling Law"]
tags: [scaling, inference]
type: concept
first_seen: cs329a/02
sources:
  - course: cs329a
    lecture: "02"
    timestamps: ["05:15", "06:03", "07:15"]
---
# Coverage Scaling Law

The empirical finding that coverage versus the number of samples follows an exponentiated power law with fitted coefficients a and b. It holds across models from 70M to 70B parameters (Llama-3, Gemma, Pythia) and across domains. It lets practitioners forecast the samples needed for a target coverage.

## Key Points from Sources

- **cs329a Lecture 02**

## Related Concepts

- [[Scaling Laws]] (example of) — Inference-time counterpart to pretraining scaling laws
- [[Long Tail of Hard Problems]] (uses) — The long tail is the necessary and sufficient condition
