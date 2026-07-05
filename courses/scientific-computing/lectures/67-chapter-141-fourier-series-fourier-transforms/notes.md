---
type: Lecture Notes
title: "Fourier Series and Fourier Transforms"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "67"
video: https://youtube.com/watch?v=a1yPdV45toA
tags: [fourier-series, fourier-transform, frequency-domain, fft, orthogonality, spectral-methods, gibbs-phenomenon, derivatives]
timestamp: 2026-07-05T00:00:00Z
---

# Fourier Series and Fourier Transforms

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=a1yPdV45toA)

## TL;DR
Fourier series and Fourier transforms are alternative representations of functions or signals that express them as sums (or integrals) of sines and cosines, moving from the space/time domain into the frequency (Fourier) domain. This lecture derives the Fourier series coefficients using the orthogonality of sines and cosines, introduces the complex exponential and continuous transform forms, and shows the transform's two most useful computational properties: differentiation becomes multiplication by `ik`, and the FFT computes everything in `n log n` time. It closes with a spectral-method example for solving an ODE and a warning about periodic boundary conditions and the Gibbs phenomenon.

## Key Takeaways
- A Fourier series expands a function `f(x)` on a fixed domain (e.g. `-pi` to `pi`) as a constant DC offset plus a weighted sum of cosines and sines; the goal is to determine the coefficients `a_n` and `b_n`.
- Fourier packages assume a standard `2 pi` (or `0` to `2 pi`) domain, so you must rescale your time or space variable to that domain before transforming.
- The coefficients are found by multiplying by `cos(mx)` (or `sin(mx)`) and integrating over the interval; sines and cosines are orthogonal on `-pi` to `pi`, which zeroes out all the cross terms and isolates each coefficient.
- A complex representation using `e^(i n pi x / l)` captures both the even (cosine) and odd (sine) parts at once; the Fourier transform is the continuous version, integrating over all frequencies (wave numbers `k`) instead of summing.
- The Fourier transform of a derivative equals `ik` times the transform of the function; the `n`th derivative just multiplies by `(ik)^n`, turning differentiation into simple algebra.
- The FFT computes the transform in `n log n` time by recursively splitting a size-`n` problem into halves, so point counts are usually chosen as powers of two (64, 128, 256).
- Spectral methods solve ODEs/PDEs by transforming to the Fourier domain, doing algebra there, and inverting back; their derivative accuracy far exceeds finite differences, but they require periodic boundary conditions or Gibbs phenomena will appear at the boundaries.

## Detailed Notes

### Motivation: Transforms and Time-Frequency Analysis [00:07-00:51]
The chapter opens a new topic on analyzing data using transforms, with the Fourier transform and Fourier series as one of the most powerful and widely used [00:16]. A Fourier transform is described as an alternative representation of functions or signals [00:21]. The instructor notes this is the foundation for later modifications — short-time windowed Fourier transforms and wavelet analysis — all falling under time-frequency domain analysis, a powerful tool for a diversity of applications [00:27].

### The Fourier Series and the DC Component [00:51-01:53]
The basic idea is to take a signal `f(x)` and expand it in terms of sines and cosines, typically on a fixed-size domain such as `-pi` to `pi` [00:53]. In general a Fourier transform works on a `2 pi` domain, which is standard in essentially every Fourier package, so you must rescale time or space to `2 pi` [01:06]. A DC component — a constant offset that can be thought of as `cos(0x)` (since cosine of zero is a constant) — is pulled out explicitly [01:27]. The goal is to understand how, given a generic function `f(x)`, one determines the `a_n` and `b_n` coefficients — the idea Joseph Fourier worked out in the 1800s [01:41].

### Orthogonality and Computing the Coefficients [01:53-04:01]
To find the coefficients, both sides of the expansion are multiplied by `cos(mx)` (with `m` another integer) and integrated over `-pi` to `pi` [01:58]. This produces integrals governed by orthogonality conditions: `sin(nx)` and `cos(nx)` integrated over `-pi` to `pi` give zero, so sine and cosine are orthogonal on that interval [02:31]. Likewise `cos(nx)` and `cos(mx)` are orthogonal when `n` and `m` differ — once discretized these can be viewed as orthogonal vectors in a vector space — and the same holds for `sin(nx)` and `sin(mx)` [02:46]. These orthogonality relations yield the formulas: `a_n` is `f(x)` times `cos(nx)` integrated over the interval with a normalization constant `pi`, and `b_n` is analogous [03:21]. Computing these coefficients gives a representation of the function in a new domain — the Fourier domain [03:44].

### Complex Representation and the Continuous Transform [04:01-05:19]
Instead of sines and cosines, a complex representation can use `e^(i n pi x / l)` on a domain `-l` to `l` (though in coding practice an FFT assumes a `0` to `2 pi` domain) [04:01]. Because `e^(i...)` contains both a cosine and a sine, the complex form captures both odd and even functions at once, and the coefficients `c_n` are found the same way — multiply by `e^(i n pi x / l)` and use orthogonality [04:21]. The whole idea is to move from `f(x)` to a sum of Fourier modes, figuring out the weight of each mode; it is essentially a new coordinate system telling you how much of each direction `e^(i n pi x / l)` is present, with `c_n` the weight [04:47].

### The Continuous Fourier Transform Pair [05:19-06:53]
A Fourier transform is simply the continuous version of the Fourier expansion — an integral rather than a sum, integrating over all frequencies [05:22]. You integrate `f(x) dx` against the kernel `e^(-ikx)` over all `x` to get a function purely of `k`, the wave numbers or oscillating spatial frequencies [05:37]. Done spatially it maps the `x` domain to the wave-number domain; done in time it maps the temporal domain to the frequency domain [05:54]. These are Fourier transform pairs: you get back by integrating over all frequencies against the kernel `e^(ikx)` times its weight `F(k)` [06:01]. The transform is powerful because it expresses signals in a new coordinate system where signal-processing operations become possible [06:34].

### Derivatives Become Multiplication by ik [06:53-08:38]
A key property is the transform's relationship to derivatives [07:02]. Taking the Fourier transform of `f'(x)` and applying integration by parts — integrating the derivative back to `f(x)` and differentiating the exponential kernel (trivial for an exponential) — while assuming the signal decays to zero at plus/minus infinity (else it would have infinite energy) leaves `ik` out front [07:07]. Thus the Fourier transform of a derivative is `ik` times the transform of the function [08:00]. Iterating, the `n`th (or `k`th) derivative simply multiplies by `(ik)^n` times the transform, giving very easy expressions for computing derivatives [08:11].

### Spectral Methods: Solving an ODE [08:38-09:56]
As a practical example, a second-order ODE with a forcing function `f(x)` on an infinite domain is solved via Fourier transform [08:40]. Transforming both sides, the second derivative pops out `(ik)^2 = -k^2`, turning the equation into pure algebra [08:53]. The solution in the Fourier domain is the transform of `f` divided by a `k^2`/`omega^2` expression, which is then inverted to recover the solution [09:12]. Solving differential and partial differential equations this way — transform in, work in the Fourier domain, transform back — is called a spectral method, and it relies on this derivative property [09:26].

### FFT Speed, Powers of Two, and Accuracy [09:56-11:44]
The Fourier transform can be computed in `n log n` time, a remarkable feature [09:58]. The kernel is `e^(ikx)`, and computations are typically done on a finite domain with periodic boundary conditions, since the underlying functions are cosines and sines [10:12]. The `n log n` speed comes from recursively breaking a size-`n` transform (which naively costs order `n^2`) into two size-`n/2` problems, then `n/4`, down to `n` one-by-one problems that are glued back together [10:37]. Because of this, the number of points is usually a power of two (64, 128, 256), though modern FFTs use padding tricks that relax this [11:16]. The scheme's accuracy typically far exceeds finite differences for numerical differentiation [11:32].

### Python FFT Usage and Computing Derivatives [11:44-13:17]
In Python you import `fft`, `fftshift`, and `ifft` — the forward transform, shift, and inverse transform [11:46]. The FFT shifts the interval in the wave-number (`k`) domain, and `fftshift` undoes that shift for plotting [11:56]. After breaking the domain into powers of two, a function whose analytic solution is known is transformed with FFT and viewed via `fftshift` [12:11]. Derivatives are computed by transforming the function and multiplying by `k` for one derivative, or by `(ik)^2 = -k^2` for two [12:34]. Because the wave numbers are shifted, the `k` array runs from `0` to `N/2` and then from `-N/2` to `0`, which is why `k` must be constructed in that shifted order before applying the derivative multipliers [12:56].

### Accuracy Comparison and Boundary Conditions [13:17-15:58]
Plots show the original function (red), first derivative (green), and second derivative (blue) as numerical approximations against the exact solution, which are quite accurate [13:17]. Zooming in near a point compares three approximations to the exact solution: a second-order finite difference, a much more accurate fourth-order scheme, and the Fourier (spectral) approximation, which stays accurate beyond even the fourth-order scheme before eventually falling off — a highly desirable accuracy property [13:43]. However, periodic boundary conditions matter: applying the transform to a non-periodic function produces massive Gibbs phenomena at the boundaries [14:50]. This can be remedied with periodic extensions — flipping the function to make it even (twice as big), differentiating, and taking the first half — but being careless about boundary conditions is a common failure mode [15:07]. The lecture closes by noting that this Fourier transform theme will be built on and generalized into wavelet structures next [15:30].
