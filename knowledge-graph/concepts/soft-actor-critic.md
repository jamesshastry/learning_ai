---
aliases: ["SAC"]
tags: [reinforcement-learning, off-policy, sac, algorithm, actor-critic, entropy, stochastic-policy, continuous-actions]
type: concept
first_seen: cs224r/04
sources:
  - course: cs224r
    lecture: "04"
    timestamps: []
  - course: cs224r
    lecture: "05"
    timestamps: ["1:06:51", "1:07:19", "1:07:49"]
  - course: cs224r
    lecture: "16"
    timestamps: ["17:14", "18:26"]
  - course: cs4756
    lecture: "10"
    timestamps: []
---
# Soft Actor-Critic

An off-policy actor-critic algorithm that combines entropy-regularized RL with the reparameterization trick for stable, sample-efficient continuous control. Key components: (1) stochastic actor using tanh-squashed Gaussian with state-dependent std: ã(s,ξ) = tanh(μ_θ(s) + σ_θ(s) ⊙ ξ), ξ~N(0,I); (2) critic targets that include the entropy penalty: y_i = R + γ(min_j Q_φ_targ,j(s',ã') − α log π(ã'|s')); (3) actor updated by reparameterized gradient through the critic; (4) two critic networks with polyak-averaged targets to mitigate overestimation. Consistently outperforms DDPG, TD3, and PPO on MuJoCo continuous control benchmarks. Widely used in robot learning due to sample efficiency and generalization.

## Key Points from Sources

- **cs224r Lecture 04**
- **cs224r Lecture 05**
- **cs224r Lecture 16**
- **cs4756 Lecture 10**

## Related Concepts

- [[Replay Buffer]] (uses) — Trains from a buffer of past data
- [[PPO]] (contrasts with) — Less stable, more data efficient
- [[Reset-Free Reinforcement Learning]] (related to) — Fails without resets unless modified
- [[DDPG]] (improves on) — SAC replaces deterministic policy and noise exploration with entropy maximization
- [[Entropy-Regularized RL]] (implements) — SAC is the practical deep RL implementation of the MaxEnt RL framework
- [[Reparameterization Trick]] (uses) — SAC uses reparameterization to get low-variance policy gradients through the critic
- [[Target Network]] (uses) — SAC maintains two polyak-averaged target critics to stabilize training
- [[Double Q-Learning]] (uses) — SAC uses two critics and takes the minimum (clipped double-Q) to reduce overestimation
