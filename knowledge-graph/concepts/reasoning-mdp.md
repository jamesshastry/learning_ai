---
aliases: ["language MDP", "math reasoning MDP"]
tags: [reinforcement-learning, llm-reasoning]
type: concept
first_seen: cs224r/10
sources:
  - course: cs224r
    lecture: "10"
    timestamps: ["08:23", "10:04"]
---
# Reasoning MDP

Casting LLM problem solving as an MDP whose initial state is the question, whose actions are solution steps, and whose next state is the concatenation of the previous state and the new step. Reward is a sparse 0/1 check of the final answer, so it is a sparse-reward MDP with deterministic dynamics and a huge discrete variable-length action space.

## Key Points from Sources

- **cs224r Lecture 10**

## Related Concepts

- [[Markov Decision Process]] (example of) — A special case with deterministic concatenation dynamics
- [[Sparse Reward]] (uses) — Only the final answer is rewarded
- [[Reinforcement Learning with Verifiable Rewards]] (prerequisite for) — Gives the formulation that verifiable-reward RL operates on
