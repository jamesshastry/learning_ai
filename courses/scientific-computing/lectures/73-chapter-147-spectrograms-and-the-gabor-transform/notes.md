---
type: Lecture Notes
title: "Spectrograms and the Gabor Transform"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "73"
video: https://youtube.com/watch?v=vAQWeeZ9f5E
tags: [spectrograms, gabor-transform, short-time-fourier-transform, time-frequency-analysis, gaussian-window, heisenberg-uncertainty, wavelet-compression]
timestamp: 2026-07-05T00:00:00Z
---

# Spectrograms and the Gabor Transform

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=vAQWeeZ9f5E)

## TL;DR
A spectrogram represents a signal jointly in time and frequency, unlike a plain Fourier transform which shows either all-time or all-frequency information. It is built with the short-time (Gabor) Fourier transform: multiply the signal by a sliding Gaussian window and Fourier-transform each windowed slice. The window width sets a trade-off — narrow windows give good time resolution but poor frequency resolution and vice versa — an expression of the Heisenberg uncertainty principle that only an exact music score can escape.

## Key Takeaways
- A spectrogram plots time on the x-axis and frequency on the y-axis, letting you see which frequencies are present at which times — like an inferred "music score" for whale song, bird song, or music.
- A plain Fourier transform gives only complete time information or complete frequency information; a spectrogram recovers both at once.
- The short-time Fourier transform (Gabor transform) works by multiplying the signal with a sliding window and transforming each localized slice.
- The Gabor window is a Gaussian: it is essentially zero outside a small region, so only the signal near the window's center contributes to each transform.
- The Gabor transform has a single, fixed window size that you must choose, unlike wavelets which apply many window sizes simultaneously.
- Window width controls a resolution trade-off: narrow windows give better time resolution but worse frequency resolution; wider windows give better frequency resolution but worse time resolution; an infinitely wide window recovers the full FFT with no time information.
- This trade-off is the Heisenberg uncertainty principle; only an exact music score achieves perfect location of a note in both time and duration.
- The same time-frequency (wavelet) representation underlies compression: an image can be reconstructed well from only ~3% of its wavelet coefficients by thresholding away the small ones.

## Detailed Notes

### What a Spectrogram Is [00:08-01:35]
The goal is to use the Fourier transform, or short-time Fourier transform, to make spectrograms — a representation of a signal in both time and frequency [00:08]. Whereas earlier lectures showed a signal either in time or as its Fourier transform, a spectrogram makes the joint time-frequency view explicit [00:24]. Examples abound: a spectrogram of whale vocalization plots time in the x direction and frequency in the y direction, so you can watch frequencies come on and off over time [00:46]. This acts like an inferred "music score" for the whale — we lack the actual score, so we infer which frequencies are played during which times [01:03]. Music can be viewed the same way, where you can almost see the individual notes laid out against time and frequency [01:20].

### The Perfect Spectrogram and the Uncertainty Principle [01:35-02:25]
A genuine music score is a "perfect spectrogram": it has no Heisenberg uncertainty because it pins down the exact location of a note and exactly how long it lasts [01:35]. By contrast, a wavelet or Fourier transform always faces a trade-off — better resolution in time costs resolution in frequency, and vice versa [01:47]. The task of building a spectrogram is essentially trying to reproduce the music score that generated the observed signal [02:10].

### Building the Short-Time Fourier Transform [02:25-03:29]
Returning to the first time-frequency example, doing simple Fourier transforms yields only all the time information or all the frequency information [02:26]. To get both, the short-time Fourier transform takes the signal and multiplies it by a sliding window — this is the Gabor transform [02:42]. The window can be made short and slid across, or made fatter, giving control over the window size [03:05]. Wavelets do many window sizes simultaneously, but the Gabor transform has only one window size, so that size must be chosen deliberately [03:18].

### The Gaussian Gabor Window [03:29-04:04]
A Gabor window is created — here with a width picked to be two — and slid across the signal, multiplying the Fourier-domain signal by the window G to extract what is needed at each position [03:29]. Because the window is Gaussian, it is zero everywhere outside a small region, so only the signal right at the window matters; that localized piece is what gets Fourier-transformed [03:46]. Sliding this window across the whole signal produces the time-localized spectral slices [04:02].

### The Resolution Trade-off [04:04-05:00]
Changing the width of the Gaussian produces different spectrograms [04:04]. A narrow window gives better time resolution but loses frequency resolution; widening it in time gives better frequency resolution but less time resolution [04:14]. Making it fatter still reduces time resolution further, and eventually a full-width window becomes the full FFT, carrying only frequency information and no time information [04:30]. This is exactly how the whale spectrogram was made: experimenting with window size to trade off time resolution against frequency resolution [04:44].

### Wavelets and Compression [05:00-06:50]
The same idea can be done with a wavelet, which additionally enables compression [05:00]. Taking an image of a coffee cup and applying a wavelet transform, many coefficients turn out to be quite small and can be discarded [05:13]. Keeping only about 5.6% — or even 4.5% or 3% — of the information still reconstructs the image well [05:24]. This is why compression matters: a photo taken on a phone is pushed into the wavelet (or JPEG) domain and stored at a fraction of its original size [05:40]. Displaying the wavelet coefficients and thresholding away everything below a cutoff, keeping only the non-zero information at 3%, still reconstructs the image accurately while giving a very compact representation [06:04].

### Why It Matters [06:50-07:28]
Wavelets provide a time-frequency representation that pulls out just the meaningful features and keeps them, which is why they work so well for compression [06:46]. Both spectrograms and compression algorithms can be driven by the Gabor transform [07:05]. Spectrograms are very common for analyzing song and vocalization — a standard tool for studying bird song or whale song by looking in both time and frequency [07:12].
