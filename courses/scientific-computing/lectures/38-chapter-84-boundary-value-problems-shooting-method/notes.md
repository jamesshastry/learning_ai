---
type: Lecture Notes
title: "Boundary Value Problems and the Shooting Method"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "38"
video: https://youtube.com/watch?v=RFBTVNbYWnk
tags: [boundary-value-problems, shooting-method, bisection, initial-value-problems, odeint, schrodinger-equation, decaying-boundary-conditions]
timestamp: 2026-07-05T00:00:00Z
---

# Boundary Value Problems and the Shooting Method

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=RFBTVNbYWnk)

## TL;DR
Boundary value problems (BVPs) specify conditions at two ends of a spatial domain rather than a single initial condition, so the initial-value-problem machinery cannot be applied directly. The shooting method converts a BVP into an initial value problem by guessing the unknown initial slope, marching the solution across the domain, and iteratively adjusting that slope until the far boundary is hit within tolerance. This lecture builds intuition with a bisection-style root-finding loop, works a concrete second-order example in Python with `odeint`, and then applies the method to the steady-state Schrödinger equation where the boundary conditions require solutions that decay to zero at infinity.

## Key Takeaways
- A boundary value problem is a differential equation defined on a domain with end points, specifying a condition at each boundary (e.g., value alpha at `a`, value beta at `b`), in contrast to an initial value problem that marches forward from a single starting condition.
- A second-order differential equation normally needs two initial conditions; a BVP instead gives one condition at each of two different points, which must be converted back into two initial conditions to reuse time-stepping schemes.
- The shooting method keeps the known left boundary value and replaces the far boundary with a guessed initial derivative (launch angle) `A`, then tunes `A` so that marching to `b` lands on the target boundary value.
- Because too-low and too-high launch angles bracket the answer, a bisection method (repeatedly taking `(A1+A2)/2`) zeroes in on the correct angle until the far boundary is matched within a tolerance.
- In the Python example, `odeint` solves the first-order system for the right-hand side, and the loop keeps adjusting the slope — walking up by `da`, then backing off and halving `da` when it overshoots — until the derivative at the right boundary equals five within `1e-6`.
- The steady-state (time-independent) Schrödinger equation, also describing waveguide propagation modes in electrodynamics, is a BVP whose boundary condition is that the solution decays to zero as x goes to plus or minus infinity.
- Outside the potential region the equation reduces to a linear constant-coefficient form with exponential solutions; requiring decay (not blow-up) selects a single exponential at each end, giving first-order derivative conditions used as the practical boundary conditions on a finite domain.
- Infinity cannot exist on a computer, so a finite domain from `-L` to `L` (e.g., `L = 2`) is chosen large enough to see the decay while keeping computation cheap.

## Detailed Notes

### From Initial Value Problems to Boundary Value Problems [00:07-02:04]
The lecture transitions from initial value problems, where a condition is specified at time zero and marched forward into the future, to boundary value problems, which are defined on a domain with end points [00:10]. A generic second-order differential equation with a right-hand side `f` is introduced; the key difference is that instead of one condition at time zero, a BVP specifies one condition at time `a` and another at time `b` [00:58]. The independent variable `t` can be replaced with a spatial location `x`, but the solution is still treated like a time-stepping scheme that marches from `t = a` to `t = b` [01:16]. The shooting method launches a solution across the domain, starting from an initial condition and aiming to land at the required condition at the far end [01:35].

### Converting a BVP into an IVP [02:04-03:00]
Starting with a simpler case, the boundary conditions are just: value alpha at `a` and value beta at `b`, over a domain that can be read as spatial (`x`) with a left boundary `a` and right boundary `b` [02:07]. A second-order differential equation requires two initial conditions, but the BVP supplies two conditions at two different points, so these must be replaced by two initial conditions [02:40]. The solution keeps `y(a) = alpha` (consistent with the left boundary) but, instead of specifying the value at `b`, specifies the derivative at `a` as an unknown value `capital A` [02:53].

### The Shooting Idea: Guess the Launch Angle [03:00-04:11]
The goal is to choose `A` such that marching to `t = b` lands on the target value beta [03:26]. `A` is the unknown initial launch angle; if the right `A` is picked so the solution lands on beta, both boundaries (alpha and beta) are satisfied and the numerical BVP solution is found [03:45]. Since `A` is unknown, an iteration scheme is built to find it [04:04].

### Bracketing with Bisection [04:11-08:12]
Starting at `t = a` with the known value alpha, the correct launch angle is unknown [04:11]. Launching with some `A1` and solving the resulting initial value problem may land below the target beta [04:36]; a different angle `A2` may land above the target [05:03]. Knowing one angle is too low and another too high means the answer lies between them — like aiming a missile that is too low then too high — so a bisection method is used [05:24]. The next launch angle is `A3 = (A1 + A2)/2`; evaluating whether the landing is above or below beta narrows the bracket (between `A3` and `A2` if below, between `A1` and `A3` if above) [05:52]. Repeating this bisection graphically — `A3`, then `A4 = (A1+A3)/2`, then `A5 = (A3+A4)/2`, and so on — keeps cutting the interval until the landing is within some tolerance of beta [06:53]. It is called the shooting method because it repeatedly shoots across the domain while updating the launch angle by bisection [07:55].

### Python Example with odeint [08:12-13:35]
The worked example is a nonlinear second-order ODE on the domain 0 to 1, with value three at zero and derivative five at one [08:12]. It is first rewritten as a first-order system of differential equations, where `y1` is the function and `y2` is its derivative, giving the boundary terms three on the left and derivative five on the right [08:30]. In Python the right-hand side is defined and passed to `odeint` along with a time span, an initial condition, and a slope-adjustment step `da` [08:53]. Rather than strict bisection, the code starts below the target and adds `0.5` to the slope each iteration until it overshoots, then zeroes in [09:29]. A linear space of 100 points from 0 to 1 is created, the solver is called, and the convergence criterion checks whether the derivative at the right boundary equals five (the specified BVP condition) within `1e-6` [09:58]. If the derivative is below five, `da` is added to walk the slope up; the `else` branch handles overshoot by stepping back one `da` and halving `da` to take smaller steps [11:30]. The loop exits only when the tolerance is met or after 100 iterations, though convergence typically happens well before then, producing the converged `y1` and `y2` solutions [12:50]. The full code is on the accompanying GitHub link and can be run and even animated as it converges [13:22].

### The Schrödinger Equation as a BVP [13:35-15:08]
A second BVP is the steady-state (time-independent) Schrödinger equation — also arising in electrodynamics for waveguide propagation modes [13:56]. It has a second-order derivative, a function `n(x)` (a potential in quantum mechanics or an index-of-refraction profile in a waveguide), and an eigenvalue beta [14:14]. Here `n(x)` is shaped like a small upside-down parabola bump that goes to zero elsewhere [15:01].

### Decaying Boundary Conditions at Infinity [15:08-19:19]
The boundary condition is that the solution goes to zero as x goes to plus or minus infinity — a mathematical condition that must be implemented carefully since no computational domain reaches infinity [15:08]. Outside the interval where the potential is nonzero, `n(x)` drops out and the equation reduces to a linear constant-coefficient form involving the second derivative and beta times the solution [15:52]. This can be solved analytically as simple exponentials, `c1 e^(+sqrt(beta·n)x)` and `c2 e^(-sqrt(beta·n)x)` [16:19]. For solutions to decay rather than oscillate, `beta·n` must be real; a positive value makes one exponential blow up at plus infinity, so `c1` must be zero there, and the other exponential must vanish at minus infinity [16:39]. Because a second-order equation has two linearly independent solutions but only the single decaying one is wanted at each end, a first-order differential equation dictates the behavior at each infinity — giving derivative-plus-beta-times-function conditions that serve as the practical boundary conditions [17:42]. On the computer the domain is finite, from `-L` to `L`, chosen large enough to see the decay without excessive computational cost [18:45].

### Solutions and Practical Takeaways [19:19-21:10]
Putting these boundary conditions into the code produces the first through fourth eigenfunctions along with their eigenvalues, all decaying to zero at plus and minus infinity [19:19]. Choosing `L = 2` effectively mimics infinity, so the equation is solved on a finite domain from -2 to 2 and still yields the correct solutions as long as the derived boundary conditions are imposed [19:45]. Boundary value problems can have simple formulations (a value here, a derivative there) or subtler ones (decay at infinity) that require careful thought about what the conditions mean rather than plugging blindly into code [20:17]. The next section deploys and demonstrates these solutions in detail [20:57].
