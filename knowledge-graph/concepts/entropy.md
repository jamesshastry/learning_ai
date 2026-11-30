---
aliases: ["Shannon Entropy", "Shannon entropy", "policy entropy", "differential entropy", "entropy of a random variable", "entropy approximation"]
tags: [information-theory, compression, exploration, entropy]
type: concept
first_seen: cs312/17
sources:
  - course: cs312
    lecture: "17"
    timestamps: []
  - course: cs4756
    lecture: "10"
    timestamps: []
  - course: scientific-computing
    lecture: "92"
    timestamps: ["00:56", "01:57"]
---
# Entropy

The average amount of information (uncertainty) conveyed by a random variable: H(x) = E_{x~p}[-log p(x)]. Measures "how random" a distribution is. For a Bernoulli distribution, entropy is maximized at p=0.5 (maximum uncertainty). For a Gaussian N(μ, σ²), entropy is H(x) = ½ log(2πeσ²) — monotonically increasing in σ. In RL, policy entropy H(π(·|s)) is used as a proxy for exploration: high entropy means the policy spreads probability mass across many actions rather than collapsing to a single mode.

## Key Points from Sources

- **cs312 Lecture 17**
- **cs4756 Lecture 10**
- **scientific-computing Lecture 92**

## Related Concepts

- [[Shannon Source Coding Theorem]] (part of) — Entropy is the lower bound in the theorem
- [[Cross-Entropy Loss]] (contrasts with) — Cross-entropy is always at least entropy
- [[Entropy-Regularized RL]] (used in) — Policy entropy is added as a bonus reward in the entropy-regularized objective
- [[Soft Actor-Critic]] (used in) — SAC maximizes a weighted combination of reward and policy entropy
- [[Non-Gaussianity]] (related to) — An entropy approximation serves as the objective for maximizing non-Gaussianity.
- [[FastICA]] (prerequisite for) — The entropy approximation is the objective the FastICA iteration maximizes.
