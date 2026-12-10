---
aliases: ["MQAR"]
tags: [capacity, benchmarks]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["01:14:35", "01:15:59", "01:16:15"]
---
# Multi-Query Associative Recall

A toy task (Arora et al., Zoology and Based) where the model reads key-value pairs and then answers queries about them. Plotting accuracy against state size, attention sits on top with a huge state, Mamba is on a good Pareto frontier, and convolutions and sliding-window attention are worse. Hashimoto warns that it is brittle, overoptimized by papers, and sensitive to the learning rate: Mamba succeeds only in a tiny window that a factor-of-10 sweep can miss.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[Associative Memory Capacity]] (related to) — Used to measure capacity empirically
- [[Mamba-2]] (related to) — Mamba-family models trained only in a narrow LR window
