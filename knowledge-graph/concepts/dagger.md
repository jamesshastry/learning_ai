---
aliases: ["dataset aggregation", "Dataset Aggregation", "DAGGER"]
tags: [imitation-learning, interventions, robotics, interactive, algorithm, model-free]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["58:45", "01:00:48", "01:02:12"]
  - course: cs224r
    lecture: "17"
    timestamps: ["12:38", "28:17"]
  - course: cs234
    lecture: "07"
    timestamps: ["01:00:00", "01:01:43", "01:03:00"]
  - course: cs234
    lecture: "08"
    timestamps: ["02:41", "08:09", "57:15"]
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# DAgger

An iterative imitation learning algorithm that fixes behavior cloning's distribution shift. Starting from an initial (possibly BC) policy and empty buffer, each iteration: (1) rolls out the current learner π_i in the real world to collect visited states, (2) queries the expert for optimal actions π*(s) on those learner states, (3) aggregates the labeled data into the buffer, and (4) retrains the learner on the aggregated dataset. The best policy across iterations is selected. By training on the learner's own state distribution, it eliminates the compounding-error gap of BC.

## Key Points from Sources

- **cs224r Lecture 02**
- **cs224r Lecture 17**
- **cs234 Lecture 07**
- **cs234 Lecture 08**
- **cs4756 Lecture 20**

## Related Concepts

- [[Compounding Error]] (related to) — Fixes the drift problem
- [[Human-Gated DAgger]] (related to) — More practical variant
- [[Imitation Learning]] (part of) — Interactive imitation algorithm
- [[Distribution Shift]] (related to) — Student on-policy rollouts fix the train-test mismatch
- [[Imitation Learning]] (uses) — Retrains by behavior cloning on aggregated data
- [[Compounding Error]] (contrasts with) — Avoids it via on-policy relabeling
- [[Imitation Learning]] (contrasts with) — needs ongoing expert queries
