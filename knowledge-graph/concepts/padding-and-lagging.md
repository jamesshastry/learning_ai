---
aliases: ["pre-padding", "lag parameter", "sensor windowing"]
tags: [preprocessing, time-series, sparse-sensing]
type: concept
first_seen: scientific-computing/106
sources:
  - course: scientific-computing
    lecture: "106"
    timestamps: ["03:03", "03:35", "04:02"]
---
# Padding and Lagging

The two preprocessing steps applied to SHRED's sensor time series: prepending zeros so the full-fidelity state can be predicted over the whole time window without a burn-in period, and extracting subseries of length L (the lag) so that measurements from time k−L to k predict the state at time k.

## Key Points from Sources

- **scientific-computing Lecture 106**

## Related Concepts

- [[Parametric SHRED]] (component of) — Defines the input format consumed by the LSTM encoder.
