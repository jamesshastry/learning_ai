---
aliases: ["Actor-Critic Methods", "actor critic methods", "actor-critic algorithm", "actor-critic methods", "Actor-Critic", "Actor-Critic Method", "A2C", "Advantage Actor-Critic", "off-policy actor-critic", "Soft Actor-Critic", "SAC"]
tags: [reinforcement-learning, policy-gradient, value-based, policy-gradients, value-function-approximation, value-function, algorithm, actor-critic, algorithms, model-free, decision-making]
type: concept
first_seen: cs221/09
sources:
  - course: cs221
    lecture: "09"
    timestamps: ["1:11:33", "1:12:01"]
  - course: cs224r
    lecture: "03"
    timestamps: ["41:28", "1:02:26"]
  - course: cs224r
    lecture: "04"
    timestamps: ["00:36", "26:09", "01:01:53"]
  - course: cs234
    lecture: "06"
    timestamps: ["16:28", "17:05", "18:12"]
  - course: cs234
    lecture: "07"
    timestamps: ["43:01", "43:20"]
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
# Actor-Critic

A family combining a policy-gradient actor with a learned value critic. The off-policy actor-critic fits Q̂^π_φ to targets y = R + γ Q̂^π_φ(s', a') with a' ~ π_θ, then updates the actor using the score function weighted by the critic. Soft Actor-Critic (SAC) adds an entropy bonus proportional to H(π(·|s_t)), changing the objective to argmax_π E[Σ γ^t (R + αH(π(·|s_t)))] with trade-off coefficient α > 0, which encourages exploration (soft V and Q functions add the entropy term). SAC is off-policy with a stochastic policy.

## Key Points from Sources

- **cs221 Lecture 09**
- **cs224r Lecture 03**
- **cs224r Lecture 04**
- **cs234 Lecture 06**
- **cs234 Lecture 07**
- **cs4756 Lecture 06**
- **cs4756 Lecture 09**
- **cs4756 Lecture 20**

## Related Concepts

- [[Bootstrapping in RL]] (uses) — bootstrapped critic
- [[Policy Gradients]] (related to) — extension with a value estimate
- [[Policy Gradients]] (uses) — Builds on the policy gradient estimator
- [[Policy Gradients]] (contrasts with) — Policy gradients use observed returns directly; actor-critic uses a learned estimate
- [[Advantage Function]] (uses) — The critic's output is turned into the advantage that weights log-likelihoods
- [[PPO]] (prerequisite for) — Actor-critic is the basis for PPO
- [[Policy Gradients]] (part of) — Plugs a critic into the policy gradient
- [[Bootstrapped Value Targets]] (uses) — Critic reduces variance by bootstrapping
- [[Generalized Advantage Estimation]] (uses) — The critic supplies V for the advantage
- [[RL Algorithm Anatomy]] (part of) — Actor-critic fits V or Q (estimate return) and uses it for gradient-based improvement
- [[Q-Function]] (related to) — The critic fits Q^pi for the current policy, which the actor uses to improve
- [[REINFORCE]] (contrasts with) — REINFORCE uses MC returns (unbiased, high variance); actor-critic uses critic (biased, low variance)
- [[Advantage Function]] (related to) — The actor is updated using the advantage estimate from the critic
- [[Bootstrapped Estimation]] (related to) — Actor-critic commonly uses bootstrapped TD targets to fit the critic
- [[Policy Gradients]] (composes) — The actor is trained with a policy-gradient update
- [[Value Function]] (composes) — The critic estimates value or Q functions to guide the actor
- [[On-Policy vs Off-Policy]] (part of) — Actor-critic and SAC are stochastic-policy entries in the taxonomy
