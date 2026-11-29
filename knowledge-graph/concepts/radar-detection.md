---
aliases: ["radar", "radar problem", "radar imaging", "target acquisition", "sonar detection"]
tags: [radar, signal-detection, radar-detection, signal-processing]
type: concept
first_seen: scientific-computing/68
sources:
  - course: scientific-computing
    lecture: "68"
    timestamps: ["00:21", "01:05", "06:11"]
  - course: scientific-computing
    lecture: "69"
    timestamps: ["00:07", "00:52", "05:54"]
---
# Radar Detection

The problem of detecting a moving object by sending out radiation (electromagnetic for radar, acoustic for sonar), measuring the scattered return, and deciding whether a real signal is present under heavy noise.

## Key Points from Sources

- **scientific-computing Lecture 68**
- **scientific-computing Lecture 69**

## Related Concepts

- [[Pseudo-Spectral Method with Filtering]] (composes) — Radar detection is implemented by filtering for the emitted frequency in the returned signal.
- [[Fourier Transform]] (related to) — Radar analysis relies on transforming signals into the frequency domain.
- [[Averaging Over Realizations]] (related to) — Averaging is the core technique used to make a detection decision under noise.
- [[White Noise]] (related to) — The returned measurement is corrupted by noise that must be suppressed.
