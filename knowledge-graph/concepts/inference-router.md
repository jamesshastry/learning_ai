---
aliases: ["model router", "LLM router", "routing intelligence to capability", "Model Routers"]
tags: [model-routing, llm-serving, inference-cost, routing, model-selection, cost, inference]
type: concept
first_seen: agentic-ai-summit-2026/152
sources:
  - course: agentic-ai-summit-2026
    lecture: "152"
    timestamps: ["03:50", "06:13"]
  - course: own-your-intelligence-2026
    lecture: "01"
    timestamps: ["11:02"]
---
# Inference Router

A server-side layer sitting between the client and the model providers that dispatches each request to an appropriate model based on task class plus real-time latency, availability, and cost signals, so applications need no hardcoded model choice.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 152**
- **own-your-intelligence-2026 Lecture 01**

## Related Concepts

- [[Plano]] (component of) — Plano is the proxy component that implements the router's reranking
- [[Purpose-Built Routing Model]] (component of) — the 30B model makes the routing decision the router acts on
- [[Open-Weight Readiness]] (complements) — routing lets owned and rented models coexist in one stack
