---
aliases: ["Lai and Robbins theorem"]
tags: [bandits, theory]
type: concept
first_seen: cs234/11
sources:
  - course: cs234
    lecture: "11"
    timestamps: ["36:03", "36:23", "36:45"]
---
# Lai-Robbins Lower Bound

Asymptotically any algorithm has total regret at least $\log t\sum_{a:\Delta_a>0}\Delta_a/D_{KL}(R_a\|R_{a^*})$. It is an instance-dependent bound showing hard problems have arms with similar distributions but different means. Because it is logarithmic, sublinear regret is not ruled out.

## Key Points from Sources

- **cs234 Lecture 11**

## Related Concepts

- [[KL Divergence]] (uses) — Gap divided by KL between arm and optimal distributions
- [[Upper Confidence Bound]] (related to) — UCB matches the logarithmic rate
