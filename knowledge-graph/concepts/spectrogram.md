---
aliases: ["time-frequency representation"]
tags: [signal-processing, features, audio, spectrogram, time-frequency-analysis, spectrograms]
type: concept
first_seen: cs347/02
sources:
  - course: cs347
    lecture: "02"
    timestamps: []
  - course: scientific-computing
    lecture: "70"
    timestamps: ["02:41", "02:53"]
  - course: scientific-computing
    lecture: "73"
    timestamps: ["00:16", "00:46"]
---
# Spectrogram

A time-frequency representation of a signal produced by Fourier transforms over short windows. In the lecture, audio is passed through an STFT and MFCC into a log mel spectrogram (64 mel bins) to serve as an input feature for acoustic activity recognition.

## Key Points from Sources

- **cs347 Lecture 02**
- **scientific-computing Lecture 70**
- **scientific-computing Lecture 73**

## Related Concepts

- [[Featurization]] (example of) — Audio feature engineering example from Ubicoustics
- [[Short-Time Fourier Transform]] (example of) — The short-time Fourier transform produces the spectrogram.
- [[Time-Frequency Analysis]] (related to) — A spectrogram is the concrete output of time-frequency analysis.
- [[Short-Time Fourier Transform]] (composes) — Spectrograms are constructed by applying the short-time Fourier transform across the signal.
- [[Fourier Transform]] (contrasts with) — A plain Fourier transform shows only time or only frequency, whereas a spectrogram shows both.
