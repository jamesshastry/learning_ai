---
aliases: ["on-policy learning", "off-policy learning", "Off-Policy RL", "Off-Policy Learner", "On-Policy RL", "on-policy", "on-policy requirement"]
tags: [RL, training, algorithm, reinforcement-learning, theory, policy-gradients, rl-concepts, sample-efficiency]
type: concept
first_seen: cs294-agentic-f25/03
sources:
  - course: cs294-agentic-f25
    lecture: "03"
    timestamps: ["01:00:07"]
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: cs4756
    lecture: "08"
    timestamps: []
---
# On-Policy vs Off-Policy RL

A property of algorithms that require data to be collected under the same policy that is being optimized. Policy gradient methods are on-policy because the expectation E_{τ~p_θ(τ)}[...] is taken under the current policy distribution; after a gradient update θ → θ', old trajectories sampled under p_θ are no longer valid samples from p_{θ'}. This forces fresh rollout collection after every update, making on-policy methods sample-inefficient. Contrast with off-policy methods (e.g., Q-learning) that can reuse data from replay buffers regardless of which policy collected it.

## Key Points from Sources

- **cs294-agentic-f25 Lecture 03**
- **cs4756 Lecture 07**
- **cs4756 Lecture 07**
- **cs4756 Lecture 08**

## Related Concepts

- [[Entropy Collapse]] (affects) — On-policy training better preserves entropy during RL
- [[Q-Learning]] (related to) — Q-learning is the canonical off-policy RL algorithm
- [[Replay Buffer]] (enables) — Off-policy learning allows storing and reusing transitions from any policy
- [[On-Policy Learning]] (contrasts with) — On-policy methods (e.g., SARSA) can only use data from the current policy
- [[Off-Policy Learning]] (contrasts with) — Off-policy methods can reuse data from any behavior policy
- [[Policy Gradient]] (related to) — Policy gradient methods are typically on-policy
- [[TRPO]] (addressed by) — TRPO limits how much the policy changes per step, reducing the severity of the on-policy requirement
- [[PPO]] (addressed by) — PPO uses clipping to achieve similar effect to TRPO more efficiently
