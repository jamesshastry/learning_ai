---
aliases: ["optimizing test-time compute via meta-RL"]
tags: [llm, reasoning, meta-learning]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["39:11", "41:02", "41:42"]
---
# Meta Reinforcement Finetuning

Applying meta-RL ideas to LLM reasoning (Qu et al.): treat each math problem as a task, and train the model to explore strategies efficiently within its test-time compute budget. On easy problems it answers quickly, and on hard ones it thinks longer. Reported results show higher accuracy at equal tokens or the same accuracy with 1.6x fewer tokens on Math 500.

## Key Points from Sources

- **cs224r Lecture 13**

## Related Concepts

- [[Test-Time Compute]] (uses) — Optimizes how test-time compute is spent
- [[Meta-Reinforcement Learning]] (example of) — Meta-RL in the LLM setting
