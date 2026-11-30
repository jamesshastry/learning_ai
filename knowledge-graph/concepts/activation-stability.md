---
aliases: []
tags: [initialization, mup, stability]
type: concept
first_seen: cs312/06
sources:
  - course: cs312
    lecture: "06"
    timestamps: ["06:38", "16:41", "20:56"]
---
# Activation Stability

The requirement that activations keep constant RMS scale ($\Theta(1)$) as width grows, with logits $O(1)$. At init it gives $a_1+b_1=0$ and $a_l+b_l=\tfrac12$ for hidden layers, derived by induction using the $\sqrt n$ growth of a Gaussian matrix-vector product.

## Key Points from Sources

- **cs312 Lecture 06**

## Related Concepts

- [[Weight Initialization]] (related to) — Kaiming and Glorot init satisfy it
- [[Maximal Update Parametrization]] (component of) — Half of the stable-and-nontrivial goal
