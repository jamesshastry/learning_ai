---
aliases: ["multi-backend support", "accelerator plug-in"]
tags: [hardware, tpu, gpu, portability]
type: concept
first_seen: agentic-ai-summit-2026/85
sources:
  - course: agentic-ai-summit-2026
    lecture: "85"
    timestamps: ["13:01", "13:38"]
---
# Hardware Backend Plug-in

vLLM's extension structure that lets 10+ accelerator families (NVIDIA GPU, Google TPU, AMD GPU, and other industry chips) share the engine core while customizing backend-specific parts, motivated by token demand exceeding global GPU supply.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 85**

## Related Concepts

- [[vLLM]] (extends) — extends the engine to all available compute behind a standardized inference API
