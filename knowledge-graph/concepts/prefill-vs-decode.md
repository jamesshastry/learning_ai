---
aliases: ["prefill and decode", "prefill phase", "decode phase", "inference phases", "encoding vs token generation", "prefill", "decode", "Prefill vs. Decode Asymmetry"]
tags: [inference, systems, optimization, transformers, memory-bandwidth, workload-characterization, llm-serving, performance]
type: concept
first_seen: cs329z/02
sources:
  - course: cs329z
    lecture: "02"
    timestamps: ["52:45", "54:46", "55:04", "57:26"]
  - course: cs336
    lecture: "10"
    timestamps: ["08:15"]
  - course: agentic-ai-summit-2026
    lecture: "03"
    timestamps: ["09:57"]
  - course: agentic-ai-summit-2026
    lecture: "72"
    timestamps: ["04:34"]
---
# Prefill vs Decode

The two phases of LLM inference. Prefill processes the whole prompt in one forward pass, doing many matmuls over little data, so it is compute-bound and measured by time to first token. Decode generates one token at a time while rereading the KV cache, so it is memory-bound and measured by time per output token. The roofline model explains why each is limited differently.

## Key Points from Sources

- **cs329z Lecture 02**
- **cs336 Lecture 10**
- **agentic-ai-summit-2026 Lecture 03**
- **agentic-ai-summit-2026 Lecture 72**

## Related Concepts

- [[KV Cache]] (uses) — Decode depends on cached K and V
- [[Speculative Decoding]] (enables) — Speculative decoding better saturates compute during decode
- [[Roofline Analysis]] (uses) — Compute-bound vs memory-bound framing
- [[KV Cache]] (related to) — KV cache is built during prefill and read during each decode step
- [[SRAM-Heavy Inference Chips]] (enables) — The decode phase's bandwidth bound is what motivates SRAM-heavy designs.
- [[Photonic Interconnect]] (benchmark for) — the workload-level metrics used to quantify the interconnect's payoff
