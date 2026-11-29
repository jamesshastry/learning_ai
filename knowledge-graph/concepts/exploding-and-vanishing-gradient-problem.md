---
aliases: ["gradient pathology", "RNN training instability"]
tags: [backpropagation, recurrent-neural-network, training-stability]
type: concept
first_seen: scientific-computing/110
sources:
  - course: scientific-computing
    lecture: "110"
    timestamps: ["12:50", "13:12", "14:14"]
---
# Exploding and Vanishing Gradient Problem

When a recurrent time stepper is trained on an MSE objective summed over n recordings and p future steps, the network is applied p times, so backpropagated gradients vanish or explode depending on the system's eigenvalues. Long horizons force large p (100 or 1000), making the pathology unavoidable for single-scale networks.

## Key Points from Sources

- **scientific-computing Lecture 110**

## Related Concepts

- [[Hierarchical Multiscale Time Stepper]] (enabled by) — the hierarchy trains each network with p as small as 2, avoiding deep recursion
