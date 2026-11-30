---
aliases: ["dead ReLU", "dying ReLU"]
tags: [neural-networks, training]
type: concept
first_seen: cs221/04
sources:
  - course: cs221
    lecture: "04"
    timestamps: ["45:06", "45:22", "45:39"]
---
# Dead Neurons

Hidden units whose pre-activation is in the zero-gradient region for every training example, so their output and gradient stay zero. The network still computes through them but they do nothing, which wastes capacity. Activations without zero gradients (leaky ReLU, GeLU, Swish) are the fix.

## Key Points from Sources

- **cs221 Lecture 04**

## Related Concepts

- [[ReLU]] (related to) — Caused by the flat zero region
- [[Activation Function]] (related to) — Choice of activation avoids them
