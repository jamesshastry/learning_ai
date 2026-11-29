---
aliases: ["Q3", "sensor error", "Q1 Q2 Q3", "model error", "measurement noise"]
tags: [measurement-noise, sensors, error-distribution, error-analysis, covariance]
type: concept
first_seen: scientific-computing/111
sources:
  - course: scientific-computing
    lecture: "111"
    timestamps: ["04:14", "04:31", "04:58", "05:08"]
  - course: scientific-computing
    lecture: "113"
    timestamps: ["00:32", "01:02", "01:51", "02:03"]
---
# Three Error Sources

The imperfection in any sensor reading, written around a constraint G = 0 (e.g. pressure minus 10 equals zero). Since no perfect sensor exists, the framework works with the error distribution of noisy measurements.

## Key Points from Sources

- **scientific-computing Lecture 111**
- **scientific-computing Lecture 113**

## Related Concepts

- [[Variational Quadratic Form]] (component of) — Q3 supplies the measurement-variance term of the objective
- [[Kalman Filter]] (component of) — the covariances define what the filter must weigh model against data
