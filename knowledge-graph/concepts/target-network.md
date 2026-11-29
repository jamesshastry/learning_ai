---
aliases: ["Frozen Target", "Target Q-Network", "target value network", "target Q-network", "polyak averaging", "Polyak averaging", "soft target update"]
tags: [reinforcement-learning, deep-learning, training, q-learning, stability, off-policy, technique, model-free]
type: concept
first_seen: cs4756/07
sources:
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: cs4756
    lecture: "10"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# Target Network

A stabilization technique for bootstrapped value learning. A separate target network Q_{φ_targ} computes the regression targets while the main network Q_φ is trained, preventing the moving-target instability of using a single network. The target network is updated slowly via Polyak averaging: φ_targ ← ρ φ_targ + (1−ρ) φ, where ρ is a hyperparameter between 0 and 1 (usually close to 1). Used by Q-learning and DDPG.

## Key Points from Sources

- **cs4756 Lecture 07**
- **cs4756 Lecture 10**
- **cs4756 Lecture 20**

## Related Concepts

- [[Fitted Q-Value Iteration]] (used in) — FQI treats y_i as constant, which is the target network concept
- [[DQN]] (used in) — DQN introduced the periodic-sync target network as a key stabilization trick
- [[Double Q-Learning]] (used with) — Target network provides the evaluation network in modern Double Q-learning
- [[DDPG]] (used in) — DDPG maintains target actor and target critic, both updated by polyak averaging
- [[Soft Actor-Critic]] (used in) — SAC maintains a target critic (two in the multi-critic version) for stable targets
- [[Deep Q-Network]] (related to) — Target networks stabilize Q-learning's bootstrap targets
- [[DDPG]] (part of) — DDPG maintains Polyak-averaged target networks for both actor and critic
