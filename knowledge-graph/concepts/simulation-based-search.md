---
aliases: ["Simulation Based Search"]
tags: [planning, model-based]
type: concept
first_seen: cs234/14
sources:
  - course: cs234
    lecture: "14"
    timestamps: ["08:01", "10:07", "12:47"]
---
# Simulation-Based Search

Plan for the current state only by simulating episodes of experience from now with a model of the dynamics and rewards, then applying model-free RL (such as Monte Carlo evaluation) to the simulated episodes. It spends computation on a decision for the real current state instead of computing a policy for the whole state space.

## Key Points from Sources

- **cs234 Lecture 14**

## Related Concepts

- [[Model-Based Planning]] (example of) — Needs access to a known or estimated dynamics and reward model
- [[Monte Carlo Tree Search]] (prerequisite for) — MCTS is the tree-structured refinement of simulated search
