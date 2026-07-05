---
type: Lecture Notes
title: "Multi-Resolution Analysis and the Wavelet Basis"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "72"
video: https://youtube.com/watch?v=4d0vx5ye8h0
tags: [wavelets, multi-resolution-analysis, orthonormal-basis, dilation-translation, scaling-function, l2-space, signal-decomposition]
timestamp: 2026-07-05T00:00:00Z
---

# Multi-Resolution Analysis and the Wavelet Basis

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=4d0vx5ye8h0)

## TL;DR
Multi-resolution analysis (MRA) is the formal framework that structures wavelet basis functions for reconstructing signals. Starting from a single mean-zero wavelet, you dilate it by factors of two and translate it, producing a family of functions that are mutually orthogonal and therefore form a beautiful orthonormal coordinate system — exactly analogous to how sines and cosines work in Fourier analysis. MRA organizes these dilations into a nested sequence of subspaces (V₀, V₁, …) that go from coarse to fine, together spanning all of L2 space, so signals can be expanded as a double sum over translation and dilation to capture features at every resolution.

## Key Takeaways
- A wavelet is a mean-zero object whose entire purpose is to be dilated and translated; here dilation is done principled by a factor of two each time (making it twice as thin or twice as fat) while it slides across by n.
- Under these dilations and translations the wavelets are orthogonal to one another through the inner product, setting up an orthonormal coordinate system just like the Fourier basis of sines and cosines.
- Signal representation reduces to the same problem as any basis expansion: expand the function in the basis and compute the coefficients via orthogonality — for wavelets this is a double sum over dilation (N) and translation (M), with each coefficient being the inner product of the function against the basis function.
- MRA builds a nested sequence of subspaces V_M, each modeling a finer or coarser resolution; thinner wavelets give finer scales, thicker wavelets give coarser scales.
- The subspaces are embedded so that all of them together span the entire L2 space, and their intersection is the null set — meaning each subspace's contribution is orthogonal so information pulled out at one level does not appear at another.
- The refinement relation ties scales together: f(x) lives in V_n if and only if f(2x) lives in V_{n+1}, so making a signal twice as fine moves it up one subspace level (like sin x vs. sin 2x).
- A single father/mother wavelet generates the whole construction: a theorem guarantees that from the mother wavelet you can build a complete orthonormal basis for L2, the wavelet equivalent of Fourier series being an orthonormal basis.
- In practice you choose a finite number of dilation and translation points (rather than refining/coarsening to infinity), which fixes the basis used to approximate and span L2 — analogous to choosing a fixed number of Fourier modes.

## Detailed Notes

### From Wavelet Transform to Multi-Resolution Analysis [00:08-02:00]
The lecture continues the wavelet theme by introducing multi-resolution analysis (MRA), described as a formal way of structuring wavelet analysis and wavelet basis functions for reconstructing signals of interest [00:08]. Recalling the wavelet transform, the wavelet is an object with mean zero whose entire concept is to be dilated and translated [00:30]. Here dilation is done explicitly by a factor of two each time — you take the basic structure and make it half as thick or twice as fat/skinny — giving a principled way to dilate, while sliding it by n for translation [00:46]. This basic wavelet function yields an orthogonal basis: once you scale by dilation and translation, each function is orthogonal to the others under the inner product [01:16]. This mirrors all basis expansions, such as the Fourier expansion that uses cosines and sines precisely because they are orthogonal; the wavelets under translation and dilation are likewise orthogonal, setting up a beautiful orthonormal coordinate system [01:36].

### Wavelets as Just Another Basis Expansion [02:00-03:34]
The instructor steps back to review how basis expansions were used before, using a cosine expansion of f(x) as the example [02:05]. To get the coefficients a_n, you take the inner product with cosine mπx/l; since cosine nπx/l and cosine mπx/l is zero unless the integers match, this orthogonality condition lets you expand the function in terms of the cosines [02:15]. More generally, with any orthonormal coordinate system u_n, expanding a function amounts to applying the linear operator in an eigenvalue problem and taking inner products, so the main job is just finding the coefficients a_n through orthogonality [02:40]. Everything hinges on orthogonality — the orthonormal coordinate system lets you represent the solution as a sum of eigenfunctions (the basis set) and you only need to compute the coefficients [03:08]. Wavelets are no different: they form an orthonormal coordinate system, you represent a signal in terms of them, and all you must figure out is how to compute the coefficients [03:34].

### The Wavelet Expansion and Its Double Sum [03:55-04:51]
Taking a function, you represent it in terms of wavelets as your basis and compute the coefficients for each basis element [03:55]. Notice this is a double sum over N and M — the dilation and translation [04:09]. Sliding across and looking at wide wavelets and skinny wavelets, you sum them all together since they are orthogonal, and each coefficient is simply the inner product of the function against the basis functions [04:21]. This is almost exactly what was done before with the cosine expansion, and this is the whole concept of the wavelet that sets up multi-resolution analysis [04:41].

### Subspaces V_M and Their Properties [04:51-06:24]
The translation and dilation create a set of subspaces called V_M, where at each scale (each dilation) you pull out information at that scale [04:51]. V_M is a sequence of subspaces, each modeling finer or coarser resolution: they go from finer to coarser scales, with V₀ as a starting scale that can be made coarser or finer by changing the wavelet's width [05:09]. Thinner wavelets go finer; thicker wavelets go coarser [05:36]. These subspaces are all embedded, and taken together they span the entire L2 space, giving a complete basis for representing solutions [05:44]. The intersection of all these subspaces is the null set — each subspace is orthogonal to the others, so there is no overlap between them [05:59].

### The Refinement Relation and the Father Wavelet [06:24-07:24]
There is a relationship between finer scales: f(x) is in V_n if and only if f(2x) is in V_{n+1} — taking a signal and making it twice as fine should fit it in the next, finer level of subspace [06:24]. The analogy is sin x versus sin 2x: sin 2x oscillates twice as fast, so if sin x sits at one level, sin 2x sits at the finer level below [06:47]. There is also a father wavelet that lives in V₀ and provides the basis for the entire expansion: from that basic wavelet you can coarsen or refine across the different subspaces to pull out all the information needed [07:01].

### The Hierarchy of Sliding and Dilating [07:24-08:11]
The core concept is a hierarchy — not just sliding a function across but changing its width, sliding again, changing width again — done so that each function is orthogonal [07:24]. Because they are orthogonal, pulling out information at one level guarantees you do not get it at another level [07:44]. This parallels multiplying f(x) by cosine 1x to extract one piece of information versus cosine 2x to pull out something else, which represent two different scales [07:53].

### Principled Refinement by Factors of Two [08:11-08:45]
There is an important relationship: refining or enlarging is always done by a factor of two, so the dilation goes by a factor of two — really from x to 2x [08:11]. You do not randomly pick how to refine or coarsen; you do it in a principled manner from x to 2x, and this is the relationship to keep in mind for the wavelets [08:24].

### Formal Construction of the Subspaces [08:45-10:24]
More formally, there is a deep analysis track to wavelet and multi-resolution analysis, with the instructor pointing to Ingrid Daubechies' book *Ten Lectures on Wavelets* and Stéphane Mallat's book on wavelets [08:45]. The idea is to construct the subspaces so that as you go up in resolution, the finer resolution is made of what you had before plus its orthogonal complement Ω_m, which spans up to that scale [09:08]. This decomposes recursively: V_{n+1} = V_n + Ω_n, and Ω_n can be rewritten as V_{n-1} + Ω_{n-1}, all the way down to V₀ and its orthogonal complements [09:29]. As you go to infinity, the whole thing spans L2 space [09:42]. This shows how the wavelets and subspaces built through dilation span the space while ensuring that at each level the dilated wavelets are orthogonal to each other [09:49].

### The Mother Wavelet and the L2 Basis Theorem [10:24-13:04]
Everything is typically built around the mother wavelet, which spans Ω₀ (the orthogonal complement) and which you can dilate to coarsen or refine [10:24]. Sliding and dilating in discrete fashion always yields functions orthogonal to each other, which means they can simply be summed and that what is seen at one level is not in the next level [10:43]. A theorem finalizes this: given the mother wavelet, you can construct an entire orthonormal basis for L2 [10:52]. This is equivalent to Fourier series being an orthonormal basis that lets you expand any signal in the Fourier domain — the wavelet is its equivalent [11:25]. In practice you define how many levels of refinement you want; in theory you can refine or coarsen to infinity, but as with the Fourier transform discretizing to a fixed number of points, you decide how many dilation and translation points to use, which determines the basis used to approximate and span L2 [11:39]. That is the idea of MRA: wavelets are a formal structure for a basis expansion that is like most basis expansions but more sophisticated, being a double sum over both translation and dilation, pulling out key features at different resolutions — targeting high, low, and medium frequencies at different windows to get the best possible resolution of the signal in the time-frequency domain [12:20].
