---
aliases: ["runtime control layer", "ArmorIQ control plane"]
tags: [runtime-guardrails, policy-enforcement, architecture]
type: concept
first_seen: agentic-ai-summit-2026/53
sources:
  - course: agentic-ai-summit-2026
    lecture: "53"
    timestamps: ["02:36"]
---
# Adaptive Runtime Control Layer

A mediating layer that sits between the agent, the LLMs, the policy systems, and the surfaces the agent acts on, evaluating planned actions at runtime and blocking those that are not aligned with the agent's intent.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 53**

## Related Concepts

- [[Agent Plan Capture]] (component of) — capturing the plan from the agent framework is the layer's input stage
- [[Action Surface]] (enables) — the layer gates every action before it reaches a surface
