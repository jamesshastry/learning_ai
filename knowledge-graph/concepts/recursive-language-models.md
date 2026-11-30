---
aliases: ["RLMs", "RLM", "dspy.RLM", "Recursive Language Model"]
tags: [long-context, agents, recursion, dspy]
type: concept
first_seen: cs329z/02
sources:
  - course: cs329z
    lecture: "02"
    timestamps: ["01:16:04", "01:16:20", "01:17:11"]
  - course: cs329z
    lecture: "05"
    timestamps: ["38:07", "38:53", "39:31"]
---
# Recursive Language Models

An approach where the prompt is stored as a variable in a code environment the model can inspect and slice, with an LLM-query function that lets it call itself (sub-agents) on pieces of the context. Sub-calls return only parsed results, so long context is handled without compaction. It reportedly gives GPT-5 Mini the best OOLONG performance, ahead of GPT-5.

## Key Points from Sources

- **cs329z Lecture 02**
- **cs329z Lecture 05**

## Related Concepts

- [[Context Compaction]] (contrasts with) — Different philosophy for handling very long inputs
- [[Context Rot]] (related to) — Addresses degradation on long-context aggregation tasks
- [[DSPy Module]] (example of) — Built-in module for agents
- [[ReAct]] (related to) — Both are agent modules shipped in DSPy
