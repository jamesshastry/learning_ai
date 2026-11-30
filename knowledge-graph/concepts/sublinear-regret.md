---
aliases: []
tags: [bandits, theory]
type: concept
first_seen: cs234/11
sources:
  - course: cs234
    lecture: "11"
    timestamps: ["25:26", "26:00", "33:19"]
---
# Sublinear Regret

Regret that grows more slowly than linearly in the number of decisions. Constant regret means finitely many mistakes, linear regret means mistakes forever, and sublinear is the realistic target. Greedy and fixed-epsilon methods are linear, while UCB achieves logarithmic regret.

## Key Points from Sources

- **cs234 Lecture 11**

## Related Concepts

- [[Upper Confidence Bound]] (enables) — First algorithm shown with provable sublinear regret
- [[Lai-Robbins Lower Bound]] (related to) — Logarithmic lower bound shows sublinear is possible
