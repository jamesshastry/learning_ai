---
aliases: ["auto-generated pull requests", "AI-generated harness changes"]
tags: [agent-harness, llm-analytics, automation]
type: concept
first_seen: agentic-ai-summit-2026/11
sources:
  - course: agentic-ai-summit-2026
    lecture: "11"
    timestamps: ["04:18", "04:35", "06:57"]
---
# Auto-Generated Harness PRs

A pipeline that routes each anomalous trace through frontier-LLM analytics to diagnose what went wrong and then immediately emits a pull request against the harness. At Replit the vast majority of harness changes are produced this way.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 11**

## Related Concepts

- [[Semantic Trace Clustering]] (enabled by) — Only anomalous clusters get promoted to LLM analysis and PR generation.
- [[Human-in-the-Loop Ship Decisions]] (enables) — The generated PRs are what the AI engineer must then adjudicate.
