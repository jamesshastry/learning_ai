---
aliases: ["TTFT"]
tags: [inference, serving, metrics, latency, voice-agents, inference-efficiency]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["01:11:20", "01:12:27", "01:13:17"]
  - course: agentic-ai-summit-2026
    lecture: "61"
    timestamps: ["08:18"]
---
# Time to First Token

The latency from issuing a request to receiving the first output token, roughly queueing time plus prefill time. Along with time per output token (TPOT) it is the main serving metric infra teams optimize. Time to last token (TTLT) depends heavily on workload (for example long reasoning outputs) and says less about system quality.

## Key Points from Sources

- **cme295 Lecture 05**
- **agentic-ai-summit-2026 Lecture 61**

## Related Concepts

- [[Prefill vs Decode]] (related to) — TTFT reflects prefill; TPOT reflects autoregressive decode
- [[KV Cache]] (related to) — Cached prompts and prior turns reduce effective prefill time
- [[Mercury]] (benchmark for) — Mercury 2 does reasoning at lower TTFT than non-reasoning GPT-4.1.
