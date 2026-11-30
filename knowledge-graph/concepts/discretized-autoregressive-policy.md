---
aliases: ["tokenized action prediction", "autoregressive action model"]
tags: [imitation-learning, generative-models, autoregressive]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["26:14", "32:49", "44:50"]
---
# Discretized Autoregressive Policy

Each continuous action dimension is binned and the policy predicts a categorical distribution per dimension, conditioning each on previously chosen dimensions, like a language model. It can match arbitrary distributions up to bin width while avoiding an intractable joint over all bins. It is trained with cross-entropy on binned dataset actions.

## Key Points from Sources

- **cs224r Lecture 02**

## Related Concepts

- [[Vision-Language-Action Model]] (component of) — Used by OpenVLA, Waymo EMMA and Wayve LINGO-2
- [[Behavior Cloning Log-Likelihood Objective]] (uses) — Reduces to per-dimension cross-entropy
