---
aliases: ["Tabular Setting"]
tags: [reinforcement-learning]
type: concept
first_seen: cs221/09
sources:
  - course: cs221
    lecture: "09"
    timestamps: ["17:01", "17:13"]
---
# Tabular Reinforcement Learning

The RL setting where one value Q(s,a) is stored per state-action pair in a lookup table (a dictionary). It works for the small tram MDP but not when states are images or paragraphs of text.

## Key Points from Sources

- **cs221 Lecture 09**

## Related Concepts

- [[Value Function Approximation]] (contrasts with) — the alternative for large state spaces
- [[Q-Function]] (uses) — stores one Q-value per pair
