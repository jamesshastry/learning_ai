---
aliases: ["deployed policy objective"]
tags: [evaluation, reinforcement-learning]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["12:38", "13:31"]
---
# Deployed Policy Evaluation

Evaluates autonomous RL by the quality of the final learned policy, J(pi) = E over s_1 from the initial state distribution and actions from pi of the sum of rewards. It cares only about performance after learning, as in a robot chef that is trained then deployed repeatedly.

## Key Points from Sources

- **cs224r Lecture 16**

## Related Concepts

- [[Continuing Policy Evaluation]] (contrasts with) — Policy quality after learning versus reward accrued during learning
