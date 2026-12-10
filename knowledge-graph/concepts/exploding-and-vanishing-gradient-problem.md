---
aliases: ["Vanishing Exploding Gradient", "Vanishing and Exploding Gradients", "vanishing gradients", "exploding gradients", "vanishing gradient", "exploding gradient", "gradient pathology", "RNN training instability"]
tags: [deep-learning, training, rnn, stability, gradient-flow, optimization, gradient, model-based-rl, backpropagation, recurrent-neural-network, training-stability]
type: concept
first_seen: cs221/04
sources:
  - course: cs221
    lecture: "04"
    timestamps: ["51:57", "52:46", "53:04", "53:24", "54:04"]
  - course: cs312
    lecture: "12"
    timestamps: ["14:15", "15:57"]
  - course: cs312
    lecture: "13"
    timestamps: ["02:26", "12:29", "26:11"]
  - course: cs4756
    lecture: "12"
    timestamps: []
  - course: scientific-computing
    lecture: "110"
    timestamps: ["12:50", "13:12", "14:14"]
---
# Exploding and Vanishing Gradient Problem

In an RNN the end-to-end Jacobian is a product of per-step Jacobians, bounded by $(\gamma\sigma_{\max}(W_h))^{t-k}$. If the top eigenvalues line up and exceed 1 the gradient explodes; below 1 it vanishes. Only a narrow slice is stable. It is worse than in depth because every step uses the same weights, so the same sensitive directions are multiplied again and again.

## Key Points from Sources

- **cs221 Lecture 04**
- **cs312 Lecture 12**
- **cs312 Lecture 13**
- **cs4756 Lecture 12**
- **scientific-computing Lecture 110**

## Related Concepts

- [[Residual Connection]] (contrasts with) — Residuals mitigate vanishing gradients
- [[Layer Normalization]] (contrasts with) — Normalization keeps magnitudes away from 0 and infinity
- [[Xavier Initialization]] (contrasts with) — Proper initialization avoids bad scale at the start
- [[Gradient Clipping]] (related to) — Clipping handles only the exploding half
- [[Recurrent Neural Network]] (part of) — Main failure mode of RNN training
- [[Time Residual Recurrence]] (related to) — Time residuals blow up early-step gradients
- [[Gradient Decay Over Context Distance]] (related to) — Time version of the same problem
- [[Backpropagation Through Dynamics]] (related to) — Core failure mode of analytic policy gradients over long horizons
- [[Hierarchical Multiscale Time Stepper]] (enabled by) — the hierarchy trains each network with p as small as 2, avoiding deep recursion
