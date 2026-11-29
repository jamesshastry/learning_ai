---
aliases: ["detection", "classification + localization", "region proposal network", "2D detection", "bounding box detection", "Detection", "Bounding Box Prediction"]
tags: [object-detection, bounding-box, region-proposal, localization, classification, detection, computer-vision, single-frame, task]
type: concept
first_seen: cs4756/16
sources:
  - course: cs4756
    lecture: "16"
    timestamps: []
  - course: cs4756
    lecture: "18"
    timestamps: []
  - course: mit-6s191
    lecture: "03"
    timestamps: ["46:02", "47:17"]
---
# Object Detection

The task of simultaneously classifying and localizing one or more objects in an image. It combines image classification (what is present: class scores via softmax + classification loss) and object localization (where it is: bounding box coordinates [x, y, h, w] via regression loss). A common approach uses region proposals: (1) generate many candidate crops of the image, (2) run a CNN on each crop to predict class scores and refined box coordinates, (3) apply non-maximum suppression to remove duplicates. This is the basis of R-CNN, Fast R-CNN, and Faster R-CNN. The combined training loss is: L = L_classification + lambda * L_regression.

## Key Points from Sources

- **cs4756 Lecture 16**
- **cs4756 Lecture 18**
- **mit-6s191 Lecture 03**

## Related Concepts

- [[Convolutional Neural Networks]] (prerequisite for) — CNNs are used as backbone feature extractors in all modern object detectors
- [[Grasp Detection]] (related to) — 4-DoF grasp detection is formulated as an object detection problem
- [[Pose Estimation]] (prerequisite for) — Detection identifies which objects are present and roughly where; pose estimation then computes their precise 6-DoF transform.
- [[State Estimation]] (part of) — Object detection is a single-frame state estimation task computing p(s_t | o_t).
- [[Object Tracking]] (enables) — Detection per frame is the first stage of many tracking-by-detection pipelines.
- [[R-CNN]] (implemented by) — R-CNN is a major approach to object detection.
