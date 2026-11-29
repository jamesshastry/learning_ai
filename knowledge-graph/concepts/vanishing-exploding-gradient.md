---
aliases: ["vanishing gradient", "exploding gradient", "vanishing gradients", "gradient vanishing", "exploding gradients", "gradient explosion"]
tags: [optimization, gradient, model-based-rl, RNN, training-stability]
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
---
# Vanishing Exploding Gradient

A training pathology in deep networks (especially RNNs) where the gradient signal shrinks exponentially as it is backpropagated through many layers or time steps, effectively preventing early layers from learning. Occurs when repeated Jacobian factors have spectral norm < 1.


## Key Points from Sources

- **cs4756 Lecture 12**
- **cs4756 Lecture 25**
- **cs4756 Lecture 25**

## Related Concepts

- [[Backpropagation Through Dynamics]] (related to) — Core failure mode of analytic policy gradients over long horizons
- [[RNN]] (caused by)
- [[exploding_gradient]] (counterpart)
- [[transformer]] (mitigated by)
- [[vanishing_gradient]] (counterpart)
