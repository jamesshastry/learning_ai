---
aliases: ["windowed Fourier transform", "STFT", "Gabor transform", "short-time Fourier spectrogram", "sliding window transform"]
tags: [short-time-fourier-transform, gabor-transform, time-frequency-analysis, fourier]
type: concept
first_seen: scientific-computing/70
sources:
  - course: scientific-computing
    lecture: "70"
    timestamps: ["03:10", "04:30", "05:02"]
  - course: scientific-computing
    lecture: "71"
    timestamps: ["09:29"]
  - course: scientific-computing
    lecture: "73"
    timestamps: ["02:42", "03:18"]
  - course: scientific-computing
    lecture: "73"
    timestamps: ["03:05", "03:18"]
---
# Short-Time Fourier Transform

A time-frequency method that applies windowed Fourier transforms with a single fixed window width to obtain both time and frequency information, trading time resolution for frequency resolution.

## Key Points from Sources

- **scientific-computing Lecture 70**
- **scientific-computing Lecture 71**
- **scientific-computing Lecture 73**
- **scientific-computing Lecture 73**

## Related Concepts

- [[Fourier Transform]] (composes) — Built from the Fourier transform kernel plus a windowing function.
- [[Sifting Window Function]] (composes) — Uses the sliding window g to localize the signal in time.
- [[Uncertainty Principle]] (related to) — Its time-frequency resolution is limited by the uncertainty principle.
- [[Wavelet]] (contrasts with) — Uses a fixed window, whereas wavelets use an adaptive window via dilation.
- [[Gabor Transform]] (related to) — The Gabor transform is the short-time Fourier transform using a single Gaussian window.
- [[Gaussian Window]] (composes) — The Gabor transform slides a Gaussian window across the signal.
- [[Wavelet Transform]] (contrasts with) — The Gabor transform has one fixed window size, while wavelets use many window sizes simultaneously.
