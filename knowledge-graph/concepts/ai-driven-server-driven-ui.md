---
aliases: ["Level 2 GenUI"]
tags: [generative-ui, server-driven-ui, ai-product-design]
type: concept
first_seen: config-2026/17
sources:
  - course: config-2026
    lecture: "17"
    timestamps: ["09:14", "09:47", "10:13"]
---
# AI-Driven Server-Driven UI

Level 2 of the spectrum: an LLM in the server half of a split UI decides in real time what to show within a bounded region, so the UI is no longer deterministic. GenLatte was Level 2: Gemini-authored questions went to the client as UI directives rendered by a catalog of card widgets.

## Key Points from Sources

- **config-2026 Lecture 17**

## Related Concepts

- [[GenUI Adoption Spectrum]] (part of) — the first true GenUI tier
- [[Coarse-Grained Widget Catalog]] (uses) — Level 2 typically hands the model high-level components
- [[Shadow Canvas Text Fitting]] (related to) — unknown generated content forced this layout workaround
