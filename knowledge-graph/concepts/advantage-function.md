---
aliases: ["advantage", "A_t", "advantage estimate", "A^pi", "Advantage", "A-function"]
tags: [reinforcement-learning, variance-reduction, optimization, theory, policy-gradient, value-learning, value-functions, policy-gradients, value-function]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["41:43", "44:23", "01:10:37"]
  - course: cmu-agents-f26
    lecture: "09"
    timestamps: ["48:00", "50:07"]
  - course: cs224r
    lecture: "04"
    timestamps: ["09:05", "22:00", "30:25"]
  - course: cs224r
    lecture: "07"
    timestamps: ["33:07", "41:46", "1:02:56"]
  - course: cs224r
    lecture: "T1"
    timestamps: ["04:10", "14:52", "15:06"]
  - course: cs234
    lecture: "06"
    timestamps: ["19:14", "19:27"]
  - course: cs312
    lecture: "19"
    timestamps: []
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Advantage Function

A measure of how much better taking action a is compared to the policy's average at state s: A^pi(s, a) = Q^pi(s, a) - V^pi(s). Used as the weight in the policy gradient instead of raw returns, it reduces variance because V^pi(s) acts as a state-dependent baseline. Positive advantage means the action is better than average; negative means worse.

## Key Points from Sources

- **cme295 Lecture 04**
- **cmu-agents-f26 Lecture 09**
- **cs224r Lecture 04**
- **cs224r Lecture 07**
- **cs224r Lecture T1**
- **cs234 Lecture 06**
- **cs312 Lecture 19**
- **cs4756 Lecture 09**

## Related Concepts

- [[Reward Baseline]] (uses) — Subtracting a baseline reduces gradient variance
- [[PPO]] (component of) — PPO maximizes advantages instead of raw rewards
- [[Group Relative Policy Optimization]] (part of) — GRPO estimates advantages from peer rollouts for one task.
- [[Baseline Subtraction]] (related to) — Q minus the V baseline
- [[Actor-Critic]] (component of) — Weights the actor's gradient
- [[Advantage-Weighted Regression]] (prerequisite for) — Provides the weights
- [[Q-Function]] (uses) — Defined as Q minus V
- [[Performance Difference Lemma]] (prerequisite for) — The lemma expresses policy improvement in terms of advantages
- [[Generalized Advantage Estimation]] (related to) — Mixes horizons to estimate it
- [[Baseline Subtraction]] (enabled by) — Advantage is the baselined return
- [[Q-Function]] (related to) — Advantage is Q^pi minus V^pi
- [[Value Function]] (related to) — V^pi serves as the baseline subtracted from Q^pi to form the advantage
- [[Actor-Critic]] (related to) — Actor-critic policy gradient weights log-probs by the advantage estimate
