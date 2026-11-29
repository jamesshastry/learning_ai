---
aliases: ["token-level reward", "reward model family for steering"]
tags: [reward-models, inference-efficiency, decoding]
type: concept
first_seen: agentic-ai-summit-2026/114
sources:
  - course: agentic-ai-summit-2026
    lecture: "114"
    timestamps: ["05:04"]
---
# Token-Level Reward Model

A purpose-designed family of reward models that score generations at the token level rather than only at trajectory level, cutting the cost of controlled decoding by orders of magnitude and permitting steering before the thinking process is committed.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 114**

## Related Concepts

- [[Transfer Q-star]] (extends) — Fixes the prohibitive latency of trajectory-reward autocompletion.
- [[Controlled Decoding]] (enables) — Makes any-time runtime steering practical without training the base model.
