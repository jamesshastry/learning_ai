---
aliases: ["A2UI output caching"]
tags: [generative-ui, cost, caching]
type: concept
first_seen: config-2026/17
sources:
  - course: config-2026
    lecture: "17"
    timestamps: ["17:50"]
---
# Generated UI Caching

Caching the A2UI output for a generated screen once a user has succeeded with it, so the interface does not have to be regenerated, and paid for in tokens, the next time that user appears.

## Key Points from Sources

- **config-2026 Lecture 17**

## Related Concepts

- [[Quality-Latency-Cost Tradeoff]] (related to) — recovers token cost and latency at Level 3
- [[Prompt Caching]] (contrasts with) — caches the generated UI output rather than model input prefixes
