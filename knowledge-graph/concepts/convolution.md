---
aliases: ["Kernel", "Conv Filter", "discrete convolution", "2D convolution", "convolutional filter", "kernel", "Convolutional Operation", "Conv2D"]
tags: [architecture, convolution, kernel, weight-sharing, stride, padding, feature-extraction, computer-vision]
type: concept
first_seen: MIT15.773/04
sources:
  - course: MIT15.773
    lecture: "04"
    timestamps: ["07:20", "09:00"]
  - course: cs4756
    lecture: "16"
    timestamps: []
  - course: mit-6s191
    lecture: "03"
    timestamps: ["17:00", "21:29"]
---
# Convolution

A mathematical operation that slides a small learnable filter (kernel) over an input, computing a weighted sum of local values at each position. The 1D definition is (f * g)[n] = sum_{m=-inf}^{inf} f[m] g[n-m]. In 2D image convolution: output[i,j] = sum_{u,v} K[u,v] * I[i+u, j+v]. Key properties: (1) weight sharing — the same kernel is applied everywhere, giving translation equivariance; (2) locality — only nearby pixels contribute to each output; (3) pattern detection — high response where the kernel matches the local image structure. Hyperparameters include kernel size K, stride s (step size, larger s yields smaller output), and padding p (zeros added at borders). Output size: W_out = floor((W - K + 2p) / s) + 1.

## Key Points from Sources

- **MIT15.773 Lecture 04**
- **cs4756 Lecture 16**
- **mit-6s191 Lecture 03**

## Related Concepts

- [[Convolutional Neural Network]] (part of) — Convolutional filters are the building blocks of CNN layers
- [[Representation Engineering]] (contrasts with) — Filters learn features automatically instead of manual engineering
- [[Equivariance]] (enables) — Weight sharing in convolution is the mechanism behind translation equivariance
- [[Receptive Field]] (related to) — Each conv layer expands the receptive field of subsequent neurons
- [[Feature Map]] (produces) — Convolution produces feature maps showing where features are detected.
