---
aliases: ["goal classifier", "goal classifier reward", "binary reward model"]
tags: [reward-learning, classifier, classification, rl]
type: concept
first_seen: cs224r/08
sources:
  - course: cs224r
    lecture: "08"
    timestamps: ["28:43", "30:48", "30:58"]
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Success Classifier Reward

A binary classifier trained on states inside versus outside a goal set (positive success examples and negative failures) whose output is used as the RL reward. It gives a sparse signal and, if fixed, can be exploited by the policy finding states outside the classifier's training distribution.

## Key Points from Sources

- **cs224r Lecture 08**
- **cs4756 Lecture 13**

## Related Concepts

- [[Adversarial Reward Classifier]] (prerequisite for) — The fix for exploitation
- [[Sparse Reward]] (related to) — Classifier reward is sparse
- [[Reward Model]] (related to) — Binary-label variant of supervised reward learning
