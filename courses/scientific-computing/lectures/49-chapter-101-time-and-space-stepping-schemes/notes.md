---
type: Lecture Notes
title: "Time and Space Stepping Schemes and the Method of Lines"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "49"
video: https://youtube.com/watch?v=99VNi7WOYMU
tags: [method-of-lines, pde-solvers, heat-equation, time-stepping, spatial-discretization, differentiation-matrix, stability, accuracy]
timestamp: 2026-07-05T00:00:00Z
---

# Time and Space Stepping Schemes and the Method of Lines

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=99VNi7WOYMU)

## TL;DR
Partial differential equations express physics as relationships among time and space derivatives, and solving them numerically means marching a discretized solution forward in time — the method of lines. By discretizing space with finite-difference formulas, a PDE like the heat equation becomes a large system of ODEs (`du/dt = (k/dx²) A u`) that can be handed to an ODE solver. The two governing concerns are accuracy and stability, and this lecture stresses that the spatial grid size `delta x` is intimately tied to the allowable time step `delta t` — you cannot choose a stepping scheme naively and expect it to remain stable.

## Key Takeaways
- The **method of lines** marches a solution forward one time "line" at a time: start with the solution at `t=0`, advance by `delta t`, then again, building up the solution line by line into the future.
- The two primary considerations for any time-stepping scheme are **accuracy** and **stability**; many otherwise-reasonable stepping schemes are actually unstable, so constructing stable schemes is a core task.
- Since Newton and Leibniz gave us calculus, all of physics and engineering is expressed as relationships among time and space derivatives — Maxwell's equations, the Schrödinger equation, and Navier-Stokes are all cited as examples.
- The heat equation (one time derivative, two space derivatives) is the easiest starting point, but even it cannot be marched forward stably with an arbitrary scheme.
- A second-order **center-difference** formula for the second derivative uses `-2` times the current point plus one times each neighbor (`x+dx` and `x-dx`), turning the spatial operator into a tridiagonal **differentiation matrix A** with `-2` on the diagonal and `1` on the off-diagonals.
- Once space is discretized, the PDE becomes a system of ODEs of size `n` that can be solved by defining the right-hand side `(k/dx²) A u` and calling a standard ODE solver — but the hidden question is how `dx` constrains `dt`.
- The approach scales directly to higher dimensions: a 2D problem on a 100×100 grid reshapes into a vector and yields a 10,000×10,000 system, so computational cost grows like the square of the number of grid points.
- Space and time are not separate concerns — the choice of `delta x` has an enormous impact on the `delta t` needed for stable, faithful (non-blowing-up) solutions.

## Detailed Notes

### Marching Solutions Forward: The Method of Lines [00:07-01:12]
The lecture introduces time and space stepping schemes as solution techniques for partial differential equations, focusing on how to march solutions forward in time [00:07]. This is called the method of lines: the solution is constructed at one time point (a "line"), advanced `delta t` into the future to give the next line, advanced again to be two `delta t` ahead, and so forth [00:19]. Many considerations go into developing time-stepping schemes, and a great diversity of approaches is possible [00:40]. The two primary considerations are accuracy and stability — you cannot simply invent an iteration scheme and expect it to be stable; in fact many numerical stepping schemes are unstable, so part of the job is constructing stable schemes to march forward [00:50].

### Physics as Relationships Among Derivatives [01:12-03:16]
Since Newton and Leibniz laid the foundation of calculus with the two basic operations of differentiation and integration, we gained a whole new language for representing physics beyond geometry and algebra [01:12]. All of physics and engineering is really relationships among derivatives, both time and space [01:44]. Maxwell's equations for electrodynamics relate the electric field E, magnetic inductance B, and magnetic field H through time derivatives and spatial derivatives expressed as divergences and curls [01:57]. The Schrödinger equation underpins quantum mechanics and evolves probability distributions in time and space, and Navier-Stokes describes fluid packets via conservation of mass and momentum — all of them relationships among derivatives, with the focus now being how to evolve things forward in time [02:35].

### Discretizing the Heat Equation [03:16-05:28]
Building on prior lectures about discretization, the easiest starting point is the heat equation, which has one time derivative and two space derivatives [03:44]. A first basic scheme takes the second derivative with a second-order center-difference formula: `-2` times the current point, plus one times the point in front (`x+delta x`) and one times the point behind (`x-delta x`) [04:03]. This discretizes the problem along the x direction with grid size `delta x` [04:16]. The data is then organized into a vector `u` containing all the spatial points from `-L` through `-L+delta x`, and so on up to `u(L)`, initially with periodic boundary conditions [04:54]. Everything is discretized into vectors and matrices, giving a vector formulation of the heat equation [05:19].

### The Differentiation Matrix A [05:28-07:09]
Once discretized, the second-order derivative operator becomes a differentiation matrix A [05:45]. The difference is divided by `delta x²`, and combined with the diffusion constant this gives the `k/dx²` factor [05:56]. The matrix A itself has `-2` along the diagonal and `1` on the off-diagonals on either side, directly reflecting the `-2, 1, 1` structure of the center-difference formula [06:04]. This turns the PDE into a differential equation of size `n`, where `n` is determined by how finely the domain is discretized [06:24]. Crucially, the choice of `delta x` has an enormous impact on the time step required when marching forward — one might be tempted to just use an ODE solver, and indeed you can, but great care is needed at this next step of picking the time step after discretizing [06:38].

### Coding the 1D Solver and the ODE Formulation [07:09-10:44]
A code is built to solve the system: first define the domain with a t-span (e.g., 0 to 2 in steps of 0.02), break space into 100 points, set the diffusion constant to 1, and the domain length to 20 [07:09]. The spatial domain is a linear space from `-L/2` to `L/2` in `N+1` points, keeping only the first `n` points for periodic boundary conditions, with `dx` being the difference between adjacent points [07:33]. The number of points (100) determines `delta x`, which in turn has a big impact on how big a `delta t` can be taken for stable solutions [08:00]. The matrix A is built using the sparse-diagonal (`spdiags`) structure, placing `1, -2, 1` on the off-diagonal, diagonal, and off-diagonal of an `n×n` matrix, with ones added at the corners for periodic boundaries [08:43]. Multiplying a vector by this matrix takes two spatial derivatives with periodic boundary conditions [09:35]. The PDE is now an ODE system: define the right-hand side as `(k/dx²) A u`, then call an ODE solver with the right-hand side, an initial condition, a t-span, and arguments — framing the problem as a classic ODE [09:42]. What remains disguised is the stability question: choosing `dx` has big implications for `dt`, and the two are intimately entwined for building stable stepping schemes [10:26].

### Scaling to Higher Dimensions [10:44-13:29]
The same flow carries directly to higher dimensions [10:44]. For the 2D heat equation with two derivatives in x and two in y, the matrix A (built in previous lectures) takes both sets of derivatives once the data is organized [10:53]. Even for two- or three-dimensional problems, the data is always organized into a vector, with derivatives becoming matrix multiplies [11:46]. In practice you define an x domain and y domain (each of length 20), discretize each into 100 points, and the total system size is `nx × ny` — so a 100×100 grid gives a 10,000×10,000 system of equations [12:09]. As the grid is refined finer and finer, the system of differential equations grows like the square of the number of points, which is the computational cost that must be managed [12:53]. Good choices matter for getting accurate solutions as quickly as possible [13:13].

### Reshaping, Initial Conditions, and Why It's "Method of Lines" [13:29-16:13]
The domains are defined by chopping x and y into 101 points and keeping the first 100 (periodic boundaries), then mesh-gridding to get a 2D representation [13:29]. An initial condition is chosen and reshaped, collapsing the 2D data into 1D so the pre-built matrix A (two derivatives in x and y with periodic boundaries) can act on it [13:52]. Calling the ODE solver is exactly like the 1D case except A is much bigger and the initial condition much larger — 10,000 ODEs solved simultaneously in 2D [14:14]. Philosophically, the method earns its name because at time zero the solution lies along the `t=0` line; each point is updated using its two neighbors plus itself (from the second-derivative finite-difference scheme) to produce the `T1` line, then `T2`, and so on, marching the solution forward along successive timelines [14:33]. With both time and space discretized, and spatial discretization already covered in depth, the effort now shifts to the stability of schemes when marching forward in time — ensuring a faithful, accurate representation of the solution that does not blow up [15:24].
