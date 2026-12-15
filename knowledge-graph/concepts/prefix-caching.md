---
aliases: ["cached input", "prompt cache", "prompt caching", "prompt-state reuse", "radix attention", "automatic prefix caching"]
tags: [inference, cost, prompting, optimization, infrastructure, kv-cache, agents]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["27:14", "28:02", "01:17:06", "01:17:46", "01:21:28"]
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["53:00", "01:00:00", "01:05:00"]
  - course: cmu-agents-f26
    lecture: "12"
    timestamps: ["12:02", "13:31"]
---
# Prefix Caching

Reusing the stored keys and values of a fixed prompt prefix across requests, billed at roughly 10x less than regular input. Providers now offer cache lifetimes such as 5 minutes or 1 hour. You pay to write the cache once and reuse it cheaply within the TTL. Fixed content (instructions, tool definitions, whole documents) must come before variable content (user context, user prompt) to get cache hits.

## Key Points from Sources

- **cme295 Lecture 06**
- **cmu-agents-f26 Lecture 03**
- **cmu-agents-f26 Lecture 12**

## Related Concepts

- [[KV Cache]] (uses) — Caches the KV of the shared prefix
- [[RAG]] (related to) — Makes chunk contextualization cheap by putting the whole document first
- [[KV Cache]] (related to) — Prefix caches store or reconstruct reusable attention state.
- [[Sequence Extension]] (enables) — A preserved prefix lets later steps reuse earlier work.
