---
aliases: ["Long Short-Term Memory", "lstm", "gru", "time pipe", "sequence model", "long short-term memory", "recurrent network", "Recurrent Sequence Model"]
tags: [architecture, sequence-modeling, lstm, sequence-models, recurrent-decoder, neural-networks]
type: concept
first_seen: cme295/01
sources:
  - course: cme295
    lecture: "01"
    timestamps: ["52:46", "53:03"]
  - course: cs312
    lecture: "12"
    timestamps: []
  - course: mit-6s191
    lecture: "02"
    timestamps: ["36:15", "36:28"]
  - course: scientific-computing
    lecture: "87"
    timestamps: ["01:33", "02:53", "15:28"]
  - course: scientific-computing
    lecture: "88"
    timestamps: ["07:21", "07:35"]
---
# LSTM

Gated recurrence with a cell $c_t=f_t\odot c_{t-1}+i_t\odot g_t$ and output $h_t=o_t\odot\tanh(c_t)$. The cell is a constant error carousel, a residual connection in time that lets error flow back over 1,000+ steps. Sweeps found that only the forget gate and output tanh are essential.

## Key Points from Sources

- **cme295 Lecture 01**
- **cs312 Lecture 12**
- **mit-6s191 Lecture 02**
- **scientific-computing Lecture 87**
- **scientific-computing Lecture 88**

## Related Concepts

- [[Recurrent Neural Network]] (example of) — A variation of the RNN
- [[Residual Connection]] (example of) — The time-axis analogue of a residual path
- [[Forget Gate]] (uses) — Downscales the carried cell
- [[Gated Recurrent Unit]] (contrasts with) — Simplified merged-state variant
- [[Vanishing Gradient Problem]] (addresses) — LSTM's gating mechanisms control information flow to prevent gradient vanishing.
- [[SHRED]] (part of) — Serves as the interchangeable time pipe within the SHRED architecture.
- [[Takens Embedding Theorem]] (related to) — Builds a time-delayed representation that is diffeomorphic to the full state space.
