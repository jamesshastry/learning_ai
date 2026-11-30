---
aliases: []
tags: [llm, depth, normalization]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
---
# Curse of Depth

Sun et al. 2025 observe that in LLaMA-2, DeepSeek-7B and Qwen3, removing any single layer beyond about layer 18 barely moves MMLU. Pre-LN makes late layers redundant while Post-LN makes early layers redundant. Stable training does not mean all layers are used.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Pre-LN vs Post-LN]] (related to) — Norm placement determines which layers are redundant
- [[Ensemble of Short Paths View]] (related to) — Similar finding for ResNets
