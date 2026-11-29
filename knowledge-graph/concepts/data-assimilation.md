---
aliases: ["assimilation", "model-data fusion", "state estimation"]
tags: [data-assimilation, forecasting, weather-prediction, model-data-fusion, state-estimation, prediction, scientific-computing]
type: concept
first_seen: scientific-computing/111
sources:
  - course: scientific-computing
    lecture: "111"
    timestamps: ["00:08", "00:21", "06:18", "19:31"]
  - course: scientific-computing
    lecture: "112"
    timestamps: ["00:20", "01:56", "10:06"]
  - course: scientific-computing
    lecture: "113"
    timestamps: ["00:07", "06:51", "07:38"]
---
# Data Assimilation

A mathematical framework for using an imperfect physics-based model and imperfect sensor measurements jointly to make the best possible forecast, pinning model predictions down to reality as measurements arrive. Kutz cites it as the reason weather prediction has improved so much.

## Key Points from Sources

- **scientific-computing Lecture 111**
- **scientific-computing Lecture 112**
- **scientific-computing Lecture 113**

## Related Concepts

- [[Kalman Filter]] (composes) — the Kalman update is the formal statement of the assimilation estimate
- [[Bayes' Theorem]] (enabled by) — the posterior estimate is the normalized product of model and observation distributions
- [[Vector Kalman Filter]] (instance of) — the Kalman filter is the assimilation algorithm developed here
- [[Kalman Filter]] (enabled by) — the filter's innovation step is the mechanism that performs the assimilation
- [[Innovation]] (composes) — assimilation happens "simply by this innovation of the Kalman filter"
