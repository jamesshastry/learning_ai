---
aliases: ["advantage", "A_t", "advantage estimate", "Advantage", "A-function"]
tags: [reinforcement-learning, variance-reduction, optimization, theory, value-functions, policy-gradient]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["41:43", "44:23", "01:10:37"]
  - course: cmu-agents-f26
    lecture: "09"
    timestamps: ["48:00", "50:07"]
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Advantage Function

A measure of how much better taking action a is compared to the policy's average at state s: A^pi(s, a) = Q^pi(s, a) - V^pi(s). Used as the weight in the policy gradient instead of raw returns, it reduces variance because V^pi(s) acts as a state-dependent baseline. Positive advantage means the action is better than average; negative means worse.

## Key Points from Sources

- **cme295 Lecture 04**
- **cmu-agents-f26 Lecture 09**
- **cs4756 Lecture 09**

## Related Concepts

- [[Reward Baseline]] (uses) — Subtracting a baseline reduces gradient variance
- [[PPO]] (component of) — PPO maximizes advantages instead of raw rewards
- [[Group Relative Policy Optimization]] (part of) — GRPO estimates advantages from peer rollouts for one task.
- [[Q-Function]] (related to) — Advantage is Q^pi minus V^pi
- [[Value Function]] (related to) — V^pi serves as the baseline subtracted from Q^pi to form the advantage
- [[Actor-Critic]] (related to) — Actor-critic policy gradient weights log-probs by the advantage estimate
