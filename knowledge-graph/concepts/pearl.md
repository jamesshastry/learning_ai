---
aliases: ["Probabilistic Embeddings for Actor-critic RL", "Efficient Off-Policy Meta-Reinforcement Learning via Probabilistic Context Variables", "probabilistic meta-RL"]
tags: [meta-learning, off-policy, meta-rl, context-based, probabilistic]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["49:01", "50:50", "01:03:13"]
  - course: cs4756
    lecture: "22"
    timestamps: []
---
# PEARL

A context-based meta-RL algorithm (Rakelly and Zhou et al., ICML 2019) that infers a latent task variable z from context c (past transitions) via an inference network q_φ(z|c). Policy π_θ(a|s,z) and Q-function Q_θ(s,a,z) are conditioned on z. z is regularized toward N(0,I) via KL divergence. At meta-test time, z is iteratively refined by collecting rollouts and accumulating context:
  for k=1..K: sample z~q_φ(z|c^T), roll out π_θ(a|s,z), accumulate c^T.
This online inference loop improves z estimates as more experience is gathered.

## Key Points from Sources

- **cs224r Lecture 13**
- **cs4756 Lecture 22**

## Related Concepts

- [[Soft Actor-Critic]] (uses) — Off-policy base optimizer
- [[Deep Sets]] (uses) — Context encoder
- [[Posterior Sampling]] (uses) — Exploration through sampling z
- [[In-Context Learning]] (part of) — PEARL is the canonical context-based probabilistic approach to meta-RL.
- [[MAML]] (contrasts with) — MAML adapts via gradient steps; PEARL adapts via latent context inference (no gradient needed at test time).
- [[One-Shot Imitation Learning]] (related to) — Both are context-based; one-shot imitation uses demonstration trajectories as context, PEARL uses reward transitions.
