---
aliases: ["few-step distillation", "Flash Dreams"]
tags: [distillation, real-time-inference, diffusion, efficiency]
type: concept
first_seen: agentic-ai-summit-2026/59
sources:
  - course: agentic-ai-summit-2026
    lecture: "59"
    timestamps: ["10:52", "11:51", "12:26"]
---
# Diffusion Step Distillation

Compressing a many-step diffusion sampler into a few steps, plus implementation tricks, to reach real-time generation. Released as Flash Dreams and pluggable onto different world-model architectures; it took 5-second clips from ~5 minutes of GPU time to real-time interactive.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 59**

## Related Concepts

- [[Causal Video Diffusion]] (enables) — makes the causal generator fast enough to be driven interactively
