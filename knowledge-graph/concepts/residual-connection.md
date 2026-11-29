---
aliases: ["skip connection", "residual block", "ResNet block", "shortcut connection", "residual link"]
tags: [residual-connection, resnet, skip-connection, deep-learning, optimization, transformer, architecture, training-stability]
type: concept
first_seen: cs4756/16
sources:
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

- **cs4756 Lecture 16**
- **cs4756 Lecture 25**

## Related Concepts

- [[Convolutional Neural Networks]] (part of) — Residual connections are the defining feature of ResNet-style CNN architectures
- [[Convolution]] (related to) — Residual blocks are composed of conv-BN-ReLU sequences with skip connections
- [[transformer_block]] (used in)
