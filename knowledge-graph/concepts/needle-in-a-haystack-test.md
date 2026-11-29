---
aliases: ["needle-in-a-haystack", "NIAH", "Context Retrieval Test"]
tags: [evaluation, long-context, benchmark]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["06:46", "07:02", "08:09"]
  - course: llm-agents-f24
    lecture: "04"
    timestamps: ["13:57", "14:17", "14:48"]
---
# Needle in a Haystack Test

An evaluation that plants a fact (the needle) at different depths in inputs of different lengths and asks the LLM to retrieve it. Retrieval is near perfect for short inputs. For long inputs, facts near the top of the document are often missed, which shows that a large context window doesn't guarantee good use of it.

## Key Points from Sources

- **cme295 Lecture 06**
- **llm-agents-f24 Lecture 04**

## Related Concepts

- [[Context Degradation]] (example of) — Measures performance decay as input length grows
- [[RAG]] (prerequisite for) — Degraded long-context recall motivates retrieving only relevant chunks
- [[Grounding with Search]] (evaluates) — Tests whether large context windows can replace traditional search.
