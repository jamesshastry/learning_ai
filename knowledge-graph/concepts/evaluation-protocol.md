---
aliases: ["Benchmark Protocol"]
tags: [evaluation, benchmark-design, reproducibility]
type: concept
first_seen: cs329z/13
sources:
  - course: cs329z
    lecture: "13"
    timestamps: ["36:43", "48:54", "49:50"]
---
# Evaluation Protocol

The agent-specific parameters, not tied to the task itself, that define how an LM agent system is run on a benchmark. They include attempts or rollouts per task, termination rules (turn, wall-clock or compute budget, or the agent's own stop), model configuration (temperature, reasoning effort), harness and tool/internet access, and how runs are aggregated and reported. Fixing it gives apples-to-apples comparison, and what is varied becomes the ablation.

## Key Points from Sources

- **cs329z Lecture 13**

## Related Concepts

- [[Agent Harness Sensitivity]] (related to) — Harness choice is one protocol parameter that moves scores
- [[Trustworthy Score Checklist]] (enables) — Respecting the protocol is what makes a reported score fair
- [[Pass@k]] (uses) — Aggregation across rollouts per task
