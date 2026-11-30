---
aliases: ["multi-model chaining"]
tags: [model-chaining, generative-image, generative-video]
type: concept
first_seen: config-2026/21
sources:
  - course: config-2026
    lecture: "21"
    timestamps: ["06:37", "08:34", "11:54"]
---
# Model Chaining

Passing one model's output into a different model that is better at the next step. In the demo a text-to-image result went into an edit model (Nano Banana Pro) for relighting and re-staging, and then into an image-to-video model (Grok Imagine) as the first frame.

## Key Points from Sources

- **config-2026 Lecture 21**

## Related Concepts

- [[Node-Based AI Workflow]] (part of) — chains are expressed as connected model nodes
- [[Prompt Chaining]] (related to) — the multimodal analogue of chaining LLM calls
