---
aliases: ["reflecting context into the environment", "three-intervention heuristic"]
tags: [context-engineering, agent-debugging, attention]
type: concept
first_seen: agentic-ai-summit-2026/10
sources:
  - course: agentic-ai-summit-2026
    lecture: "10"
    timestamps: ["06:03"]
---
# Context Back-Propagation

When an agent run requires more than about three human interventions, treat the failure as diagnostic: identify what context the agent lacked and reflect it back into the provisioned environment, so the next reroll pulls the right bits of context just in time without scattering attention.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 10**

## Related Concepts

- [[Agent Harness]] (component of) — each back-propagation pass permanently improves the harness
