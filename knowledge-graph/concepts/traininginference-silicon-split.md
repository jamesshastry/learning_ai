---
aliases: ["TPU v8", "TPU 8T/8I"]
tags: [tpu, hardware, inference-scaling]
type: concept
first_seen: agentic-ai-summit-2026/04
sources:
  - course: agentic-ai-summit-2026
    lecture: "04"
    timestamps: ["03:01", "03:19", "04:09"]
---
# Training/Inference Silicon Split

TPU v8 is the first generation to split the main product line into 8T for training and 8I for inference, driven by rapidly rising inference demand. Versus the prior Ironwood generation: 121 FP4 exaflops per training pod (~3x), 11.6 exaflops per inference pod (~10x), and 2–4x memory bandwidth.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 04**

## Related Concepts

- [[Agentic Compute Cost]] (enabled by) — the split responds to inference-heavy agentic workloads
