---
aliases: ["effective receptive field"]
tags: [receptive-field, depth, locality, spatial-context, architecture, computer-vision]
type: concept
first_seen: cs4756/16
sources:
  - course: cs4756
    lecture: "16"
    timestamps: []
  - course: mit-6s191
    lecture: "03"
    timestamps: ["15:04", "33:14"]
---
# Receptive Field

The region of the original input image that influences the activation of a single neuron in a given layer. For a single conv layer with kernel size K, the receptive field is K x K. When conv layers are stacked, the receptive field grows with depth: after L layers each with kernel size K, the receptive field is approximately 1 + L(K-1). This is a crucial property of deep CNNs — neurons in later layers integrate information from large image regions while each layer only performs local computation. Growing the receptive field is what enables CNNs to detect large-scale patterns and objects.

## Key Points from Sources

- **cs4756 Lecture 16**
- **mit-6s191 Lecture 03**

## Related Concepts

- [[Convolution]] (part of) — Receptive field grows by stacking conv layers
- [[Convolutional Neural Networks]] (related to) — Deeper CNNs have larger receptive fields, enabling detection of larger patterns
- [[Convolution]] (property of) — Each convolution defines the local receptive field size.
