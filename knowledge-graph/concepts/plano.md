---
aliases: ["Plano proxy"]
tags: [open-source, proxy, model-routing, observability]
type: concept
first_seen: agentic-ai-summit-2026/152
sources:
  - course: agentic-ai-summit-2026
    lecture: "152"
    timestamps: ["07:13"]
---
# Plano

The open-source proxy in DigitalOcean's routing stack that receives requests, consults the routing model for a candidate model set, then reranks that set using live cost, latency, and availability telemetry from pluggable observability backends.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 152**

## Related Concepts

- [[Inference Router]] (component of) — Plano is the request-path half of the router architecture
