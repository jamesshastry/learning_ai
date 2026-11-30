---
aliases: ["stop-gradient target", "stopgrad target"]
tags: [reinforcement-learning, optimization]
type: concept
first_seen: cs224r/T1
sources:
  - course: cs224r
    lecture: "T1"
    timestamps: ["33:57", "36:39", "36:52"]
---
# Semi-Gradient Update

Applies a stop-gradient to the bootstrapped term of the target, so gradients flow only through the left-hand $Q_\theta(s,a)$. This keeps the regression target fixed within an update and avoids the instability of a learned network on both sides of the MSE.

## Key Points from Sources

- **cs224r Lecture T1**

## Related Concepts

- [[Target Network]] (prerequisite for) — The target network adds a delayed set of weights on top of the stop-gradient
