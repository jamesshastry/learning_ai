---
aliases: ["fftshift", "shifted wave-number frame"]
tags: [fft, fft-shift]
type: concept
first_seen: scientific-computing/47
sources:
  - course: scientific-computing
    lecture: "47"
    timestamps: ["03:50", "07:38"]
---
# FFT Shift

The FFT output orders wave numbers as 0 to N/2 then -N/2 back to 0 due to the butterfly algorithm; fftshift reorders this into the natural layout, but the shift is left in place during computation to save time.

## Key Points from Sources

- **scientific-computing Lecture 47**

## Related Concepts

- [[Fast Fourier Transform]] (part of) — The shift is an artifact of the FFT butterfly reordering.
