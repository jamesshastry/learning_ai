---
type: Lecture Notes
title: "Comparing Time-Stepping Schemes: Stability, CFL, and Numerical Stiffness"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "52"
video: https://youtube.com/watch?v=UFUbpvjykwU
tags: [cfl-condition, numerical-stiffness, time-stepping, stability, implicit-schemes, adaptive-stepping, high-order-derivatives]
timestamp: 2026-07-05T00:00:00Z
---

# Comparing Time-Stepping Schemes: Stability, CFL, and Numerical Stiffness

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=UFUbpvjykwU)

## TL;DR
This lecture compares the time-stepping schemes developed so far in terms of accuracy, stability, and the practical cost imposed by the CFL condition. The central lesson is that the exponent on delta x in the CFL number grows with the order of the spatial derivative, so higher-derivative PDEs become brutally expensive to refine — a phenomenon called numerical stiffness. It closes with rules of thumb: use adaptive time stepping, prefer implicit or predictor-corrector schemes for large problems, and reach for dedicated stiff solvers when the solution changes rapidly.

## Key Takeaways
- The most dangerous instability is not blow-up (which announces itself) but a numerical artifact that looks like realistic physics, because it leads to predictions built on wrong physics.
- Delta x and delta t are not independent — they are tied together through the stability boundary set by the CFL condition, so you must always know where that boundary is.
- For the wave equation with leapfrog, the scheme is stable for CFL (lambda) less than one, giving a CFL number of the form C·delta t / delta x.
- For a second-derivative (diffusion) problem the CFL number becomes C·delta t / delta x², so doubling accuracy forces delta t down by a factor of four and makes the code roughly eight times slower.
- Euler for the heat equation (forward difference in time, center difference in space) is stable only for CFL number ≤ 1/2.
- Numerical stiffness: the higher the spatial derivative, the larger the power of delta x underneath — second derivative has delta x², fourth has delta x⁴, sixth has delta x⁶ — so refinement cost explodes (hyper-diffusion's fourth derivative makes doubling accuracy 32 times slower).
- Practical remedies: use adaptive time stepping (built into essentially every ODE solver), prefer implicit or predictor-corrector schemes for large-scale problems, and use dedicated stiff solvers (built into Python and MATLAB) when there are strong nonlinearities or rapid transition regions.

## Detailed Notes

### Practical Considerations and Stability [00:06-01:38]
The lecture opens by setting up a comparison of the time-stepping schemes developed so far, focusing on accuracy, stability, and the implications of the CFL condition, which shows up everywhere these methods are deployed [00:06]. The first practical consideration is time-stepping stability: it is critical to step in a stable regime [00:37]. You are actually lucky if an instability simply blows up to infinity, because then it announces itself [00:46]. The far more dangerous case is when an instability does not blow up but produces behavior that looks like interesting, realistic physics when it is purely a numerical artifact — this puts you in real trouble because you may trust results that are meaningless [00:59].

### Numerical Stiffness and the Wave Equation Baseline [01:32-02:21]
The second key idea introduced is numerical stiffness, which arises especially in systems with high-order spatial derivatives and shows up directly in the CFL number; the CFL tells us how much we have to "pay" for solving codes with higher derivatives [01:33]. As a baseline, the lecture returns to leapfrog for the wave equation, which von Neumann analysis showed to be stable for lambdas (CFL numbers) less than one — as long as the CFL number stays below one, you can march the solution forward stably [01:56].

### Leapfrog for the Diffusion Equation and the delta x² Cost [02:21-04:30]
Switching from the one-way wave equation to the diffusion equation introduces a second spatial derivative, discretized with a center difference, while still using leapfrog (center difference in time) [02:25]. The CFL condition now becomes C·delta t / delta x², compared to the previous C·delta t / delta x, which has huge implications [02:46]. To double accuracy, delta x is halved, so delta x² drops by a factor of four; to preserve the same CFL number, delta t must also be cut by a factor of four [03:00]. The net effect: doubling accuracy doubles the number of points and quarters the time step, making the simulation about eight times slower [03:44]. Typically you want to take the largest time step you can to solve the solution faster, so this restriction directly limits how big delta t can be [04:10].

### Euler for the Heat Equation [04:30-05:22]
The Euler method for the heat equation uses a forward difference in time and a center difference in space [04:36]. For this scheme, stability requires the CFL number to be less than or equal to 1/2, which sets the restriction for the method on the heat equation [04:45]. Choosing a delta x therefore fixes the maximum allowable delta t — the two are not independent but are connected directly through stability, so you must always know where the CFL number and the stability boundary lie [04:57].

### Hyper-Diffusion and the Explosion of Stiffness [05:22-07:16]
Hyper-diffusion is the heat equation with a fourth derivative in the diffusion term [05:24]. Discretizing the fourth derivative yields a CFL number of the form delta t / delta x⁴ [05:40]. This reveals the general pattern: a second derivative has delta x² underneath, a third has delta x³, a fourth has delta x⁴, and a sixth has delta x⁶ — the higher the derivative, the smaller the quantity underneath [05:47]. Doubling accuracy (100 points to 200 points, delta x halved) now forces the time step down by a factor of 16, and with twice the points the overall code is 32 times slower [06:08]. This is numerical stiffness: higher derivatives demand very small time steps to resolve, so a code that took an hour could suddenly take 32 hours just to double accuracy — a great cost [06:46]. A key design goal is to find an algorithm that is as numerically un-stiff as possible [07:27].

### Rules of Thumb: Adaptive, Implicit, and Stiff Solvers [07:41-10:23]
Several general rules of thumb follow. First, use adaptive time stepping to take the largest possible step; nearly every ODE solver has adaptive stepping precisely for this reason [07:44]. Second, implicit schemes almost always have better CFL conditioning than explicit schemes, so for large-scale problems consider effective implicit or predictor-corrector schemes to get around CFL issues and take much bigger time steps [08:07]. Third, be aware that strong nonlinear phenomena or rapid changes in the solution typically create numerically stiff problems that trouble even adaptive steppers [08:31]. For these, use dedicated stiff solvers — an entire class built for stiff problems, available in both Python and MATLAB — because in rapid transition regions many ordinary steppers will go unstable [08:53]. The lecture reiterates that the worst outcome is a scheme that produces reasonable-looking phenomena that are entirely numerical artifacts, leading to predictions based on wrong physics, so these choice points matter greatly when marching forward in time [09:39].
