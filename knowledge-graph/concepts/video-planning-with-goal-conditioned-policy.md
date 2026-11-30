---
aliases: ["video prediction for planning"]
tags: [world-models, planning]
type: concept
first_seen: cs224r/18
sources:
  - course: cs224r
    lecture: "18"
    timestamps: ["13:32", "14:01"]
---
# Video Planning with Goal-Conditioned Policy

Instead of predicting the outcome of specific actions, train a model from the current state to future video on demonstrations only, predict what a good future looks like, and run a goal-conditioned policy toward the predicted video. This sidesteps the out-of-distribution action problem because the model is used for planning outcomes, not evaluating actions.

## Key Points from Sources

- **cs224r Lecture 18**

## Related Concepts

- [[Goal-Conditioned Reinforcement Learning]] (uses) — A goal-conditioned policy executes the predicted video plan
- [[Action-Conditioned Video Model]] (contrasts with) — Does not condition on actions
