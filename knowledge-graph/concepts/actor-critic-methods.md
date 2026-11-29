---
aliases: ["Actor-Critic", "Actor-Critic Method", "A2C", "Advantage Actor-Critic", "off-policy actor-critic", "Soft Actor-Critic", "SAC"]
tags: [algorithm, reinforcement-learning, actor-critic, policy-gradient, algorithms, model-free, decision-making]
type: concept
first_seen: cs4756/06
sources:
  - course: cs4756
    lecture: "06"
    timestamps: []
  - course: cs4756
    lecture: "09"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# Actor-Critic Methods

A family combining a policy-gradient actor with a learned value critic. The off-policy actor-critic fits Q̂^π_φ to targets y = R + γ Q̂^π_φ(s', a') with a' ~ π_θ, then updates the actor using the score function weighted by the critic. Soft Actor-Critic (SAC) adds an entropy bonus proportional to H(π(·|s_t)), changing the objective to argmax_π E[Σ γ^t (R + αH(π(·|s_t)))] with trade-off coefficient α > 0, which encourages exploration (soft V and Q functions add the entropy term). SAC is off-policy with a stochastic policy.

## Key Points from Sources

- **cs4756 Lecture 06**
- **cs4756 Lecture 09**
- **cs4756 Lecture 20**

## Related Concepts

- [[RL Algorithm Anatomy]] (part of) — Actor-critic fits V or Q (estimate return) and uses it for gradient-based improvement
- [[Policy Gradients]] (related to) — Actor-critic augments policy gradients with a learned value function as the critic
- [[Q-Value Function]] (related to) — The critic fits Q^pi for the current policy, which the actor uses to improve
- [[REINFORCE]] (contrasts with) — REINFORCE uses MC returns (unbiased, high variance); actor-critic uses critic (biased, low variance)
- [[Advantage Function]] (related to) — The actor is updated using the advantage estimate from the critic
- [[Bootstrapped Estimation]] (related to) — Actor-critic commonly uses bootstrapped TD targets to fit the critic
- [[Policy Gradient]] (composes) — The actor is trained with a policy-gradient update
- [[Value and Q Functions]] (composes) — The critic estimates value or Q functions to guide the actor
- [[RL Algorithm Taxonomy]] (part of) — Actor-critic and SAC are stochastic-policy entries in the taxonomy
