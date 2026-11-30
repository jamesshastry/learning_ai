---
aliases: ["on-policy", "off-policy", "on-policy versus off-policy", "replay buffer", "data reuse", "on-policy vs off-policy", "algorithm comparison", "RL summary", "Off-Policy vs On-Policy RL", "RL Algorithm Taxonomy"]
tags: [training, rl, reinforcement-learning, off-policy, fundamentals, sample-efficiency, taxonomy, model-free, decision-making]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["01:11:09", "01:24:16", "01:24:35"]
  - course: cs221
    lecture: "08"
    timestamps: ["01:12:16", "01:12:31", "01:16:34"]
  - course: cs221
    lecture: "09"
    timestamps: ["09:11", "10:36"]
  - course: cs224r
    lecture: "03"
    timestamps: ["55:21", "55:53", "56:07"]
  - course: cs224r
    lecture: "05"
    timestamps: ["46:49", "1:07:19"]
  - course: cs224r
    lecture: "06"
    timestamps: ["29:06", "37:07"]
  - course: cs234
    lecture: "04"
    timestamps: ["37:49", "46:49"]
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
- **cs221 Lecture 08**
- **cs221 Lecture 09**
- **cs224r Lecture 03**
- **cs224r Lecture 05**
- **cs224r Lecture 06**
- **cs234 Lecture 04**
- **cs336 Lecture 16**
- **cs4756 Lecture 10**
- **cs4756 Lecture 20**

## Related Concepts

- [[On-Policy Distillation]] (enables) — Motivates combining on-policy samples with dense supervision
- [[Q-Learning]] (related to) — Canonical off-policy method here
- [[REINFORCE]] (related to) — REINFORCE is strictly on-policy
- [[Importance Sampling Ratio]] (uses) — Makes reuse of old samples possible
- [[Policy Gradients]] (contrasts with) — Vanilla policy gradient is strictly on-policy
- [[Off-Policy Actor-Critic]] (related to) — The topic of the lecture
- [[Replay Buffer]] (uses) — Off-policy learning draws on stored experience
- [[Behavior Policy]] (related to) — Off-policy separates behavior from target policy
- [[Deadly Triad]] (part of) — Off-policy learning is one of the three triad ingredients
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[DDPG]] (example of) — DDPG is off-policy; exploration policy π_e collects data stored in replay buffer
- [[Soft Actor-Critic]] (example of) — SAC is off-policy with a replay buffer; actor samples fresh actions for targets
- [[Policy Gradients]] (part of) — REINFORCE is the on-policy entry in the taxonomy
- [[Q-Learning]] (part of) — Q-learning is an off-policy deterministic entry
- [[Actor-Critic]] (part of) — Actor-critic and SAC are stochastic-policy entries
