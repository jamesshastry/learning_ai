---
aliases: ["RNN", "vanilla RNN", "recurrent neural network", "recurrent network", "recurrent neural net", "LSTM", "GRU"]
tags: [architecture, sequence-modeling, rnn, sequence-models, recurrence, stability, RNN, recurrent-neural-networks, latent-space]
type: concept
first_seen: cme295/01
sources:
  - course: cme295
    lecture: "01"
    timestamps: ["48:49", "51:11", "54:31"]
  - course: cs312
    lecture: "12"
    timestamps: []
  - course: cs312
    lecture: "13"
    timestamps: []
  - course: cs4756
    lecture: "25"
    timestamps: []
  - course: mit-6s191
    lecture: "02"
    timestamps: ["13:20", "14:00"]
  - course: scientific-computing
    lecture: "114"
    timestamps: ["08:23", "11:48", "12:38"]
---
# Recurrent Neural Network

A sequence model that processes tokens one at a time while maintaining a hidden state encoding the sequence seen so far, thereby capturing word order. Dominant in the 2010s, it struggles with long-range dependencies (vanishing gradients) and is slow to train because computation is inherently sequential.

## Key Points from Sources

- **cme295 Lecture 01**
- **cs312 Lecture 12**
- **cs312 Lecture 13**
- **cs4756 Lecture 25**
- **mit-6s191 Lecture 02**
- **scientific-computing Lecture 114**

## Related Concepts

- [[Vanishing Gradient Problem]] (related to) — Root cause of RNNs' long-range dependency issue
- [[Attention Mechanism]] (contrasts with) — Attention adds direct connections instead of relying on one hidden state
- [[Exploding and Vanishing Gradient Problem]] (related to) — Product of Jacobians across time diverges exponentially
- [[LSTM]] (prerequisite for) — Gated fix for the RNN's propagation problem
- [[Gated Recurrent Unit]] (contrasts with) — GRU preserves context and gradients better
- [[RoPE]] (contrasts with) — Positional encoding helps Transformers, not RNNs
- [[Vanishing Gradient Problem]] (suffers from)
- [[exploding_gradient]] (suffers from)
- [[limited_parallelism]] (suffers from)
- [[Transformer Architecture]] (alternative to)
- [[attention_complexity_table]] (comparison)
- [[Hidden State]] (contains) — The hidden state is the core mechanism enabling temporal memory in RNNs.
- [[Backpropagation Through Time]] (trained by) — RNNs are trained using BPTT to propagate gradients across time steps.
- [[Finite Look-Back]] (component of) — the fixed context window n is intrinsic to the RNN formulation
