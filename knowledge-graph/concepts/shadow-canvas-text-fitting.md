---
aliases: ["shadow canvas text measurement"]
tags: [generative-ui, layout, failure-modes]
type: concept
first_seen: config-2026/17
sources:
  - course: config-2026
    lecture: "17"
    timestamps: ["11:17", "11:39"]
---
# Shadow Canvas Text Fitting

GenLatte's workaround for generated text of unknown length and option count. All text was laid out off-screen, every pixel was measured (including button padding and border thickness) to predict line wraps, and font sizes were tuned until everything fit. It removed ellipsized headings but added component complexity and sometimes odd text sizes.

## Key Points from Sources

- **config-2026 Lecture 17**

## Related Concepts

- [[AI-Driven Server-Driven UI]] (related to) — a layout problem that Level 2 creates
- [[Coarse-Grained Widget Catalog]] (part of) — the kind of intelligence a self-aware component bakes in
