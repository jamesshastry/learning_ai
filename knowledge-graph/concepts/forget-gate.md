---
aliases: []
tags: [lstm, gating]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["20:48", "23:24"]
---
# Forget Gate

A gate $f_t$ in $c_t=f_t\odot c_{t-1}+i_t\odot g_t$ that can shrink the carried cell (Gers, Schmidhuber and Cummins 2000). Without it the cell variance keeps growing as the model writes, so recent inputs get washed out. In depth that was acceptable, but in time a washed-out step is a lost input. The same idea returns as the decay $\gamma_t$ in Mamba-2 and Gated DeltaNet.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[LSTM]] (part of) — Turns the proto-LSTM into the modern LSTM
- [[Data-Dependent Gating]] (part of) — An input-dependent way to control variance
