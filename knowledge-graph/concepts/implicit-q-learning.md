---
aliases: ["IQL"]
tags: [offline-rl, value-learning]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: ["1:02:28", "1:05:24", "1:07:09"]
  - course: cs224r
    lecture: "08"
    timestamps: ["02:07", "03:08", "07:14"]
---
# Implicit Q-Learning

Fits V with the expectile loss on Q, fits Q with MSE against r plus gamma V(s'), and extracts a policy with AWR. It never queries Q on OOD actions, trains the policy only on data actions, and decouples actor and critic training. Policy improvement is implicit, and it is strong for offline-to-online fine-tuning.

## Key Points from Sources

- **cs224r Lecture 07**
- **cs224r Lecture 08**

## Related Concepts

- [[Expectile Regression]] (uses) — Fits V toward a higher expectile
- [[Advantage-Weighted Regression]] (uses) — Policy extraction step
- [[Diffusion Policy]] (related to) — IDQL variant uses diffusion policies
- [[Offline Reinforcement Learning]] (part of) — Avoids OOD queries entirely
