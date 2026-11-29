---
aliases: ["SAC"]
tags: [off-policy, actor-critic, entropy, stochastic-policy, continuous-actions]
type: concept
first_seen: cs4756/10
sources:
  - course: cs4756
    lecture: "10"
    timestamps: []
---
# Soft Actor-Critic

An off-policy actor-critic algorithm that combines entropy-regularized RL with the reparameterization trick for stable, sample-efficient continuous control. Key components: (1) stochastic actor using tanh-squashed Gaussian with state-dependent std: ã(s,ξ) = tanh(μ_θ(s) + σ_θ(s) ⊙ ξ), ξ~N(0,I); (2) critic targets that include the entropy penalty: y_i = R + γ(min_j Q_φ_targ,j(s',ã') − α log π(ã'|s')); (3) actor updated by reparameterized gradient through the critic; (4) two critic networks with polyak-averaged targets to mitigate overestimation. Consistently outperforms DDPG, TD3, and PPO on MuJoCo continuous control benchmarks. Widely used in robot learning due to sample efficiency and generalization.

## Key Points from Sources

- **cs4756 Lecture 10**

## Related Concepts

- [[DDPG]] (improves on) — SAC replaces deterministic policy and noise exploration with entropy maximization
- [[Entropy-Regularized RL]] (implements) — SAC is the practical deep RL implementation of the MaxEnt RL framework
- [[Reparameterization Trick]] (uses) — SAC uses reparameterization to get low-variance policy gradients through the critic
- [[Target Network]] (uses) — SAC maintains two polyak-averaged target critics to stabilize training
- [[Double Q-Learning]] (uses) — SAC uses two critics and takes the minimum (clipped double-Q) to reduce overestimation
