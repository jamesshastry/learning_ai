---
aliases: []
tags: [preferences, social-choice, bandits]
type: concept
first_seen: cs234/08
sources:
  - course: cs234
    lecture: "08"
    timestamps: ["1:05:04", "1:06:04", "1:06:28"]
---
# Condorcet, Copeland and Borda Winners

Notions of the best item under pairwise preferences. A Condorcet winner beats every other item with probability above 0.5, a Copeland winner has the most pairwise victories, and a Borda winner maximizes the expected win score (1, 0.5, 0). Dueling-bandit algorithms historically target Copeland winners.

## Key Points from Sources

- **cs234 Lecture 08**

## Related Concepts

- [[Bradley-Terry / Elo Rating]] (related to) — defined over the pairwise probabilities
