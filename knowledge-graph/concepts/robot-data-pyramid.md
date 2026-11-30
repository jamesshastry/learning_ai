---
aliases: ["embodiment-gap data pyramid"]
tags: [robot-learning, data, scaling]
type: concept
first_seen: config-2026/19
sources:
  - course: config-2026
    lecture: "19"
    timestamps: ["17:23", "17:57", "18:49"]
---
# Robot Data Pyramid

The industry pyramid of robot training data. At the top is costly, high-fidelity data from the target hardware with no embodiment gap. Further down is cheaper data with a growing gap, ending in internet-scale video of people doing tasks. Because tactility and interaction can't be fully learned from pixels, sources have to be mixed. The pyramid exists because robotics lacks an internet-scale corpus like the one LLMs had.

## Key Points from Sources

- **config-2026 Lecture 19**

## Related Concepts

- [[Embodiment Gap]] (composes) — trades embodiment gap against data cost
- [[Teleoperation]] (related to) — one of the higher-fidelity tiers
