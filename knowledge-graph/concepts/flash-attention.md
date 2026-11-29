---
aliases: ["FlashAttention", "flash attention 2", "flash attention 3", "flash attn"]
tags: [systems, attention, gpu, kernels, optimization, architecture]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["09:27", "17:09", "38:41", "44:13", "46:06"]
  - course: cs336
    lecture: "05"
    timestamps: ["01:05:00", "01:17:08"]
---
# Flash Attention

An exact, IO-aware attention algorithm that computes softmax(QK^T)V by streaming small blocks of queries, keys and values into fast on-chip SRAM and fusing the matmul, softmax and value-weighting into one pass, so the n x n attention matrix is never written to slow HBM. In the backward pass it recomputes attention scores rather than storing them, using more FLOPs but substantially less wall-clock time.

## Key Points from Sources

- **cme295 Lecture 05**
- **cs336 Lecture 05**

## Related Concepts

- [[Online Softmax]] (uses) — Running numerator/denominator with max-rescaling is the core math
- [[Kernel Fusion]] (uses) — Matmul, softmax and V-multiply are fused into one SRAM-resident operation
- [[Activation Checkpointing]] (uses) — Attention matrix is recomputed in the backward pass instead of stored
- [[High Bandwidth Memory]] (related to) — Goal is to minimize reads/writes to large-but-slow HBM
- [[Arithmetic Intensity]] (related to) — Flash Attention increases arithmetic intensity by reducing HBM traffic
- [[Activation Checkpointing]] (related to) — Flash Attention recomputes attention in backward pass like checkpointing
