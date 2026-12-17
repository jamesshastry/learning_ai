---
aliases: []
tags: [application, data]
type: concept
first_seen: cs153/14
sources:
  - course: cs153
    lecture: "14"
    timestamps: ["20:49", "26:14", "26:21", "27:43", "28:01"]
---
# User Feedback Loop

Getting a model to real users, collecting feedback, and training again. Riachi calls the repeated loop a pseudo RL loop, where users are the environment and you filter their data yourself. Failures from users become a held-out eval set that you spot check but do not hill climb.

## Key Points from Sources

- **cs153 Lecture 14**

## Related Concepts

- [[Reinforcement Learning]] (related to) — The loop works like RL, with real users as the environment.
- [[Jailbreak Attacks]] (related to) — Creative users also try to jailbreak the model in ways you could not think of.
- [[Benchmark]] (contrasts with) — Public use now decides what is good, not only benchmark scores.
