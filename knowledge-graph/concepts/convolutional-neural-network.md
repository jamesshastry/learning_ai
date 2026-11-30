---
aliases: ["CNN", "ConvNet", "AlexNet", "VGG", "ResNet", "Convolutional Neural Networks"]
tags: [architecture, cnn, deep-learning, alexnet, vgg, resnet, residual-connection, image-classification, computer-vision]
type: concept
first_seen: MIT15.773/04
sources:
  - course: MIT15.773
    lecture: "04"
    timestamps: ["06:33", "38:19"]
  - course: cs4756
    lecture: "16"
    timestamps: []
  - course: mit-6s191
    lecture: "03"
    timestamps: ["29:33", "38:18"]
---
# Convolutional Neural Network

A class of deep neural networks designed for processing grid-structured data such as images, built from three types of layers: (1) Convolutional layers — detect local spatial patterns using learnable filters (parameters: output channels, kernel size, stride, padding, activation); (2) Pooling layers — reduce spatial dimensionality; (3) Fully Connected layers — integrate features into global representations. Classic architectures include AlexNet (5 conv layers with an 11x11 first filter, then 3 FC layers), VGG16 (13 conv layers all 3x3, very deep and uniform), and ResNet (introduces residual/skip connections: out = F(x) + x, solving vanishing gradients in 50-152 layer networks). Deeper models have more representation power but are harder to optimize, motivating residual connections.

## Key Points from Sources

- **MIT15.773 Lecture 04**
- **cs4756 Lecture 16**
- **mit-6s191 Lecture 03**

## Related Concepts

- [[Convolution]] (related to) — CNNs are built from stacks of convolutional filters
- [[Max Pooling]] (related to) — Pooling layers downsample feature maps between convolutional blocks
- [[Convolution]] (part of) — Convolutional layers are the defining building block of CNNs
- [[Max Pooling]] (part of) — Pooling layers are standard CNN components for spatial downsampling
- [[Object Detection]] (enables) — CNNs serve as the backbone feature extractor for object detection systems
- [[Hand-Designed Visual Features]] (contrasts with) — CNNs learn features end-to-end rather than relying on manually engineered ones
- [[Convolution]] (contains) — Convolutions are the primary operation in CNNs.
- [[Max Pooling]] (contains) — Pooling layers reduce spatial dimensions between convolution layers.
