---
aliases: ["Inference Phase Separation", "disaggregated LLM serving", "prefill-decode split", "prefill/decode disaggregation", "disaggregated serving", "PD disaggregation", "EPD", "Prefill Disaggregation"]
tags: [architecture, optimization, compute, llm-serving, inference-architecture, disaggregation, serving-architecture, kv-cache, distributed-inference, deployment, parallelism, scaling]
type: concept
first_seen: mse435/02
sources:
  - course: mse435
    lecture: "02"
    timestamps: ["16:02", "16:07", "16:24"]
  - course: agentic-ai-summit-2026
    lecture: "143"
    timestamps: ["01:37", "01:50"]
  - course: agentic-ai-summit-2026
    lecture: "85"
    timestamps: ["05:30", "12:24"]
  - course: agentic-ai-summit-2026
    lecture: "86"
    timestamps: ["05:01"]
---
# Prefill-Decode Disaggregation

The technique of separating AI inference into distinct phases — prefill (processing the input context, compute-intensive) and decode (generating output tokens, memory-bandwidth-intensive) — and running each on optimized hardware, yielding significant efficiency gains.

## Key Points from Sources

- **mse435 Lecture 02**
- **agentic-ai-summit-2026 Lecture 143**
- **agentic-ai-summit-2026 Lecture 85**
- **agentic-ai-summit-2026 Lecture 86**

## Related Concepts

- [[NVLink Fusion]] (enables) — Disaggregation is the key insight that led to the Groq-Nvidia NVLink Fusion architecture.
- [[Hardware Heterogeneity]] (part of) — Prefill-decode separation is one form of heterogeneous compute optimization.
- [[Workload-Aware Model Parallelism]] (contrasts with) — disaggregation changes the workload shape, so the optimal parallelism differs from single-host TP
- [[SGLang]] (component of) — one of SGLang's deployment modes for trillion-parameter models
