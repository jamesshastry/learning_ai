---
aliases: ["Image Augmentation", "image augmentation", "input augmentation"]
tags: [data, training, generalization, augmentation, good-practice, priors]
type: concept
first_seen: MIT15.773/04
sources:
  - course: MIT15.773
    lecture: "04"
    timestamps: ["01:03:42", "01:04:03"]
  - course: cs312
    lecture: "17"
    timestamps: []
  - course: cs4756
    lecture: "19"
    timestamps: []
---
# Data Augmentation

Applying transformations to training inputs to incorporate prior knowledge about the problem, effectively expanding the dataset with label-preserving variations. Common image augmentations include horizontal/vertical flips, rotations, blur, brightness changes, added noise, grayscale conversion, and cropping. In robotics one must be careful about what to augment, because transformations that are label-preserving for computer vision (e.g., flips or rotations) can destroy the action-relevant geometry of a robotics observation.

## Key Points from Sources

- **MIT15.773 Lecture 04**
- **cs312 Lecture 17**
- **cs4756 Lecture 19**

## Related Concepts

- [[Overfitting]] (contrasts with) — Data augmentation helps prevent overfitting by increasing effective training set size
- [[Mixup]] (example of) — Interpolates input-output pairs
- [[Spectral Contrastive Loss]] (related to) — Theory of what augmentation teaches
- [[Invariance and Equivariance]] (enables) — Induces invariances without architecture changes
- [[Invariance and Equivariance]] (related to) — Augmentation encodes the invariances the model should have
- [[End-to-End Visuomotor Policy]] (related to) — Careful augmentation is a good practice for training robust visuomotor policies
