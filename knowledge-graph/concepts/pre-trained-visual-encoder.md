---
aliases: ["pretrained visual encoder", "PVR", "frozen visual representation"]
tags: [pretraining, visual-encoder, good-practice, transfer-learning]
type: concept
first_seen: cs4756/19
sources:
  - course: cs4756
    lecture: "19"
    timestamps: []
---
# Pre-Trained Visual Encoder

A visual encoder (CNN) pre-trained on vision tasks (e.g., image classification) and reused for visuomotor control. In the standard recipe the encoder is frozen and its gradients stopped, while only the downstream MLP head that maps features to actions is trained. Low-level features learned for vision are often useful for control; empirically, frozen pre-trained representations can match ground-truth-state performance and greatly exceed training from scratch across benchmarks such as Habitat, Adroit, DMC, and Kitchen.

## Key Points from Sources

- **cs4756 Lecture 19**

## Related Concepts

- [[Transfer Learning]] (example of) — Using a frozen pre-trained encoder is a concrete form of transfer learning for control
- [[End-to-End Visuomotor Policy]] (related to) — A pre-trained encoder supplies the visual features for the policy head
