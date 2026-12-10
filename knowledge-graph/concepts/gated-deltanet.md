---
aliases: ["GDN", "gated delta network"]
tags: [gated-deltanet, linear-attention, architecture]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["57:37", "59:36", "01:01:42"]
  - course: cs336
    lecture: "04"
    timestamps: ["14:58", "19:01"]
---
# Gated DeltaNet

A matrix-state recurrence $S_t=\gamma_t(I-\beta_tk_tk_t^\top)S_{t-1}+\beta_tk_tv_t^\top$, where $\gamma_t$ (forget) and $\beta_t$ (input gate) are separate small functions of $x_t$. It brings together input gates, GRU-style erase-on-write per key direction, a forget gate, and the parallel form of linear attention. Hashimoto calls it "probably the most modern state space model"; it is widely used, e.g. in Qwen hybrids.

## Key Points from Sources

- **cs312 Lecture 12**
- **cs336 Lecture 04**

## Related Concepts

- [[Linear Attention]] (related to) — Matrix-state recurrence with gating
- [[Delta Rule]] (related to) — Uses the delta-rule erase
- [[Hybrid Attention Models]] (part of) — Used in 3:1 Qwen hybrids
- [[Mamba]] (contrasts with) — GDN adds input gate and key-projection vs Mamba's single forget gate
