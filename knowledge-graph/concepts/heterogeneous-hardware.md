---
aliases: ["Neo Chips", "Prefill/Decode Separation"]
tags: [architecture, hardware, inference]
type: concept
first_seen: mse435/07
sources:
  - course: mse435
    lecture: "07"
    timestamps: ["27:53", "28:35", "28:37", "29:14"]
---
# Heterogeneous Hardware

The expectation that inference hardware will diversify beyond a single chip running everything. Inference has two core parts — prefill and decode — and new architectures separate these concerns, doing memory-bound work on GPUs and compute-bound work on other chips. Despite promising alternatives (TPUs, Trainium, Cerebras, Groq, and a long tail like Etched, MatX, Positron, d-Matrix, SambaNova), Nvidia dominates today because of CUDA, a fleshed-out supply chain, low cost of capital, and its TSMC relationship.

## Key Points from Sources

- **mse435 Lecture 07**

## Related Concepts

- [[World of Many Models]] (related to) — A diversity of chips is the hardware analog of the world-of-many-models thesis.
- [[GPU Fungibility]] (related to) — Running across heterogeneous hardware reinforces the need to abstract and pool compute.
