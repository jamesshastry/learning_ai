---
aliases: ["Reinforcement Learning from Human Feedback", "RLHF", "classic post-training"]
tags: [training, safety, post-training, alignment, rl, reinforcement-learning, llm]
type: concept
first_seen: MIT15.773/09
sources:
  - course: MIT15.773
    lecture: "09"
    timestamps: ["50:00"]
  - course: cme295
    lecture: "03"
    timestamps: ["52:31", "52:40", "01:01:49"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["03:04", "01:08:16"]
  - course: cs336
    lecture: "15"
    timestamps: ["15:00"]
  - course: mit-6s191
    lecture: "05"
    timestamps: ["54:25", "55:01"]
---
# Reinforcement Learning from Human Feedback

A two-stage preference-tuning method: first train a reward model on human pairwise preference data, then freeze it and use RL to update the LLM to maximize reward while penalizing deviation from the reference (SFT) model. It is on-policy because it learns from the model's own generations.

## Key Points from Sources

- **MIT15.773 Lecture 09**
- **cme295 Lecture 03**
- **cs294-agentic-f25 Lecture 01**
- **cs336 Lecture 15**
- **mit-6s191 Lecture 05**

## Related Concepts

- [[Large Language Model]] (related to) — RLHF aligns pretrained LLMs to be more helpful, harmless, and honest
- [[Fine-Tuning]] (related to) — RLHF is a specialized form of fine-tuning using reinforcement learning
- [[Reward Model]] (uses) — Frozen reward model scores policy outputs
- [[DPO]] (contrasts with) — DPO removes the reward model and RL loop but becomes off-policy
- [[Reward Hacking]] (related to) — Reference-model penalty mitigates exploitation of the reward model
- [[Supervised Fine-Tuning]] (builds on) — RLHF typically follows an initial SFT stage
- [[Reward Model]] (requires) — RLHF needs a reward model to score model outputs
- [[Transformer]] (related to) — Foundational concept in modern LLM development
- [[Policy Gradient]] (uses) — RLHF applies policy gradient methods to optimize language model outputs.
