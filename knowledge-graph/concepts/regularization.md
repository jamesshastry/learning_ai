---
aliases: ["L2 Regularization", "Weight Decay", "Ridge Regression"]
tags: [training, optimization]
type: concept
first_seen: cs4756/04
sources:
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# Regularization

An additive penalty R(W) on model parameters that prevents overfitting by constraining weight magnitudes. Total loss: L(W) = (1/N) sum_i L_i + lambda*R(W). Lambda controls strength: small lambda allows complex boundaries; large lambda forces smoother, simpler boundaries. L2 regularization uses R(W) = sum_{k,l} W_{k,l}^2. For neural networks, use a large architecture with strong regularization rather than shrinking the network.

## Key Points from Sources

- **cs4756 Lecture 04**

## Related Concepts

- [[Overfitting]] (contrasts with) — Regularization is the primary tool for preventing overfitting
- [[Binary Cross-Entropy]] (related to) — Regularization is added to the data loss to form the total training objective
