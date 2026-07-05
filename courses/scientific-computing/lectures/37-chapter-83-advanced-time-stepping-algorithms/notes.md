---
type: Lecture Notes
title: "Advanced Time-Stepping: Adaptive Steps and Exponential Integrators"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "37"
video: https://youtube.com/watch?v=Dw3VXvzMbng
tags: [adaptive-time-stepping, exponential-integrators, integrating-factor, numerical-stiffness, runge-kutta, ode45, time-steppers]
timestamp: 2026-07-05T00:00:00Z
---

# Advanced Time-Stepping: Adaptive Steps and Exponential Integrators

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=Dw3VXvzMbng)

## TL;DR
Beyond generic time steppers like Runge-Kutta, Adams-Bashforth, and Adams-Moulton, robust ODE/PDE solvers exploit mathematical structure to get both stability and accuracy while running fast. This lecture covers two advanced ideas: adaptive time stepping, which automatically chooses the largest safe step by comparing solutions at different step sizes against a tolerance; and exponential (integrating-factor) time steppers, which analytically pull out the linear term of an equation to eliminate numerical stiffness. Together these techniques deliver speed, accuracy, and stability, and are essential when solving PDEs with higher-order spatial derivatives.

## Key Takeaways
- No single generic scheme works across the board; good solvers exploit the mathematical structure of the differential equation to obtain stability and accuracy together.
- Adaptive time stepping takes the biggest step possible when the solution is smooth and automatically cuts the step when the solution changes rapidly, so a computation that could take hours finishes in minutes.
- The core adaptive mechanism compares a solution at step size delta t against one at half (or double) the step and shrinks or grows delta t until the difference sits at a target tolerance, typically around 10^-6.
- Good production integrators (e.g., a fourth-order Runge-Kutta like MATLAB's ODE45) already have an adaptive stepper built in, so you should generally use them rather than writing your own.
- Exponential time steppers target numerical stiffness caused by a linear term whose analytic behavior (e^ct) otherwise forces impractically small steps.
- The integrating-factor method multiplies the equation by e^(-ct) to make the left side a perfect differential, then integrates over a small time bin to factor the exponential out of the numerical scheme.
- Approximating the remaining nonlinear integral by the current function value gives an Euler-like exponential stepper; using higher-order approximations yields Adams-Bashforth-style or fourth-order exponential Runge-Kutta schemes (Cox and Matthews; Kassam and Trefethen).
- Exponential steppers are critical for stiff, higher-derivative PDEs such as the Kuramoto-Sivashinsky equation, saving orders of magnitude in computation time; use them whenever there are more than two spatial derivatives.

## Detailed Notes

### Motivation: Exploiting Structure [00:08-01:01]
The lecture builds on simple time steppers already covered — Runge-Kutta schemes, Adams-Bashforth, and Adams-Moulton — noting that they all come down to approximating either the derivative or the integral of a differential equation and building a stepper from it [00:13]. Different steppers give very different accuracy and stability properties [00:28]. Because a generic scheme may not work across the board, the goal is to exploit the structure and mathematical underpinnings of a differential equation to obtain stability and accuracy together [00:39].

### Adaptive Time Stepping: The Idea [01:01-02:17]
The first advanced technique is adaptive time stepping, which is less about exploiting structure and more about being smart in taking the biggest steps possible [01:20]. Many schemes are stable as long as the step is sufficiently small, but you do not want to wait hours for a computation that could take minutes [01:39]. Any good numerical integrator uses an adaptive time stepper: it takes big steps when it can and adaptively takes smaller delta t's to accommodate the numerical solution when needed [01:53]. Strong algorithms, like a fourth-order Runge-Kutta, often even choose the initial step size for you [02:25].

### How Adaptive Stepping Works [02:17-06:13]
Starting from an initial delta t, the stepper advances the solution a few steps and asks how well it did [03:06]. It then re-solves (or walks forward) using half the step — for example cutting delta t from 0.01 to 0.005 — producing a second solution f_sub_2 [03:33]. If the solution has properly converged, the two should agree [04:08]. Comparing the two solutions' errors reveals whether the step size matters: if your required error is 10^-6 but the two steppers differ by only 10^-8, use the bigger step because it runs twice as fast [04:16]. You can even push to 2 delta t, then 4 delta t, taking the largest step until the difference between successive step sizes exceeds a tolerance such as 10^-6 — big enough that you cannot see the difference [04:44]. Conversely, when the solution changes rapidly, the stepper automatically halves the step again and again until the error is back to 10^-6 [05:32]. This tolerance-driven comparison between delta t, twice delta t, and half delta t runs repeatedly until a good step is found and the solver marches forward [05:53].

### Why Use Built-In Adaptive Steppers [06:13-07:49]
The adaptive stepper figures out the right delta t better than a human would and, because it monitors the solution the whole time, changes the step automatically when needed [06:23]. Good adaptive schemes are absolutely critical for efficiently solving differential and partial differential equations [06:50]. While you could write your own Runge-Kutta stepper, unless you are also going to implement the adaptive algorithm you should use a bulletproof fourth-order scheme that has one built in — MATLAB's ODE45 is cited as a great example with a strong adaptive time-stepping algorithm underneath [07:08].

### Exponential Time Steppers and Numerical Stiffness [07:49-08:55]
The second advanced scheme is the exponential time stepper, which gets around numerical stiffness — the situation where a linear term forces such small steps that solving takes a very long time [07:52]. The target equation has a linear term and a nonlinear term, one of the simplest representations from an introductory differential equations course, solvable by the integrating-factor method [08:14]. The plan is to use that analytic solution technique to build a more robust time-stepping algorithm [08:43].

### Deriving the Integrating-Factor Scheme [08:55-11:33]
Multiplying the equation by the integrating factor e^(-ct) — the inverse of the linear part's solution e^(ct) — and moving the c*y term to the left makes the left side a perfect differential, namely the derivative of y*e^(-ct) [08:58]. Integrating both sides from t to t + delta t over a small time bin gives the solution in terms of the linear part plus an integral of f times the exponential [09:57]. Multiplying through by e^(c(t + delta t)) isolates y(t + delta t) as the current value times an exponential plus the exponential times the integral [11:04]. The exponential behavior from the linear term is thus taken out explicitly rather than being left for the numerical solver, which avoids the numerical stiffness the linear term would otherwise create [10:26].

### Building the Numerical Scheme and Applications [11:33-16:27]
The scheme says the future solution equals the current value times the exponential plus an approximation of the f integral [11:36]. Approximating f by its value at the current time point t_n and integrating out the exponential yields a scheme equivalent to an Euler stepping scheme, but with the linear part's analytic solution already factored in [11:52]. Using a higher-order polynomial approximation (like an Adams-Bashforth scheme) or building up to a fourth-order exponential Runge-Kutta scheme gives fancier variants, referenced to Cox and Matthews and to Kassam and Trefethen [12:46]. These are not just tricks: for numerically stiff problems, especially higher-order derivative terms, exponential steppers are critically enabling — for fourth-order PDEs like the Kuramoto-Sivashinsky equation they are essential for stable solutions and save orders of magnitude in computation time [13:21]. The instructor uses exponential steppers whenever there are more than two spatial derivatives [13:57]. The closing bullet points stress exploiting mathematical structure: take the largest step possible via adaptive stepping and remove numerical stiffness via exponential steppers to gain speed, accuracy, and stability [14:44]. A practical default is fourth-order Runge-Kutta with adaptive steps, escalating to exponential steppers for higher-order derivatives — advanced space- and time-stepping schemes used throughout the later PDE material [15:47].
