---
aliases: []
tags: [architecture, capacity, scaling]
type: concept
first_seen: cs312/15
sources:
  - course: cs312
    lecture: "15"
    timestamps: []
---
# Depth-Width Tradeoff

At a fixed parameter count, final loss is U-shaped in the aspect ratio W/D. In the quiz, super wide (D1, W1280) reached NLL 3.43 and super narrow (D62, W192) reached 3.02, against 2.93 for the normal d8/W512. Regret is larger from going too wide than from going too deep, so go deeper at fixed parameters.

## Key Points from Sources

- **cs312 Lecture 15**

## Related Concepts

- [[Looped Transformer]] (related to) — both trade unique parameters against depth of compute
- [[Scaling Laws]] (related to) — best-LR loss vs parameters collapses across aspect ratios
