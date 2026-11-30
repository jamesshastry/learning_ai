---
aliases: []
tags: [optimization, muon, practice]
type: concept
first_seen: cs312/06
sources:
  - course: cs312
    lecture: "06"
    timestamps: ["01:00:25", "01:00:55", "01:01:22"]
---
# Muon Update RMS Matching

Kimi's practical patches that make Muon work at scale: add AdamW-style weight decay, scale updates by matrix shape for rectangular matrices, and multiply by about 0.2 so Muon's RMS update matches AdamW's average step size, letting one learning rate serve both. K2 additionally uses QK-clip.

## Key Points from Sources

- **cs312 Lecture 06**

## Related Concepts

- [[Muon Optimizer]] (component of) — Stability patches around the base algorithm
- [[Weight Decay]] (uses) — Controls weight norm
- [[QK Norm]] (related to) — K2 also adds QK-clip as a separate stabilizer
