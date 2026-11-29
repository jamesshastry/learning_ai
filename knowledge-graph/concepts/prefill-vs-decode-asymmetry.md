---
aliases: ["prefill and decode", "encoding vs token generation", "inference phases", "prefill", "decode"]
tags: [inference, transformers, memory-bandwidth, workload-characterization, llm-serving, performance]
type: concept
first_seen: agentic-ai-summit-2026/03
sources:
  - course: agentic-ai-summit-2026
    lecture: "03"
    timestamps: ["09:57"]
  - course: agentic-ai-summit-2026
    lecture: "72"
    timestamps: ["04:34"]
---
# Prefill vs. Decode Asymmetry

Autoregressive transformer inference is really two workloads with opposite hardware profiles: prefill/encoding is extremely compute-intensive, while autoregressive token generation is memory-bandwidth-bound because every new token requires accessing every model weight.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 03**
- **agentic-ai-summit-2026 Lecture 72**

## Related Concepts

- [[SRAM-Heavy Inference Chips]] (enables) — The decode phase's bandwidth bound is what motivates SRAM-heavy designs.
- [[Photonic Interconnect]] (benchmark for) — the workload-level metrics used to quantify the interconnect's payoff
