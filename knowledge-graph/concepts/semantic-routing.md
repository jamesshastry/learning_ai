---
aliases: ["embedding-based routing", "cosine-similarity routing"]
tags: [semantic-routing, embeddings, model-routing, lemonade]
type: concept
first_seen: agentic-ai-summit-2026/70
sources:
  - course: agentic-ai-summit-2026
    lecture: "70"
    timestamps: ["16:20", "45:12", "47:09"]
---
# Semantic Routing

Routing by embedding the incoming prompt and scoring cosine similarity against operator-defined concepts, sending the request local or cloud when the score crosses a threshold (0.6 for a simple metric lookup, 0.72 for deep modeling).

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 70**

## Related Concepts

- [[Lemonade Router]] (component of) — one of the routing types Lemonade ships alongside keyword and LLM-classifier rules
