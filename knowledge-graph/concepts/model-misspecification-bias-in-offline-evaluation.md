---
aliases: []
tags: [model-based, offline-rl, bias]
type: concept
first_seen: cs234/10
sources:
  - course: cs234
    lecture: "10"
    timestamps: ["24:53", "27:00", "30:23"]
---
# Model Misspecification Bias in Offline Evaluation

Learning a dynamics model from batch data and planning in it can yield a policy that is worse in the real world even when the model fits held-out data better. When the model is not realizable, the model's own value estimate of its optimal policy differs from the true value, so model accuracy is a poor proxy for policy quality. Fitting with a loss reweighted toward the target policy's state-actions helps.

## Key Points from Sources

- **cs234 Lecture 10**

## Related Concepts

- [[Model-Based Reinforcement Learning]] (contrasts with) — A failure mode of the learn-a-simulator approach
- [[Batch Policy Evaluation]] (part of) — Limitation of model-based evaluation
