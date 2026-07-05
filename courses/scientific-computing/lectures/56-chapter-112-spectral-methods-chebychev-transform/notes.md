---
type: Lecture Notes
title: "Chebyshev Spectral Methods and the Chebyshev Transform"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "56"
video: https://youtube.com/watch?v=Y0KDbYYMd5U
tags: [chebyshev-polynomials, spectral-methods, discrete-cosine-transform, boundary-conditions, non-periodic-domains, clustered-grid, sturm-liouville, n-log-n]
timestamp: 2026-07-05T00:00:00Z
---

# Chebyshev Spectral Methods and the Chebyshev Transform

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=Y0KDbYYMd5U)

## TL;DR
Chebyshev polynomials are a basis expansion for bounded 1D domains and, alongside the Fourier transform, one of only two transforms that can be computed in order n·log(n) time. The speed comes from the change of variables x = cos(θ), which maps the Chebyshev transform onto the discrete cosine transform. This buys a much broader class of boundary conditions than Fourier methods, at the cost of an unequally spaced grid that clusters points near the domain edges.

## Key Takeaways
- Many classical transforms (Bessel, Legendre, Hermite, spherical harmonics, Chebyshev) are "tailor-made" bases for specific geometries, but most cost order n² to enter and leave the transform domain.
- Only the Fourier transform and the Chebyshev transform achieve order n·log(n) speed; Chebyshev gets it by piggy-backing on the discrete cosine transform.
- Chebyshev polynomials T_n(x) solve a Sturm–Liouville problem on [-1, 1], so they inherit real eigenvalues, real orthogonal eigenfunctions, and a complete basis whose expansion is guaranteed to converge.
- Chebyshev's key advantage over Fourier is a much broader set of representable boundary conditions; Fourier is restricted to periodic, pinned, or no-flux conditions.
- The polynomials are defined via T_n(cos θ) = cos(nθ), making cos(nθ) — the discrete cosine transform basis — the bridge between the Chebyshev and cosine coordinate systems.
- The change of variables x = cos θ maps θ ∈ [0, π] to x ∈ [-1, 1], and equally spaced points in θ become unequally spaced points in x, clustering finely at the domain edges.
- Clustered edge points are an advantage for boundary-dominated problems but may "overpay" resolution when the interesting behavior is in the middle of the domain.
- Solving PDEs requires derivative operators; Chebyshev provides a derivative relationship that computes the differentiated coefficients (B_n) from the original expansion coefficients (A_n).

## Detailed Notes

### Transforms as the Basis of Applied Math [00:05-02:16]
The lecture returns to spectral methods to talk more broadly about basis expansions, introducing Chebyshev polynomials and the Chebyshev transform because they are directly related to Fourier transforms and offer n·log(n) speed [00:05]. Transforms are framed as the foundation of most applied-math techniques: moving into a new coordinate system to solve a problem more easily [00:34]. Several tailor-made bases are surveyed — Bessel functions for radial 2D problems such as circular vibrating drum heads [01:10], Legendre polynomials for 3D Laplace-type equations [01:25], Hermite polynomials for the Schrödinger equation with a harmonic potential [01:31], spherical harmonics for radial 3D problems like global forecasting [01:41], and Chebyshev polynomials for bounded 1D domains [01:55]. These have been used throughout the 19th and 20th centuries for hard problems [02:01].

### Computational Speed and n·log(n) Transforms [02:16-03:47]
As computing has advanced, the priority has shifted to computational speed [02:11]. Although these classical bases are the "right" coordinate systems for their problems, most are order n² to get in and out of the transform domain, which is very expensive for large-scale problems compared to n·log(n) [02:26]. The question becomes which transforms achieve n·log(n) speed [02:42]. The Fourier transform is uniquely fast because of a particular property of its kernel [02:47], and the one other n·log(n) transform is Chebyshev [02:59]. Chebyshev gets this speed because there is a transform of Chebyshev to a cosine transformation — the discrete cosine transform — making it "a transform of a transform" [03:03]. The Chebyshev polynomials are expressed in terms of the cosine basis through a second transformation, yielding a flexible representation of boundary conditions all at n·log(n) [03:18].

### Chebyshev Polynomials as a Sturm–Liouville Problem [03:47-04:48]
The Chebyshev polynomials T_n are the solution to a Sturm–Liouville problem on the domain [-1, 1] [03:51]. Because they solve a Sturm–Liouville problem, they are self-adjoint (Hermitian) and inherit many advantageous properties: the eigenvalues are real, the eigenfunctions are real, the eigenfunctions are orthogonal, and they form a complete basis [04:10]. Completeness means any function can be expanded, and the expansion is guaranteed to converge to the actual solution [04:27]. This provides all the properties of a Fourier expansion while allowing a broader representation of boundary conditions [04:38].

### Broader Boundary Conditions vs. Fourier [04:48-05:24]
The biggest limitation of the Fourier transform is that it can only represent periodic, pinned, or no-flux boundary conditions [04:51]. That is not much capability for handling boundary conditions [05:03]. Chebyshev broadens the class of boundary conditions one can handle, precisely because the Fourier transform is so restrictive in practice [05:09].

### Defining the Polynomials via x = cos θ [05:24-07:18]
The polynomials are defined by replacing x with cos θ: T_n(cos θ) = cos(nθ) [05:27]. Working through the values of n and returning to x yields the polynomials T0, T1, T2, T3, T4, and so on [05:44]. Since cos(nθ) is the basis function of the discrete cosine transform, the relation x = cos θ is the connection between the Chebyshev coordinate system and the discrete cosine transform [05:52], which can be computed in n·log(n) time [06:15]. Visually, T0 is a constant, T1 is a line, T2 is a parabola, T3 is a cubic, T4 continues the pattern [06:26]. A solution is represented as a sum of these orthogonal polynomials forming a complete basis, guaranteed to converge to any function on [-1, 1] [06:44], and the transformation is achievable in n·log(n) time [07:09].

### The Change of Variables and Chain Rule [07:18-08:11]
The target change of variables is x = cos θ [07:18]. With θ on the domain 0 to 2π, x runs from -1 to 1, and cosine goes from 0 to π [07:29]. Taking f(x) as a function of cos θ and differentiating d/dθ, the chain rule produces the needed derivative expression [07:45]. No-flux boundary conditions hold in the transform domain, but one must return to the original x domain to determine what the boundary conditions actually are [07:53].

### Chebyshev Expansions and Coefficients [08:11-10:03]
The Chebyshev expansion works just like a Fourier expansion: f(x) equals a sum of coefficients times the Chebyshev polynomial basis functions, instead of sines, cosines, or e^(ikx) [08:14]. Orthogonality properties are used to compute each coefficient by evaluating an inner product that projects the data into the Chebyshev domain, doable in n·log(n) time via the cosine transform [08:38]. Useful properties follow: a bounded function, relationships among lower and higher polynomials analogous to how Fourier's lower frequencies squared become higher frequencies [09:00], and a derivative relationship — where Fourier differentiation just multiplies by k, the Chebyshev version is less compact but still serviceable [09:20]. There are also symmetry properties for odd and even polynomials, mirroring how sines are odd and cosines even [09:51].

### Discretization and Clustered Grid Points [10:03-12:14]
The pathway runs from the original representation to discretization to the cosine transform [10:03]. Working in the domain [-1, 1] but moving to the cosine representation for discretization exposes the first consequence of the transformation: discretization points equally spaced in θ become unequally spaced in x [10:45]. Going back to the x domain, discretizing in the cosine domain (where the cosine transform is performed) produces a clustering of points at the edges of the domain [10:55]. For the first time, the grid is no longer equally spaced — it is finer at the edges than in the middle [11:21]. This is advantageous when boundary effects dominate, giving more grid points there automatically, but wasteful ("overpaying") when the interesting behavior is in the middle [11:45]. Even overpaying is acceptable given the very fast n·log(n) solve [12:04].

### Derivative Operators for Solving PDEs [12:14-14:38]
Solving differential equations means an operator acting on a function, here a derivative operator such as a first or second derivative [12:14]. A central objective is constructing derivative operators, which are just matrices that organize the data and are applied to produce a derivative [12:29]. The operator L acts as a matrix on function f to yield the derivative representation, so the coefficients must be updated: under differentiation the original A_n coefficients become new B_n coefficients [12:56]. The derivative relationship provides a known formula to compute the B_n directly in terms of the original A_n [13:14]. This sets up using the Chebyshev transform to solve PDEs — taking derivatives, forming representations, moving to the uneven grid spacing from the cosine transform, and exploiting that cosine transformation to get in and out of the Chebyshev domain in log time [13:41]. Chebyshev is one of only two transformations (with Fourier) that produce results in n·log(n) time, and its distinctive contribution is offering a broader set of boundary conditions while retaining that n·log(n) scheme [14:14].
