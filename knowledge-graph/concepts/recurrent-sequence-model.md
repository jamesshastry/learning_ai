---
aliases: ["Long Short-Term Memory", "lstm", "gru", "time pipe", "sequence model", "long short-term memory", "recurrent network"]
tags: [architecture, sequence-modeling, lstm, recurrent-decoder, neural-networks]
type: concept
first_seen: cme295/01
sources:
  - course: cme295
    lecture: "01"
    timestamps: ["52:46", "53:03"]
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
# Recurrent Sequence Model

A specialized RNN architecture introduced by Schmidhuber et al. that uses gating mechanisms to better control the flow of information in state updates, mitigating the vanishing gradient problem and enabling learning of longer-term dependencies.

## Key Points from Sources

- **cme295 Lecture 01**
- **mit-6s191 Lecture 02**
- **scientific-computing Lecture 87**
- **scientific-computing Lecture 88**

## Related Concepts

- [[Recurrent Neural Network]] (example of) — A variation of the RNN
- [[Vanishing Gradient Problem]] (addresses) — LSTM's gating mechanisms control information flow to prevent gradient vanishing.
- [[SHRED]] (part of) — Serves as the interchangeable time pipe within the SHRED architecture.
- [[Takens Embedding Theorem]] (related to) — Builds a time-delayed representation that is diffeomorphic to the full state space.
