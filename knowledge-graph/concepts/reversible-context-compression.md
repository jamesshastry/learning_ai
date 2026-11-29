---
aliases: ["reversible compression", "breadcrumb compression"]
tags: [token-compression, context-engineering, tool-use]
type: concept
first_seen: agentic-ai-summit-2026/51
sources:
  - course: agentic-ai-summit-2026
    lecture: "51"
    timestamps: ["02:39"]
---
# Reversible Context Compression

Compressing a payload before it reaches the model while leaving a breadcrumb that tells the LLM the original is retrievable via a tool call. This makes the compression lazily lossless, preserving accuracy while still cutting tokens — Headroom's stated differentiator from other compression schemes.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 51**

## Related Concepts

- [[Context Intelligence Layer]] (component of) — the compression wedge that Headroom ships first
- [[Context Bloat]] (contrasts with) — directly targets the wasted-context problem
