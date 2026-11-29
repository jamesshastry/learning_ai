---
aliases: ["multi-model data routing", "model routing", "mixture-of-models"]
tags: [synthetic-data, model-routing, nlp-research, mixture-of-experts, local-inference, cost-efficiency]
type: concept
first_seen: agentic-ai-summit-2026/42
sources:
  - course: agentic-ai-summit-2026
    lecture: "42"
    timestamps: ["03:47"]
  - course: agentic-ai-summit-2026
    lecture: "70"
    timestamps: ["12:45", "13:52", "15:14"]
---
# Mixture of Models

Applying mixture-of-experts routing logic at the system level so the endpoints are whole models — a local model on an AMD Ryzen AI box versus a cloud frontier model — chosen per prompt for cost, quality and privacy reasons.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 42**
- **agentic-ai-summit-2026 Lecture 70**

## Related Concepts

- [[AI Stack Customization]] (enables) — A concrete research technique supporting customization of the data and model layers.
- [[Mixture of Experts]] (extends) — same routing idea with models rather than in-model experts as the endpoints
- [[Semantic Routing]] (enables) — semantic routing is one policy for choosing among the candidate models
