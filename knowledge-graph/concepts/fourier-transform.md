---
aliases: ["for transform", "for a transform", "Fourier transform pair", "Fourier expansion", "4A transform", "FFT", "fora transform", "continuous fourier transform", "fourier transform pair", "inverse Fourier transform", "inverse for transform", "Fourier transform", "FT"]
tags: [fourier-transform, spectral-methods, frequency-domain]
type: concept
first_seen: scientific-computing/46
sources:
  - course: scientific-computing
    lecture: "46"
    timestamps: ["01:46", "02:04"]
  - course: scientific-computing
    lecture: "55"
    timestamps: ["02:12", "01:05"]
  - course: scientific-computing
    lecture: "58"
    timestamps: ["05:52", "09:04"]
  - course: scientific-computing
    lecture: "67"
    timestamps: ["05:19", "06:01"]
  - course: scientific-computing
    lecture: "68"
    timestamps: ["00:11", "02:29", "04:50"]
  - course: scientific-computing
    lecture: "69"
    timestamps: ["00:19", "04:23", "04:54"]
  - course: scientific-computing
    lecture: "70"
    timestamps: ["00:41", "07:59"]
---
# Fourier Transform

The continuous version of the Fourier expansion that integrates a function against the kernel e^(-ikx) over all space (or time) to produce a function of the wave numbers k (or frequencies), with an inverse that reconstructs the signal.

## Key Points from Sources

- **scientific-computing Lecture 46**
- **scientific-computing Lecture 55**
- **scientific-computing Lecture 58**
- **scientific-computing Lecture 67**
- **scientific-computing Lecture 68**
- **scientific-computing Lecture 69**
- **scientific-computing Lecture 70**

## Related Concepts

- [[Derivative Property of the Fourier Transform]] (composes) — Its integral definition yields the derivative property via integration by parts.
- [[Spectral Method]] (part of) — It is the leading basis expansion within spectral methods.
- [[Wave Numbers]] (related to) — The transform maps a function into a space indexed by wave numbers k.
- [[Spectral Derivative Property]] (composes) — Its derivative rule is one of its two key properties.
- [[Pseudo-Spectral Method with Filtering]] (part of) — The filtering method operates on the Fourier-transformed PDE.
- [[Spectral Method]] (example of) — The Fourier transform is one basis expansion used by spectral methods.
- [[Fourier Series]] (composes) — Extends the discrete series to a continuum of frequencies.
- [[Frequency Domain]] (related to) — Maps a signal into the frequency or wave-number domain.
- [[Pseudo-Spectral Method with Filtering]] (prerequisite for) — Filtering is applied to the Fourier transform before inverse transforming back to time.
- [[Frequency-Domain Averaging]] (prerequisite for) — Provides the frequency-domain representation in which averaging is performed.
- [[Radar Detection]] (related to) — Filtering and inverse transforming reconstruct the detected target.
- [[Time-Frequency Analysis]] (contrasts with) — Gives full frequency information but no time localization.
- [[Short-Time Fourier Transform]] (prerequisite for) — The short-time transform is the Fourier transform kernel plus a sliding window.
