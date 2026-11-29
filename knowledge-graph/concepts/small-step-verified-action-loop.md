---
aliases: ["one small thing at a time", "small verified actions"]
tags: [verification-loop, agent-design, coding-agents]
type: concept
first_seen: agentic-ai-summit-2026/107
sources:
  - course: agentic-ai-summit-2026
    lecture: "107"
    timestamps: ["01:08", "01:49", "02:29"]
---
# Small-Step Verified Action Loop

Doing very small actions and immediately verifying each one instead of taking big planning steps, so that failures a small model cannot reason about — like compiling into a temp directory but executing elsewhere — are caught at once.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 107**

## Related Concepts

- [[Self-Verification Gap]] (contrasts with) — Externalizes verification precisely because the model cannot self-verify.
