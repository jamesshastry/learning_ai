---
aliases: ["guided decoding", "constrained decoding", "structured outputs", "structured decoding", "constrained generation"]
tags: [decoding, inference, llm-as-a-judge, tools, optimization]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["42:44", "43:17", "44:05"]
  - course: cmu-agents-f26
    lecture: "02"
    timestamps: ["26:03", "30:04"]
---
# Grammar-Constrained Decoding

Decoding that restricts the model at each step to a set of valid tokens so the output is guaranteed to conform to a structure (commonly JSON). Closed providers expose it as "structured outputs"; simply asking the model for a format gives no such guarantee because LLMs can emit any token.

## Key Points from Sources

- **cme295 Lecture 07**
- **cmu-agents-f26 Lecture 02**

## Related Concepts

- [[LLM-as-a-Judge]] (enables) — Reliable parsing of judge rationale and score
- [[JSON Schema]] (related to) — Tool schemas can be compiled into decoding constraints.
