---
aliases: ["RLE", "Private E-vals", "environment service", "agent sandbox runtime", "RL Environment and Private Evals"]
tags: [training, optimization, data, architecture, rl-environments, sandbox, infrastructure, open-source]
type: concept
first_seen: cs153/12
sources:
  - course: cs153
    lecture: "12"
    timestamps: ["08:12", "08:16", "09:40", "10:24"]
  - course: agentic-ai-summit-2026
    lecture: "58"
    timestamps: ["05:04", "09:37", "10:54"]
---
# Reinforcement Learning Environment

Cloud-native infrastructure providing reusable sandbox-lifecycle primitives so hundreds of thousands of agents can run in parallel and generate trajectories. The runtime acts like an operating system for agents — an orchestration and virtualization layer over container images with a clean agent-facing interface.

## Key Points from Sources

- **cs153 Lecture 12**
- **agentic-ai-summit-2026 Lecture 58**

## Related Concepts

- [[Hill Climbing Machine]] (part of) — RL environments and private evals are the constructs the hill climbing machine operates on.
- [[Scout Autopilot Agent]] (related to) — The company welcomes any model into its gym; agents then operate against those environments and evals.
- [[Agentic Modeling]] (enables) — environments are the source of agentic training data, unlike scraped web text
- [[Agent Harness]] (contrasts with) — community infrastructure work targeted harnesses, leaving environments as the gap
