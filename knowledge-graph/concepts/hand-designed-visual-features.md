---
aliases: ["handcrafted features", "classical features", "HOG", "SIFT", "color histogram"]
tags: [feature-extraction, hog, sift, classical-vision, pre-deep-learning]
type: concept
first_seen: cs4756/16
sources:
  - course: cs4756
    lecture: "16"
    timestamps: []
---
# Hand-Designed Visual Features

Manually engineered image descriptors used before deep learning to extract task-relevant information from raw pixels. Common examples include: Color Histograms (distribution of pixel intensities, ignoring spatial layout), HOG (Histogram of Oriented Gradients, capturing local edge orientation statistics in spatial cell grids), and SIFT (Scale-Invariant Feature Transform, detecting and describing keypoints that are invariant to scale and rotation). The classical pipeline is: Image → hand-designed feature x → f(x, W) → softmax → class. Their main limitation is that design requires significant domain expertise and careful tuning, motivating learned representations.

## Key Points from Sources

- **cs4756 Lecture 16**

## Related Concepts

- [[Convolutional Neural Networks]] (contrasts with) — CNNs replace hand-designed features with learned features end-to-end from data
- [[RGB Image Representation]] (part of) — Feature extractors operate on the raw pixel representation
