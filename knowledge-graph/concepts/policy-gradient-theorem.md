---
aliases: ["policy gradient", "vanilla policy gradient", "REINFORCE-style gradient", "Direct Policy Gradients", "REINFORCE", "direct policy differentiation", "policy gradient theorem", "log-derivative trick", "reward-to-go", "Policy Learning", "Policy Network"]
tags: [reinforcement-learning, optimization, algorithm, policy-gradients, rl-theory, gradient-estimation, model-free, on-policy, decision-making]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["14:57", "20:03", "24:31"]
  - course: cs4756
    lecture: "06"
    timestamps: []
  - course: cs4756
    lecture: "08"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
  - course: mit-6s191
    lecture: "05"
    timestamps: ["34:57", "47:13"]
---
# Policy Gradient Theorem

A family of on-policy RL methods that directly optimize J(θ) = E_{τ~p_θ}[R(τ)] over policy parameters θ. The policy gradient theorem, derived via the log-derivative trick ∇log p_θ(τ) = ∇p_θ(τ)/p_θ(τ), yields ∇J(θ) = E[∇log p_θ(τ) R(τ)]. REINFORCE estimates this from sampled rollouts. Two variance-reduction techniques: causality (reward-to-go), which replaces the full-episode return with the sum of rewards from time t onward since actions cannot affect past rewards; and baselines b_t (constant w.r.t. the action), which reduce variance without introducing bias.

## Key Points from Sources

- **cme295 Lecture 04**
- **cs4756 Lecture 06**
- **cs4756 Lecture 08**
- **cs4756 Lecture 20**
- **mit-6s191 Lecture 05**

## Related Concepts

- [[Log-Derivative Trick]] (uses) — The trick turns the gradient of an integral into an expectation under the policy
- [[Reward Baseline]] (related to) — Without a baseline the vanilla estimator has high variance
- [[RL Algorithm Anatomy]] (part of) — Policy gradients estimate return via MC rollout and improve policy via gradient ascent
- [[Q-Value Function]] (related to) — Actor-critic methods augment policy gradients with a fitted Q or V as a baseline
- [[REINFORCE]] (instantiated by) — REINFORCE is the Monte Carlo algorithm that implements this theorem
- [[Value and Q Functions]] (related to) — Baselines and advantage estimates draw on value/Q functions
- [[Actor-Critic]] (composes) — Actor-critic methods combine a policy gradient actor with a learned critic
- [[RL Algorithm Taxonomy]] (part of) — REINFORCE is the on-policy stochastic-policy entry in the algorithm taxonomy
- [[Q-Function]] (alternative to) — Policy gradients learn policies directly, bypassing Q-function estimation.
