---
aliases: ["visuomotor policy", "end-to-end policy", "image-to-action policy", "end-to-end visuomotor policy", "multimodal fusion", "transfer learning", "4-DoF grasp detection", "Visuomotor Learning"]
tags: [core-concept, policy, end-to-end, control, perception, vision, transfer-learning]
type: concept
first_seen: cs4756/19
sources:
  - course: cs4756
    lecture: "19"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# End-to-End Visuomotor Policy

Learning policies that map visual inputs directly to actions. An image is encoded by conv layers into a feature map, flattened and passed through FC layers to a feature vector, then to an action. Multimodal fusion combines RGB, goal image, segmentation mask, and depth: late fusion encodes each modality separately then concatenates (fusion at the semantic level), while early fusion concatenates raw modalities up front (high learning burden). Transfer learning reuses ImageNet features, freezing early layers and finetuning later ones at ~1/10 the learning rate; pre-trained visual encoders can be frozen while only the downstream MLP is trained. Image-based 4-DoF grasp detection predicts [x', y', γ] then recovers the grasp [x, y, z, γ] using camera parameters and table distance.

## Key Points from Sources

- **cs4756 Lecture 19**
- **cs4756 Lecture 20**

## Related Concepts

- [[Visuomotor Control Pipeline]] (contrasts with) — The end-to-end policy collapses the classical modular pipeline into a single network
- [[Partially Observable Markov Decision Process]] (related to) — Because observations are partial, the visuomotor policy operates in a POMDP setting
- [[Multimodal Fusion]] (composes) — Real visuomotor policies fuse multiple input modalities inside the network
- [[Robot Perception]] (related to) — The policy implicitly performs perception as part of the image-to-action mapping
- [[Camera Matrix]] (related to) — 4-DoF grasp detection uses camera parameters to lift 2D predictions to 3D grasps
- [[Invariance and Equivariance]] (related to) — Encoder symmetry properties affect visuomotor generalization
- [[Imitation Learning]] (related to) — End-to-end visuomotor policies are often trained by imitation on demonstrations
