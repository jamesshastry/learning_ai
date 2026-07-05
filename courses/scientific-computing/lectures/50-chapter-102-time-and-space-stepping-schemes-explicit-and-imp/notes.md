---
type: Lecture Notes
title: "Time and Space Stepping Schemes: Explicit and Implicit Methods"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "50"
video: https://youtube.com/watch?v=xNRmVbraTe0
tags: [pde-stepping, one-way-wave-equation, cfl-condition, leapfrog, lax-wendroff, implicit-schemes, predictor-corrector, stability]
timestamp: 2026-07-05T00:00:00Z
---

# Time and Space Stepping Schemes: Explicit and Implicit Methods

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=xNRmVbraTe0)

## TL;DR
There are many ways to march a PDE forward in time and space, both explicit and implicit, and the right choice hinges on the stability and accuracy properties you need. Using the one-way wave equation as a running example, this lecture builds up six schemes — forward-Euler/center-difference, leapfrog 22, leapfrog 24, Lax-Wendroff, backward Euler, and predictor-corrector (MacCormack) — and shows how the CFL number appears throughout. The overarching message is that scheme selection is problem-dependent: different PDE classes (e.g., wave vs. heat) demand different steppers, and it pays to consult the literature for the most stable, accurate method.

## Key Takeaways
- The final choice of a stepping scheme is driven by the stability and accuracy properties you want to maintain in your solution, not just by convenience.
- The one-way wave equation `ut = c*ux` admits a traveling wave of speed c and is the simplest PDE to test schemes on; the space derivative is handled with a center-difference (rise-over-run) formula.
- The CFL number `lambda = c*delta_t/delta_x` (Courant-Friedrichs-Lewy) emerges naturally in front of the update term and is absolutely central to stability.
- Forward-difference-in-time / center-difference-in-space is the simplest explicit scheme: three points on the current line update one point on the next line, so only one line of solution is needed to march forward.
- Leapfrog 22 uses center differences in both time and space (second order in each) and "leapfrogs" over the current point to get the future value; it needs two lines of solution to advance and is very good for wave equations.
- Higher spatial accuracy (leapfrog 24) drops spatial error from delta_x^2 to delta_x^4 by using more neighbors, while time error stays delta_t^2; Lax-Wendroff is derived from a Taylor expansion and adds artificial diffusion that stabilizes it.
- Implicit schemes (backward Euler) evaluate the derivative at the future time, forcing an Ax = b matrix solve — more expensive, but with amazing stability properties.
- Predictor-corrector (MacCormack) schemes get implicit-like stability without the matrix solve by predicting the future (e.g., an Euler step) and using that prediction inside the implicit update.

## Detailed Notes

### Framing: Why Stability Drives Scheme Choice [00:06-01:20]
The lecture continues the theme of time and space stepping schemes, surveying a diverse set of both implicit and explicit methods for marching a solution forward into the future [00:13]. There is a lot of choice and flexibility in how you decide to march forward, but eventually the key question is which methods are appropriate — and that forces a deep dig into stability [00:31]. Different schemes are considered, but the final choice is directly tied to the stability and accuracy properties you want to maintain in your solution technique [00:43].

### The One-Way Wave Equation and Center-Difference in Space [01:20-01:53]
The lecture starts with very simple models, beginning with the easiest PDE to write down: the one-way wave equation `ut = c*ux`, which admits a traveling wave with speed c [01:03]. It can be solved analytically, so the goal is to find a numerical scheme that reproduces it [01:13]. The space derivative is discretized with a center difference — the rise-over-run slope formula: point in front minus point behind, divided by `2*delta_x` [01:24]. This is exactly the slope formula from calculus, but instead of taking delta_x to zero to define the derivative, we "undo" the limit and keep it as a finite difference [01:38].

### Forward-Difference-in-Time Scheme and the CFL Number [01:53-04:18]
For the time derivative, a forward difference is used: the slope formula involving the current point and the time point in front, `(u^{m+1} - u^m)/delta_t` [02:10]. Superscripts denote the time point and subscripts the spatial position, so marching one step forward in time evaluates the right-hand side at the current time point using neighboring points [02:46]. Rewriting the coefficient `c*delta_t/delta_x` as `lambda` introduces the CFL (Courant-Friedrichs-Lewy) condition number, which is absolutely important for stability and will be investigated in detail in the next lecture [03:17]. This scheme — forward difference in time, center difference in space — uses three points to update the solution one line into the future, walking across the entire line to produce the next line of solutions [03:46].

### Leapfrog 22: Center Difference in Time [04:18-07:11]
Solving the same one-way wave equation with a different scheme, the space is again center-differenced, but now the time derivative is also center-differenced [04:23]. At the current time point m, this uses a point in the future and a point in the past — `(u^{m+1} - u^{m-1})/(2*delta_t)` — again with the CFL number lambda appearing [05:15]. The future point equals the value one time point behind plus the derivative calculation at the current time; this is leapfrog 22, where the two 2s denote second-order accuracy in both time and space, and "leapfrog" because you jump over the current point to produce the future [05:44]. A key implication: this scheme needs two lines of solution to produce the next line, whereas the earlier forward-difference scheme needs only the current line — but leapfrog has very good stability for wave equations [06:51].

### Leapfrog 24: Higher Spatial Accuracy [07:11-08:33]
To improve accuracy, a fourth-order-accurate difference scheme is used for the first spatial derivative, combined with the same second-order center difference in time — this is leapfrog 24 [07:48]. Improving finite-difference accuracy generally means using more neighbors, which is what happens here [08:00]. The spatial error drops from delta_x^2 to delta_x^4, a big improvement, though the time-stepping error remains delta_t^2 [08:18].

### Lax-Wendroff: Taylor Expansion with Artificial Diffusion [08:33-09:55]
The Lax-Wendroff scheme is famous partly because of its stability properties and its bit of artificial diffusion in the stepping that stabilizes the scheme [08:44]. It is developed by taking a Taylor series expansion of the solution `delta_t` into the future [08:56]. Since the equation being solved is `ut = c*ux`, that term is discretized and substituted; the second time derivative can be shown to equal `c^2*uxx`, which is also center-differenced and substituted in [09:31]. The result is the Lax-Wendroff scheme, with the CFL number appearing both as lambda and lambda squared, marching the solution forward in time [09:47].

### Backward Euler: An Implicit Scheme [09:55-11:22]
With four explicit schemes established (leapfrog 22, forward-Euler/center-difference, leapfrog 24, Lax-Wendroff), the fifth is the implicit backward Euler scheme [10:11]. Instead of evaluating the right-hand side at the current time point, it is evaluated at the future time point [10:20]. This may seem silly — that is what you are solving for — but rearranging turns the stepper into an Ax = b solve for the future points [10:48]. It is expensive, since a matrix problem must be solved to advance rather than a direct computation, but people like implicit schemes because they typically have amazing stability properties: harder to solve, but you buy yourself stability [11:03].

### Predictor-Corrector (MacCormack) Schemes and Closing [11:22-13:29]
The sixth scheme type is the MacCormack / predictor-corrector method [11:26]. It captures the stability appeal of implicit schemes while avoiding the expensive Ax = b solve: first predict the future using a standard scheme (like an Euler step), then use that prediction inside the implicit scheme to make a correction to the future [11:53]. This removes the need to solve for the future in terms of the future, instead plugging the prediction into the right place to update the solution [12:16]. Six schemes were covered, but there are many more, historically studied because the goal is the most accurate solution and most stable algorithm to march forward — and this depends heavily on the actual PDE, with very different steppers for different PDE classes [12:50]. For well-studied problems, consulting the literature reveals the stable, robust, high-accuracy methods people have already developed, so you can use the best scheme out of the box [13:13]. Stability and accuracy remain the central considerations throughout this set of lectures on time and space stepping schemes [13:29].
