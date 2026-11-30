---
aliases: ["exploding gradients", "gradient explosion"]
tags: [RNN, optimization, training-stability]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# exploding_gradient

A training pathology where the gradient grows exponentially during backpropagation through time, destabilizing optimization. Occurs when repeated Jacobian factors have spectral norm > 1. Commonly addressed with gradient clipping.


## Key Points from Sources

- **cs4756 Lecture 25**

## Related Concepts

- [[Recurrent Neural Network]] (caused by)
- [[Vanishing Gradient Problem]] (counterpart)
