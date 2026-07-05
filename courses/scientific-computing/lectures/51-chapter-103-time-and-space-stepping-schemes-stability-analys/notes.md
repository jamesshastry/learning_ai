---
type: Lecture Notes
title: "Stability Analysis of Time-Stepping Schemes: von Neumann Analysis and the CFL Condition"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "51"
video: https://youtube.com/watch?v=3zveBbVMsSY
tags: [stability, von-neumann-analysis, cfl-condition, forward-euler, backward-euler, leapfrog, wave-equation, implicit-schemes]
timestamp: 2026-07-05T00:00:00Z
---

# Stability Analysis of Time-Stepping Schemes: von Neumann Analysis and the CFL Condition

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=3zveBbVMsSY)

## TL;DR
Stability is the first and most critical consideration when choosing a numerical scheme for a PDE, because an unstable scheme lets the solution blow up to infinity no matter how carefully you compute it. von Neumann analysis quantifies stability by substituting an exponential (Fourier) mode with amplification factor G into a linear constant-coefficient scheme and checking whether |G| stays at or below one as you march forward. Applying this to the one-way wave equation shows forward Euler with center difference is always unstable, backward Euler is unconditionally stable, and leapfrog is stable only when the CFL number (Δt/Δx) is at or below one.

## Key Takeaways
- Stability is the primary consideration in picking a scheme; an unstable scheme cannot be used at all, so you must develop a stable scheme first, then worry about accuracy and speed.
- Stability and accuracy are intertwined: some schemes are stable but demand exceptionally small time steps Δt, so evolving to a fixed final time capital-T takes proportionally longer (a 10× smaller Δt means 10× longer to solve).
- The CFL number (lambda) governs the relationship between spatial resolution, time step, and stability, and is central to determining which scheme to use.
- von Neumann analysis substitutes a solution built from spatial exponential modes times an amplification constant G raised to the m-th power; the scheme is stable if |G| ≤ 1 as m → ∞ and unstable if |G| → ∞.
- For the one-way wave equation, forward Euler with center difference gives |G| ≥ 1 for any finite lambda, so it is always unstable — never use it for wave or hyperbolic systems.
- Backward Euler on the same equation gives |G| ≤ 1 always, making it unconditionally stable, which illustrates why people favor implicit schemes despite their extra cost (solving Ax = b to advance the future in terms of the future).
- Leapfrog (leapfrog 2,2) yields a quadratic equation for G and is stable provided the CFL number is ≤ 1; halving Δx to gain spatial resolution then forces you to also halve Δt.

## Detailed Notes

### Why Stability Comes First [00:06-01:35]
The lecture pivots to stability as one of the primary considerations in choosing a scheme, with the CFL number playing a huge role in determining both the scheme and the relationship between accuracy, space, and how you can step in time [00:06]. The goal is a stable scheme that lets you take the largest possible time steps [00:47]. Some schemes are stable but require exceptionally small Δt, and if your time step is 10 times shorter than another scheme's, it takes 10 times longer to evolve the solution up to a fixed final time capital-T [00:56]. Accuracy and stability are therefore intertwined, with stability the primary initial consideration [01:21].

### The von Neumann Analysis Framework [01:35-03:37]
Stability is computed traditionally via von Neumann analysis, which does not carry over to all complex nonlinear PDEs but tells us something important about which schemes to consider — including the strong difference between schemes for waves versus heat/diffusion [01:32]. The idea: take the solution u where the superscript m is the time point and n is the spatial point, and break it into spatial exponential modes multiplied by a coefficient G raised to the m power, so that iterating forward raises the constant G to successive powers [02:03]. Plugging this into the PDE, what matters is what happens to |G|^m as m goes to infinity: if it goes to infinity the scheme is unstable (the solution blows up), but if |G| ≤ 1 the scheme is stable and does not blow up [02:38]. This simple criterion can be computed explicitly for linear constant-coefficient PDEs, revealing why heat/diffusion versus wave problems demand very different schemes [03:09].

### Forward Euler with Center Difference: Always Unstable [03:37-06:13]
The analysis is applied to the one-way wave equation using the first discretization from the previous lecture — forward Euler in time with center difference in space, with CFL number lambda [03:37]. Substituting the von Neumann solution, collecting the G terms, multiplying through by an exponential factor, and rewriting the shortened variable as zeta yields G = 1 + i·lambda·sine(...) [04:01]. Taking the absolute value (solution times its complex conjugate, square-rooted) gives a quantity always ≥ 1 [04:48]. Because this holds for any finite lambda (any finite Δt), the scheme is always unstable — there is nothing you can do to stabilize it, and marching forward makes the solution blow up [05:05]. This will later be programmed to demonstrate the blow-up directly; iterations are a proxy for continuous variables, and not all iterations are well behaved [05:26]. Forward/center difference is typically always unstable for wave equations, so it should never be used for hyperbolic systems with propagating waves [05:56].

### Backward Euler: Unconditionally Stable [06:13-07:52]
Returning to the problem, backward Euler is tried instead — the only change is evaluating a term in the future rather than the present [06:13]. Doing the same manipulations and algebra and taking the absolute value produces a quantity always ≤ 1, giving an unconditionally stable scheme: it is always stable regardless of Δx, Δt, or the CFL [06:32]. This illustrates why people like implicit schemes — they often deliver amazing stability properties even though they are difficult to solve, because you must solve for the future in terms of the future, requiring work like solving Ax = b [07:11]. Forward Euler is always unstable and backward Euler always stable — complete opposites from a simple change in the iteration algorithm [07:38].

### Leapfrog and the CFL Condition [07:52-09:05]
Leapfrog is examined next: point in front, point behind, and center difference at the current time point [07:52]. Plugging this in, the algebra produces a quadratic equation for G, and leapfrog (leapfrog 2,2) is stable provided the CFL number is ≤ 1 [08:07]. Since the CFL is Δt/Δx, this has huge implications: to get better spatial resolution by cutting Δx in half, you must also cut Δt in half to keep the CFL under one [08:23]. Thus a desired spatial accuracy directly constrains the time accuracy for this one-way wave equation [08:53].

### Lax-Wendroff and Practical Scheme Selection [09:05-10:47]
The same von Neumann analysis applied to Lax-Wendroff yields a complicated expression for G, and again you work out when a time step keeps |G| ≤ 1 [09:05]. Across all these schemes stability is critical and the first thing to consider: an unstable scheme cannot be used at all, so a stable scheme must be developed first [09:24]. More commonly you have a CFL restriction — the scheme is stable provided the CFL number is below some value, which is sometimes hard and sometimes easy to compute [09:41]. With the previous lecture's six time-stepping schemes for the one-way wave equation, choice comes down to stability criteria and CFL numbers, balancing accuracy, solution speed, and stability [10:06]. Once a stable scheme is found and liked, you can concentrate on getting solutions to your system [10:36].
