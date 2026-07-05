---
type: Lecture Notes
title: "Time-Stepping Schemes for Solving Differential Equations"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "34"
video: https://youtube.com/watch?v=gYDFsWI7Zug
tags: [differential-equations, euler-method, time-stepping, runge-kutta, initial-value-problem, stability, taylor-series, global-error]
timestamp: 2026-07-05T00:00:00Z
---

# Time-Stepping Schemes for Solving Differential Equations

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=gYDFsWI7Zug)

## TL;DR
Differential equations express how quantities change in time and space through relationships among derivatives, forming the governing equations of physics-based systems. Since only linear, constant-coefficient equations can be solved in closed form, scientific computing evolves solutions numerically by picking a small-but-finite step delta t and marching forward from an initial state. This lecture builds up time-stepping schemes from the definition of the derivative — starting with the classic Euler formula, deriving higher-order schemes via Taylor series expansion, and recommending fourth-order Runge-Kutta as the go-to method — while emphasizing the three goals of accuracy, stability, and speed.

## Key Takeaways
- A differential equation relates derivatives and tells you how things change; an ordinary differential equation involves one variable (e.g., time), while a partial differential equation involves multiple variables such as time and space.
- Generic closed-form solutions exist only for linear constant-coefficient equations; computational engines let us solve the nonlinear equations that dominate real physics-based systems.
- Solving requires both the differential equation and an initial state of the system — the same equation with different initial conditions can evolve into very different futures, especially for nonlinear systems.
- Numerical time stepping "undoes calculus": instead of taking delta t to zero, you pick delta t small but finite, though too small a step lets numerical round-off inflate the error.
- The Euler scheme is the oldest, most classic one-step method: y(n+1) = y(n) + delta_t * f(t_n, y_n), iterated to roll the solution into the future (the same rollout idea used by neural networks).
- Unlike numerical differentiation and integration, time stepping demands attention to stability, not just accuracy — Euler in particular can blow up to infinity under many circumstances.
- Error comes in two flavors: local error (per single delta t step) and global error (accumulated over the whole rollout); global error is what actually matters for prediction.
- Taylor series expansion is the heart of nearly all these schemes — matching left- and right-side expansions yields underdetermined systems that generate families of methods and push the error to higher orders of delta t.

## Detailed Notes

### Differential Equations as Governing Equations [00:08-02:07]
The lecture frames the derivative and integral as the basis of the scientific revolution, letting us represent physics-based systems and their dynamics [00:15]. A governing equation expresses how different quantities change in time and space relative to each other [00:57], and solving differential or partial differential equations is central to scientific computing [01:44]. In the early days of computing, machines could for the first time solve very complex nonlinear problems [01:47]. All of this work is done here in a Python framework with accompanying code for solving differential equations [01:55].

### What Is a Differential Equation? [02:07-03:42]
A differential equation is a relationship among derivatives — an equation that tells you how things are changing [02:10]. An ordinary differential equation is in terms of one variable, whereas a partial differential equation involves multiple variables like time and space [02:19]. The focus here is on quantities evolving in time [02:29]. We can only solve generically in closed form for linear constant-coefficient equations; a computational engine is what allows us to solve nonlinear differential equations through numerical methods [02:45]. A representative equation states that the rate of change of y is proportional to some function f, and while it looks simple, generic solution techniques are not available for nonlinear f [03:04].

### Initial State and the Definition of the Derivative [03:42-06:12]
Beyond specifying how things change in time, you must specify the initial state of the system — this is what lets you predict the future [03:45]. Depending on the initial state you can end up in very different future states, especially for nonlinear systems [04:11]. The method returns to the definition of the derivative as a limiting process, delta_y over delta_t as delta_t goes to zero [04:41]. Numerical methods essentially undo calculus: rather than going to zero, we pick delta t small but finite [05:05]. You cannot pick delta t too small, however, or numerical round-off increases the error [05:22]. The three desired properties are accuracy, stability, and speed [05:54].

### The Euler Formula [06:12-08:01]
Starting from dy/dt = f, replacing the derivative with a slope formula lets you approximate f and solve for the future point y(n+1) [06:14]. This yields the Euler formula, the oldest and most classic time-stepping scheme: the solution one delta t into the future, y(n+1), equals y(n) plus a little bit — delta t times the function f evaluated at the current time and current y value [07:03]. It is an iteration scheme: start with y-knot, plug in to get y1, then y2, y3, and roll into the future [07:31]. This same rollout idea appears in neural networks, which predict a future state and repeatedly plug it back in [07:44].

### Accuracy, Stability, and Graphical Error Propagation [08:01-11:39]
For the Euler scheme we must ask both how accurate it is and whether it is stable — that is, whether rolling it out causes the solution to blow up to infinity, which Euler frequently does [08:01]. Graphically, you start at y-knot, take off along the tangent (slope) line, and make a prediction y1 for the future state, which differs from the exact solution because the step is finite [08:59]. You then estimate the slope from y1 to reach y2, and so on [09:46]. This causes propagation of error: each step's mistake compounds with the errors already made [10:05]. Two error metrics emerge — local error, the error in a single delta t step, and global error, the accumulated error over many steps [11:22]. Global error is the quantity we truly care about, since we care about the long-range prediction [11:26].

### Time-Stepping Maps and the General Update Form [11:39-14:00]
Backing up, a time-stepping scheme is viewed as a map where the future solution is some function of the current time [11:58]. Some schemes, such as Adams-Bashforth and Adams-Moulton, use multiple past time steps (t_n, t_{n-1}, t_{n-2}, ...) to gain accuracy [12:15], but the focus here is one-step schemes [12:38]. The core approximation is that the solution in the future is what it is now plus a little bit of something [12:52]. If delta t is small, the system should not change much, so the current state only needs a small update [13:14]. Euler gave a specific form of this update, but more sophisticated algorithms give much better accuracy and stability [13:26], with accuracy and stability prioritized ahead of speed [13:40].

### Deriving Higher-Order Schemes with Taylor Series [14:00-18:04]
To develop schemes beyond Euler, we again use Taylor series expansions, always the tool for making more accurate derivatives and integration schemes [14:12]. A generic update is proposed: the future value equals the current value plus a coefficient A times f at the current time, plus B times f evaluated somewhere between the current and future time (a point set by P, usually between 0 and 1) [14:47]. This looks ahead to estimate the slope in the future and combines it with the current slope for a better approximation [15:44]. The unknown parameters are A, B, P, and Q [16:04]. Taylor expanding both the left side (the future state) and the made-up right side, then matching terms, produces a system of equations [16:36].

### Underdetermined Systems and Common Schemes [18:04-19:48]
Matching terms yields three equations with four unknowns — an underdetermined system [18:04]. You can pick one parameter, and the other three fall into place, generating an infinite family of schemes [18:06]. Common choices set A: A = 1/2 gives one method and A = 0 gives the modified Euler-type scheme, each determining B, P, and Q from the remaining three-equation, three-unknown system [18:22]. These are powerful because they drop the error: Euler's error was order delta t squared, and a higher-order Taylor expansion pushes the error further down [18:55]. That is the entire game — using Taylor expansion to cancel terms and push accuracy as high as possible, though this does not yet address stability [19:10].

### Fourth-Order Runge-Kutta and Setting Up Systems [19:48-25:39]
The canonical go-to method is fourth-order Runge-Kutta, derived through extensive Taylor expanding [19:48]. Its correction comes in four stages: f1 is the slope at the current point; f2 is the slope halfway across the delta t step; f3 is re-estimated halfway across from f2; and f4 is the slope at the terminus, delta t across [20:11]. All coefficients are chosen by Taylor expansion to push the error to delta t to the fourth [21:01]: with a step of 10^-2, the local (per-step) error is about 10^-5 while the global cumulative error is about 10^-4 [21:16]. Fourth-order Runge-Kutta is recommended as a great trade-off between accuracy and stability, and should be preferred over Euler [22:04]. Because these schemes apply to systems of first-order equations, any higher-order equation must first be rewritten as a first-order system: for a third-order equation you define new variables y1, y2, y3 equal to u and its first and second derivatives, differentiate each, and express the system so the highest derivative is isolated [22:28]. This transformation is always the first step before putting the equation into Python [23:25]. The lecture closes by noting that the remaining piece — stability — will be handled in the next lecture, followed by implementation [24:40].
