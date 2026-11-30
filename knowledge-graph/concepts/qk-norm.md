---
aliases: ["Query/Key Normalization", "query-key normalization", "QKNorm"]
tags: [architecture, stability, attention, debugging, training]
type: concept
first_seen: cs312/02
sources:
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs312
    lecture: "03"
    timestamps: ["01:07:01", "01:07:26", "01:08:44", "01:09:41"]
  - course: cs312
    lecture: "04"
    timestamps: ["26:52", "27:41", "28:01"]
  - course: cs336
    lecture: "03"
    timestamps: ["01:10:04", "01:11:27"]
---
# QK Norm

A stability technique that applies RMS normalization to queries and keys before computing attention scores. Ensures inputs to the attention softmax have controlled scale, preventing attention degeneracies and gradient spikes. Originally from multimodal models, now standard in large language models.

## Key Points from Sources

- **cs312 Lecture 02**
- **cs312 Lecture 03**
- **cs312 Lecture 04**
- **cs336 Lecture 03**

## Related Concepts

- [[Self-Attention]] (component of) — Stabilizes score computation
- [[Activation and Cotangent Monitoring]] (uses) — Attention max was the smoking-gun statistic
- [[Layer Normalization]] (uses) — Layer norm is applied to Q and K
- [[Learning Rate]] (related to) — Gives tolerance to higher LR
- [[Z-Loss]] (related to) — Both are stability interventions targeting softmax operations
