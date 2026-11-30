---
aliases: ["grounding", "citation precision and recall", "post-tool-use hook", "Grounding Hook"]
tags: [grounding, evaluation, trustworthiness, observability, agent-harness, claude-agent-sdk]
type: concept
first_seen: agentic-ai-summit-2026/153
sources:
  - course: agentic-ai-summit-2026
    lecture: "153"
    timestamps: ["05:02"]
  - course: agentic-ai-summit-2026
    lecture: "92"
    timestamps: ["42:51"]
---
# Grounding and Citation Precision

A PostToolUse hook matcher in the Claude Agent SDK that fires after each tool call to log custom telemetry; Fetcherr uses it to record whether the agent's reasoning was actually grounded in the designated quantitative capability tools rather than improvised.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 153**
- **agentic-ai-summit-2026 Lecture 92**

## Related Concepts

- [[Evaluation Surfaces]] (component of) — it is the primary criterion for the insight/read surface
- [[Quantitative Decision Agent]] (component of) — provides the auditability layer of the harness
