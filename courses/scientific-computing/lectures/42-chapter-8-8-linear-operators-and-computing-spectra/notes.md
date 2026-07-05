---
type: Lecture Notes
title: "Computing the Spectra of Linear Operators via Discretization"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "42"
video: https://youtube.com/watch?v=6wzreeoo6kI
tags: [linear-operators, eigenvalue-problem, sturm-liouville, finite-differences, differentiation-matrix, boundary-conditions, spectra, harmonic-oscillator]
timestamp: 2026-07-05T00:00:00Z
---

# Computing the Spectra of Linear Operators via Discretization

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=6wzreeoo6kI)

## TL;DR
Many problems in mathematical physics and engineering reduce to an eigenvalue problem `L v = lambda v`, where `L` is a differential (linear) operator whose spectrum — its eigenvalues and eigenfunctions — dominates the solution structure. This lecture shows how to compute that spectrum numerically by discretizing derivatives with finite differences so that differentiation becomes a matrix multiply, building derivative matrices that encode the boundary conditions (zero, no-flux, or periodic), assembling the operator matrix, and calling an eigenvalue solver (`eig`). The worked example recovers the quantum harmonic oscillator eigenvalues from a second-derivative operator plus an `x^2` potential.

## Key Takeaways
- A linear operator `L`, typically built from derivatives, acts on a function `v` to give `L v = lambda v` — an eigenvalue problem whose eigenfunctions and eigenvalues (the spectrum) often dominate the solution structure of a problem.
- Spectra matter for stability: perturbing a steady-state solution of a nonlinear PDE leads to an eigenvalue problem — positive real eigenvalues mean the perturbation grows (unstable), negative means it decays (stable), and complex means it oscillates.
- The Sturm-Liouville problem is the most famous differential eigenvalue problem; it is self-adjoint (Hermitian), so its eigenvalues are all real and distinct, and it appears throughout electrodynamics and quantum mechanics.
- Differentiation can be turned into a matrix multiply: the first-derivative operator becomes a matrix with `+1`/`-1` on the off-diagonals divided by `2*delta_x` (the rise-over-run finite-difference formula).
- Boundary conditions are baked into the derivative matrix — the first and last rows are modified so interior points determine the boundary points; zero, no-flux, and periodic conditions each produce a different matrix.
- To compute a spectrum, replace each derivative in `L` by its matrix (first derivative → first-derivative matrix, second derivative → second-derivative matrix), add any diagonal potential term, and call `eig`.
- Sorting the returned eigenvalues is usually necessary to get them in a meaningful order; the `x^2`-potential example reproduces the harmonic-oscillator eigenvalues from quantum mechanics.

## Detailed Notes

### The Eigenvalue Problem for Linear Operators [00:08-01:38]
The final topic is computing the spectra of linear operators, which is important across engineering and mathematical physics because spectral content and eigenvalues reveal much about the underlying problem [00:08]. The linear operator `L` is typically made of differential components (derivatives), often as some function of `x`; acting on `v` it produces `lambda` times `v` [00:38]. This is an eigenvalue problem: a differential operator that, when it hits something, simply makes `v` bigger or smaller according to `lambda` [00:59]. The goal is to compute these eigenfunctions and eigenvalues because they often dominate the solution structure of a problem, and the spectrum of an operator shows up everywhere [01:20].

### Where Spectra Show Up: Stability of Solutions [01:38-03:51]
Complex physics problems often come from nonlinear partial differential equations, for which we usually resort to simulation [01:38]. Even so, exact solutions can sometimes be found — for example a steady-state solution `u` where `du/dt = 0` and the solution is not changing in time [02:02]. Much 20th-century mathematical physics found exact solutions to complex nonlinear equations under certain conditions [02:26]. Asking whether such a problem shows up in reality comes down to its stability: take the solution `u`, perturb it slightly, and ask what happens [02:42]. That expansion leads to an eigenvalue problem for the perturbation [03:00]. If the eigenvalues have a positive real part the solution grows to infinity (unstable); if the lambdas are negative the perturbation decays and settles back (stable); if complex, things oscillate [03:12]. This qualitative study is called perturbation theory or weakly nonlinear theory, and the key is always the eigenvalue problem [03:41].

### The Sturm-Liouville Problem [03:51-05:23]
The most famous eigenvalue problem for differential equations is the Sturm-Liouville problem, which shows up everywhere, especially in electrodynamics and quantum mechanics [03:51]. Its operator involves a derivative of `p(x) dv/dx`, giving both a first and a second derivative with non-constant coefficients `p(x)` and `q(x)`, with `lambda` times `w(x)` on the right-hand side, plus left and right boundary conditions [04:09]. The problem is famous because it is self-adjoint (Hermitian), so all its eigenvalues are real and distinct, yielding beautiful properties and special functions that represent some solutions [04:43]. For a generic `p(x)` and `q(x)` there may be no analytic solution, so the problem must be solved computationally with the methods that follow [05:08].

### Differentiation as a Matrix Multiply [05:23-06:41]
Since the operator contains derivatives, the strategy is to compute them with finite differences — the familiar rise-over-run formulas for first and second derivatives [05:23]. Upon discretization, differentiation becomes a matrix multiply: the derivative operator `d/dx` is a matrix with a point in front (the `+1`) minus a point behind (the `-1`) over the run `2*delta_x` [05:43]. Hitting a vector with this matrix takes one derivative, here assuming the boundary conditions are zero at both edges (so the missing `-1` entries at the top do not matter) [05:56]. Multiplying a vector by this matrix `A` returns its derivative under zero boundary conditions, letting us differentiate the whole vector at once rather than looping [06:26].

### Handling Boundary Conditions [06:41-08:46]
More complicated boundary conditions require care at the edges [06:41]. Rise-over-run uses two neighbors internally, but at the left boundary one must use a forward-difference formula and at the right a backward-difference formula, both covered in the differentiation section [06:57]. At the first point `V_KN` (the end point), the forward-difference formula uses `V1` and `V2`; setting the derivative to zero lets you solve `V_KN = (4/3)V1 - (1/3)V2` [07:32]. Similarly the last boundary point is found from the interior points via a backward-difference formula [08:14]. Thus the first and last points are not solved for directly — they are determined by the interior points, giving an architecture for the derivative matrices [08:23].

### Three Derivative Matrices: Zero, No-Flux, Periodic [08:46-10:52]
Substituting the boundary formulas modifies the matrix: `dv1/dx` depends on `v0` and `v2`, but `v0` is solved from the boundary formula and plugged into the first row [08:46]. This gives the derivative matrix with no-flux (zero) boundary conditions on both sides — normal off-diagonal `+1`/`-1` terms from row two onward, with the first and last rows modified to `-4/3, 4/3` from the boundary formula [09:14]. The third case is periodic boundary conditions: the entries that would run off the top and bottom (a `+1` and a `-1`) instead wrap around to the opposite corner [10:07]. This yields a suite of three derivative operators — zero boundary conditions, no-flux (derivative zero at the boundary), and periodic — used to solve for the spectra of an operator [10:24].

### Assembling the Operator and Computing the Spectrum [10:52-11:57]
To compute the spectrum of an operator `L` (a collection of differentials), simply replace each differential by its matrix: a first derivative by the first-derivative matrix, a second derivative by the second-derivative matrix, modifying each for the boundary conditions [10:52]. Once assembled, calling `eig` gives the spectrum [11:16]. In code, pick the number of points (e.g., 200), set `dx = 0.1`, and build matrix `A` by placing `+1` and `-1` on the upper and lower diagonals and dividing by `2*delta_x` — the rise-over-run formula — giving a first-derivative matrix with zero boundary conditions [11:24].

### Worked Example: The Harmonic Oscillator [11:57-14:47]
The example operator `L` is a second derivative plus an `x^2` term with zero boundary conditions [11:57]. The second-derivative matrix uses point-in-front, point-behind, and `-2` on the diagonal [12:18]. Choosing a domain of size four (from `-L` to `L`) chopped into 200 points, using `N+2` so there are `N` interior points with the first and last determined by the boundary conditions [12:33], the operator is built as the second-derivative matrix `B1` plus the extra diagonal `x^2` term [13:05]. Calling `eig` on this linear operator and sorting the eigenvalues (necessary or they may come out disordered) yields the eigenvalues of the quantum-mechanical harmonic oscillator from the parabolic `x^2` potential [13:19]. Any function can be substituted for `x^2` to get its eigenvalues and eigenfunctions [13:59]. This is a generic, efficient method for computing spectra — eigenvalues and eigenvectors — of boundary value problems computationally, requiring only appropriate discretization of the operator and its derivatives to satisfy the boundary conditions [14:13].
