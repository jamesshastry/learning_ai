---
aliases: ["RFT", "rejection-sampling fine-tuning"]
tags: [llm-reasoning, imitation-learning]
type: concept
first_seen: cs224r/10
sources:
  - course: cs224r
    lecture: "10"
    timestamps: ["14:18", "18:10", "24:16"]
---
# Rejection Fine-Tuning

Iteratively sample n solutions per question from the current policy, keep only those whose final answer matches ground truth, and run SFT or behavior cloning on that filtered set. It is on-policy filtered imitation needing only a verifier, and matched SFT with about 2x the human data, but scaling it too far increases test error.

## Key Points from Sources

- **cs224r Lecture 10**

## Related Concepts

- [[Supervised Fine-Tuning]] (contrasts with) — Trains on the model's own correct samples rather than human solutions
- [[Spurious Steps]] (related to) — Over-scaling RFT memorizes spurious steps
- [[Rejection Sampling]] (related to) — Same filter-by-reward idea, applied here to fine-tuning data
