---
aliases: ["perfect sensor limit", "poor sensor limit"]
tags: [kalman-gain, limiting-cases, sensor-quality, intuition]
type: concept
first_seen: scientific-computing/111
sources:
  - course: scientific-computing
    lecture: "111"
    timestamps: ["17:19", "17:43", "17:50", "18:05", "18:32"]
---
# Kalman Gain Limits

Two intuitive limits of K. If sigma_y = 0 (perfect measurement) then K = 1 and x-bar = y, taking on the measurement outright. If sigma_y^2 is very large (awful sensors) then K goes to zero and the estimate falls back on the model.

## Key Points from Sources

- **scientific-computing Lecture 111**

## Related Concepts

- [[Kalman Filter]] (component of) — the limits show the gain interpolates between pure data and pure model
