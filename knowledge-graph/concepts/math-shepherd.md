---
aliases: ["MathShepherd"]
tags: [process-supervision, self-improvement, reinforcement-learning]
type: concept
first_seen: cs329a/03
sources:
  - course: cs329a
    lecture: "03"
    timestamps: ["37:47", "43:20", "46:32"]
---
# Math-Shepherd

A method that automatically labels reasoning steps without human annotation, defining step quality as its potential to reach a correct final answer. The resulting PRM is used both to rerank samples at test time and as the reward for PPO fine-tuning of the generator. It outperformed self-consistency, an ORM, and the PRM800K verifier on GSM8K and MATH500.

## Key Points from Sources

- **cs329a Lecture 03**

## Related Concepts

- [[Monte Carlo Step Annotation]] (uses) — Automatic step labels from rollouts
- [[PPO]] (uses) — RL against the PRM improves the generator
- [[Process Reward Model]] (composes) — Trains a PRM from automatic labels
