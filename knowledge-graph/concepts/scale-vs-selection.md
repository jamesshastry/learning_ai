---
aliases: ["Orchard"]
tags: [scaling, data-selection, sft]
type: concept
first_seen: cs329z/12
sources:
  - course: cs329z
    lecture: "12"
    timestamps: ["01:09:55", "01:11:15"]
---
# Scale vs Selection

Orchard held base model, SFT recipe and harness fixed and varied data size (512-2,048) and selection strategy. Going from 512 to 2,048 trajectories gave +8.2 points for the worst strategy, more than the 5.5-point spread across strategies at 512, so scale dominates. Filtering is most valuable when the candidate pool is limited.

## Key Points from Sources

- **cs329z Lecture 12**

## Related Concepts

- [[Less Is More for Agents]] (contrasts with) — Reconciled by pool size
- [[Supervised Fine-Tuning]] (related to) — Results are SFT-only resolve rates on SWE-bench Verified
