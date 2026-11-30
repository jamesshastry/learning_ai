---
aliases: ["GRPO", "Group Relative Policy Optimization"]
tags: [rl, reasoning, reinforcement-learning, rlvr, optimization, agents, online-rl, policy-gradients, algorithm, RL, training, policy-optimization, weight-optimization, post-training, algorithms, credit-assignment]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["01:21:07", "01:21:32"]
  - course: cme295
    lecture: "04"
    timestamps: ["01:07:37", "01:10:01", "01:19:48"]
  - course: cmu-agents-f26
    lecture: "09"
    timestamps: ["01:05:00", "01:10:01"]
  - course: cs224r
    lecture: "10"
    timestamps: ["01:03:18", "01:08:13"]
  - course: cs294-agentic-f25
    lecture: "03"
    timestamps: ["01:02:43"]
  - course: cs329a
    lecture: "06"
    timestamps: ["44:36", "45:10", "46:08"]
  - course: cs329z
    lecture: "09"
    timestamps: ["59:30", "1:02:54", "1:03:53", "1:05:05", "1:07:35"]
  - course: cs336
    lecture: "16"
    timestamps: ["15:00"]
  - course: agentic-ai-summit-2026
    lecture: "154"
    timestamps: ["02:20"]
  - course: agentic-ai-summit-2026
    lecture: "62"
    timestamps: ["15:00", "16:41"]
---
# Group Relative Policy Optimization

Policy optimization that samples G completions per prompt and uses the group-standardized reward A_i = (r_i - mean(r)) / std(r) as a completion-level advantage, removing the value function. It keeps PPO-style ratio clipping and puts the KL penalty to pi_ref directly in the objective. With verifiable rewards it needs no reward model either. Its 1/|o_i| normalization causes length inflation, and it lacks token-level credit assignment.

## Key Points from Sources

- **cme295 Lecture 03**
- **cme295 Lecture 04**
- **cmu-agents-f26 Lecture 09**
- **cs224r Lecture 10**
- **cs294-agentic-f25 Lecture 03**
- **cs329a Lecture 06**
- **cs329z Lecture 09**
- **cs336 Lecture 16**
- **agentic-ai-summit-2026 Lecture 154**
- **agentic-ai-summit-2026 Lecture 62**

## Related Concepts

- [[Reinforcement Learning with Verifiable Rewards]] (component of) — Optimizer used with verifiable rewards
- [[PPO]] (contrasts with) — No value model; completion-level instead of token-level advantage
- [[Reinforcement Learning with Verifiable Rewards]] (enables) — Standard optimizer for reasoning with verifiable rewards
- [[DAPO]] (related to) — DAPO fixes GRPO's normalization and clipping
- [[Advantage Function]] (related to) — Group statistics provide the baseline for each rollout's advantage.
- [[PPO]] (related to) — GRPO is PPO without the learned value function
- [[Reinforcement Learning with Verifiable Rewards]] (part of) — Optimizer used within verifiable-reward RL
- [[PPO]] (variant of) — GRPO extends PPO concepts with group-relative normalization
- [[Entropy Collapse]] (addresses) — DAPO variant specifically combats entropy collapse
- [[Advantage Function]] (uses) — Advantage is the group-normalized reward
- [[DAPO]] (prerequisite for) — DAPO modifies and stabilizes GRPO at scale
- [[KL Divergence]] (uses) — KL term keeps the policy near the reference model
- [[Reinforcement Learning with Verifiable Rewards]] (uses) — Rewards such as unit-test pass rate
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
