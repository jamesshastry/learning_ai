---
aliases: ["activity", "activity_as_tool"]
tags: [temporal, tool-use, fault-tolerance]
type: concept
first_seen: agentic-ai-summit-2026/110
sources:
  - course: agentic-ai-summit-2026
    lecture: "110"
    timestamps: ["05:13", "14:57", "29:47"]
---
# Temporal Activity

A wrapped non-deterministic step — LLM call, HTTP request, database query — pulled out of the workflow so Temporal can retry, record, and replay it. In the workshop every agent tool was registered via activity_as_tool, conferring durability in one line of code.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 110**

## Related Concepts

- [[Durable Execution]] (component of) — activities are the unit whose failures Temporal records and retries
