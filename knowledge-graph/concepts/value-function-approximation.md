---
aliases: ["Function Approximation"]
tags: [reinforcement-learning, function-approximation]
type: concept
first_seen: cs221/09
sources:
  - course: cs221
    lecture: "09"
    timestamps: ["18:47", "19:43", "21:19"]
  - course: cs234
    lecture: "04"
    timestamps: ["52:01", "57:25", "01:00:28"]
---
# Value Function Approximation

Replacing the tabular lookup of Q(s,a) with a parameterized function Q_theta(s,a) so RL can handle huge state spaces such as images or sentences. The state-action pair is mapped to features phi(s,a) and then to a linear function or MLP, trained with a loss and gradient descent. Convergence guarantees from the tabular case are generally lost.

## Key Points from Sources

- **cs221 Lecture 09**
- **cs234 Lecture 04**

## Related Concepts

- [[Tabular Reinforcement Learning]] (contrasts with) — replaces the lookup table
- [[Q-Learning]] (enables) — parameterized Q-learning uses a squared loss against the target
- [[Neural Network]] (uses) — an MLP is one hypothesis class
- [[Stochastic Gradient Descent]] (uses) — Fits weights on sampled targets
- [[Deadly Triad]] (prerequisite for) — Function approximation is one triad ingredient
