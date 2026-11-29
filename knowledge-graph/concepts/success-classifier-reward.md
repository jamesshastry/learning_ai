---
aliases: ["goal classifier", "binary reward model"]
tags: [reward-learning, classification, rl]
type: concept
first_seen: cs4756/13
sources:
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Success Classifier Reward

Training a classifier R_theta(s,a,s') to predict binary success labels y_i in {0,1}: theta* = argmax sum log R_theta(y_i | s_i'). The learned P(success|s') serves as a dense reward signal during RL training. Useful when labeling success/failure is easier than assigning scalar rewards.

## Key Points from Sources

- **cs4756 Lecture 13**

## Related Concepts

- [[Supervised Reward Learning]] (related to) — Binary-label variant of supervised reward learning
