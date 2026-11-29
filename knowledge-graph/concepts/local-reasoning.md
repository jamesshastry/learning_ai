---
aliases: ["Composability", "Agentic Ergonomics"]
tags: [architecture, developer-tools, theory]
type: concept
first_seen: mse435/08
sources:
  - course: mse435
    lecture: "08"
    timestamps: ["34:11", "34:53", "35:50", "36:32"]
---
# Local Reasoning

The code property (exemplified by Tailwind, Next.js, and React) where a component can be reasoned about and reused in isolation without external dependencies or context. It creates economic scalability of code and is a key prerequisite for agentic scalability, because an LLM cannot fit all of humanity's code into its context window (even at 1M tokens). Rauch bet on the aesthetically controversial Tailwind precisely for this property.

## Key Points from Sources

- **mse435 Lecture 08**

## Related Concepts

- [[Peanut Butter and Jelly of Coding Agents]] (prerequisite for) — Composable, locally-reasonable APIs are why agents adopt Vercel's stack.
- [[Block Economy]] (related to) — Local reasoning is what makes code a reusable "block" agents can build on.
