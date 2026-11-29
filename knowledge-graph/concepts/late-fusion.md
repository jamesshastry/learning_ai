---
aliases: ["late feature fusion", "semantic-level fusion"]
tags: [fusion, architecture, feature-vectors]
type: concept
first_seen: cs4756/19
sources:
  - course: cs4756
    lecture: "19"
    timestamps: []
---
# Late Fusion

A multimodal fusion strategy where each input modality is passed through its own encoder to produce a feature vector, and the feature vectors are then concatenated before the action head. Each encoder extracts meaningful structure and fusion happens at the semantic level. Late fusion is the appropriate choice for images from different views that are not spatially aligned (e.g., third-person and wrist-camera images).

## Key Points from Sources

- **cs4756 Lecture 19**

## Related Concepts

- [[Early Fusion]] (contrasts with) — Late fusion encodes each modality separately before merging, unlike early fusion
- [[Multimodal Fusion]] (part of) — Late fusion is one of the core multimodal fusion strategies
