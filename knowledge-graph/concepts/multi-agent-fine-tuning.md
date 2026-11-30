---
aliases: ["Multiagent Finetuning"]
tags: [self-improvement, multi-agent, fine-tuning]
type: concept
first_seen: cs329a/20
sources:
  - course: cs329a
    lecture: "20"
    timestamps: ["06:51", "08:47", "10:19", "14:30"]
---
# Multi-Agent Fine-Tuning

Fine-tune several generation agents and critic agents, all from the same base model, on data produced by multi-round debate. Generators are trained on outputs matching the majority vote, and critics on trajectories that mix correct and corrected answers. The goal is to keep self-improvement data diverse so accuracy keeps rising across fine-tuning iterations.

## Key Points from Sources

- **cs329a Lecture 20**

## Related Concepts

- [[Reasoning Chain Diversity]] (enables) — Multiple specialized agents keep generated solutions varied
- [[Rejection Sampling]] (uses) — Outputs are filtered against the majority vote before SFT
- [[Synthetic Data Flywheel]] (example of) — Iterated generate-filter-finetune loop with diversity preserved
