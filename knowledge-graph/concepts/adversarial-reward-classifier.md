---
aliases: ["classifier retrained with policy negatives"]
tags: [reward-learning, adversarial-training]
type: concept
first_seen: cs224r/08
sources:
  - course: cs224r
    lecture: "08"
    timestamps: ["32:38", "33:50", "35:33", "36:42"]
---
# Adversarial Reward Classifier

A goal classifier that is updated during RL by adding states the policy visits as negative examples, with positives and negatives balanced 50/50. This keeps the policy from exploiting classifier weaknesses. Mislabeled true positives are tolerable because balancing keeps true successes above 0.5, and regularization is important.

## Key Points from Sources

- **cs224r Lecture 08**

## Related Concepts

- [[Generative Adversarial Network]] (example of) — Classifier is the discriminator and the policy is the generator
- [[Success Classifier Reward]] (composes) — Extends the fixed classifier with online negatives
