---
aliases: ["disaggregated LLM serving", "prefill-decode split", "prefill/decode disaggregation", "disaggregated serving"]
tags: [llm-serving, inference-architecture, disaggregation, serving-architecture, kv-cache, distributed-inference]
type: concept
first_seen: agentic-ai-summit-2026/143
sources:
  - course: agentic-ai-summit-2026
    lecture: "143"
    timestamps: ["01:37", "01:50"]
  - course: agentic-ai-summit-2026
    lecture: "85"
    timestamps: ["05:30", "12:24"]
---
# Prefill/Decode Disaggregation

A serving topology in which distinct GPU groups run prefill and decode, requiring dynamic KV cache movement from prefill instances to decode instances or to a distributed KV storage pool; the DeepSeek B200 prefill tuning example used this setup.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 143**
- **agentic-ai-summit-2026 Lecture 85**

## Related Concepts

- [[Workload-Aware Model Parallelism]] (contrasts with) — disaggregation changes the workload shape, so the optimal parallelism differs from single-host TP
