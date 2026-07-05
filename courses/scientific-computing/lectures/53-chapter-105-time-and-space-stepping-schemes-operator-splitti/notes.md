---
type: Lecture Notes
title: "Operator Splitting Methods for PDEs"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "53"
video: https://youtube.com/watch?v=XVcIzbPCY_E
tags: [operator-splitting, strang-splitting, advection-diffusion, cfl-stability, leapfrog, forward-euler, nonlinear-schrodinger]
timestamp: 2026-07-05T00:00:00Z
---

# Operator Splitting Methods for PDEs

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=XVcIzbPCY_E)

## TL;DR
Operator splitting is a technique for solving PDEs that contain multiple physics terms (e.g., advection plus diffusion) by advancing each term separately over a time step Δt using the numerical scheme best suited to that piece of physics. It exploits the fact that different schemes are stable for different behaviors — leapfrog for wave/advection, forward Euler for diffusion — and sometimes lets you swap in exact analytic solutions for each sub-step. Strang (or "strength") splitting improves the naive approach by taking a half step, a full step, then another half step, cutting the error by a full order of Δt.

## Key Takeaways
- Different numerical schemes are stable for different physics: forward Euler is unstable for all λ (CFL number) on the wave equation, while leapfrog is stable there for λ ≤ 1; conversely leapfrog is unstable for all λ on diffusion, while forward Euler is stable for λ ≤ 1/2.
- A combined PDE like UT = UX + UXX has both wave and diffusion behavior, so no single simple scheme handles it well — each available scheme dislikes one of the two terms.
- Operator splitting advances each term independently over the full Δt: take a Δt step with one term, feed the output into the next term, and take a Δt step with it, treating each physics as if it happened separately in time.
- The core advantage is being able to pick the best algorithm for each physics process (e.g., leapfrog for advection, Euler for diffusion) rather than compromising on one scheme for the whole equation.
- Splitting applies to harder, nonlinear, multi-dimensional problems too — such as the shallow water wave equations, whose advection and diffusion terms can be stepped separately.
- For the nonlinear Schrödinger equation (from optical fiber propagation), both the dispersion and nonlinearity sub-steps have exact analytic solutions, so the time-stepping scheme can be built from analytic Δt updates instead of numerical integration.
- Splitting introduces an error from treating each piece of physics independently; Strang ("strength") splitting — half step, full step, half step — reduces this error by an order of Δt and should always be preferred.

## Detailed Notes

### The Idea Behind Operator Splitting [00:07-00:55]
Operator splitting is a commonly used numerical strategy that leverages advantageous properties of different parts of a PDE, allowing you to apply schemes that are well suited to one term versus another [00:08]. The whole technique is about exploiting the physics being modeled and using methods that excel for particular kinds of behavior emerging from the PDE [00:40]. By separating the problem, you take maximal advantage of the different aspects of what you are trying to solve [00:31].

### Scheme Stability for Wave vs. Diffusion [00:55-02:12]
The motivating observation compares schemes on two simple PDEs. For the one-way wave equation UT = UX (wave behavior), a forward Euler scheme is unstable for all λ, where λ is the CFL number — Euler is never stable for this behavior [01:01]. Leapfrog, however, is stable for λ ≤ 1, making it the right way to solve the wave equation [01:24]. Switching to the diffusion equation UT = UXX flips the picture: forward Euler is stable for λ ≤ 1/2, but leapfrog is unstable for all λ [01:40]. In short, leapfrog works for wave behavior but not diffusion, while Euler works for diffusion but not wave behavior [02:03].

### Splitting a Combined Advection-Diffusion PDE [02:12-03:14]
The key question is what to do with UT = UX + UXX, which has both wave and diffusion behavior — a still-linear, fairly simple PDE where forward and backward Euler each dislike one of the terms [02:12]. Yet each term individually can be solved nicely by an appropriate scheme [02:36]. The operator splitting idea is to take a step Δt into the future by first solving just the one-way wave equation for a Δt step, then taking a Δt step with the diffusion, producing the total Δt into the future [02:42]. Each piece of physics is treated as if it happens independently in time, with each advanced by Δt separately [03:03].

### Application to the Shallow Water Wave Equations [03:14-05:06]
For a harder problem — the shallow water wave equations — the terms separate into advection terms and diffusion terms, exactly the situation described earlier, but now in two dimensions, more complicated, and nonlinear [03:22]. The solution is evolved by first taking a Δt step with advection alone, then feeding that output into a Δt step with diffusion alone [03:46]. The advantage is that you can use a scheme well suited for advection in the first step and switch to a scheme well suited for diffusion in the second — for example leapfrog for one and an Euler step for the other — because the stability properties for those physics processes are already known [04:09]. This is the key concept: numerical algorithms are often well suited to one type of physics and not another, while complex physics combines them, and splitting lets you take the best algorithm for each and step forward in time [04:35].

### Exact Analytic Solutions: Nonlinear Schrödinger [05:06-07:47]
Operator splitting offers a further advantage on the nonlinear Schrödinger equation (i·U = UXX + |U|²U), which arises from optical fiber propagation where an intense light field induces a nonlinear refractive index change [05:12]. The equation is broken into two pieces: a dispersion step and a nonlinearity step, each advanced by Δt [05:40]. The great advantage here is that both sub-problems have analytic solutions — the dispersion part can be solved analytically in the Fourier transform domain, and the nonlinear part also has a closed-form solution [05:59]. Rather than numerically stepping or solving an ODE, you simply write down the exact solution over Δt for each piece [06:26]. The algorithm is: solve the dispersion analytic solution over Δt, feed its output into the nonlinear term, solve that over Δt, and repeat — giving the solution Δt into the future [06:58]. This speeds things up and reduces the remaining problem to choosing Δt, since error is still picked up by treating each piece of physics independently [07:10].

### Strang (Strength) Splitting and Error Reduction [07:49-09:26]
A more general and improved strategy is Strang splitting ("strength splitting") [07:52]. Instead of a plain Δt step in one physics followed by a Δt step in the other, you break the problem into two pieces — for example a linear and a nonlinear piece — and take a half step in the first term, a full step in the second term, then another half step in the first term [07:59]. This has been shown to cut the error down by a whole order of Δt, so it should always be used as the stepping scheme in operator splitting because it drops the error significantly compared to plain sequential Δt steps [08:25]. When a problem is amenable to it, operator splitting is an amazing solution technique that leverages knowledge of the two pieces being split [08:51]. It is a powerful, heavily used but application-specific technique: some domains have a very nice splitting of the physics, so use it when you can [09:09].
