---
aliases: ["feature matching", "mu(pi)"]
tags: [inverse-rl, theory, imitation-learning, irl, linear-model, feature-expectation]
type: concept
first_seen: cs234/07
sources:
  - course: cs234
    lecture: "07"
    timestamps: ["01:11:23", "01:15:56", "01:16:51"]
  - course: cs234
    lecture: "08"
    timestamps: ["10:16", "11:16"]
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Feature Expectation Matching

With rewards linear in features, R(s) = w^T x(s), the value of a policy is w^T mu(pi), where mu(pi) is the discounted expected feature vector. If a policy's feature expectations are within epsilon (in L1) of the expert's, its value is within epsilon of the expert's for any w with infinity-norm at most 1, by Holder's inequality.

## Key Points from Sources

- **cs234 Lecture 07**
- **cs234 Lecture 08**
- **cs4756 Lecture 13**

## Related Concepts

- [[Inverse Reinforcement Learning]] (component of) — Reduces reward and policy learning to matching features
- [[Reward Ambiguity]] (contrasts with) — Does not remove the ambiguity
- [[Maximum Entropy Inverse Reinforcement Learning]] (prerequisite for) — becomes the constraint set
- [[Linear Reward Function IRL]] (part of) — Feature expectations are the sufficient statistics for linear IRL
- [[Max Margin IRL]] (prerequisite for) — Max margin IRL maximizes margin between w^T mu(pi*) and w^T mu(pi)
