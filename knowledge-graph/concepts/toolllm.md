---
aliases: ["ToolBench", "ToolLLaMA"]
tags: [tools, synthetic-data, distillation]
type: concept
first_seen: cs329z/04
sources:
  - course: cs329z
    lecture: "04"
    timestamps: ["50:53", "52:38", "01:16:55"]
---
# ToolLLM

Enables LLMs to use 16k+ real APIs (crawled from RapidAPI). ChatGPT simulates user instructions and solves them with the tools, producing solution trees; LLaMA is SFT'd on those traces to give ToolLLaMA, paired with a neural API retriever. ToolBench is the resulting dataset and benchmark.

## Key Points from Sources

- **cs329z Lecture 04**

## Related Concepts

- [[Distillation]] (uses) — SFT of LLaMA on ChatGPT solution traces
- [[Synthetic Data]] (uses) — User queries and solutions are machine-generated
- [[Gorilla]] (related to) — Both scale tool learning with synthetic data
