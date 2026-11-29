---
aliases: ["vanishing gradient", "exploding gradient", "vanishing gradients", "gradient vanishing", "exploding gradients", "gradient explosion", "Vanishing Gradients"]
tags: [optimization, gradient, model-based-rl, RNN, training-stability, training, limitation]
type: concept
first_seen: cs4756/12
sources:
  - course: cs4756
    lecture: "12"
    timestamps: []
  - course: cs4756
    lecture: "25"
    timestamps: []
  - course: cs4756
    lecture: "25"
    timestamps: []
  - course: mit-6s191
    lecture: "02"
    timestamps: ["34:00", "34:55"]
---
# Vanishing Exploding Gradient

A training pathology in deep networks (especially RNNs) where the gradient signal shrinks exponentially as it is backpropagated through many layers or time steps, effectively preventing early layers from learning. Occurs when repeated Jacobian factors have spectral norm < 1.


## Key Points from Sources

- **cs4756 Lecture 12**
- **cs4756 Lecture 25**
- **cs4756 Lecture 25**
- **mit-6s191 Lecture 02**

## Related Concepts

- [[Backpropagation Through Dynamics]] (related to) — Core failure mode of analytic policy gradients over long horizons
- [[Recurrent Neural Network]] (caused by)
- [[Transformer Architecture]] (mitigated by)
- [[LSTM]] (addressed by) — LSTM architecture was designed to mitigate vanishing gradients.
