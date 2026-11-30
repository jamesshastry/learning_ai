---
aliases: ["Fuser"]
tags: [inference, ensembling]
type: concept
first_seen: cs329a/02
sources:
  - course: cs329a
    lecture: "02"
    timestamps: ["48:41", "52:41", "53:13"]
---
# LLM Fusion

An inference-time operation in which an LLM is shown the question and k candidate responses and asked to synthesize a single answer. It is a sequential update after parallel sampling. In Archon's experiments it exceeded oracle selection, and fusing the top-ranked responses did better than fusing all.

## Key Points from Sources

- **cs329a Lecture 02**

## Related Concepts

- [[Archon]] (component of) — One of its core operations
