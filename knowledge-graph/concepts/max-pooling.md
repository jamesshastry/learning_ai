---
aliases: ["MaxPool", "Downsampling", "max pooling", "average pooling", "global average pooling", "global max pooling", "spatial pooling", "Pooling"]
tags: [architecture, pooling, max-pooling, downsampling, spatial-invariance, global-pooling, computer-vision]
type: concept
first_seen: MIT15.773/04
sources:
  - course: MIT15.773
    lecture: "04"
    timestamps: ["31:48", "34:00"]
  - course: cs4756
    lecture: "16"
    timestamps: []
  - course: mit-6s191
    lecture: "03"
    timestamps: ["34:40", "35:06"]
---
# Max Pooling

An operation that downsamples feature maps by aggregating values over local spatial regions. Max pooling takes the maximum value in each window: out[i,j] = max_{u,v in window} feat[i*s+u, j*s+v]. Average pooling takes the mean. Both have parameters: window size and stride. Effects: (1) reduces spatial resolution, (2) increases robustness to small input shifts (spatial invariance). Global pooling collapses the entire spatial dimension to a single value per channel, removing all spatial information and keeping only "what is present" — this enables fixed-size feature vectors regardless of input resolution and provides full spatial invariance, useful before fully connected layers.

## Key Points from Sources

- **MIT15.773 Lecture 04**
- **cs4756 Lecture 16**
- **mit-6s191 Lecture 03**

## Related Concepts

- [[Convolutional Neural Network]] (part of) — Max pooling layers follow convolutional layers to reduce dimensions
- [[Invariance]] (enables) — Pooling discards precise spatial position, implementing spatial invariance
- [[Convolutional Neural Networks]] (part of) — Pooling layers are a standard CNN building block between conv layers
