---
aliases: ["Implicit Reward Model"]
tags: [dpo, evaluation]
type: concept
first_seen: cs234/09
sources:
  - course: cs234
    lecture: "09"
    timestamps: ["42:53", "43:44", "44:46"]
---
# DPO Implicit Reward

The reward $\beta\log(\pi_\theta(y|x)/\pi_{ref}(y|x))$ that a DPO-trained policy implicitly defines, so the language model is both a generative policy and a discriminative reward model. On RewardBench it scores as well as or better than explicit reward models. Running PPO on it with perfect optimization would recover the DPO policy.

## Key Points from Sources

- **cs234 Lecture 09**

## Related Concepts

- [[DPO]] (component of) — The reward DPO fits
- [[Reward Model]] (contrasts with) — Implicit versus separately parameterized
