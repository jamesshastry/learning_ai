---
aliases: ["Skip Connections", "skip connection", "residual connections", "highway network", "Skip Connection", "shortcut connection", "residual block", "ResNet block", "residual link", "residual_connection"]
tags: [architecture, optimization, deep-learning, training, stability, depth, gradient-flow, residual-connection, resnet, skip-connection, transformer, training-stability]
type: concept
first_seen: MIT15.773/07
sources:
  - course: MIT15.773
    lecture: "07"
    timestamps: ["50:00"]
  - course: cme295
    lecture: "01"
    timestamps: ["01:22:26", "01:23:26"]
  - course: cs221
    lecture: "04"
    timestamps: ["55:26", "56:40", "57:11", "57:30"]
  - course: cs312
    lecture: "01"
    timestamps: ["57:03", "01:01:58", "01:06:46"]
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs312
    lecture: "11"
    timestamps: ["02:47", "06:44", "09:28", "11:57", "15:12"]
  - course: cs312
    lecture: "13"
    timestamps: ["02:05", "02:26", "18:54", "19:20"]
  - course: cs4756
    lecture: "16"
    timestamps: []
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# Residual Connection

A network design pattern that directly adds the input of a block to its output: out = F(x) + x, where F(x) represents the learned residual function (typically a sequence of conv-BN-ReLU layers) and x is the identity shortcut. Introduced in ResNet to address the optimization challenge of very deep networks: while deeper models theoretically have more representation power, they are harder to optimize due to vanishing gradients during backpropagation. The skip connection provides a gradient highway so the identity mapping is easily learnable, enabling networks of 50–152 layers. A bottleneck residual block example: 1x1 conv (64) → 3x3 conv (64) → 1x1 conv (256), all with BN+ReLU, plus a direct skip from 256-channel input to 256-channel output.

## Key Points from Sources

- **MIT15.773 Lecture 07**
- **cme295 Lecture 01**
- **cs221 Lecture 04**
- **cs312 Lecture 01**
- **cs312 Lecture 02**
- **cs312 Lecture 11**
- **cs312 Lecture 13**
- **cs4756 Lecture 16**
- **cs4756 Lecture 25**

## Related Concepts

- [[Transformer Architecture]] (part of) — Residual connections wrap every sub-layer in the transformer
- [[Layer Normalization]] (related to) — Layer normalization is applied after each residual connection
- [[Exploding and Vanishing Gradient Problem]] (contrasts with) — Mitigates vanishing gradients
- [[Backpropagation]] (related to) — Provides an additive path for the chain rule
- [[Pre-Norm]] (related to) — Both are stability components of the default block
- [[Architecture Ablation]] (example of) — Removal ablation shows how essential it is
- [[Residual Stream]] (enables) — The stream is the running sum along the identity path
- [[Signal Propagation Theory]] (related to) — The theory explains why a clean identity keeps signal stable
- [[Residual Branch Scaling]] (related to) — Branch scalars keep each block near identity at init
- [[Unraveled View of Residual Networks]] (related to) — Explains stream growth and early-layer gradients
- [[Residual Stream Norm Growth]] (enables) — Accumulation across layers raises the stream norm
- [[Convolutional Neural Network]] (part of) — Residual connections are the defining feature of ResNet-style CNN architectures
- [[Convolution]] (related to) — Residual blocks are composed of conv-BN-ReLU sequences with skip connections
- [[transformer_block]] (used in)
