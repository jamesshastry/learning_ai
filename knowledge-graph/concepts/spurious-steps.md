---
aliases: ["spurious reasoning steps"]
tags: [llm-reasoning, generalization]
type: concept
first_seen: cs224r/10
sources:
  - course: cs224r
    lecture: "10"
    timestamps: ["28:35", "29:39", "30:44"]
---
# Spurious Steps

Incorrect or irrelevant steps in a solution that the model recovers from, so the final answer is still right. Training on such traces can teach associations that derail the model on new prompts, and their count grows as self-imitation is scaled up.

## Key Points from Sources

- **cs224r Lecture 10**

## Related Concepts

- [[Causal Confusion]] (related to) — Analogous spurious-association problem in imitation learning
- [[Step-Level Advantage]] (contrasts with) — Spurious steps show up as low or negative advantage
