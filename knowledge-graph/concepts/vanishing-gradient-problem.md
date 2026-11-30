---
aliases: ["vanishing gradients", "gradient vanishing", "Vanishing Gradients", "vanishing_gradient"]
tags: [RNN, optimization, training-stability, training, limitation]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
  - course: mit-6s191
    lecture: "02"
    timestamps: ["34:00", "34:55"]
---
# Vanishing Gradient Problem

A training pathology in deep networks (especially RNNs) where the gradient signal shrinks exponentially as it is backpropagated through many layers or time steps, effectively preventing early layers from learning. Occurs when repeated Jacobian factors have spectral norm < 1.


## Key Points from Sources

- **cs4756 Lecture 25**
- **mit-6s191 Lecture 02**

## Related Concepts

- [[Recurrent Neural Network]] (caused by)
- [[exploding_gradient]] (counterpart)
- [[Transformer Architecture]] (mitigated by)
- [[LSTM]] (addressed by) — LSTM architecture was designed to mitigate vanishing gradients.
