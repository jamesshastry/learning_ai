---
aliases: ["SWE-Prime"]
tags: [sft, data-selection, trajectories]
type: concept
first_seen: cs329z/12
sources:
  - course: cs329z
    lecture: "12"
    timestamps: ["57:40", "59:24", "01:00:25"]
---
# Segment-Level Trajectory Selection

SWE-Prime selects trajectories by process quality, then scores segments by contribution, risk and learnability and trains only on good actions. Successful runs can contain ineffective, redundant or risky steps. A 10% subset beats all successful trajectories (gains up to 12.2% on SWE-bench Pro, 24.2% on Verified).

## Key Points from Sources

- **cs329z Lecture 12**

## Related Concepts

- [[Supervised Fine-Tuning]] (part of) — Selection and loss masking for SFT
- [[Trajectory Loss Mask]] (uses) — Masks out low-quality actions
