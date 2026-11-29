---
aliases: ["VCL", "RELAI VCL engine"]
tags: [continual-learning, agent-optimization, verification]
type: concept
first_seen: agentic-ai-summit-2026/50
sources:
  - course: agentic-ai-summit-2026
    lecture: "50"
    timestamps: ["00:12", "01:19", "04:59"]
---
# Verifiable Continual Learning

RELAI's approach to improving a deployed agent from its own experience, in which every observed failure is turned into a test, every proposed change is measured, and every improvement is verified before it lands. It can act on the model, harness, or memory layer of an agent.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 50**

## Related Concepts

- [[Replayable Learning Environment]] (enabled by) — replayable environments are what make agent behavior testable at all
- [[In-Loop Regression Control]] (component of) — the optimizer stage of VCL relies on regression control to avoid backsliding
