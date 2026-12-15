---
aliases: ["verifiable tasks", "judgment tasks", "unverifiable tasks"]
tags: [evaluation, coding, math, human-ai, rl]
type: concept
first_seen: cmu-agents-f26/17
sources:
  - course: cmu-agents-f26
    lecture: "17"
    timestamps: ["31:42", "32:36"]
  - course: cs329z
    lecture: "14"
    timestamps: ["16:19", "17:16", "19:06", "20:13"]
---
# Verifiable vs. Judgment Tasks

Verifiable tasks (code, proofs, factual answers) have objective answers that can be graded automatically, so RL and SFT work well and benchmarks are easy. Judgment tasks (architecture choices, feature prioritization, marketing, hiring timing) have many good and bad answers, and improving on them needs costly expert labeling and reward tuning. Ng argues people underestimate this gap and that humans retain a large role in judgment.

## Key Points from Sources

- **cmu-agents-f26 Lecture 17**
- **cs329z Lecture 14**

## Related Concepts

- [[Rubric-Based Evaluation]] (contrasts with) — Open-ended work has no single correct result, so it needs a rubric instead.
- [[Reinforcement Learning with Verifiable Rewards]] (enables) — Verifiability makes RL gyms possible
- [[Reward Hacking]] (related to) — Reward functions for judgment tasks are imperfect
- [[Jagged Frontier]] (related to) — The gap is the main source of jaggedness
