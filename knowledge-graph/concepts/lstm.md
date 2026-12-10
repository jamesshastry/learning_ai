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
    timestamps: ["17:12", "23:24", "24:42"]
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

A gated recurrence whose cell $c_t$ runs across time with a near-identity path, a residual connection in time (Hochreiter and Schmidhuber 1997, which came before ResNets). Writes are gated by an input gate, and the output $h_t=o_t\odot\tanh(c_t)$ feeds back into the gates, so gates depend nonlinearly on time, which blocks parallel training. The modern form adds a forget gate. Sweeps found only the forget gate and output tanh essential. LSTMs use only a few hundred positions of context.

## Key Points from Sources

- **cme295 Lecture 01**
- **cs312 Lecture 12**
- **mit-6s191 Lecture 02**
- **scientific-computing Lecture 87**
- **scientific-computing Lecture 88**

## Related Concepts

- [[Recurrent Neural Network]] (example of) — A variation of the RNN
- [[Residual Connection]] (related to) — The time-axis version of a residual path
- [[Forget Gate]] (related to) — Needed to control the growing cell variance
- [[Gated Recurrent Unit]] (contrasts with) — Simpler variant with merged gates
- [[Vanishing Gradient Problem]] (addresses) — LSTM's gating mechanisms control information flow to prevent gradient vanishing.
- [[SHRED]] (part of) — Serves as the interchangeable time pipe within the SHRED architecture.
- [[Takens Embedding Theorem]] (related to) — Builds a time-delayed representation that is diffeomorphic to the full state space.
