---
aliases: ["On-Device Inference", "local hardware", "on-device inference"]
tags: [inference, edge, hardware, efficiency, local-inference, privacy, ownership]
type: concept
first_seen: cs329a/20
sources:
  - course: cs329a
    lecture: "20"
    timestamps: ["43:14", "44:45", "49:38", "51:32"]
  - course: agentic-ai-summit-2026
    lecture: "39"
    timestamps: ["08:11", "04:01"]
---
# Local Inference

Running models with up to about 20B active parameters on laptops, phones, or other local accelerators. About 77% of chat requests are simple tasks, local models now answer 88.7% of the studied queries, and local memory has grown about 126x since 2012. Local chips still lag enterprise chips, for example the Apple M4 Max has about 1.5x lower IPW than a B200.

## Key Points from Sources

- **cs329a Lecture 20**
- **agentic-ai-summit-2026 Lecture 39**

## Related Concepts

- [[Intelligence per Watt]] (uses) — Metric used to compare models and accelerators
- [[Hybrid Local-Cloud Serving]] (component of) — The local half of a hybrid system
- [[Personal AI]] (enables) — shifts control from cloud LLM API providers back to the individual
