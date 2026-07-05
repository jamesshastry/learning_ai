---
type: Lecture Notes
title: "Compressive Sensing: Circumventing the Nyquist Limit"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "76"
video: https://youtube.com/watch?v=_xsBo1VKfSw
tags: [compressive-sensing, nyquist-theorem, sparsity, discrete-cosine-transform, l1-minimization, signal-reconstruction, undersampling]
timestamp: 2026-07-05T00:00:00Z
---

# Compressive Sensing: Circumventing the Nyquist Limit

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=_xsBo1VKfSw)

## TL;DR
Compressive sensing is a signal reconstruction trick that beats the Nyquist sampling theorem — which normally requires sampling at twice the highest frequency — by assuming the signal is sparse in some basis (only a few coefficients matter). The problem reduces to solving the linear system Ax = b subject to x being sparse, where A combines a random sampling matrix with a basis (here the discrete cosine transform). Because the true L0 (sparsest) solution is hard, the L1 norm is used as a proxy, and minimizing it recovers the signal remarkably well from far fewer random samples than Nyquist demands.

## Key Takeaways
- Nyquist's theorem states you must sample at least twice the highest frequency to resolve a signal in time; compressive sensing gets around this by assuming the signal has a sparse representation in some basis.
- Sparsity means the signal can be written in a basis where only a few coefficients are non-zero — e.g., a phone dial "A" tone made of two incommensurate frequencies looks sparse in the Fourier/discrete-cosine domain.
- The signal can be expressed as basis modes times coefficients (a discrete cosine transform); the coefficient vector C is mostly zeros, which is the "major assumption" that makes reconstruction possible.
- Sampling multiplies the signal by a sampling matrix Φ (often random rows of the identity) to produce measurements b; the goal is to sample as little as possible.
- Combining the sampling and the basis turns the whole thing into a simple linear system Ax = b where x is the sparse coefficient representation.
- The truly correct objective is the smallest L0 solution (fewest non-zeros), but the L1 norm is an excellent, tractable proxy for L0 — L1 minimization recovers the sparse signal while L2 methods (pseudo-inverse, backslash) produce garbage.
- The reconstruction is strikingly robust to undersampling: 500, then 300, then even 100 random points out of 5,000 still fill in huge gaps with the correct frequencies, clearly beating the Nyquist rate.

## Detailed Notes

### Compressive Sensing and the Nyquist Theorem [00:07-02:02]
The lecture introduces compressive sensing as an image reconstruction trick that overcomes the Nyquist theorem [00:14]. Nyquist essentially states that to resolve a signal in time you must sample at least twice the highest frequency [00:24]. Compressive sensing circumvents this by assuming the signal is represented sparsely in some basis [00:32]. Sparsity in signals means there is some basis in which the signal can be written such that only a few terms of the basis matter [00:47]. The motivating example is the "A" tone on a phone dial, which is made up of two incommensurate frequencies beating together [00:58]. Plotting this signal in time and then Fourier transforming it shows that the two frequencies dominate — nothing in the frequency domain matters except around those two points, which is exactly what is meant by sparsity of the signal [01:28]. The slight misalignment on the grid arises because the chosen frequencies do not perfectly line up with the grid [01:41].

### The Sparsity Assumption and the Discrete Cosine Transform [02:02-04:13]
When reconstructing and sampling the signal, instead of sampling at twice the highest rate, compressive sensing assumes only a couple of frequencies matter and goes after those [02:09]. This is the major assumption: the underlying signal has a small number, or sparse representation, in this case in the Fourier basis [02:27]. Turning to the mathematics, which is simple linear algebra [02:41], the signal F is represented in a discrete cosine basis: Φ (fee) are the discrete cosine modes and C are the coefficients of each basis element [02:56]. This is a standard linear transform — as with a Fourier transform, given the basis you just figure out the coefficients [03:14]. The key point is that most of the coefficients C are zero: represented in the discrete cosine basis, almost all coefficients are zero except near the two spikes that matter [03:29]. That C is sparse (mostly zeros) is "idea number one" [04:04].

### Sampling the Signal into Measurements [04:13-05:26]
The second idea is to take a measurement of the signal and sample it [04:15]. The signal F is sampled a certain number of times via a sampling matrix Φ, usually rows of the identity, which encodes where the sampling points are, and b are the measurements obtained [04:32]. Normally one would have to sample at least twice the highest frequency, but here the signal is sampled randomly at different locations rather than at the highest frequency [04:47]. The goal is to sample as little as possible and redo the reconstruction — that is how Nyquist is beaten, sampling much slower than Nyquist while still reconstructing the signal nicely because it is sparse [05:03]. For images one could also take random projections, but the focus here is a slow sampling rate [05:19].

### Formulating Ax = b [05:26-06:37]
All of this is just Ax = b, a simple linear system [05:26]. Starting from the discrete cosine representation of the signal (basis times coefficients), both sides are multiplied by the sampling matrix [05:56]. The sampling matrix times the signal is the measurement vector b [06:03], leaving the sampling matrix times the basis (that is A) times C. This yields Ax = b, where A is the sampling matrix multiplied against the basis elements, x is the coefficient representation, and x is mostly zeros — very sparse [06:21]. The objective is therefore to solve Ax = b subject to x being sparse [06:34].

### From L0 to L1 Minimization [06:37-07:06]
The natural way to enforce sparsity is to solve Ax = b and promote the regression toward the smallest L0 solution (the fewest non-zero entries) [06:39]. However, the L1 norm turns out to be a really nice proxy for L0, backed by theory not covered here [06:47]. The approach is thus to solve the system while promoting an L1 norm, which works amazingly well with only a few measurements [06:57].

### Solving and Comparing Methods [07:06-09:20]
The setup uses the eight/A tone signal with 5,000 sampling points, of which only 500 random locations are picked as measurement locations for reconstruction [07:06]. With b (measurements), Φ (measurement locations), and the discrete cosine transform basis, the system Ax = b is solved several ways [07:35]. Two options are L2-based methods — a MATLAB-style backslash or a pseudo-inverse — while the third minimizes the one norm (L1) [07:47]. Comparing results against the ground truth, the L1 regularization (finding the sparsest solution) matches nicely, whereas the other two methods, including the pseudo-inverse, produce garbage that looks nothing like the expected Fourier domain [08:17]. L1 regularization, making the assumption of sparsity in the Fourier domain, gets the right solution where the L2 methods do not [08:40]. Zooming in, the L1 reconstruction tracks the thick ground-truth line closely while the others do not come close [08:56]. This major sparsity assumption combined with L1 promotion leads directly to a viable reconstruction from a small number of measurements [09:12].

### Downsampling Further and Wrap-Up [09:20-11:08]
In the time domain, the L1 reconstruction matches the original signal while the L2 methods are absolute garbage [09:29]. The L1 prior does a beautiful job recovering the desired solution because the signal is sparse [09:41]. The reconstruction can be downsampled even further: 500 points does an amazing job, 300 points still does pretty well, and even 100 points is remarkable — the dots mark actual measurements and, despite large gaps between them where there is no information, the method fills in the right frequencies [09:45]. Filling correct frequencies into huge gaps with only 100 points out of 5,000 clearly beats Nyquist sampling [10:11]. In summary, compressive sensing is just Ax = b but promoting a sparse solution [10:44]. It is fun to play with and is used quite a bit; while compressive sensing itself may not be as stable as desired, sparse representations have dominated many fields since it came on the scene [10:57].
