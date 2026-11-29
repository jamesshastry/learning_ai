---
aliases: ["Heisenberg uncertainty principle", "time-frequency trade-off", "uncertainty principle"]
tags: [uncertainty-principle, fourier-transform, time-frequency-analysis, heisenberg-uncertainty]
type: concept
first_seen: scientific-computing/70
sources:
  - course: scientific-computing
    lecture: "70"
    timestamps: ["10:44", "11:42"]
  - course: scientific-computing
    lecture: "71"
    timestamps: ["04:03", "10:42"]
  - course: scientific-computing
    lecture: "73"
    timestamps: ["01:47"]
---
# Heisenberg Uncertainty Principle

The property of Fourier transform pairs that the product of the widths in time and frequency is bounded, so fixing the time resolution (delta-t) determines the best achievable frequency resolution (delta-omega) and vice versa.

## Key Points from Sources

- **scientific-computing Lecture 70**
- **scientific-computing Lecture 71**
- **scientific-computing Lecture 73**

## Related Concepts

- [[Time-Frequency Resolution Tradeoff]] (prerequisite for) — It is the underlying reason time and frequency cannot both be resolved arbitrarily well.
- [[Fourier Transform]] (related to) — It is a fundamental property of Fourier transform pairs.
- [[Dilation]] (related to) — Shrinking the wavelet via dilation increases its frequency uncertainty.
- [[Short-Time Fourier Transform]] (related to) — Governs the delta-t / delta-omega trade-off in windowed transforms.
- [[Time-Frequency Resolution Trade-off]] (related to) — The uncertainty principle is what forces the window-size trade-off.
