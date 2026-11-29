---
aliases: ["pre-layer normalization", "pre-LN"]
tags: [architecture, normalization, stability]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["01:18:41", "01:19:28"]
---
# Pre-Norm

Placing normalization before the sublayer, x + Sublayer(Norm(x)), rather than after the residual addition (post-norm: Norm(x + Sublayer(x))) as in the original Transformer. This leaves the residual path untouched, so gradients flow better. It is now the standard placement.

## Key Points from Sources

- **cme295 Lecture 02**

## Related Concepts

- [[RMS Norm]] (composes) — modern LLMs pair pre-norm placement with RMS norm
