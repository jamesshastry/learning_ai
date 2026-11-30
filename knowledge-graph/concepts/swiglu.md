---
aliases: ["Swish-Gated Linear Unit"]
tags: [architecture, mlp]
type: concept
first_seen: cs312/02
sources:
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs336
    lecture: "03"
    timestamps: ["23:34", "25:00"]
---
# SwiGLU

A gated activation function that multiplies the Swish activation (x * sigmoid(x)) of one linear projection element-wise with a second linear projection. Requires three weight matrices instead of two, so FF dimension is typically reduced by 2/3 to maintain parameter count parity.

## Key Points from Sources

- **cs312 Lecture 02**
- **cs336 Lecture 03**

## Related Concepts

- [[Self-Attention]] (contrasts with) — Mixes features within a token, not across positions
- [[GeGLU]] (contrasts with) — GeGLU uses GELU activation instead of Swish in the gating mechanism
- [[ReLU]] (contrasts with) — SwiGLU consistently outperforms ungated ReLU in controlled experiments
