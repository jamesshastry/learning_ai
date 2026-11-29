---
aliases: ["legacy inference serving stack"]
tags: [inference-serving, ai-infrastructure, legacy-assumptions]
type: concept
first_seen: agentic-ai-summit-2026/145
sources:
  - course: agentic-ai-summit-2026
    lecture: "145"
    timestamps: ["00:46", "01:06"]
---
# Chatbot-Era Serving Stack

Today's inference serving infrastructure, designed under chatbot assumptions: one model at a time, static execution paths, independent requests, kernel-level optimization, and homogeneous GPU hardware.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 145**

## Related Concepts

- [[Agentic Dynamism]] (contrasts with) — every chatbot-era assumption is violated by agentic workloads
- [[Hardware Heterogeneity]] (contrasts with) — assumes homogeneous GPUs where agentic infra is mixed silicon
