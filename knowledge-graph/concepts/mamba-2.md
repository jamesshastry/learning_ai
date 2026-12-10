---
aliases: []
tags: [ssm, linear-attention]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["56:33", "01:00:58", "01:04:56"]
---
# Mamba-2

Linear attention plus an input-dependent forget gate: $S_t=\gamma_tS_{t-1}+k_tv_t^\top$, $y_t=q_t^\top S_t+v_t^\top D$. The $D$ term passes the current input straight to the output, and the block also uses a short convolution. The gate keeps the parallel form, so it is both hardware-efficient and more expressive. Because it can only decay the whole state or keep adding, it falls off on retrieval past about 8K context.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[Linear Attention]] (related to) — Built by adding a gate to linear attention
- [[Forget Gate]] (related to) — The decay $\gamma_t$ plays the forget-gate role
- [[Gated DeltaNet]] (contrasts with) — Decays the whole state instead of erasing along a key
