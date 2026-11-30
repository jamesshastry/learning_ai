---
aliases: []
tags: [debugging, diagnostics, signal-propagation]
type: concept
first_seen: cs312/03
sources:
  - course: cs312
    lecture: "03"
    timestamps: ["57:11", "01:03:06", "01:04:07", "01:05:46", "01:05:51"]
---
# Activation and Cotangent Monitoring

Tracking internal statistics: activations (forward signal, used for prediction), cotangents or back-propagated gradients (backward signal, used for learning), gradients on parameters, and parameter norms. A good design keeps these stable with depth and width. Post-norm gradients grow with depth while pre-norm gradients are flat, and attention-max statistics revealed instability before the loss did.

## Key Points from Sources

- **cs312 Lecture 03**

## Related Concepts

- [[Pre-Norm]] (example of) — Gradient statistics favor pre-norm over post-norm
- [[QK Norm]] (example of) — Attention-max tracking diagnosed divergence fixed by QK norm
- [[Loss Curve Diagnostics]] (related to) — Internal statistics complement external loss curves
