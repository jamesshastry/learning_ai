---
aliases: ["reward learning from human preferences", "Learning from Pairwise Comparisons"]
tags: [reward-learning, human-feedback, rlhf]
type: concept
first_seen: cs224r/08
sources:
  - course: cs224r
    lecture: "08"
    timestamps: ["45:04", "46:22", "49:43", "55:55"]
  - course: cs234
    lecture: "08"
    timestamps: ["57:31", "1:00:36"]
---
# Preference-Based Reward Learning

Learning a reward network r_theta from pairwise comparisons of trajectories (full or partial). Each label says the winner should have higher summed reward than the loser, and the model is trained by maximum likelihood of the winner under a sigmoid of the reward difference. It can run on a fixed dataset or in the loop of online RL.

## Key Points from Sources

- **cs224r Lecture 08**
- **cs234 Lecture 08**

## Related Concepts

- [[Bradley-Terry / Elo Rating]] (uses) — Sigmoid of reward difference as preference probability
- [[RLHF]] (prerequisite for) — Reward model stage of RLHF
