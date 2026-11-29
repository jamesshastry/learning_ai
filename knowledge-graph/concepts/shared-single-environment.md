---
aliases: ["single environment", "one environment"]
tags: [post-training, agentic-pipelines, reinforcement-learning, infrastructure]
type: concept
first_seen: agentic-ai-summit-2026/95
sources:
  - course: agentic-ai-summit-2026
    lecture: "95"
    timestamps: ["04:58"]
---
# Shared Single Environment

One execution environment, with the same tools and the same data format, reused across synthetic data generation, SFT tuning, and RL tuning so that generation-time and training-time behavior cannot drift out of sync.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 95**

## Related Concepts

- [[Document-Based Synthetic Data Generation]] (component of) — SDG runs inside the shared environment using the same tools as training
- [[Multi-Turn Financial Reasoning]] (enables) — consistent tool/format contract lets RL train the same tool-calling loop that generated the data
