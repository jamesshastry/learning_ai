---
aliases: ["GDN", "gated delta network"]
tags: [gated-deltanet, linear-attention, architecture]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: []
  - course: cs336
    lecture: "04"
    timestamps: ["14:58", "19:01"]
---
# Gated DeltaNet

A recurrent mixer with $S_t=\gamma_t(I-\beta_tk_tk_t^\top)S_{t-1}+\beta_tk_tv_t^\top$. The decay $\gamma$ forgets, $\beta=0$ gives a no-input op, and $(I-\beta kk^\top)$ erases content along the current key. It beats Mamba-2 and DeltaNet on long needle-style retrieval and is widely adopted.

## Key Points from Sources

- **cs312 Lecture 12**
- **cs336 Lecture 04**

## Related Concepts

- [[Linear Attention]] (uses) — Matrix-state recurrence with gating
- [[Hybrid Attention Models]] (component of) — Used in 3:1 Qwen hybrids
- [[Linear Attention]] (related to) — GDN elaborates linear attention with LSTM-inspired gating
- [[Mamba]] (contrasts with) — GDN adds input gate and key-projection vs Mamba's single forget gate
