---
aliases: ["policy gradient", "vanilla policy gradient", "REINFORCE-style gradient", "Policy-Based Methods", "policy gradient methods", "Direct Policy Gradients", "REINFORCE", "policy gradient theorem", "log-derivative trick", "reward-to-go", "Policy Learning", "Policy Network", "Vanilla Policy Gradient Algorithm"]
tags: [reinforcement-learning, optimization, policy-based, policy-gradients, rl, algorithm, model-free, on-policy, decision-making]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["14:57", "20:03", "24:31"]
  - course: cs221
    lecture: "09"
    timestamps: ["34:30", "44:05"]
  - course: cs224r
    lecture: "03"
    timestamps: ["16:55", "21:30", "26:35"]
  - course: cs224r
    lecture: "09"
    timestamps: ["16:06", "27:08"]
  - course: cs234
    lecture: "05"
    timestamps: ["23:42", "29:03", "58:25"]
  - course: cs234
    lecture: "06"
    timestamps: ["12:38", "13:20"]
  - course: cs312
    lecture: "19"
    timestamps: []
  - course: cs4756
    lecture: "06"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
  - course: mit-6s191
    lecture: "05"
    timestamps: ["34:57", "47:13"]
---
# Policy Gradients

A family of on-policy RL methods that directly optimize J(θ) = E_{τ~p_θ}[R(τ)] over policy parameters θ. The policy gradient theorem, derived via the log-derivative trick ∇log p_θ(τ) = ∇p_θ(τ)/p_θ(τ), yields ∇J(θ) = E[∇log p_θ(τ) R(τ)]. REINFORCE estimates this from sampled rollouts. Two variance-reduction techniques: causality (reward-to-go), which replaces the full-episode return with the sum of rewards from time t onward since actions cannot affect past rewards; and baselines b_t (constant w.r.t. the action), which reduce variance without introducing bias.

## Key Points from Sources

- **cme295 Lecture 04**
- **cs221 Lecture 09**
- **cs224r Lecture 03**
- **cs224r Lecture 09**
- **cs234 Lecture 05**
- **cs234 Lecture 06**
- **cs312 Lecture 19**
- **cs4756 Lecture 06**
- **cs4756 Lecture 20**
- **mit-6s191 Lecture 05**

## Related Concepts

- [[Log-Derivative Trick]] (uses) — The trick turns the gradient of an integral into an expectation under the policy
- [[Reward Baseline]] (related to) — Without a baseline the vanilla estimator has high variance
- [[Policy Gradient Theorem]] (uses) — gradient identity behind the method
- [[REINFORCE]] (prerequisite for) — REINFORCE is the simplest instance
- [[Imitation Learning]] (related to) — same loss, weighted by utility
- [[REINFORCE]] (related to) — REINFORCE is the basic algorithm
- [[Imitation Learning]] (contrasts with) — Same grad log pi term, but weighted by reward on own data
- [[RLHF]] (enables) — Optimization step of RLHF
- [[Likelihood Ratio Policy Gradient]] (uses) — The derivation that yields a computable gradient
- [[Policy Search]] (part of) — The gradient-based branch of policy search
- [[Policy Gradient Variance]] (related to) — The estimator is unbiased but noisy
- [[Baseline Subtraction]] (uses) — Advantage is return minus a re-fit baseline
- [[Actor-Critic]] (prerequisite for) — Critic targets replace the Monte Carlo returns
- [[Off-Policy Learning]] (related to) — Sampler may differ from the learner
- [[RL Algorithm Anatomy]] (part of) — Policy gradients estimate return via MC rollout and improve policy via gradient ascent
- [[Q-Function]] (related to) — Actor-critic methods augment policy gradients with a fitted Q or V as a baseline
- [[Value Function]] (related to) — Baselines and advantage estimates draw on value/Q functions
- [[Actor-Critic]] (composes) — Actor-critic methods combine a policy gradient actor with a learned critic
- [[On-Policy vs Off-Policy]] (part of) — REINFORCE is the on-policy stochastic-policy entry in the algorithm taxonomy
- [[Q-Function]] (alternative to) — Policy gradients learn policies directly, bypassing Q-function estimation.
