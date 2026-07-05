---
type: Lecture Notes
title: "Iterative Solvers for Large Sparse Linear Systems"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "45"
video: https://youtube.com/watch?v=y3K5JxfnoC8
tags: [iterative-solvers, jacobi-iteration, sparse-systems, finite-difference, diagonal-dominance, poisson-solvers, gaussian-elimination, ax-equals-b]
timestamp: 2026-07-05T00:00:00Z
---

# Iterative Solvers for Large Sparse Linear Systems

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=y3K5JxfnoC8)

## TL;DR
Solving `Ax = b` at scale — as arises from discretizing PDEs like the shallow water equations — is the most expensive part of a time-stepping solution technique. Direct methods such as Gaussian elimination cost order n-cubed operations and become computationally intractable (and memory-infeasible) for the million-dimensional matrices produced by fine spatial grids. This lecture motivates iterative schemes (inspired by Jacobi iteration) that plug in a guess and iterate toward a solution, converging fast because a time-marching solution's previous step is already close to the answer; these fast Poisson solvers and advanced iteration schemes are what real climate and weather models rely on.

## Key Takeaways
- Discretizing a PDE (e.g., solving for the stream function given the vorticity) produces a large-scale `Ax = b` system, which is the most expensive part of advancing the solution forward in time.
- A grid of 100×100 points yields a 10,000×10,000 system; a 1000×1000 grid yields a million×million matrix, so the number of equations grows very quickly with resolution.
- Direct solution via Gaussian elimination costs order n-cubed, so a million-dimensional matrix costs roughly a million-cubed operations — impractical and often impossible due to memory limits.
- MATLAB's backslash or Python's `np.solve` are "the wrong way" to solve these systems at scale; you must switch to faster techniques.
- An iterative scheme is built by moving the diagonal term to the other side of the finite-difference equation, giving an update rule for the next iterate (k+1) from current values — this is Jacobi iteration.
- Iteration is guaranteed to converge if the matrix is strictly diagonally dominant; the finite-difference Poisson case is a marginal/borderline case because the off-diagonal terms equal the diagonal rather than being strictly smaller.
- Iterative schemes dominate high-dimensional computing because, when marching forward in time, the current point is a good guess for the future point, so few iterations are needed per time step.
- Large-scale climate and weather models (e.g., at CERN-referenced facilities) use fast Poisson solvers and advanced iteration schemes such as generalized minimal residual (GMRES) and biconjugate gradient stabilized (BiCGSTAB) methods.

## Detailed Notes

### The Ax = b Problem at Scale [00:04-01:14]
The central problem is solving `Ax = b` at scale. Discretizing the shallow water equations produces a very large-scale `Ax = b` problem that must be solved [00:08]. A simple solver using Gaussian elimination costs order n-cubed, and with n on the order of a million grid points this is a very slow way to solve it — in many practical applications it simply would not work because you lack the memory [00:27]. This forces the question of what fast algorithms are available. The problem being solved is for the stream function given the vorticity, which is essential for advancing the solution in time: given the vorticity, compute a stream function, then evolve forward with the time stepping [00:50]. The `Ax = b` portion is the most expensive part of the solution technique, so a good solution method must be found [01:10].

### Discretization and System Size [01:14-02:23]
The lecture revisits how discretization organizes the data. The stream function is discretized into n and m, the spatial locations in x and y, producing an equation for each point that uses neighbors — the point in front and behind in x, the point in front and behind in y, minus twice the current point [01:34]. That "minus 4" is the contribution of two x-derivatives and two y-derivatives on these neighboring points, together with boundary conditions [01:43]. This leads to a system of differential equations. Discretizing with 100 points in x and 100 points in y gives a 10,000×10,000 system — showing that the number of equations grows quickly even for a grid that is not very big [01:57].

### Why Direct Solvers Fail [02:23-02:58]
Once the data is organized, `Ax = b` is what must be solved. Refining to a 1000×1000 grid in x and y suddenly means solving a million×million matrix [02:28]. This is very slow because the solution cost scales like order n-cubed, so a million-dimensional matrix costs like a million cubed in operations — an impractical way to solve it [02:38]. A large part of scientific computing is concerned with bringing this computation time down [02:50].

### Building an Iterative Scheme [02:58-04:24]
The lecture brings to the table methods that have been developed over a long time and are in daily practical use in large-scale computing [02:58]. Revisiting the per-equation relationship of `Ax = b`, the idea is to construct an iterative scheme: plug in a guess and try to iterate to a solution [03:19]. The construction sets up an iteration for each point where the next iterate, the k+1 point, is obtained by moving the diagonal term over to the other side and bringing the delta-squared over, then simply iterating [03:45]. Convergence is guaranteed if the matrix is strictly diagonally dominant — meaning all off-diagonal terms are less than the diagonal — but here the off-diagonal terms are equal to the diagonal, making this a marginal, borderline case [04:03]. The resulting update rule is very much inspired by Jacobi iteration schemes [04:24].

### Why Iteration Works for Time-Marching [04:24-05:12]
Iterative schemes dominate many high-dimensional computing problems because, as you march forward into the future, your guess for the future point is the current point, so you are not far from the solution [04:30]. The presumption is that it does not take many iterations to update the solution a delta-t into the future [04:44]. This is exactly what is used in large climate and weather models: iteration schemes such as the generalized method of residuals (GMRES) or the biconjugate gradient stabilized method (BiCGSTAB), which are advanced iteration schemes for solving these problems [04:51].

### Practical Guidance: Don't Use Gaussian Elimination at Scale [05:12-06:07]
The key point when going to scale: solving via Gaussian elimination — MATLAB's backslash or Python's `np.solve` — is really the wrong way to do it [05:12]. You pay far too much and need much faster techniques at scale, otherwise it becomes computationally intractable because it is order n-cubed to solve the system [05:30]. Everybody uses fast Poisson solvers, and iteration techniques are one of the tools available; the approach is simply to set up an iteration structure and leverage it to get a solution faster [05:52].
