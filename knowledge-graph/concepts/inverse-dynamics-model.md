---
aliases: ["inverse model", "video-to-action model"]
tags: [model-based-rl, representation, video, computer-use]
type: concept
first_seen: cs224r/12
sources:
  - course: cs224r
    lecture: "12"
    timestamps: ["24:52", "25:08"]
  - course: cs329z
    lecture: "11"
    timestamps: ["51:22", "53:31"]
---
# Inverse Dynamics Model

A model that looks at video frames and infers the action (click, keystroke) that produced each transition. VideoAgentTrek used one to label 39k YouTube screen-recording tutorials into 1.52M interaction steps. An LM may then backfill the reasoning.

## Key Points from Sources

- **cs224r Lecture 12**
- **cs329z Lecture 11**

## Related Concepts

- [[Model-Based Reinforcement Learning]] (related to) — Alternative to forward prediction models
- [[Computer Use Agent]] (enables) — Turns unlabeled video into CUA training data
