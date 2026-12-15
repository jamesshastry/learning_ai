---
aliases: ["RLM", "RLMs", "dspy.RLM", "Recursive Language Models"]
tags: [decomposition, long-context, agents, recursion, dspy]
type: concept
first_seen: cmu-agents-f26/21
sources:
  - course: cmu-agents-f26
    lecture: "21"
    timestamps: ["53:20", "55:32", "56:02"]
  - course: cs329z
    lecture: "02"
    timestamps: ["01:16:04", "01:16:20", "01:17:11"]
  - course: cs329z
    lecture: "05"
    timestamps: ["38:07", "38:53", "39:31"]
---
# Recursive Language Model

An approach where the prompt is stored as a variable in a code environment the model can inspect and slice, with an LLM-query function that lets it call itself (sub-agents) on pieces of the context. Sub-calls return only parsed results, so long context is handled without compaction. It reportedly gives GPT-5 Mini the best OOLONG performance, ahead of GPT-5.

## Key Points from Sources

- **cmu-agents-f26 Lecture 21**
- **cs329z Lecture 02**
- **cs329z Lecture 05**

## Related Concepts

- [[Dependency Graph]] (contrasts with) — It splits work through code during the run instead of fixing a graph first.
- [[Context Compaction]] (contrasts with) — Different philosophy for handling very long inputs
- [[Context Rot]] (related to) — Addresses degradation on long-context aggregation tasks
- [[DSPy Module]] (example of) — Built-in module for agents
- [[ReAct]] (related to) — Both are agent modules shipped in DSPy
