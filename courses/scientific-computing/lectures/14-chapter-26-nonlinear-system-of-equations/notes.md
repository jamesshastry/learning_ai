---
type: Lecture Notes
title: "Nonlinear Systems of Equations and Multivariate Newton's Method"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "14"
video: https://youtube.com/watch?v=ZdvjS3ZZw1A
tags: [nonlinear-systems, newton-raphson, jacobian, gradient-descent, root-finding, fsolve, multiple-roots, initial-guess]
timestamp: 2026-07-05T00:00:00Z
---

# Nonlinear Systems of Equations and Multivariate Newton's Method

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=ZdvjS3ZZw1A)

## TL;DR
Nonlinear systems of equations generalize the linear problem `Ax = b` and are far harder: they may have no solution, one solution, many, or infinitely many. This lecture frames solving them as a root-finding problem, then builds a multivariate Newton/gradient-descent iteration that uses the Jacobian to decide which way is "downhill" and solves a linear system at each step to compute the update. It closes by introducing SciPy's `fsolve`, a more robust production-quality routine, and stresses that a good initial guess is critical.

## Key Takeaways
- Nonlinear systems generalize `Ax = b`; unlike the linear case (where a nonzero determinant guarantees one unique solution), they can have no solution, one, several, or infinitely many.
- Solving a nonlinear system is equivalent to a root-finding problem: find where the function (or hypersurface) crosses zero.
- In one dimension, Newton-Raphson finds a root, but which root it lands on depends on the initial guess — different "basins" of starting points converge to different roots.
- A general system is written `F(x) = [f1, f2, ..., fn]`, and the goal is to find the `x` where all components are simultaneously zero.
- The method is gradient descent: guess a solution, then repeatedly update it by a step `Δx` that walks downhill toward a solution.
- The Jacobian is the matrix of partial derivatives (the gradient of `F`); it tells you which direction is downhill, and each step is found by solving the linear system `J · Δx = F` — an `Ax = b` solve inside the iteration.
- The iteration stops when the norm of `F` drops below a tolerance (e.g., `1e-6`); the worked example converges in about four iterations.
- SciPy's `fsolve` does the same job with a more robust, faster, more stable algorithm — you just supply the functions and an initial guess; being a good guesser makes any of these algorithms work better.

## Detailed Notes

### From Linear to Nonlinear Systems [00:08-02:30]
The lecture transitions from linear systems `Ax = b` to nonlinear systems of equations, a much more complicated generalization [00:11]. For `Ax = b`, a nonzero determinant guarantees one unique solution, but nonlinear systems can have no solution, one, several, or infinitely many [00:26]. This is a ubiquitous problem across science and engineering [00:40]. Even the simplest view is a root-solving exercise: for a one-dimensional nonlinear equation, find where it crosses zero [01:15], which can be done with Newton-Raphson iterations [01:28]. A function may have multiple roots — the example shown has three distinct solutions [01:52]. Shaded "gray regions" indicate which initial guesses converge to which root under Newton-Raphson, so finding all roots requires trying multiple guesses [01:59].

### Generalizing to Systems of Functions [02:30-03:35]
The generalization moves from a single function to multiple functions. A nonlinear system is written generically as `F(x) = [f1, f2, ..., fn]`, an n-component system of equations [02:32]. The goal is to find where this hypersurface passes through zero, without knowing in advance how many solutions exist or whether any do [02:46]. There are no general theorems for nonlinear systems, but computational tools can find solutions [02:55]. The concrete example uses two equations: one built from `x1`, `2·x1·x2`, and `x1` cubed, and a second involving `x1 + x1·x2·e^(x1)`; the aim is to find where both are simultaneously zero [03:11].

### Gradient Descent and the Update Step [03:35-05:22]
The solution strategy is gradient descent, previously covered [03:44]. You guess a solution — which, unless you are an amazing guesser, will not be right — and update it by `Δx` to get a new value, then iterate repeatedly [03:56]. Gradient descent "walks us downhill" toward a solution [04:18]. The tool for this is the Jacobian, which computes the gradient [04:30]. The update `Δx` is obtained from the Jacobian acting against the function being optimized [04:36], with the gradient of `F` giving the downhill direction [04:45]. Concretely, the downhill direction comes from the gradient, and the step `Δxn` is determined by solving an `Ax = b` problem using `F` evaluated at the current point, after which the step updates the guess [05:00].

### The Jacobian and Its Role in Optimization [05:22-06:34]
Working the two-equation example (now called F1 and F2), both should equal zero, so we seek the `x1, x2` that make them vanish [05:28]. The first step is computing the Jacobian — the gradient of F1 and F2 — consisting of the partial derivatives `df1/dx1`, `df1/dx2`, `df2/dx1`, `df2/dx2` [05:40]. These are easy to compute for this simple example, giving a Jacobian that tells you which way is downhill [05:53]. The Jacobian is critically important in gradient-descent algorithms and in machine-learning training, where an optimization landscape is repeatedly walked downhill by computing the Jacobian — exactly what this gradient-descent technique does [06:06].

### Coding the Iteration [06:34-08:30]
The code starts with an initial guess `z0` of zeros, a common default when no better guess is available [06:37]. An iteration routine then takes steps [06:52]: first evaluate the Jacobian and the function [07:02]. If the function is essentially zero — specifically if the norm of `F` is less than `1e-6` — the loop stops, since the bottom has been reached [07:15]. Otherwise the solution is upgraded: the step `Δx` (the `DF`) is found by solving `J, F` — an `Ax = b` update step — and the new `x` is the old value plus `DF` [07:31]. This marching continues, capped at a thousand iterations, but convergence is much faster: the example walks right into the solution in about four iterations [08:03].

### Multiple Solutions and the fsolve Command [08:30-10:03]
Having solved one nonlinear system, note that such systems can have multiple solutions; this particular case does not, but in general you don't know [08:30]. It is good practice to try different guesses to find different solutions, and finding multiple or even infinitely many solutions should not be surprising [08:41]. The same task can be done with the `fsolve` command instead of hand-writing the gradient-descent update [08:58]. `fsolve` is a nonlinear optimization algorithm: you specify the set of functions to zero out (F1 and F2) and an initial guess, and from that guess it performs the same kind of downhill walk with a fancier, more robust, faster, and more stable technique to find the zeros [09:07].

### Why Gradient Descent Pervades Scientific Computing [10:03-11:17]
These are the go-to methods for nonlinear systems, which arise constantly in science and engineering, so `fsolve` is a command worth having ready [10:03]. Everything is built on iteration and everything resembles gradient descent [10:20]; even though `fsolve` uses a different algorithm, many top-end optimization algorithms are essentially permutations of gradient descent made faster and more robust [10:28]. The core idea — walking downhill to optimize for solutions — is powerful and will pervade science, engineering, and machine learning [10:42]. The lecture closes by urging routine use of `fsolve` and emphasizing that being a good guesser at the start makes these algorithms work better [11:00].
