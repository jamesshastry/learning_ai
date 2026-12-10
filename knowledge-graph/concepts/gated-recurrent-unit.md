---
aliases: ["GRU"]
tags: [gru, sequence-models, architecture, recurrence, gating]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["27:06", "28:00", "31:13"]
  - course: cs312
    lecture: "13"
    timestamps: ["10:44", "12:58", "24:05"]
---
# Gated Recurrent Unit

A simplified LSTM that merges the forget and input gates into one weighted average, $h_t=(1-z_t)\odot h_{t-1}+z_t\odot\tilde h_t$, keeping the state near unit size. The cost is that "every erasure has to be linked to a write", so the model can never reset to a clean state. That is fine when the state is always full. Large sweeps found nothing clearly better than a tuned GRU or LSTM.

## Key Points from Sources

- **cs312 Lecture 12**
- **cs312 Lecture 13**

## Related Concepts

- [[LSTM]] (contrasts with) — Merges gates and states
- [[Delta Rule]] (related to) — Both erase as they write; the delta rule does it per key direction
- [[Data-Dependent Gating]] (related to) — Its write gate depends on the input
- [[Recurrent Neural Network]] (contrasts with) — Gated vs plain recurrence
