---
type: Lecture Notes
title: "Boundary Conditions in Spectral Methods and Chebyshev Differentiation"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "59"
video: https://youtube.com/watch?v=4DMWEx1-h7k
tags: [spectral-methods, boundary-conditions, chebyshev, periodic-extension, gibbs-phenomenon, polynomial-wiggle, differentiation-matrix, n-log-n]
timestamp: 2026-07-05T00:00:00Z
---

# Boundary Conditions in Spectral Methods and Chebyshev Differentiation

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=4DMWEx1-h7k)

## TL;DR
The Achilles' heel of spectral methods is their limited ability to represent boundary conditions, since they naturally assume periodicity — yet their N log N speed makes them worth fighting for. This lecture covers two ways to broaden the range of boundary conditions: periodic extension (at the cost of Gibbs phenomena) and Chebyshev polynomial approximation on unevenly spaced grids, which avoids the polynomial wiggle that plagues evenly spaced points. Chebyshev methods provide a differentiation matrix D that takes derivatives on the Chebyshev grid, with higher derivatives obtained via matrix powers and boundary conditions imposed by editing rows/columns of that matrix.

## Key Takeaways
- The big limitation of spectral methods is the limited representation of boundary conditions; they assume periodicity, so extending them to more diverse boundaries is the central challenge.
- The N log N speed of spectral methods is so much faster than the order N² of alternatives that it is worth the effort to pivot a problem to make spectral methods work whenever possible.
- Periodic extension takes a non-periodic domain, makes it periodic (e.g., three times bigger), and keeps only the interval of interest; even 3·N log N still beats N².
- Periodic extension with Fourier modes produces Gibbs phenomena — oscillations near discontinuities that grow as more Fourier modes are added.
- Polynomial approximation on evenly spaced points causes polynomial wiggle at the edges — a terribly ill-conditioned problem that gets worse, not better, as more points are added.
- Using Chebyshev-spaced points (which bunch points at the edges) regularizes the fit and eliminates polynomial wiggle, giving a rich representation of the function.
- Chebyshev methods connect to the fast cosine transform, retaining N log N speed while enriching the class of boundary conditions available.
- A Chebyshev differentiation matrix D (the `cheb`/CHB function in the course GitHub) hits a vector to produce its derivative; D², D³, etc. give higher derivatives, and boundary conditions are imposed by zeroing out top/bottom rows or first/last columns.

## Detailed Notes

### Motivation: Why Broaden Boundary Conditions [00:07-01:36]
The lecture builds on a prior discussion comparing finite differences and spectral methods, where one of the biggest considerations is boundary conditions [00:17]. A major limitation of spectral methods is the limited representation of boundary conditions [00:26]. Because we really want the N log N speed, the question is how broad a range of problems we can solve with these methods [00:47]. Very complex boundaries force the use of finite differences or finite element methods, but as much as possible we should pivot the problem to make the spectral method work, because the sheer accuracy and speed advantage is worth the effort [00:56]. You don't truly feel this until you write the code: the scaling of N log N versus order N² time is really impactful on how your code is solved [01:24].

### Periodic Extension and Gibbs Phenomena [01:36-02:53]
Moving beyond periodic boundary conditions, one method for handling boundaries is periodic extension [01:47]. If you are working on a 2π domain and want a domain of a certain size that is not periodic, you simply make it periodic and take the interval you are interested in [01:52]. You pin your boundary and extend it, which can make the problem three times bigger — but 3·N log N is still much better than N² [02:14]. That trade-off is the calculus you do in your head when choosing a method [02:24]. The issue is that periodic extension with Fourier modes produces Gibbs phenomena: as you increase the Fourier modes, oscillations appear near the discontinuities [02:30]. Sometimes it is worth paying that price, and this is one methodology that extends the range of spectral methods [02:40].

### Polynomial Approximation and Polynomial Wiggle [02:53-03:53]
A second method is polynomial approximation, which is related to Chebyshev [02:53]. Using N polynomials for N points, an interesting problem arises: polynomial wiggle [03:11]. Taking a simple function discretized into 12 evenly spaced points produces this phenomenon at the edges, and refining it with more points makes it worse, not better [03:25]. This is a well-known result — polynomial approximations on evenly spaced domains give a terribly ill-conditioned problem and polynomial wiggle at the boundaries that destroys any meaningful possibility of using this approach [03:36].

### Chebyshev Points as Collocation Points [03:53-05:07]
The remedy is to use points that are not evenly spaced — specifically the Chebyshev-spaced points [03:53]. The Chebyshev transformation produces a bunching of points at the edges [04:02]. Instead of polynomial wiggle, Chebyshev regularizes the problem and gives a very nice fit of the data using the Chebyshev points as collocation points [04:09]. This is important because it means polynomial approximations — which are connected to the fast cosine transform — can now be used, delivering N log N speed and a nice representation without polynomial wiggle [04:23]. This is why Chebyshev becomes important as a spectral method: it allows a much richer class of boundary conditions [04:43].

### The Chebyshev Differentiation Matrix [05:07-06:34]
Because we are solving differential and partial differential equations with these polynomials, we need to understand how to take derivatives [05:07]. This is done with a derivative matrix, D of N, that hits a vector to produce a derivative — the same idea used in finite differences and the FFT, where everything comes down to what the differentiation matrix looks like [05:16]. The matrix can be computed from the polynomials themselves; a very nice book by Nick Trefethen on Chebyshev polynomials and spectral methods works out the differentiation matrix in detail [05:36]. In the course GitHub, a function called CHB constructs this matrix [05:46]. The workflow is: first place your data on the unevenly spaced Chebyshev grid, then apply the matrix, which takes the derivative of the data on that grid [06:05]. Once you have D, then D² is the second derivative, D³ the third, D⁴ the fourth, and so on — higher-order derivatives are just matrix powers or matrix multiplications [06:17].

### Imposing Boundary Conditions in the Matrix [06:34-08:01]
Boundary conditions can be implemented directly in the differentiation matrix [06:34]. For example, to impose zero (pinned) boundary conditions on a problem, you zero out the top and bottom rows — or the first and last columns — of the matrix to enforce the boundary condition exactly in position [06:51]. You take the D matrix and change it to enforce the boundary conditions, and the course GitHub code shows exactly how to place the boundary conditions inside that matrix [07:06]. This is the idea of using Chebyshev to enrich the possibilities for expressing boundary conditions [07:24]. Since the key weakness of spectral methods is handling boundary conditions, Chebyshev is a very nice way to keep the spectral N log N speed while enriching the boundary conditions — and again it is just a matrix multiply, but now the matrix represents these polynomials on an unevenly spaced domain to produce fast N log N computations [07:33].
