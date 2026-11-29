---
aliases: ["original Transformer", "Transformer encoder-decoder", "encode-decode", "latent space representation"]
tags: [architecture, transformer, encoder-decoder, latent-space]
type: concept
first_seen: cme295/01
sources:
  - course: cme295
    lecture: "01"
    timestamps: ["01:11:05", "01:21:29", "01:36:50"]
  - course: scientific-computing
    lecture: "114"
    timestamps: ["07:25", "07:29", "13:14"]
---
# Encoder-Decoder Architecture

The Transformer layout from "Attention Is All You Need" (2017), built for machine translation. A stack of N=6 encoder blocks (self-attention + FFN) builds context-aware representations of the source; the decoder (masked self-attention, cross-attention, FFN) generates the target autoregressively from BOS until EOS.

## Key Points from Sources

- **cme295 Lecture 01**
- **scientific-computing Lecture 114**

## Related Concepts

- [[Attention Is All You Need]] (part of) — Introduced in the 2017 paper
- [[Cross-Attention]] (uses) — Connects decoder to encoder outputs
- [[Feed-Forward Neural Network Architecture]] (uses) — FFN holds most parameters/capacity of the network
- [[Recurrent Neural Network]] (instance of) — the RNN realizes this skeleton with a shared per-step model
