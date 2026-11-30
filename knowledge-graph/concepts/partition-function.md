---
aliases: ["Normalizing Constant Z(x)"]
tags: [derivation, probability]
type: concept
first_seen: cs234/09
sources:
  - course: cs234
    lecture: "09"
    timestamps: ["28:57", "29:06", "31:53"]
---
# Partition Function

The sum over every possible response of the reference probability times exponentiated reward, $Z(x)$, which normalizes the optimal policy. It is intractable, but depends only on the prompt, so it cancels when taking the difference of rewards for two responses to the same prompt.

## Key Points from Sources

- **cs234 Lecture 09**

## Related Concepts

- [[Closed-Form KL-Regularized Optimal Policy]] (component of) — The normalizer of the optimal policy
- [[DPO]] (related to) — Cancels in the DPO loss
