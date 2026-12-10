---
aliases: ["Lost in Multi-Turn Conversation"]
tags: [failure-mode, long-horizon, reliability]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["30:50", "32:10", "34:00"]
---
# Long-Horizon Degradation

The "wrong context" accident: over a long interaction the agent loses track and does not recover. When the same task is spread over many turns instead of one message, models make wrong early assumptions and keep patching them; aptitude drops about 15% and unreliability more than doubles (Laban et al.). In CodeClash, agents fill their own workspace with throwaway files and then must re-read that mess each round.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[CodeClash]] (related to) — Messy workspaces worsen the agent's own context
- [[Overclaiming]] (related to) — Sibling accident type in the taxonomy
