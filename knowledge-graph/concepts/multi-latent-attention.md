---
aliases: ["MLA", "Multi-Head Latent Attention", "multi-head latent attention"]
tags: [attention, inference, architecture, compression]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["01:30:42", "01:31:00", "01:32:00", "01:32:19"]
---
# Multi-Latent Attention

An attention variant that caches one small latent vector per token instead of 2g or 2h key/value vectors. A LoRA-like low-rank down-projection, shared across all heads and across both keys and values, produces the latent. Learned up-projections reconstruct per-head keys and values when needed.

## Key Points from Sources

- **cme295 Lecture 05**

## Related Concepts

- [[KV Cache]] (enables) — Shrinks per-token cache to a single compact vector
- [[LoRA Fine-Tuning]] (related to) — Borrows low-rank matrix decomposition
- [[Grouped-Query Attention]] (contrasts with) — Alternative (or complement) to reducing K/V head count
