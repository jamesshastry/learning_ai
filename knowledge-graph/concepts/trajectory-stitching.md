---
aliases: []
tags: [reinforcement-learning, offline-rl, dynamic-programming]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: ["28:14", "36:41"]
  - course: cs224r
    lecture: "T1"
    timestamps: ["32:10", "32:36"]
---
# Trajectory Stitching

The ability of an offline RL method to combine good segments from different trajectories, for example learning a path from s1 to s9 from one trajectory good over s1 to s3 and another good over s7 to s9. Vanilla imitation averages actions instead, and filtering drops bad trajectories whole. It does not require trajectories to share exact states because a neural network generalizes between similar states.

## Key Points from Sources

- **cs224r Lecture 07**
- **cs224r Lecture T1**

## Related Concepts

- [[Advantage-Weighted Regression]] (enables) — Advantage weights steer the policy toward the good outcome
- [[Imitation Learning]] (contrasts with) — Imitation cannot stitch
- [[Fitted Q-Value Iteration]] (related to) — Stitching is a consequence of one-step backups
