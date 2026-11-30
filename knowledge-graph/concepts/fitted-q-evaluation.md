---
aliases: ["FQE"]
tags: [offline-rl, policy-evaluation, function-approximation]
type: concept
first_seen: cs234/10
sources:
  - course: cs234
    lecture: "10"
    timestamps: ["31:46", "33:53"]
---
# Fitted Q Evaluation

Model-free batch policy evaluation: regress a function approximator $Q_\theta(s,a)$ onto the target $r+\gamma Q_\theta(s',\pi(s'))$ using logged tuples. It is DQN without the max, since the policy is fixed, and is closely related to fitted Q iteration. It still relies on the Markov assumption and realizability.

## Key Points from Sources

- **cs234 Lecture 10**

## Related Concepts

- [[Fitted Q-Value Iteration]] (related to) — Control version of the same regression
- [[Deep Q-Network]] (contrasts with) — Fixed policy and no max over actions
