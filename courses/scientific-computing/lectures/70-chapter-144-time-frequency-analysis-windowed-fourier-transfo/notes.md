---
type: Lecture Notes
title: "Time-Frequency Analysis and the Windowed (Short-Time) Fourier Transform"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "70"
video: https://youtube.com/watch?v=ZNu5M1KOjs8
tags: [time-frequency-analysis, gabor-transform, short-time-fourier-transform, spectrogram, uncertainty-principle, windowed-transform, signal-processing]
timestamp: 2026-07-05T00:00:00Z
---

# Time-Frequency Analysis and the Windowed (Short-Time) Fourier Transform

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=ZNu5M1KOjs8)

## TL;DR
A plain Fourier transform gives you either full time information (the raw signal) or full frequency information (the transform) but never both at once. Time-frequency analysis fixes this by sliding a localized window across the signal and Fourier-transforming each windowed piece, producing a spectrogram that shows which frequencies occur when. This windowed (short-time) Fourier transform — the Gabor transform — turns a one-dimensional signal into a two-dimensional time-frequency matrix, but the Heisenberg uncertainty principle forces a tradeoff: sharpening resolution in time necessarily blurs resolution in frequency, and vice versa.

## Key Takeaways
- The Fourier transform presents two extremes: the time domain knows the signal at every instant but has no frequency information, while the frequency domain has all frequencies but loses all information about when they occurred.
- A music score is a perfect everyday example of time-frequency analysis — it specifies which notes (frequencies) to play and when (time), which is exactly what a spectrogram represents.
- The windowed Fourier transform breaks a signal into pieces and Fourier-transforms each one, revealing what frequencies are happening when rather than lumping all frequencies together.
- The short-time (Gabor) transform is a standard Fourier transform kernel multiplied by a sliding "sifting" window function g that picks out and localizes a region of the signal before integrating.
- Because it adds a sliding window, the transform maps a one-dimensional signal (a vector in time or frequency) into a two-dimensional object (a matrix over both time and frequency).
- The Gabor transform is linear and invertible, has an energy (norm) upper bound, and lets you compute the energy and variance near any chosen time-frequency bin.
- Bin (window) size sets the resolution tradeoff: larger time bins give better frequency resolution while smaller time bins give better time resolution — you cannot improve both at once (Heisenberg uncertainty principle).
- The continuous transform is discretized in both time and frequency for numerical computation, and related short-time transforms (Zak, Wigner) and later the wavelet transform build on the same time-frequency idea.

## Detailed Notes

### From Radar to Time-Frequency Analysis [00:07-02:08]
The lecture motivates time-frequency analysis by building on earlier radar problems, where manipulating the frequency domain revealed information not apparent from a plain Fourier transform [00:16]. Returning to basics, a Fourier transform takes a signal in time and produces its representation in the frequency domain, but this exposes two extremes: in the time domain you know the signal at every time point but have no frequency information, while in the frequency domain you have all the frequency information but no idea where it occurs in time [00:56]. This limitation motivates thinking about time and frequency together [01:28]. A music score is offered as a natural analogy — "Mary Had a Little Lamb" tells you which notes (frequencies) to play and when and for how long, so playing them at the right time and duration reproduces the tune [01:37].

### The Spectrogram Concept [02:08-02:57]
Sophisticated music (e.g., Mozart) requires multiple instruments playing at the right time-and-frequency bins to produce the intended piece [02:11]. This framing sets up the central object of the chapter: a spectrogram, a signal that represents both its time and frequency content simultaneously [02:41]. A music score is presented as the perfect representation of a spectrogram [02:53].

### The Windowed Fourier Transform [02:57-04:26]
Starting from a signal whose full Fourier transform gives complete frequency information [03:03], the instructor introduces the windowed Fourier transform: the signal in time is broken into four pieces, and each window is Fourier-transformed separately to reveal the frequency content that existed within that window [03:08]. An example shows one window whose frequencies are all centered around low frequencies (no high frequencies present) while a later window brings the high frequencies back [03:44]. Rather than giving all frequency content at once, this tells you what frequencies are happening when [03:56]. The bin size — how the signal is divided — plays a big role, and choosing smaller or larger bins creates a tradeoff between resolving time and resolving frequency [04:08].

### The Gabor / Short-Time Fourier Transform [04:26-06:08]
The method is formally the Gabor transform, also called the short-time Fourier transform [04:30]. A normal Fourier transform multiplies a function by the kernel e^(iωt) and integrates [04:35]. The short-time version adds a "sifting" function g that picks out the locations to look at, then slides that window across the signal [04:46]. Whereas a function of time is a vector and a function of frequency is a vector, adding the sliding window creates a function of both time and frequency — a matrix — yielding more information [05:19]. Pictorially, a Gabor window of a certain width slides at a certain distance (tau) across the time signal, picking up the signals inside the window at each position [05:33], thereby turning a single one-dimensional trajectory into a two-dimensional object spanning time and frequency [05:55].

### Properties of the Gabor Transform [06:08-07:25]
The Gabor transform has several useful properties. It carries an energy constraint: the norms of f and g give an upper bound on the energy of the transform [06:13]. You can compute the amount of energy near a chosen time-frequency bin as well as the variance there [06:34] — for example, striking a middle C produces strong energy near that note at that time, but that energy is zero later in the score when middle C is not being played [06:44]. Like the ordinary Fourier transform, the Gabor transform is linear, so the transform of a sum of functions equals the sum of their transforms [06:59], and it has a well-defined inverse transform, giving both a way in and a way out [07:13].

### The Critical Time-Frequency Picture [07:25-09:11]
The instructor stresses a single picture as the key to understanding the transform, with time on the x-axis and frequency (omega) on the y-axis [07:36]. A raw time series has data points at every delta-t — full temporal resolution but no frequency resolution [07:52]. A Fourier transform of that signal is the opposite: the signal becomes a collection of Fourier modes with full frequency information, but you no longer know when those frequencies happened [07:59]. The short-time / Gabor transform splits the difference: sliding a small window across the signal and computing the frequency content in each bin yields some resolution in time and some in frequency simultaneously [08:36]. This powerful concept has been used heavily across many disciplines and eventually led to its generalization, the wavelet transform, covered in later lectures [08:57].

### Discretization for Numerical Computation [09:30-10:41]
While presented as a continuous transform, in practice you discretize in both time and frequency, giving a discrete transform aspect [09:30]. Alongside the Fourier transform and Fourier series, there is also the discrete cosine transform, which uses specific modulated frequencies [09:46]. When discretized, the sliding Gabor window advances in discrete time intervals (t times k,n), and this discrete representation is what the numerical computation actually uses [09:53]. In the discrete transform, both time and frequency are binned [10:33].

### The Uncertainty Principle Tradeoff [10:41-12:06]
A crucial constraint is tied to the uncertainty principle of the Fourier transform [10:44]. Once you fix delta-t, the product of the widths in the time domain and frequency domain is fixed — this is the uncertainty principle — so a given delta-t naturally determines the delta-omega it can resolve [10:51]. With less resolution in time (bigger time bins) you get better resolution in frequency, and with sharper resolution in time you get worse resolution in frequency [11:17]. Resolving more finely in time loses frequency information, and resolving better in frequency loses time information [11:31]. This is the Heisenberg uncertainty principle, first discovered in quantum mechanics because it is a property of Fourier transform pairs [11:42]; whichever variable you resolve better costs you in the other [12:00].

### Other Short-Time Transforms [12:06-13:19]
Beyond the Gabor transform, other short-time transforms exist, growing out of the radar and time-frequency work into more mature technologies [12:06]. Two commonly used examples are the Zak transform and the Wigner transform, both attempting to build better joint time-frequency representations [12:21]. These more sophisticated transforms are heavily used in industrial applications where a plain Gabor transform would not be used, or one might instead use a wavelet transform [12:39]. Overall, these short-time Fourier transforms set up a strong joint perspective on time and frequency, needed for good analysis of signals and signal-processing properties going forward [12:54].
