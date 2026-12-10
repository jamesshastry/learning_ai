---
aliases: ["recurrent attention", "softmax-free attention", "associative attention"]
tags: [architecture, long-context, optimization, linear-attention, sequence-models, attention]
type: concept
first_seen: cmu-agents-f26/03
sources:
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["20:08", "25:01"]
  - course: cs312
    lecture: "12"
    timestamps: ["53:09", "54:15", "54:56"]
  - course: cs329z
    lecture: "02"
    timestamps: ["30:12", "31:48", "32:26", "34:13", "34:53"]
  - course: cs336
    lecture: "04"
    timestamps: ["06:00", "09:07"]
---
# Linear Attention

Attention with the softmax dropped, so the matmul order can be changed to compute K^T V first. This yields a fixed d x d state updated per token, with constant memory and O(n) cost. The compressed state hurts long-context retrieval (Mamba and RWKV degrade versus full attention), so models mix mostly linear layers (DeltaNet, Kimi K3) with occasional global or sliding-window layers.

## Key Points from Sources

- **cmu-agents-f26 Lecture 03**
- **cs312 Lecture 12**
- **cs329z Lecture 02**
- **cs336 Lecture 04**

## Related Concepts

- [[Dense Attention]] (contrasts with) — It trades exact pairwise access for more favorable scaling.
- [[State-Space Models]] (related to) — The duality between attention and recurrence
- [[Mamba-2]] (prerequisite for) — Mamba-2 adds a forget gate
- [[Gated DeltaNet]] (prerequisite for) — Gated DeltaNet adds gates and a delta-rule erase
- [[Decoder-Only Transformer]] (contrasts with) — Full softmax attention is O(n^2) with a KV cache growing O(n)
- [[KV Cache]] (contrasts with) — Replaces a growing cache with a constant-size state
- [[Sliding Window Attention]] (related to) — Alternative layer mixed in to restore retrieval
- [[Gated DeltaNet]] (related to) — DeltaNet-style linear attention used in hybrid models
- [[Mamba]] (prerequisite for) — Mamba 2 extends linear attention with input-dependent gating
