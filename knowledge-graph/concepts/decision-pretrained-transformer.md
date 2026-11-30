---
aliases: ["DPT"]
tags: [meta-learning, transformers, exploration]
type: concept
first_seen: cs234/13
sources:
  - course: cs234
    lecture: "13"
    timestamps: ["01:06:18", "01:07:04"]
---
# Decision-Pretrained Transformer

A transformer trained across many bandit or RL tasks to predict the optimal action given an in-context history, like behavior cloning but with optimal-action labels. This mimics Thompson sampling and inherits its guarantees where they apply, while implicitly capturing richer priors such as hidden linear structure.

## Key Points from Sources

- **cs234 Lecture 13**

## Related Concepts

- [[Posterior Sampling]] (related to) — Training to predict the optimal action mimics it
- [[Meta-Reinforcement Learning]] (example of) — Meta-exploration across tasks
