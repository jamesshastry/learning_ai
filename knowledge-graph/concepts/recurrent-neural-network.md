---
aliases: ["RNN", "vanilla RNN", "tanh RNN", "recurrent neural network", "recurrent network", "recurrent neural net", "LSTM", "GRU"]
tags: [architecture, sequence-modeling, rnn, sequence-models, recurrence, stability, RNN, recurrent-neural-networks, latent-space]
type: concept
first_seen: cme295/01
sources:
  - course: cme295
    lecture: "01"
    timestamps: ["48:49", "51:11", "54:31"]
  - course: cs312
    lecture: "12"
    timestamps: ["12:32", "13:21"]
  - course: cs312
    lecture: "13"
    timestamps: ["06:29", "06:41", "12:29", "12:36"]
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

A recurrent model whose tanh output is always in $[-1,1]$, which gives it natural norm control, so pre-norm and post-norm change it little. It processes tokens in order, so positional encoding does not help. It does not manage its memory well: early tokens have almost no influence, and last-token gradients decay exponentially with distance.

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
- [[Exploding and Vanishing Gradient Problem]] (related to) — Product of same-weight Jacobians across time
- [[LSTM]] (prerequisite for) — The LSTM adds a residual-like cell to fix propagation
- [[Gated Recurrent Unit]] (contrasts with) — GRU keeps context and gradients much better
- [[RoPE]] (contrasts with) — Positional encoding helps Transformers, not RNNs
- [[Vanishing Gradient Problem]] (suffers from)
- [[exploding_gradient]] (suffers from)
- [[limited_parallelism]] (suffers from)
- [[Transformer Architecture]] (alternative to)
- [[attention_complexity_table]] (comparison)
- [[Hidden State]] (contains) — The hidden state is the core mechanism enabling temporal memory in RNNs.
- [[Backpropagation Through Time]] (trained by) — RNNs are trained using BPTT to propagate gradients across time steps.
- [[Finite Look-Back]] (component of) — the fixed context window n is intrinsic to the RNN formulation
