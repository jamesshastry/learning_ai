---
aliases: ["causal autoregressive video model", "interactive world model"]
tags: [architecture, infrastructure, diffusion-models, autoregressive, distillation, real-time]
type: concept
first_seen: cs153/14
sources:
  - course: cs153
    lecture: "14"
    timestamps: ["41:40", "42:12", "42:56", "43:15", "43:52"]
  - course: agentic-ai-summit-2026
    lecture: "24"
    timestamps: ["08:12", "09:11"]
---
# Real-Time Interactive World Model

A foundation video diffusion model, originally bidirectional, converted to be autoregressive and causal and then distilled to run in real time. Interactivity lets a user or agent explore counterfactual action branches with frames generated on the fly, including simultaneous actions by multiple agents.

## Key Points from Sources

- **cs153 Lecture 14**
- **agentic-ai-summit-2026 Lecture 24**

## Related Concepts

- [[World Model]] (example of) — Genie generates environments the user can interact with.
- [[Serving-Bound Training]] (related to) — The model must be servable and still good enough to use.
- [[Inference at Scale]] (related to) — Current inference works well for text, but multimodal output is far larger.
- [[World Model]] (extends) — Adds real-time action conditioning and counterfactual exploration to a world model.
