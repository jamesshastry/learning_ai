---
aliases: ["pre-layer normalization", "pre-LN", "Prenorm", "prenorm"]
tags: [architecture, normalization, stability, debugging]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["01:18:41", "01:19:28"]
  - course: cs312
    lecture: "01"
    timestamps: ["01:05:58", "01:06:08"]
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs312
    lecture: "03"
    timestamps: ["01:05:30", "01:05:41", "01:06:11"]
  - course: cs312
    lecture: "13"
    timestamps: []
---
# Pre-Norm

Placing the layer norm in front of each transformer sub-module rather than on the residual stream after it (post-norm). The cited analysis shows post-norm gradients at initialization growing toward later layers, while pre-norm gradients are flat across layers. It illustrates the desideratum that signals not grow or shrink with depth.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs312 Lecture 01**
- **cs312 Lecture 02**
- **cs312 Lecture 03**
- **cs312 Lecture 13**

## Related Concepts

- [[RMS Norm]] (composes) — modern LLMs pair pre-norm placement with RMS norm
- [[Learning Rate]] (related to) — Pre-norm widens the range of workable learning rates
- [[Residual Connection]] (related to) — Used together in the default block
- [[Activation and Cotangent Monitoring]] (uses) — Verified through gradient statistics across layers
- [[Post-Norm]] (contrasts with) — Different norm placement yields flat vs growing activations
- [[Residual Connection]] (uses) — Relies on the identity path
