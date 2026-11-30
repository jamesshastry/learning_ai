---
aliases: []
tags: [lstm, gating]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: []
---
# Forget Gate

A gate $f_t$ in $c_t=f_t\odot c_{t-1}+i_t\odot g_t$ that downscales the carried residual state (Gers et al. 2000). In time, dead units are dropped inputs, so being able to forget selectively matters more than in depth, where dead units only waste compute. A forget-bias of 1 makes an LSTM roughly match a GRU.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[LSTM]] (component of) — Essential piece found in ablation sweeps
