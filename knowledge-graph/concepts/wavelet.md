---
aliases: ["wavelets", "wavelet function", "mother wavelet", "father wavelet"]
tags: [wavelets, time-frequency-analysis]
type: concept
first_seen: scientific-computing/71
sources:
  - course: scientific-computing
    lecture: "71"
    timestamps: ["01:22", "02:45"]
  - course: scientific-computing
    lecture: "72"
    timestamps: ["00:30", "07:01", "10:28"]
---
# Wavelet

A mean-zero, localized function used as a kernel in time-frequency analysis, characterized by a dilation (width) and a translation (position) and slid across a signal to extract localized frequency content at different scales.

## Key Points from Sources

- **scientific-computing Lecture 71**
- **scientific-computing Lecture 72**

## Related Concepts

- [[Wavelet Transform]] (composes) — The wavelet is the kernel of the wavelet transform.
- [[Short-Time Fourier Transform]] (contrasts with) — A wavelet adapts its window width, unlike the fixed window of the STFT.
- [[Dilation and Translation]] (prerequisite for) — The wavelet is only useful once it is dilated and translated.
- [[Orthonormal Basis]] (example of) — The dilated and translated wavelets form an orthonormal basis for L2.
