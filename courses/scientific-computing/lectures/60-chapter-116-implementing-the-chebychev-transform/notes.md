---
type: Lecture Notes
title: "Implementing the Chebyshev Transform in Python"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "60"
video: https://youtube.com/watch?v=PGxobpYb_Fc
tags: [chebyshev, differentiation-matrix, spectral-methods, collocation-points, heat-equation, kron, boundary-conditions, python]
timestamp: 2026-07-05T00:00:00Z
---

# Implementing the Chebyshev Transform in Python

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=PGxobpYb_Fc)

## TL;DR
This lecture implements the Chebyshev transform in Python via a `cheb` function that returns both a differentiation matrix `D` and the collocation grid `x` on the domain [-1, 1]. Derivatives are computed simply by dot-producting `D` (or `D²`) with a function's values, with no boundary conditions required and excellent accuracy even for non-periodic functions. The method is then applied to solve the 2D heat equation by building a Laplacian operator with the Kronecker product and embedding no-flux boundary conditions directly into the differentiation matrix.

## Key Takeaways
- The core `cheb` function takes a number of discretization points and returns two things: the differentiation matrix `D` and the collocation grid `x` (the domain vector), so you never define the grid yourself.
- Chebyshev assumes you are on the domain [-1, 1] (analogous to how the FFT assumes [0, 2π]); you can always rescale afterward.
- Higher derivatives come from powers of `D`: the second-derivative matrix is `D2 = D · D` (i.e. `D²`), and you differentiate by taking the dot product of the matrix with the function vector.
- Chebyshev differentiation handles generic, non-periodic functions (like hyperbolic secant and tangent) with no boundary conditions imposed, a key advantage of spectral methods over methods locked into periodic/no-flux/pinned conditions.
- The collocation points are unevenly spaced and cluster at the edges of the domain, a direct consequence of the `x = cos(θ)` mapping (larger `dx` in the middle than at the edges).
- Boundary conditions are imposed by zeroing out the first and last rows of the differentiation matrix, which embeds no-flux conditions directly into the operator.
- The 2D Laplacian is assembled with the Kronecker product (`kron`): `kron(I, D2) + kron(D2, I)`, then a PDE like the heat equation is turned into a system of ODEs and passed to an ODE solver.

## Detailed Notes

### The cheb Function: Grid and Differentiation Matrix [00:05-01:16]
The goal is to implement the Chebyshev transform, with all code available on the accompanying GitHub [00:12]. The central object is a differentiation matrix `D` for the Chebyshev method, which takes a derivative, and the function also returns the grid you will be working with [00:15]. These are the two key outputs of the transform being built [00:24]. To demonstrate accuracy, the lecture differentiates two functions — hyperbolic secant and tangent — whose derivatives are known explicitly [00:39]. The `cheb` function transforms from `x` to `cos θ`, defines all the polynomials on that grid, and returns both the domain vector and the differentiation matrix [00:57].

### Setting Up Derivatives on the [-1, 1] Domain [01:16-02:21]
The previous lecture showed what the polynomials look like inside this grid and differentiation matrix; this lecture constructs all of it [01:18]. To differentiate, you first define a number of points on the domain — here 20 [01:34]. All you give `cheb` is the number of points to discretize [01:40]. Chebyshev assumes the domain is [-1, 1], and you can always rescale afterward — much like the FFT, which assumes the domain [0, 2π] [01:47]. The function returns `D` (the differentiation matrix) and `x` (called `x2` here), the collocation points on the grid [01:59]. For a second derivative, `D2` is just the dot product of `D` with itself, i.e. `D²` = two derivatives [02:12].

### Differentiating Functions and Judging Accuracy [02:21-04:06]
With `D` in hand, differentiating is trivial: take the dot product of the `D` matrix with the function vector for a first derivative, or `D2` times the vector for a second derivative [02:23]. Notably, the domain is never explicitly defined — `cheb` creates the unevenly spaced points [02:44]. Plotting the original functions, their first derivatives, and their second derivatives, the solid line is the analytic solution and the dots are the approximations [02:53]. Two things stand out: first, there are no boundary conditions imposed — the functions are not periodic, no-flux, or pinned, yet Chebyshev differentiates them with no problem, which is exactly the freedom from boundary-condition restrictions that spectral methods seek [03:13]. Second, the data clusters at the edges of the domain because the grid is unevenly spaced, with a bigger `dx` in the middle than at the edges — a direct result of the `x = cos θ` mapping [03:46].

### Solving the 2D Heat Equation and Imposing Boundary Conditions [04:06-05:35]
The derivatives are then used to solve the 2D heat equation [04:06]. Using 40 points, `X` and `D` are obtained from the `cheb` function [04:19]. Boundary conditions are imposed on the differentiation matrix by going to the last row and first row and putting zeros there, which imposes no-flux boundary conditions [04:28]. A second derivative gives the Laplacian, and `y` is set equal to `x` to prepare for two dimensions [04:50]. This creates a second-derivative matrix in `x`, to be mesh-gridded to form `u_t = u_xx + u_yy` [04:59].

### Building the Laplacian with the Kronecker Product [05:35-06:00]
The Laplacian is assembled using the `kron` (Kronecker product) command, previously used for building 2D matrices for finite differences [05:11]. The construction is `kron(I, D2) + kron(D2, I)`, giving derivatives in `y` and in `x` respectively [05:23]. This `L` is the Laplacian in the Chebyshev representation, and it already has the boundary conditions embedded in it [05:29]. The operator `L` therefore automatically carries the boundary conditions [05:52].

### Time-Stepping the PDE as ODEs [06:00-07:40]
To solve the heat equation, an ODE solver is called because the PDE is turned into ODEs [06:04]. The right-hand side is supplied along with the initial condition, time span, and arguments — including the operator `L` (the Laplacian) [06:11]. For the heat equation `u_t = u_xx + u_yy`, the right-hand side is simply the Laplacian hitting the function, taking two derivatives [06:19]. The 2D heat equation is solved with Chebyshev polynomials in two dimensions with everything mesh-gridded; the initial condition is a Gaussian that diffuses away over time [06:36]. The lecture recommends Nick Trefethen's book on spectral methods and his Chebfun package for more detail [06:59]. Spectral representation is highlighted as very accurate, able to handle generic boundary conditions, and connected to the N log N speed of the cosine transform [07:13]. With FFT spectral and Chebyshev methods now both available, a wide range of problems can be solved [07:33].
