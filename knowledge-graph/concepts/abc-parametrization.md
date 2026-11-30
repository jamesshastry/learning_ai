---
aliases: ["abc-parametrization"]
tags: [mup, scaling, parametrization]
type: concept
first_seen: cs312/06
sources:
  - course: cs312
    lecture: "06"
    timestamps: ["14:41", "15:14", "15:49"]
---
# ABC Parametrization

Per-layer parametrization with a multiplier $n^{-a_l}$, an initialization $W_l\sim\mathcal N(0,n^{-2b_l})$ and a learning rate $\propto n^{-c_l}$. The lecture derives linear inequalities on (a,b,c) plus alignment exponents that guarantee stability and nontriviality as width goes to infinity.

## Key Points from Sources

- **cs312 Lecture 06**

## Related Concepts

- [[Activation Stability]] (uses) — Gives a+b conditions at init
- [[Weight-Activation Alignment]] (uses) — Alignment exponents appear in the training-time constraints
- [[Leading-Order Scaling Analysis]] (uses) — The derivation method
