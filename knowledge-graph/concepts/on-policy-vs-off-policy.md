---
aliases: ["on-policy", "off-policy", "replay buffer", "data reuse", "on-policy vs off-policy", "algorithm comparison", "RL summary"]
tags: [training, rl, fundamentals, sample-efficiency, taxonomy, model-free, decision-making]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["01:11:09", "01:24:16", "01:24:35"]
  - course: cs336
    lecture: "16"
    timestamps: ["15:00"]
  - course: cs4756
    lecture: "10"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# On-Policy vs Off-Policy

On-policy algorithms (e.g., PPO, REINFORCE) must collect new data under the current policy after each update — data from old policies is discarded. Off-policy algorithms (e.g., Q-Learning, DDPG, SAC) store transitions in a replay buffer and can reuse data from arbitrary past policies, making them more sample-efficient. The trade-off: off-policy methods can suffer from distribution shift between the data-collecting policy and the current policy, requiring importance weighting or careful design. DDPG and SAC sidestep this by learning Q-functions that don't require on-policy data.

## Key Points from Sources

- **cme295 Lecture 03**
- **cs336 Lecture 16**
- **cs4756 Lecture 10**
- **cs4756 Lecture 20**

## Related Concepts

- [[On-Policy Distillation]] (enables) — Motivates combining on-policy samples with dense supervision
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[DDPG]] (example of) — DDPG is off-policy; exploration policy π_e collects data stored in replay buffer
- [[Soft Actor-Critic]] (example of) — SAC is off-policy with a replay buffer; actor samples fresh actions for targets
- [[Policy Gradients]] (part of) — REINFORCE is the on-policy entry in the taxonomy
- [[Deep Q-Network]] (part of) — Q-learning is an off-policy deterministic entry
- [[Actor-Critic]] (part of) — Actor-critic and SAC are stochastic-policy entries
