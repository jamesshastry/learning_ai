---
aliases: ["idle wait", "keep-warm timeout"]
tags: [resource-efficiency, kubernetes, anti-pattern, cold-start]
type: concept
first_seen: agentic-ai-summit-2026/75
sources:
  - course: agentic-ai-summit-2026
    lecture: "75"
    timestamps: ["03:51", "04:28"]
---
# Idle Timeout Hold

The prevailing workaround for slow pod startup: after an agent finishes a turn, keep its pod alive waiting for the next event rather than paying restart cost again. The wait ranges from tens of seconds to tens of minutes depending on the agent's startup profile, and during it the pod strands resources no one else can use — per agent, per user.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 75**

## Related Concepts

- [[Agent Substrate]] (contrasts with) — the specific cost Agent Substrate was built to eliminate
