---
aliases: ["Step-Wise Reinforcement Learning"]
tags: [reinforcement-learning, tool-use, multi-step, synthetic-data]
type: concept
first_seen: cs329a/05
sources:
  - course: cs329a
    lecture: "05"
    timestamps: ["50:23", "53:10", "1:08:19", "1:13:51"]
---
# SWiRL

A COLM 2025 method for multi-step reasoning and tool use. It generates synthetic multi-step trajectories offline, labels each step with an LLM judge, filters them, and runs RL on the next-action objective without executing tools. Trained on one task and tool, it transfers to others (GSM8K to HotpotQA 65 to 71) and beats SFT.

## Key Points from Sources

- **cs329a Lecture 05**

## Related Concepts

- [[Step-Level Process Reward]] (uses) — Rewards each action with a judge
- [[Offline Tool Execution for RL]] (uses) — Tools only run during data generation
- [[Process vs Outcome Data Filtering]] (uses) — Key data-selection finding
