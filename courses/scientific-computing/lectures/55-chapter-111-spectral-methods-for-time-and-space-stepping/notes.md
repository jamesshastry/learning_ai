---
type: Lecture Notes
title: "Spectral Methods and the Fast Fourier Transform"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "55"
video: https://youtube.com/watch?v=SiGDRwIUiFE
tags: [spectral-methods, fourier-transform, fft, cooley-tukey, spectral-derivatives, exponential-accuracy, boundary-conditions, global-basis]
timestamp: 2026-07-05T00:00:00Z
---

# Spectral Methods and the Fast Fourier Transform

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=SiGDRwIUiFE)

## TL;DR
Spectral methods solve partial differential equations by representing solutions in global basis functions (modes) rather than through local finite-difference discretization. The workhorse is the Fourier transform, which expands any function as a superposition of sines and cosines and offers two decisive advantages: it turns differentiation into simple multiplication by `ik`, and its fast implementation (the FFT / Cooley-Tukey algorithm) runs in `n log n` time. The result is an exponentially accurate, extremely fast scheme — ideal whenever boundary conditions are periodic, pinned, or no-flux.

## Key Takeaways
- Spectral methods represent solutions in a global basis of modes and solve PDEs with those modes, in contrast to the local discretization of finite differences.
- The Fourier transform, proposed by Joseph Fourier (late 1700s–early 1800s), expresses any function as a linear superposition of sines and cosines via the kernel `e^{±ikx}`, where `k` are the wave numbers (spatial frequencies); an analogous transform in time gives temporal frequencies.
- Property 1 — differentiation: the Fourier transform of the nth derivative equals `(ik)^n` times the transform of the function, so differentiating is just transform, multiply by `(ik)^n`, and inverse transform.
- Property 2 — speed: moving in and out of the Fourier domain costs only `n log n` via the Fast Fourier Transform, which is why it earns the "fast" moniker over other basis expansions.
- The FFT assumes a `2π`-periodic domain, so a problem on `[-L, L]` or `[0, L]` must be rescaled down to `2π`.
- Three related transforms exist: the FFT (periodic boundaries, kernel `e^{ikx}`), the discrete sine transform (pinned zero boundaries), and the discrete cosine transform (no-flux boundaries) — the biggest weakness of the FFT is its limited ability to handle other boundary conditions.
- Fourier methods are exponentially accurate — beyond all orders of a Taylor-series expansion — unlike finite differences whose error scales as a power of the step size (e.g., `Δt²` for a second-order scheme).
- The Cooley-Tukey insight `ω_{2n}² = ω_n` lets an `n×n` transform split recursively into even/odd halves down to trivial 1×1 problems, giving the `n log n` count; broader spectral bases (Bessel functions, spherical harmonics) generally cost `O(n²)`.

## Detailed Notes

### Spectral Methods and Global Bases [00:06-01:03]
Spectral methods are an important class of solution types for partial differential equations, including transforms like the Fourier transform [00:08]. Instead of the finite-difference discretization used so far, spectral methods represent solutions in global bases — for example, in terms of modes [00:24]. The idea is to expand the solution in a basis set and then solve the problem using global modes; this collection of modes is the "spectrum" [00:37]. Many types of basis functions are possible, but the lecture focuses on the Fourier transform, one of the most important transforms in mathematics, physics, and engineering [00:52].

### Joseph Fourier and Basis Expansions [01:03-02:07]
The Fourier transform traces back to Joseph Fourier, who worked in the late 1700s and early 1800s and proposed that any function can be represented as a linear superposition of sines and cosines [01:05]. This was revolutionary because sines and cosines were thought of only as periodic functions, yet Fourier claimed even a complicated, non-sinusoidal function can be represented in that basis expansion [01:28]. This laid the foundation for a broader way of representing functions through basis expansions [01:44]. Fourier expansions are the "workhorse" of industry, engineering, and science for two key reasons introduced next [01:56].

### Definition of the Fourier Transform [02:07-03:34]
In space, the Fourier transform multiplies `f(x)` by `e^{-ikx}` to move into the Fourier domain, where `k` are the wave numbers representing spatial frequency content [02:12]. There is an analogous transform in time that moves into the frequency domain of temporal frequencies [02:31]. To return, one multiplies by the opposite kernel — the kernel being either `e^{ikx}` or `e^{-ikx}`, with one sign going in and the other coming out [02:42]. This is the analytic definition; functions can be transformed exactly if the defining integral can be evaluated, but in practice the integrals are approximated by discretization, which turns the integral into a sum [03:04].

### The Two Key Properties [03:34-05:24]
The first key property, already covered, is that the Fourier transform of the nth derivative equals `(ik)^n` times the transform of the function itself [03:46]. Differentiation then becomes very simple: transform the function, multiply by `(ik)` to the appropriate power for the desired derivative, and inverse transform — a very simple algorithm [03:58]. The second key property is computational cost: moving into the Fourier domain and back is `n log n`, making it a very fast transform, which is why it is called the Fast Fourier Transform [04:31]. While all methods are "fast in principle," `n log n` earns the "fast" label because very few basis expansions — really only two shown here — achieve it, and this speed matters greatly for large-scale PDE systems [04:47].

### The Discrete Fourier Transform [05:24-06:57]
Turning the integrals into sums gives the discrete Fourier transform: a sum over frequencies `n`, where `n` runs from 1 to N [05:36]. Discretizing into N points yields N Fourier modes, each with a discrete frequency [05:41]. As before, the kernel is `e^{-i...}` going in and `e^{i...}` coming back [05:56]. Here `k` are the wave numbers (the k-space you move into) and `n` corresponds to the spatial (X) domain `f(n)`; the transform pairs can be applied in either time or space [06:07]. When you Fourier-transform a signal, the job is to compute how a given function projects into the Fourier representation space, which the FFT accomplishes in `n log n` time [06:32].

### Compact Notation and the Three Transforms [06:57-10:09]
The representation is made more compact by parameterizing the kernel with `ω_{nk}`, capturing the two wave numbers `n` and `k` [07:00]. Through Euler's relationship, the kernel `e^{i...}` equals `cosine + i·sine`, so sinusoidal terms are built in — oscillations between +1 and −1 with a possible phase difference between them [07:19]. This suggests amending the transform to use only cosines (a discrete cosine transform) or only sines (a discrete sine transform) [07:47]. The cosine transform has no-flux boundary conditions and the sine transform has pinned zero boundary conditions, versus the periodic boundaries of the full Fourier transform [07:58]. Plotting the real part shows the first five Fourier modes gaining more oscillations as frequency increases; a sine expansion gives `sin 1x`, `sin 2x`, `sin 3x`, ... with zero boundaries, and the cosine expansion starts with `cos 0x` (a constant) then `cos 1x`, `cos 2x`, and so on [09:08].

### Boundary Conditions, the 2π Domain, and Exponential Accuracy [10:09-11:53]
A crucial implicit assumption is that the Fourier transform works on a `2π`-periodic domain, which is how the FFT operates; a domain like `[-L, L]` or `[0, L]` must always be rescaled down to `2π` [09:47]. The choice among FFT (periodic), sine transform (zero), and cosine transform (no-flux) gives options but highlights the biggest weakness of the FFT: limited capability for handling boundary conditions [10:38]. When boundaries are periodic, pinned, or no-flux, the Fourier transform is the fastest and most accurate method [10:54]. Its accuracy is "exponentially accurate" — beyond all orders of a Taylor-series expansion — unlike finite differences whose error scales as a power of the step (e.g., `Δt²` for a second-order scheme) [11:09]. Whenever a spectral expansion can be used, it should be, especially given the `n log n` cost [11:32].

### Summary of Transforms and the Cooley-Tukey Algorithm [11:53-14:14]
The expansions are summarized as the FFT, the DST (discrete sine transform), and the DCT (discrete cosine transform); the deliverable is the coefficients of expansion in the Fourier domain, computed in `n log n` time, each with its associated boundary condition and the `2π`-periodic domain assumption [11:53]. Beyond the derivative relationship, the rise of spectral methods was driven by the FFT — the Cooley-Tukey algorithm [13:05]. Invented in the 1960s when computing was slow, it performs the fast Fourier transform in `n log n` time and is the "standard to beat"; since the fastest possible update is order `n`, and `n log n` is very close to that, `n log n` is at the top end of computational performance [13:15].

### Building the FFT Matrix and the Recursive Split [14:14-18:23]
Just as finite-difference differentiation is a matrix multiplication, the FFT is applied by hitting a vector (in space or time) with a matrix to land in the Fourier domain [14:14]. The discretized-integral sum is realized as an `n×n` matrix whose components are the kernel elements `ω_{njk}`, parameterized by frequencies `j` and `k` [15:01]. Naively this costs `O(n²)` to update all `n²` components [15:23]. Cooley and Tukey's critical observation is that squaring the `2n` component gives the `n` component (`ω_{2n}² = ω_n`) — trivial algebra with huge implications [15:36]. This relationship lets the matrix computation of `x` into the Fourier domain `y` split into even and odd pieces (`x0, x2, x4, ...` and `x1, x3, x5, ...`), turning one `n×n` problem into two problems of size `n/2` [15:56]. Each half splits again into size `n/4`, and so on, all the way down to `n` trivial 1×1 problems, which are then glued back together with a reconstruction formula [16:54].

### The Butterfly Pattern and the Shifted Domain [18:23-22:03]
Breaking the problem down creates the "butterfly" (weave) pattern inside the algorithm as the pieces cross over [18:23]. Solving all the 1×1 problems is order `n`, and gluing them back together is `log n`, giving the `n log n` count [18:45]. Pictorially, an 8×8 problem becomes 4×4 pieces, then 1×1 problems, with the butterfly flipping everything around; this is why, after an FFT, the output (and the wave numbers) appears switched over unless an FFT shift is applied [19:13]. All operations — including taking derivatives — are done in this shifted space, so you must remember which space you are in [20:15]. Rearranging back is possible but costs computation, and since the whole point is speed, it is better to understand the shifted space and operate correctly within it [20:35]. In summary, spectral methods represent everything in sines and cosines (or sines only via the DST, cosines only via the DCT), with two key properties — `n log n` speed and exponential accuracy — plus beautiful derivative relationships [20:55]. Spectral methods are broader still: one can expand in Bessel functions, spherical harmonics, or other functions, but those typically cost `O(n²)` to enter the space, whereas the Fourier transform's uniqueness is its `n log n` speed [21:28].
