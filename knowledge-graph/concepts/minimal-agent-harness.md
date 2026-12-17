---
aliases: ["lightweight harness", "minimal scaffold"]
tags: [agents, harness, coding-agents, agent-harness, tooling, comparison]
type: concept
first_seen: cme295/09
sources:
  - course: cme295
    lecture: "09"
    timestamps: ["01:28:37", "01:30:59", "01:31:07", "01:31:12"]
  - course: agentic-ai-summit-2026
    lecture: "107"
    timestamps: ["04:28", "05:02"]
---
# Minimal Agent Harness

Keeping almost nothing in the harness, with Pi as the example: a 200-word prompt, just four tools, and good performance anyway. Minimalism gains traction because memory can pollute context, self-updating docs turn stale in patches, and skills carry oddities from previous models. Shervine keeps all his own memory off and tells students to revisit every fancy feature.

## Key Points from Sources

- **cme295 Lecture 09**
- **agentic-ai-summit-2026 Lecture 107**

## Related Concepts

- [[Pi Agent Harness]] (related to) — Pi is the example given
- [[Agentic Harness]] (contrasts with) — Fewer features, by choice
- [[Agent Skill]] (related to) — Skills can carry old model failure modes forward
- [[Memory Systems (Agentic Systems)]] (related to) — Saved preferences can pollute the context
- [[Context Minimization for Small LLMs]] (enables) — Small harnesses keep the prompt surface small enough for tiny local models.
