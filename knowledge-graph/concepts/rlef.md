---
aliases: ["Reinforcement Learning from Execution Feedback"]
tags: [code-generation, reinforcement-learning, execution-feedback]
type: concept
first_seen: cs329a/04
sources:
  - course: cs329a
    lecture: "04"
    timestamps: ["27:31", "28:37", "35:19"]
---
# RLEF

An end-to-end RL fine-tuning framework for coding LLMs that grounds them in execution feedback. The action is generated code, the observation is test output, and the reward is binary pass/fail, optimized with PPO. It uses feedback at inference time (multi-turn repair) and at training time, and it generalizes from CodeContests to other code benchmarks.

## Key Points from Sources

- **cs329a Lecture 04**

## Related Concepts

- [[Execution Feedback]] (uses) — Test results drive both repair turns and the reward
- [[Two-Tier Test Strategy]] (uses) — Public tests for iteration, private tests for reward
- [[Hybrid Token and Turn-Level Policy]] (uses) — Token-level policy with turn-level value and reward
- [[PPO]] (uses) — The RL algorithm used for the policy update
