---
aliases: ["best-of-n sampling", "verifier-based sampling", "rejection-sampling fine-tuning", "RFT"]
tags: [sampling, inference, training, data-generation, technique, fine-tuning, synthetic-data, self-improvement, sft, data-selection]
type: concept
first_seen: cs221/12
sources:
  - course: cs221
    lecture: "12"
    timestamps: ["01:07:04", "01:08:20", "01:10:04"]
  - course: cs221
    lecture: "13"
    timestamps: ["11:43", "13:19", "14:21", "51:30"]
  - course: cs221
    lecture: "14"
    timestamps: ["03:55"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["01:03:04"]
  - course: cs329a
    lecture: "20"
    timestamps: ["07:21", "07:33", "07:43"]
  - course: cs329z
    lecture: "12"
    timestamps: ["01:03:50", "01:05:36"]
---
# Rejection Sampling

Draw complete samples from a probabilistic program and keep only those that satisfy the evidence, then normalize counts of the query value over kept samples. Samples are independent and the method is simple and correct in the limit, but evidence is ignored during generation, so rare evidence leads to massive rejection.

## Key Points from Sources

- **cs221 Lecture 12**
- **cs221 Lecture 13**
- **cs221 Lecture 14**
- **cs294-agentic-f25 Lecture 01**
- **cs329a Lecture 20**
- **cs329z Lecture 12**

## Related Concepts

- [[Probabilistic Inference]] (example of) — Generic approximate algorithm
- [[Probabilistic Programming]] (uses) — Samples come from the program
- [[Gibbs Sampling]] (contrasts with) — Fails on rare evidence where Gibbs works, and succeeds where Gibbs gets stuck
- [[Bayesian Network]] (uses) — Samples from its joint distribution
- [[Supervised Fine-Tuning]] (generates data for) — Rejection sampling produces verified correct answers for SFT
- [[Synthetic Data Flywheel]] (component of) — The filter step of the generate-filter-train loop
- [[Reasoning Chain Diversity]] (contrasts with) — Single-model rejection sampling loses diversity over iterations
- [[Negative-Aware Training]] (contrasts with) — Alternative that uses failures
