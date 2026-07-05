---
type: Lecture Notes
title: "Finite Difference Methods and Discretization of PDEs"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "44"
video: https://youtube.com/watch?v=OceZd4FYAjE
tags: [finite-difference, pde-discretization, spatial-grid, laplacian, difference-operators, shallow-water-equations, matrix-multiplication, time-stepping]
timestamp: 2026-07-05T00:00:00Z
---

# Finite Difference Methods and Discretization of PDEs

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=OceZd4FYAjE)

## TL;DR
Partial differential equations (PDEs) express physics as relationships among derivatives in multiple variables (space and time), and finite difference methods let us solve them numerically by discretizing continuous variables onto a grid. On that grid, a derivative at a point is approximated using neighboring points, which turns differentiation into matrix multiplication and reduces a steady-state PDE like Laplace's equation to a large `Ax = b` system. The lecture stresses that the truly hard part of PDE solving is organizing the discretized data (flattening 2D grids into vectors), not the solving itself.

## Key Takeaways
- PDEs are differential equations in multiple variables; all of physics and engineering since Newton and Leibniz can be viewed as defining relationships among derivatives (Maxwell's equations, the Schrödinger equation, and the Navier–Stokes equations are all cited as examples).
- Solving PDEs comes down to discretization: continuous variables in space and time are replaced by values on a finite grid, so you can march the solution forward in time (or solve for steady states in time-free elliptic PDEs).
- The general strategy is to convert a PDE into ODEs and then into algebra: solve time-independent parts as `Ax = b`, and time-step the rest with numerical ODE solvers, updating the coupled quantities in a loop.
- The second derivative is approximated by a second-order finite difference: (point in front − 2×current point + point behind) / Δx²; the same stencil applies in y with Δy².
- On a 2D grid, the discretized Laplacian gives −4 on the diagonal (−2 from each of x and y) plus contributions from the four nearest neighbors, producing the matrix A that represents del-squared.
- Under discretization, taking derivatives becomes matrix multiplication, so organizing (flattening) the 2D data into a vector becomes your number-one job — once the data is arranged, solving `Ax = b` is easy.
- Time stepping uses a stencil: each future grid point depends on its current neighbors (five points for a second-order 2D scheme), and this introduces its own complications around stability and accuracy.
- Discretizing a 2D domain into an N×N grid yields a very large N²-by-N² linear system, so efficient large-scale solution methods become necessary.

## Detailed Notes

### PDEs as Relationships Among Derivatives [00:05-03:07]
The lecture moves to finite difference methods for solving partial differential equations — differential equations in multiple variables, so solutions depend not just on time but on space and time (or on x, y, and t) [00:05]. Historically, when Newton and Leibniz developed calculus, the derivative and its anti-derivative (the integral) gave a new language for representing physics models, replacing the earlier reliance on geometry and algebra [00:42]. All of physics and engineering since can be seen as defining relationships among derivatives [01:14]. Examples include Maxwell's equations (relationships among derivatives in three spatial dimensions and time, coupling the electric field and magnetic inductance, and governing wireless communications, optics, and laser physics) [01:26], the Schrödinger equation (time and space derivatives dictating quantum mechanics) [02:18], and the Navier–Stokes equation for incompressible fluid flow [02:39].

### Discretization as the Core Idea [03:07-04:07]
Because all these models assume continuous variables, solving them comes down to discretization in space and time [03:29]. Most of the work will be time-stepping algorithms that march forward in time, but some equations are elliptic PDEs with no time dependence, where steady-state solutions across multiple spatial dimensions must be computed [03:16]. The lecture emphasizes setting up a framework for discretization because that is what everything else depends on [03:55].

### The 2D Shallow Water Equations Setup [04:07-06:43]
The introductory context is the 2D shallow water equations, a system of relationships among derivatives describing the evolution of vorticity via a Poisson-bracket structure, where the stream function is related to the vorticity through a Laplace-type equation (the Laplacian of the stream function equals the vorticity) [04:07]. The stream function must be solved for; its x and y derivatives combine with the vorticity's derivatives to advance the system [05:00]. This model is chosen because it is not simply "discretize and solve" — many organizational issues must be handled in advance [05:15]. An initial vorticity is given as the initial condition, and periodic boundary conditions are assumed for both the stream function and the vorticity on a domain from −L to L in x and y (whatever leaves one side re-enters the other, which makes physical sense for shallow water across a globe) [05:50].

### The Solution Algorithm and PDE-to-ODE Strategy [06:43-09:01]
Given an initial vorticity, the first algorithmic step is to calculate the stream function, which satisfies a time-independent equation that reduces to a giant `Ax = b` problem [06:45]. Once the stream function is solved, the rest of the vorticity evolution is treated as a differential equation [07:24]. The overarching objective when solving PDEs — analytically or numerically — is to turn the PDE into ODEs, then into algebra, solve, and come back up; here the PDE becomes ODEs that are marched forward with a time-stepping scheme [07:36]. This creates a loop: each time step advances the vorticity, which requires re-updating the stream function before the next step [08:04].

### Finite Difference Approximation of the Second Derivative [09:01-11:18]
Starting from Laplace's equation (two x-derivatives plus two y-derivatives equals omega, with no time evolution), finite difference methods approximate the second derivative as a point in front minus twice the current point minus the point behind, divided by Δx² — a second-order finite difference approximation [09:01]. The same construction applies in the y direction using neighbors in y divided by Δy² [09:44]. Visualized on a grid, the 2D domain is chopped into a finite number of points in x (labeled N) and y (labeled M); taking N = M with equal Δx and Δy simplifies the setup [10:11]. Each grid point is a collocation point identified by its position (nth in x, mth in y), and computing its derivatives uses its immediate neighbors — one in front and one behind in each direction [10:59].

### Discretization Yields Ax = b and the Laplacian Matrix [11:18-16:11]
Writing the grid value as S(n, m) records which x and y point you are at [11:35]. With Δx = Δy = δ, the discretized second derivatives in x and y combine to give −2 from each direction, producing −4 on the diagonal for the term you are on [11:52]. Periodic boundary conditions set the first point equal to the last point in x and y [12:33]. Organizing every grid point's equation together produces a system of size N²-by-N², an `Ax = b` problem, where the vector s is the flattened 2D stream function and A is the matrix with −4 on the diagonal and neighbor contributions off-diagonal [13:01]. This matrix A is the Laplacian in the discretized coordinate system; multiplying a flattened vector by A computes two x-derivatives plus two y-derivatives [13:48]. The central lesson: under discretization, taking derivatives becomes matrix multiplication, and arranging the data becomes your number-one job, since solving `Ax = b` afterward is easy [15:33].

### Time Stepping, Difference Operators, and Large-Scale Systems [16:11-20:20]
With the stream function solved, the vorticity must be marched forward in time, adding the complication that the whole system is again full of derivatives [16:11]. The del-squared term applied to the vorticity is just multiplication by the matrix A already constructed, so the remaining work is building the matrices that take a single derivative in x and a single derivative in y [16:47]. Again, once the data is organized, taking derivatives is matrix multiplication, so the organizational part is the focus [17:14]. Advancing the solution uses a stencil: each future point depends on its current neighbors, giving five points for a second-order 2D scheme, and each updated plane feeds the next as you march forward [17:57]. Time stepping brings its own stability and accuracy issues [18:37]. Snapshots of the 2D shallow water solution show an initial elliptic vorticity spinning into a vortex that propagates and slowly dies from diffusion, resembling hurricane-like ocean surface waves [19:07]. Overall, discretization forces you into very large-scale problems, and the resulting large `Ax = b` systems must be solved efficiently [19:43].
