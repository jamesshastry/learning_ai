---
type: Lecture Notes
title: "Boundary Value Problems via Direct Solve and Relaxation"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "40"
video: https://youtube.com/watch?v=EVAr1akD8mw
tags: [boundary-value-problems, finite-differences, direct-solve, relaxation, linear-systems, eigenvalue-problem, discretization]
timestamp: 2026-07-05T00:00:00Z
---

# Boundary Value Problems via Direct Solve and Relaxation

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=EVAr1akD8mw)

## TL;DR
Instead of using the shooting method (which commandeers time-stepping to march spatially and tune launch conditions to hit the far boundary), this lecture introduces the direct-solve and relaxation strategy for boundary value problems. The derivatives in the differential equation are replaced by finite-difference (slope) formulas built from Taylor expansions, discretizing the domain and turning the BVP into a single Ax = b linear system (or Ax = λx eigenvalue problem) solved all at once. For nonlinear BVPs the same discretization yields a system of nonlinear equations that relaxation methods iterate toward a solution, which requires a good initial guess.

## Key Takeaways
- The shooting method reuses time-stepping ideas (e.g., Runge-Kutta) to march across space from one boundary and adjust launch conditions to land on the other boundary; direct solve is a fundamentally different strategy.
- Direct solve returns to the definition of the derivative, approximating derivatives with finite-difference formulas so the whole domain is solved at once rather than marched across.
- Finite-difference formulas come from Taylor-expanding f(t+Δt) and f(t−Δt) up to Δt³; subtracting them cancels the second-derivative terms and gives the central-difference slope formula (point in front minus point behind, over 2Δt).
- The central-difference approximation has error of order Δt² — e.g., Δt = 10⁻² gives error ≈ 10⁻⁴; higher-order formulas can improve accuracy.
- Substituting the first- and second-derivative formulas into the BVP and collecting like terms in y(t+Δt), y(t), and y(t−Δt) produces a tridiagonal Ax = b system: the diagonal, upper diagonal, and lower diagonal all come from these grouped coefficients.
- The known boundary values (y at t₀ = α and at the last point = β) are not solved for; they move to the right-hand side b where the first and last interior points reference their neighbors — only interior points are unknowns.
- For an eigenvalue/eigenfunction BVP the discretization yields Ax = λx, solved computationally by finding the eigenvalues of A (the `eig` command).
- Nonlinear BVPs discretize into a system of nonlinear equations solved by relaxation/iteration (available in Python); success depends heavily on having a good initial guess near the solution.

## Detailed Notes

### From Shooting to Direct Solve [00:08-01:09]
The lecture opens with an alternative strategy for boundary value problems. Previously the shooting method was used: time-stepping techniques were commandeered for spatial stepping, shooting across from one side to the other — starting with one boundary condition, launching across, and enforcing the other boundary condition on the far side, using ideas like Runge-Kutta [00:08]. Now the strategy changes altogether to a direct solve or relaxation technique [00:41]. This comes back to the definition of the derivative and how to use it directly to build a different architecture for solving these problems [00:47]. The direct method will also be used to go after an eigenvalue/eigenfunction problem [01:00].

### Setting Up the Boundary Value Problem [01:09-02:08]
The idea is illustrated on a standard second-order boundary value problem — generically nonlinear with two boundary conditions on the left and right at x = a and x = b (here written with t, so t = a and t = b), with the differential equation living in between [01:09]. Whereas shooting launched from one boundary condition and modified the launch conditions to land on the other [01:31], the direct approach does something simpler. The problem is simplified to a second-order differential equation that is linear with non-constant coefficients and much simpler boundary conditions: at a the value is alpha and at b it is beta [01:46]. The question becomes how to solve this computationally [02:03].

### Finite Differences from Taylor Series [02:08-04:25]
The approach relies on knowing how to construct estimates for derivatives and second derivatives using finite differences, referencing the earlier lectures on numerical integration and differentiation [02:08]. Taylor series expansions are used: f(t+Δt) is expanded, exact up to a Δt³ term with some constant c₁ living between t and t+Δt, and similarly f(t−Δt) is expanded up to Δt³ with a constant c₂ [02:27]. These are exact expressions, but the unknown constants c₁ and c₂ are thrown away, which sets the level of approximation [02:55]. Subtracting the two equations cancels the second-derivative terms and leaves the Δt³ term, which is ignored — hoping that if Δt is small, Δt³ is very small [03:08]. Solving gives the slope formula: the derivative is rise over run using the neighbors, the point in front minus the point behind divided by 2Δt [03:36]. The error in this approximation goes like Δt²; for example, Δt = 10⁻² gives error 10⁻⁴ [03:59].

### Discretizing the BVP [04:11-05:17]
Formulas were learned for the first derivative, second derivative, and so forth [04:11]. In the second-order problem (with P(t) on the first derivative and G/R(t) terms), the second derivative is replaced with its formula — point in front plus point behind minus twice the current point, over Δt² — and the first derivative with the rise-over-run formula, point in front minus point behind over 2Δt [04:25]. This discretizes the boundary value problem using the definition of the derivative and the slope formulas [04:49]. The approximation accuracy can be made more precise with higher-order formulas, but the simplest ones are used here; both the first- and second-derivative formulas are accurate to Δt² [05:00].

### Collecting Terms into a Linear System [05:17-06:19]
Once discretized, like terms are collected: all terms multiplying y(t+Δt) group into a coefficient of the form one minus (Δt/2)·P(t); the y(t) terms and the y(t−Δt) terms are similarly grouped, and everything else goes to the right-hand side as Δt²·R(t) [05:17]. Multiplying everything through by Δt² yields an expression that breaks all the unknown y(t) into points in front y(t+Δt), points behind y(t−Δt), and the current point y(t) [05:46]. The claim is that all of this produces a giant Ax = b solve — that is the system actually being formed [06:09].

### Boundary Conditions and Interior Points [06:19-07:15]
The boundary conditions must also be handled: the first and last points are known because the domain has been discretized, with y(t₀) = alpha and the last point y = beta [06:19]. So the direct solve is really solving only for the interior points; the first and last are the specified boundary conditions [06:32]. Writing the problem in Ax = b form is emphasized as a really important step — once it is in Ax = b, all that remains is to solve it [06:48]. For the eigenvalue problem, instead of Ax = b one gets Ax = λx, and the `eig` command on the matrix A gives everything [07:07].

### Structure of the Matrix A [07:15-09:11]
The matrix A is described term by term. The diagonal comes from the y(t) term where the point depends on itself; the upper (off-)diagonal comes from the point-in-front term and the lower off-diagonal from the point-behind term — these populate the diagonal, upper diagonal, and lower diagonal [07:15]. The right-hand side b holds what is left over, the Δt²·R(t) term, and the unknowns being solved for are the y values [07:49]. The boundary conditions are embedded at the first and last points: solving for the interior, the very edge points depend on their two neighbors — the t₁ point depends on t₀, whose value alpha is known, so it appears on the right-hand side; likewise the far boundary, where the n−1 point talks to the nth point of known value beta [08:09]. Once discretized this way it is simply Ax = b, and for an eigenvalue problem the matrix A just needs its eigenvalues found via the `eig` command, which is computationally easy [08:42].

### Nonlinear Problems and Relaxation [09:11-11:03]
For a nonlinear system the story changes: a nonlinear differential equation, when discretized the same way (first derivative and everything), yields a system of nonlinear equations rather than linear ones [09:11]. Solving this requires a good guess and iterating toward the solution, and different relaxation schemes provide iteration methods for these nonlinear systems [09:38]. This is much harder and relies heavily on a good guess; some of it is built directly into Python [09:54]. A guess near the solution is likely to work, while a poor guess is unlikely to work [10:06]. Overall this is a very different strategy from shooting: instead of marching from one side with standard steppers, the whole thing is discretized across and solved at once — more of a global solution technique [10:20]. The trade-off is that shooting requires solving repeatedly to reach the other side, while the direct solve tackles one large system of equations (linear or nonlinear) all up front [10:47].
