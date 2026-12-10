---
aliases: []
tags: [llm, depth, normalization]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["21:52", "22:37", "23:14", "51:54"]
---
# Curse of Depth

In LLaMA, Qwen and DeepSeek models, about half of the later layers can be dropped with little loss on MMLU, and adjacent late layers have very similar outputs. Post-LN makes the last layers dominant and Pre-LN makes the first layers dominant. Stable training does not mean all layers are used, so easy optimization is not a free expressivity lunch.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Pre-LN vs Post-LN]] (related to) — Norm placement decides which layers become redundant
- [[Ensemble of Short Paths View]] (related to) — Similar finding for ResNets
