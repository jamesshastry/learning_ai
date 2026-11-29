---
aliases: ["Three-Phase RL Loop", "Generate-Estimate-Improve"]
tags: [theory, reinforcement-learning]
type: concept
first_seen: cs4756/06
sources:
  - course: cs4756
    lecture: "06"
    timestamps: []
---
# RL Algorithm Anatomy

The universal structure of reinforcement learning algorithms: (1) generate samples by running the current policy in the environment, (2) estimate the return using those samples (via Monte Carlo rollouts, value functions, or a model), (3) improve the policy (via gradient ascent, greedy argmax, or planning). All RL algorithm families — policy gradients, value-based, actor-critic, model-based — implement these three phases differently.

## Key Points from Sources

- **cs4756 Lecture 06**

## Related Concepts

- [[Policy Gradients]] (related to) — Policy gradients estimate return as Monte Carlo sum and improve via gradient ascent on J(pi)
- [[Value Function]] (related to) — Value-based and actor-critic methods use V or Q to estimate the return phase
- [[Policy Iteration]] (related to) — Policy iteration is a special case of the anatomy when the model is known
