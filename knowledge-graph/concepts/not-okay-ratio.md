---
aliases: ["not-okay ratio", "instability indicator"]
tags: [training-stability, reinforcement-learning, diagnostics]
type: concept
first_seen: agentic-ai-summit-2026/88
sources:
  - course: agentic-ai-summit-2026
    lecture: "88"
    timestamps: ["02:26"]
---
# Not Okay Ratio

An ad-hoc training-stability metric invented during the Kevin-32B run: the base model habitually began every chain of thought with the word "okay," so the team measured how often that opening deviated or grew frantic. A rising ratio was an early indicator that the run would eventually diverge.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 88**

## Related Concepts

- [[Multi-Turn Agentic RL]] (component of) — used to monitor the Kevin-32B multi-turn RL training runs
