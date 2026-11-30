---
aliases: ["Direct Preference Optimization", "Direct Alignment"]
tags: [post-training, alignment, preference, preference-optimization, rlhf, llm, training]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["01:06:14", "01:08:02", "01:10:49"]
  - course: cs224r
    lecture: "09"
    timestamps: ["35:49", "39:08", "45:09", "53:03"]
  - course: cs234
    lecture: "09"
    timestamps: ["26:15", "32:05", "41:15"]
  - course: cs336
    lecture: "15"
    timestamps: ["15:00"]
---
# DPO

Direct Preference Optimization fine-tunes a language model directly on preference pairs with a binary classification loss on the log-ratios $\beta\log(\pi_\theta/\pi_{ref})$ of the preferred and dispreferred responses. It is derived by substituting the closed-form KL-regularized optimal policy into the Bradley-Terry reward loss, so the partition function cancels and no separate reward model, sampling or RL loop is needed. It optimizes the same objective as RLHF but is simple and computationally cheap.

## Key Points from Sources

- **cme295 Lecture 03**
- **cs224r Lecture 09**
- **cs234 Lecture 09**
- **cs336 Lecture 15**

## Related Concepts

- [[RLHF]] (contrasts with) — Simpler and supervised, but off-policy
- [[Bradley-Terry / Elo Rating]] (uses) — Same pairwise sigmoid loss structure
- [[KL Divergence]] (uses) — Beta controls drift from the reference
- [[Closed-Form KL-Regularized Optimal Policy]] (uses) — The reward-policy transformation is the heart of the derivation
- [[Direct Preference Optimization: Your Language Model is Secretly a Reward Model]] (related to) — The paper presented by the guests
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
