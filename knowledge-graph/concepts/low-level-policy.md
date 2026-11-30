---
aliases: ["pi LL", "worker policy"]
tags: [hierarchy, control]
type: concept
first_seen: cs224r/15
sources:
  - course: cs224r
    lecture: "15"
    timestamps: ["06:01", "08:24", "32:42"]
---
# Low-Level Policy

A goal-conditioned policy that predicts actions at the native control frequency (for example 20-50 Hz for a robot or token-by-token for an LLM) to accomplish the current subgoal. It is trained to accomplish the goal rather than the original task, ideally on the distribution of states and goals the high level will command.

## Key Points from Sources

- **cs224r Lecture 15**

## Related Concepts

- [[Goal-Conditioned Reinforcement Learning]] (example of) — A multitask policy conditioned on the subgoal
- [[Subgoal]] (uses) — Takes the subgoal as input
