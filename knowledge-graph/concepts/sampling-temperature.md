---
aliases: ["temperature", "softmax temperature"]
tags: [decoding, sampling, inference, llm-fundamentals]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["01:29:02", "01:30:01", "01:31:34"]
  - course: cs329z
    lecture: "02"
    timestamps: ["09:40", "09:56", "11:14"]
---
# Sampling Temperature

A parameter T that divides the logits before the softmax, p_i = exp(x_i/T) / sum_j exp(x_j/T). T > 1 flattens the next-token distribution toward uniform, and T → 0 sharpens it toward argmax, so determinism is a continuous dial. Even at T = 0, batched inference can be nondeterministic because kernels are not batch-invariant and floating-point addition is non-associative.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs329z Lecture 02**

## Related Concepts

- [[Top-p Sampling]] (related to) — often combined to control diversity of sampled outputs
- [[Next-Token Prediction]] (uses) — Rescales the next-token distribution
