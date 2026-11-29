---
aliases: ["maximum entropy RL", "MaxEnt RL", "entropy bonus"]
tags: [exploration, soft-rl, entropy]
type: concept
first_seen: cs4756/10
sources:
  - course: cs4756
    lecture: "10"
    timestamps: []
---
# Entropy-Regularized RL

A framework that augments the standard RL objective with an entropy bonus at each time step: π*(s) = argmax_π E[Σ_t γ^t (R(s_t,a_t) + α H(π(·|s_t)))], where α > 0 is the temperature coefficient. The entropy term H(π(·|s)) = E[-log π(a|s)] encourages the policy to remain stochastic and explore broadly. The modified value functions satisfy: V^π(s) = E_π[Q^π(s,a)] + α H(π(·|s)), and the Bellman equation becomes Q^π(s,a) = E_π[R(s,a) + γ V^π(s')], where V^π already encodes the entropy.

## Key Points from Sources

- **cs4756 Lecture 10**

## Related Concepts

- [[Entropy]] (uses) — Policy entropy H(π(·|s)) is the exploration measure added as bonus reward
- [[Soft Actor-Critic]] (implemented by) — SAC is the canonical deep RL algorithm implementing entropy-regularized RL
