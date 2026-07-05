---
type: Lecture Notes
title: "Optimizing Time-Stepping Schemes: CFL, Leapfrog, and Euler"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "54"
video: https://youtube.com/watch?v=ropNsjACAI8
tags: [cfl-condition, leapfrog, euler, time-stepping, computational-performance, sparse-matrices, convergence-study, nonlinear-schrodinger]
timestamp: 2026-07-05T00:00:00Z
---

# Optimizing Time-Stepping Schemes: CFL, Leapfrog, and Euler

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=ropNsjACAI8)

## TL;DR
This lecture walks through code that optimizes computational performance of PDE solvers by pushing the CFL number as large as possible without violating the CFL condition, giving the fastest stable solution. It contrasts Euler and Leapfrog (leapfrog 2,2) schemes on the one-way wave and heat equations, showing that scheme choice must match the physics — leapfrog for wave behavior, Euler for diffusion. When the CFL condition can't be computed explicitly (e.g., the nonlinear Schrödinger equation), a convergence study of halving dt is the practical way to confirm stability.

## Key Takeaways
- Performance optimization here means making the time step dt (and thus the CFL number) as large as possible while staying just under the CFL stability boundary, yielding the fastest solution.
- Derivative matrices are precomputed: a first-derivative matrix (0 on diagonal, +1 upper off-diagonal, -1 lower, with periodic-boundary corner entries) for the wave equation, and a second-derivative matrix (-2 on diagonal, +1 on off-diagonals and corners) for the heat equation.
- For the one-way wave equation, leapfrog 2,2 is stable for lambda (CFL) less than or equal to one, while Euler is always unstable — both results from von Neumann analysis.
- For the heat equation, Euler is stable for CFL less than or equal to one-half, while leapfrog 2,2 is always unstable — the same two schemes behave oppositely depending on wave vs. diffusive dynamics.
- The grid choice (domain length L and number of points N) fixes dx; dt is then chosen freely, but larger dt raises the CFL number toward its stability limit.
- Sparse diagonal matrix structures should be used for derivative matrices so that only the few nonzero diagonals are stored as the problem size grows.
- Leapfrog needs two time slices to start (unlike Euler, which needs one); a single unstable Euler step is often used to bootstrap the second slice since one step won't blow up.
- When the CFL can't be computed explicitly, run a convergence study — repeatedly halve dt and confirm the solution stops changing — then pick a scheme based on CFL or on the physics (leapfrog for waves, Euler for diffusion, operator splitting for both).

## Detailed Notes

### Goal: Optimizing Computational Performance [00:05-01:19]
The lecture begins by walking through downloadable code that develops numerical methods to think about optimizing computational performance [00:05]. The plan is to implement Euler and leapfrog schemes on the one-way wave equation and heat equation and show how to optimize performance by making the CFL as large as possible without violating the CFL condition, which gives the fastest stable solution [00:16]. For the wave and diffusion equations the CFL condition for stability can be explicitly computed [00:56], but a nonlinear Schrödinger equation example is also included where the CFL condition cannot be computed explicitly yet the solution can still be marched forward in time [01:07].

### Setting Up Derivative Matrices [01:19-02:30]
The structure requires derivative matrices [01:19]. The first-derivative matrix has zeros on the diagonal, one on the upper off-diagonal, and minus one on the lower off-diagonal, with +1 and -1 placed at the boundaries to impose periodic boundary conditions [01:26]. This matrix is used for the one-way wave equation solves [01:50]. The second-derivative matrix, used for the heat equation, has -2 on the diagonal and ones on the upper and lower off-diagonals, with ones in the corners for the periodic boundary conditions [01:53].

### Stability of Euler vs. Leapfrog [02:30-03:47]
For the one-way wave equation, there is an Euler scheme and a leapfrog 2,2 scheme: leapfrog 2,2 is stable for lambda less than or equal to one, while Euler is always unstable — results derived explicitly from a von Neumann analysis [02:39]. For the heat equation, the same analysis shows Euler is stable when the CFL is less than or equal to one-half, whereas leapfrog 2,2 is always unstable [03:01]. Thus the two schemes perform very differently depending on whether the dynamics are diffusive or wave-like [03:20]. The code is fast and will blow up quickly and visibly when the CFL condition is violated, making the instabilities easy to observe [03:47 preview].

### Sparse Matrices and Grid Setup [03:47-05:40]
A sparse diagonal matrix structure is brought in for the derivative matrices, because as the matrices grow only the few nonzero diagonals need to be saved [04:09]. The setup defines a time span out to four, a domain size of 20, and 200 grid points [04:26]. Chopping the domain into N points determines dx — a very important choice, since L and N together fix dx [04:37]. With periodic boundary conditions applied, dt is then chosen for stepping, and the CFL follows from dx and dt [04:53]. To get the solution as fast as possible you want dt as large as possible, but that raises the CFL, and there is a restriction: leapfrog on the one-way wave equation needs CFL below one, and Euler on the heat equation needs it below one-half [05:07].

### Building the Leapfrog Solver [05:40-08:12]
Leapfrog is used first to solve the one-way wave equation [05:44]. Unlike Euler, which marches forward from a single initial time slice, leapfrog requires two time slices [05:54]. The second slice can be obtained from the known analytic solution or by taking a single Euler step — even though Euler is unstable, one delta-t step won't blow up — giving the two time lines needed to march forward [06:10]. The solution is stored in a matrix initialized with zeros, seeded with the initial condition and the next time point, then filled in with successive approximations [06:31]. After building the sparse first-derivative matrix with its periodic boundary entries [06:54], the entire update loop predicts the future point U2 from one time point ago (U0) plus the CFL number times A times U1, where A supplies the neighbor contributions; then U0 and U1 are updated, the solution saved, and the loop repeats [07:24]. If the CFL exceeds one the solution blows up; below one it is stable [08:03].

### Observing Stable and Unstable Behavior [08:12-10:09]
With CFL 0.5, leapfrog 2,2 produces exactly the expected one-way wave solution — a wave traveling in one direction without changing shape, matching the known analytic solution, and stable because the CFL sits well below the boundary of one [08:12]. Violating the condition (leapfrog with CFL of two, or an always-unstable Euler step) produces solutions that quickly go to NaNs and blow up to values like 10^30 [08:46]. The simulations are freeze-framed just as the instability begins so it can be seen; the blow-up happens after only a few iterations [09:19]. Early apparent "waves being shed" from the physical wave are purely numerical artifacts of the unstable scheme, and the character of the instability differs markedly between Euler and leapfrog [09:42].

### Nonlinear Schrödinger and Scheme Selection [10:09-13:50]
For the nonlinear Schrödinger equation there is no explicit CFL/stability criterion, but a scheme can still be built to march the solution forward using a center difference in space, a nonlinearity of mod-u-squared times u, and a center difference in time to form a leapfrog 2,2 scheme [10:14]. Leapfrog is chosen because the equation has wave-like dispersion, making it more appropriate than Euler [10:55]. Almost all the code is identical — only the update rule is swapped in for the one-way wave equation piece [11:14]. A small enough dt yields a stable solution; enlarging dt reveals blow-up, a clear CFL violation even without an explicit CFL formula [11:33]. Picking a stable scheme is critical: when the CFL can't be computed, run a convergence study by halving dt repeatedly and confirming the solution stops changing — if it changes on halving, it isn't converged [12:15]. Once converged, choose schemes wisely based on the CFL condition when available or on the physics — leapfrog for wave behavior, Euler for diffusion, operator splitting for both — and consult the literature for well-tested, accurate, stable schemes when optimizing computational performance [12:52].
