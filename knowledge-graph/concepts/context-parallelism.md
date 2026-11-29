---
aliases: ["sequence parallelism", "CP", "sequence parallel attention"]
tags: [systems, distributed-training, long-context, training, infrastructure]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["01:04:12", "01:04:57", "01:05:39"]
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["48:00", "50:16"]
  - course: cs336
    lecture: "08"
    timestamps: ["15:00"]
---
# Context Parallelism

Parallelism along the sequence-length dimension. Each device owns a group of query tokens and computes the matching keys and values. Devices attend locally, then pass their K/V blocks to a neighbor and repeat until every query has attended to every key. Useful when long contexts make attention too large for one device.

## Key Points from Sources

- **cme295 Lecture 05**
- **cmu-agents-f26 Lecture 03**
- **cs336 Lecture 08**

## Related Concepts

- [[5D Parallelism]] (part of) — One of the five parallelism dimensions
- [[Flash Attention]] (related to) — Both decompose attention into blocks over keys/values
- [[Dense Attention]] (enables) — It distributes the memory burden while retaining exact attention.
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
