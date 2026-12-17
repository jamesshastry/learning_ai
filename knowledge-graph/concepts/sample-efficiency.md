---
aliases: ["Data Efficiency", "data efficiency"]
tags: [training, optimization, data, exploration, reinforcement-learning]
type: concept
first_seen: cs153/15
sources:
  - course: cs153
    lecture: "15"
    timestamps: ["30:33", "30:49", "31:25", "33:59"]
  - course: cs234
    lecture: "11"
    timestamps: ["05:49", "06:53", "08:32"]
---
# Sample Efficiency

How much real-world data an algorithm needs to learn good decisions, as opposed to how much computation it uses. With simulators such as Atari or Go the two blur, but with patients, students or ad customers samples are scarce. This motivates strategic data gathering.

## Key Points from Sources

- **cs153 Lecture 15**
- **cs234 Lecture 11**

## Related Concepts

- [[Model-Based Reinforcement Learning]] (enabled by) — The team uses model-based methods to make better use of its data.
- [[Active Learning]] (related to) — Choosing the next experiments well is one way to use samples well.
- [[High-Throughput Autonomous Lab]] (related to) — Lab size sets the limit on how many samples the team can get.
- [[Exploration vs Exploitation]] (prerequisite for) — Scarce data makes the choice of what to sample critical
