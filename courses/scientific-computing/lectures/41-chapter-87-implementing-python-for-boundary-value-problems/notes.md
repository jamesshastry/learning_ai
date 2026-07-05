---
type: Lecture Notes
title: "Solving Boundary Value Problems in Python with SciPy solve_bvp"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "41"
video: https://youtube.com/watch?v=9AelCMw12fc
tags: [boundary-value-problems, solve-bvp, scipy, first-order-system, relaxation, nonlinear-eigenvalue, initial-guess]
timestamp: 2026-07-05T00:00:00Z
---

# Solving Boundary Value Problems in Python with SciPy solve_bvp

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=9AelCMw12fc)

## TL;DR
This lecture walks through using SciPy's built-in `solve_bvp` routine to solve boundary value problems (BVPs) in Python. The workflow is always the same: rewrite the differential equation as a first-order system, express the boundary conditions in "something equal to zero" form, define the solution domain and an initial guess, then call `solve_bvp`. The routine runs a relaxation/iteration scheme, and the quality of the initial guess is the single most important factor — trivial for easy linear problems but critical for strongly nonlinear ones.

## Key Takeaways
- The universal first step for any BVP is to rewrite the differential equation as a system of first-order ODEs, defining `y1` as the solution and `y2` as its derivative; getting this transformation wrong means the solver will never work.
- SciPy expects boundary conditions expressed as functions equal to zero — e.g. `y1 = 3` must be rewritten as `y1 - 3 = 0`, and `y1 + 2*y2 = 5` as `y1 + 2*y2 - 5 = 0`.
- The solver is imported with `from scipy.integrate import solve_bvp`; it is a ready-made algorithm you call with the ODE function, boundary-condition function, domain, and guess.
- `solve_bvp` internally sets up a relaxation (iteration) scheme to converge to the solution, the same relaxation idea covered in the previous chapter.
- The initial guess is often the most important piece of code in practice: for simple linear problems zeros work fine (and are the default), but hard problems need good guesses.
- For nonlinear eigenvalue problems, `solve_bvp` can treat a parameter like `beta` as an unknown it adjusts so the boundary conditions are satisfied, effectively finding the eigenvalue.
- To avoid the solver collapsing onto the trivial zero solution, you can impose a nonzero derivative at the boundary, forcing it to find a non-trivial (e.g. cosine-like) mode.
- Even strongly nonlinear problems (large `y1**3` term or large `beta`) that produce sharply warped eigenfunctions can be solved by `solve_bvp` — provided you supply a good initial guess.

## Detailed Notes

### Motivation and Built-in BVP Tools [00:08-01:01]
The lecture moves from theory to using Python's built-in tools for solving boundary value problems, walking through the code that ships with Python and executing several BVP solvers [00:08]. The appeal is that much of the machinery is packaged up nicely and is easy to use even for fairly sophisticated problems [00:24]. A recurring theme, foreshadowed here and developed at the end, is how to supply good initial guesses: without them these solvers can be problematic, but with good guesses the Python built-ins do a very good job [00:35].

### Step One: Rewrite as a First-Order System [01:01-02:06]
The starting example is a simple linear second-order differential equation with boundary conditions [01:01]. The first step, done by hand every time, is to write the equation as a system of first-order equations — the same setup required for the shooting method [01:16]. You define `y1` as the solution and `y2` as the derivative of the solution, obtain the resulting first-order system, and then rewrite the boundary conditions in terms of the new variables `y1` and `y2` [01:27]. This transformation must be done correctly out of the gate; if it is wrong the method will never work [01:46]. The code will not do this for you — you write it down yourself [02:00].

### Expressing Boundary Conditions as "Equal to Zero" [02:06-03:03]
Python wants the left and right boundary conditions expressed as functions set equal to zero — this is the default architecture the solver expects [02:06]. A condition originally written as `y1 = 3` must be rewritten as `y1 - 3 = 0` [02:37]. Likewise the second condition becomes `y1 + 2*y2 - 5 = 0` [02:51]. This is simply the required default form for feeding boundary conditions to the Python packages [02:56].

### Setting Up and Calling solve_bvp [03:03-05:19]
The solver is brought in with `from scipy.integrate import solve_bvp` — an algorithm already built for you [03:05]. The setup has distinct components: first define the differential equation (the right-hand side / first-order system) [03:35]; second define a boundary-conditions function returning the left and right conditions, both equal to zero [03:51]; third specify the domain being solved (here the range 1 to 3 with 10 points, though more could be used) [04:17]; and fourth supply an initial guess [04:33]. The guess can be zeros — and if nothing is provided it defaults to zeros — but this is often insufficient for good solutions in harder problems [04:36]. With all four pieces defined, you call `solve_bvp` passing the differential equation, boundary conditions, domain, and guess, and the solution pops out [04:57].

### How the Solver Works: Relaxation [05:19-05:56]
Once called, `solve_bvp` typically sets up a relaxation scheme — an iteration scheme — to solve the problem, the same relaxation idea discussed in the previous section of lectures [05:19]. It converges to the solution, which for this linear example is the exact answer [05:34]. Because the problem is linear, it is easy and a good guess is not even needed; zeros suffice [05:42].

### A Harder Case: Nonlinear Eigenvalue Problem [05:56-08:34]
The next example is nonlinear and is essentially an eigenvalue problem, close to the earlier waveguide problems [05:56]. The equation has a second derivative, a `(100 - beta)` term where `beta` is the eigenvalue, and — the new complication — a nonlinear `gamma * y**3` term [06:14]. The boundary conditions are zero on the left at `-1` and zero on the right at `+1` [06:29]. As before, step one is to write it as first-order ODEs with `y1` the solution and `y2` its derivative, giving a nonlinear system containing `y1**3` [06:44]. When defining the boundary conditions, the solution is set to zero at each boundary but the derivative is left free (imposed as nonzero) [08:00]. This matters because the zero solution is itself a valid solution the solver would otherwise find; forcing a nonzero derivative pushes it toward a non-trivial solution [08:04].

### Guessing the Solution Form and Letting beta Vary [08:34-09:33]
For this problem the approximate solution shape is already known from the waveguide work, so the initial guess is chosen as something like a cosine across the domain, with the option to look for higher-order modes [08:34]. The solver is then told to work on the domain `-1` to `1` with 50 points, given the differential equation, boundary conditions, domain, and guess [08:53]. Crucially, `beta` is passed as a parameter the routine is allowed to adjust [09:10]. The solver finds the value of `beta` that lets it satisfy both boundary conditions and converge, yielding the solution [09:22].

### Strong Nonlinearity and the Role of the Guess [09:33-11:12]
`solve_bvp` is powerful enough to handle strong nonlinearities [09:37]. Even a small `y1**3` term has a large impact on the solution; as the cubic term grows from weakly to strongly nonlinear, the solutions change significantly and put heavy pressure on the code to converge [09:47]. Making `beta` very large — positive and negative — warps the solutions into quite different shapes that are very difficult to obtain in practice, yet the routine pulls them out when given a good guess, recovering strongly nonlinear eigenfunctions [10:12]. The lecture closes by stressing that good initial guesses are critical to making this code work well, so you must know something about the solution beforehand — after which these built-in Python tools are genuinely nice for solving boundary value problems [10:52].
