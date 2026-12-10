---
aliases: ["river valley landscape", "River Valley"]
tags: [loss-landscape, optimization, learning-rate-schedule]
type: concept
first_seen: cs312/04
sources:
  - course: cs312
    lecture: "04"
    timestamps: ["13:00"]
  - course: cs312
    lecture: "08"
    timestamps: ["05:14", "06:01", "38:38", "42:07", "01:10:50"]
---
# River Valley Loss Landscape

A mental model where the loss has sharp, high-curvature valley directions and a flat river direction. Training oscillates between the valley walls while slowly moving along the river, and oscillating is faster than going straight down. Annealing the LR drops into the river and reveals hidden progress, rewarming returns to oscillation, and averaging estimates the river-bottom loss.

## Key Points from Sources

- **cs312 Lecture 04**
- **cs312 Lecture 08**

## Related Concepts

- [[Warmup-Stable-Decay Schedule]] (enables) — Explains the sharp drop during the decay phase
- [[Hidden Progress]] (related to) — Core prediction
- [[Polyak Averaging]] (enables) — Averaging estimates the river-bottom loss
- [[Warmup-Stable-Decay Schedule]] (related to) — The decay phase drops into the river
- [[Learning Rate Rewarm]] (related to) — Predicted to resume hidden progress
- [[Noisy Quadratic Model]] (related to) — Classical theory behind it
