---
aliases: ["Search Grounding", "RAG Grounding"]
tags: [grounding, tool-calling, agents, RAG, enterprise, safety]
type: concept
first_seen: cs329a/04
sources:
  - course: cs329a
    lecture: "04"
    timestamps: ["03:36", "05:26", "15:38"]
  - course: llm-agents-f24
    lecture: "04"
    timestamps: ["28:05", "48:07", "50:15"]
---
# Grounding with Search

Using tool calls such as Wikipedia search or lookup to fetch real-world information so the model's reasoning rests on external observations rather than internal state. Search-grounded hallucination is much easier to control than ungrounded generation. Tasks like HotpotQA, FEVER and WebShop cannot make progress without it.

## Key Points from Sources

- **cs329a Lecture 04**
- **llm-agents-f24 Lecture 04**

## Related Concepts

- [[Hallucination]] (contrasts with) — Grounding reduces the hallucination that dominates CoT failures
- [[ReAct]] (component of) — The act/observe half of the ReAct loop
- [[Function Calling]] (complementary) — Grounding provides knowledge; function calling enables actions.
- [[Dynamic Retrieval]] (optimized by) — Dynamic retrieval selectively invokes search to optimize cost.
