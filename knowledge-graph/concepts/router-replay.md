---
aliases: ["R3", "routing replay"]
tags: [mixture-of-experts, reproducibility, rl-infrastructure]
type: concept
first_seen: agentic-ai-summit-2026/116
sources:
  - course: agentic-ai-summit-2026
    lecture: "116"
    timestamps: ["41:06"]
---
# Router Replay

Miles's mechanism for MoE RL training that forces the same request to route to the same experts across runs, removing run-to-run routing variance and making reinforcement learning on mixture-of-experts models fully reproducible.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 116**
