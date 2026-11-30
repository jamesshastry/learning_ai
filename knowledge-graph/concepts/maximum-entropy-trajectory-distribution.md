---
aliases: ["Exponential Family Trajectory Distribution"]
tags: [probability, imitation-learning, derivation]
type: concept
first_seen: cs234/08
sources:
  - course: cs234
    lecture: "08"
    timestamps: ["25:52", "27:21", "30:53"]
---
# Maximum Entropy Trajectory Distribution

Solving the constrained entropy maximization with Lagrange multipliers gives $P(\tau|\phi)=\frac{1}{Z(\phi)}e^{R_\phi(\tau)}$, with $Z$ a normalizer. Higher-reward trajectories get exponentially more probability. Maximizing entropy is then equivalent to maximizing likelihood of the expert data, a result going back to Jaynes (1957).

## Key Points from Sources

- **cs234 Lecture 08**

## Related Concepts

- [[Principle of Maximum Entropy]] (part of) — consequence of the principle
