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
    timestamps: []
  - course: cs312
    lecture: "13"
    timestamps: []
  - course: cs4756
    lecture: "12"
    timestamps: []
  - course: scientific-computing
    lecture: "110"
    timestamps: ["12:50", "13:12", "14:14"]
---
# Exploding and Vanishing Gradient Problem

When a recurrent time stepper is trained on an MSE objective summed over n recordings and p future steps, the network is applied p times, so backpropagated gradients vanish or explode depending on the system's eigenvalues. Long horizons force large p (100 or 1000), making the pathology unavoidable for single-scale networks.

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
- [[Gradient Clipping]] (related to) — Clipping controls only the exploding half
- [[Recurrent Neural Network]] (part of) — Failure mode of RNN training
- [[Time Residual Recurrence]] (related to) — Time residuals explode earlier-step gradients
- [[Gradient Decay Over Context Distance]] (related to) — Temporal version of the same problem
- [[Backpropagation Through Dynamics]] (related to) — Core failure mode of analytic policy gradients over long horizons
- [[Hierarchical Multiscale Time Stepper]] (enabled by) — the hierarchy trains each network with p as small as 2, avoiding deep recursion
