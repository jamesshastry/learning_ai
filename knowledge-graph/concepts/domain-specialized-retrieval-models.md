---
aliases: ["smaller retrieval algorithms", "1B and 2B specialized models"]
tags: [small-language-models, retrieval, fine-tuning]
type: concept
first_seen: agentic-ai-summit-2026/57
sources:
  - course: agentic-ai-summit-2026
    lecture: "57"
    timestamps: ["03:00", "03:36"]
---
# Domain-Specialized Retrieval Models

Small models (1B–2B parameters rather than very large ones) embedded with a domain knowledge representation and trained to retrieve the most relevant results for a user's context. Introduced because giving an agent harness all the tools and primitives did not scale.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 57**

## Related Concepts

- [[Knowledge Representation of Domain Expertise]] (enabled by) — the domain encoding is what gets embedded into the small model
- [[Token Maximizing]] (enables) — filtering junk results cuts the tokens an agent burns per task
