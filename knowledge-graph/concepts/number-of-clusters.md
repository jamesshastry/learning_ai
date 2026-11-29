---
aliases: ["Kalman gain", "K", "innovation", "innovation weight", "Kalman filtering", "measurement residual", "k", "spatial frequencies", "k-space", "wave-number space", "number of labels", "clustering parameter"]
tags: [kalman-filter, kalman-gain, innovation, state-estimation, noise-covariance, estimation, covariance, correction, fourier-transform, frequency, wave-numbers, hyperparameter, clustering]
type: concept
first_seen: scientific-computing/111
sources:
  - course: scientific-computing
    lecture: "111"
    timestamps: ["16:24", "16:44", "17:07", "18:55", "19:09"]
  - course: scientific-computing
    lecture: "112"
    timestamps: ["05:44", "05:53", "06:52", "09:22"]
  - course: scientific-computing
    lecture: "113"
    timestamps: ["01:25", "05:05", "05:22", "07:21"]
  - course: scientific-computing
    lecture: "113"
    timestamps: ["05:15", "07:05", "07:17"]
  - course: scientific-computing
    lecture: "55"
    timestamps: ["02:23", "08:37"]
  - course: scientific-computing
    lecture: "58"
    timestamps: ["01:41", "01:58"]
  - course: scientific-computing
    lecture: "94"
    timestamps: ["01:34", "02:40", "28:11"]
---
# Number of Clusters

The weight on the innovation (measurement minus model prediction), K = P_{k+1}/(P_{k+1} + R) in scalar form. It balances model variance against measurement-noise covariance R; when R = 0, K = 1 and the filter simply adopts the measurement.

## Key Points from Sources

- **scientific-computing Lecture 111**
- **scientific-computing Lecture 112**
- **scientific-computing Lecture 113**
- **scientific-computing Lecture 113**
- **scientific-computing Lecture 55**
- **scientific-computing Lecture 58**
- **scientific-computing Lecture 94**

## Related Concepts

- [[Bayes' Theorem]] (instance of) — it is the Gaussian maximum-likelihood solution of the Bayesian update
- [[Variance Shrinkage]] (enables) — the Kalman-weighted estimate has strictly smaller posterior variance
- [[Error Covariance P]] (enabled by) — the gain is built directly from the propagated covariance
- [[Measurement Model H]] (composes) — in vector form H appears throughout K to project onto sensor locations
- [[Jacobian of the Lorenz Equations]] (component of) — needed to propagate the model covariance P
- [[Innovation]] (composes) — the correction term at each measurement time
- [[Fourier Transform]] (part of) — Wave numbers index the Fourier (frequency) domain.
- [[Numerical Stiffness]] (related to) — Large wave numbers raised to the derivative's power drive the stiffness.
- [[Unsupervised Learning]] (related to) — When blind to the data you must experiment with K to find reasonable clusters.
