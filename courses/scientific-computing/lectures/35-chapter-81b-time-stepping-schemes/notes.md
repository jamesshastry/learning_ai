---
type: Lecture Notes
title: "Time-Stepping Schemes: Adams Methods and Predictor-Corrector"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "35"
video: https://youtube.com/watch?v=t-FvDjSd_VE
tags: [time-stepping, adams-bashforth, adams-moulton, predictor-corrector, implicit-schemes, multistep-methods, euler]
timestamp: 2026-07-05T00:00:00Z
---

# Time-Stepping Schemes: Adams Methods and Predictor-Corrector

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=t-FvDjSd_VE)

## TL;DR
Beyond Euler and Runge-Kutta schemes (which approximate the derivative in a differential equation), one can instead integrate both sides of the equation and approximate the resulting integral — the idea behind the Adams methods. Approximating the function inside the integral by polynomials of increasing degree gives Euler (constant), Adams-Bashforth (explicit multistep), and Adams-Moulton (implicit multistep) schemes. Combining an explicit predictor (Adams-Bashforth) with an implicit corrector (Adams-Moulton) yields the widely used predictor-corrector methods, which capture the stability of implicit schemes without solving an implicit equation.

## Key Takeaways
- Time-stepping schemes are chosen based on their accuracy and stability; over time people have developed a large class of numerical schemes for solving differential equations.
- Runge-Kutta and Euler schemes approximate the **derivative** `dy/dt`; the Adams methods instead **integrate both sides** and approximate the resulting **integral** of `f` over the small time slice from `t` to `t + Δt`.
- Integrating the left side is exact — it gives `y(t+Δt) − y(t)` — so the entire approximation is pushed onto the integral of `f` on the right.
- Approximating `f` inside the integral by a polynomial: a degree-1 constant (value of `f` at the current point) reproduces Euler's formula exactly.
- Using a polynomial through the current point and one past point (`t_n` and `t_{n-1}`) gives second-order **Adams-Bashforth**, a two-step scheme; higher-order versions use more points further in the past.
- **Adams-Moulton** uses the future point `t_{n+1}` in the approximation, producing an **implicit scheme** (must solve for `y_{n+1}` in terms of itself); implicit schemes are harder but have favorable stability properties.
- **Predictor-corrector** methods use Adams-Bashforth to predict the future value, then feed that prediction into Adams-Moulton — turning the implicit corrector into an explicit computation while keeping good stability and accuracy.

## Detailed Notes

### From Derivative Approximation to Integral Approximation [00:08-02:19]
This lecture continues the basic architecture for time stepping, building on the first lecture that covered Euler ("oiler") stepping and Runge-Kutta schemes [00:08]. Because you can construct a very large class of numerical time-stepping schemes, the way you choose among them is based on their accuracy and stability, and many technologies and techniques have been developed for this [00:31]. The differential equation is given in the standard form `dy/dt = f`; previously, `dy/dt` was approximated with a slope formula (rise over run) to build a stepper [00:53]. The **Adams methods** take a different approach: instead of approximating the derivative, integrate both sides from time `t` to `t + Δt` [01:16]. The integral undoes the differential on the left, giving exactly `y(t+Δt) − y(t)` [01:36]. The right side becomes the integral of `f` from `t` to `t + Δt` — and since `f` is a function of the unknown `y`, this integral is what must now be approximated [01:44]. This is the big difference between the Runge-Kutta approach (approximate the derivative) and the Adams approach (approximate the integral) [02:07].

### The Small-Slice Structure of the Update [02:19-03:15]
Writing the scheme in shorthand, the solution one `Δt` into the future equals the current value `y(t)` plus "a little bit of something" — the integral of `f` over the small wedge of time between `t_n` and `t_{n+1}` [02:26]. Because this interval is only `Δt` wide, it is a small sliver of time, so the contribution to move from the current state to the future state is small [02:49]. This makes physical sense: with a small `Δt`, the solution should change only by a little bit, and that little bit is exactly this integral [03:01]. The task therefore reduces to approximating this integral [03:14].

### Constant Approximation Recovers Euler [03:15-04:32]
The simplest technique is to approximate `f` by a polynomial [03:18]. The easiest choice is a **constant** — a "polynomial of degree 1" equal to the value of `f` at the current time point `t_n`, which we can evaluate [03:41]. Pulling this constant out of the integral is easy, and the result is exactly **Euler's formula** — the same thing obtained before from the simplest rise-over-run approximation to the derivative [04:08]. So the Adams method, which pushes the approximation onto the integral, gives the same result as Euler when the simplest (constant) approximation is used [04:18].

### Adams-Bashforth: Adding a Past Point [04:32-07:01]
To improve on this, use the next level of approximation: a polynomial of higher degree — a **line** (`P2`) [04:34]. Since the future location is unknown, the line is built from the current point plus one point in the past: a polynomial passing through `(t_n, y_n)` and `(t_{n-1}, y_{n-1})` [04:49]. The cost is that the scheme now depends not only on `t_n` but also on `t_{n-1}` [05:23]. Substituting this simple polynomial into the integral (using that the integral of `t` is `t²/2` plus a constant term, evaluated at the two limits) yields the **Adams-Bashforth** scheme [05:46]. It is **second order** and a **two-step** scheme: you must know both `t_n` and `t_{n-1}` to predict `t_{n+1}` [06:12]. Using higher-degree polynomials with more past points produces third-, fourth-, and higher-order Adams-Bashforth schemes that reach further back in time to approximate the future [06:36].

### Adams-Moulton: Implicit Schemes [07:01-09:29]
A second class is **Adams-Moulton**, which approximates `f` using the **next** (future) point rather than the current one — using `t_{n+1}, y_{n+1}` even though they are unknown [07:03]. With a constant based on the future point, this derives an **implicit Euler** scheme: the future solution equals the current value plus `Δt` times `f` evaluated at the future [07:25]. This sets up a problem where you must solve for `y_{n+1}` in terms of `y_{n+1}` itself, making it a more difficult **implicit scheme** [07:37]. Despite the difficulty, implicit schemes can be very favorable for stability and accuracy, so people often prefer them for their stability properties [07:46]. Making it fancier, a function through both the future and current time points, put into the integral, gives **second-order Adams-Moulton**: the future point equals the current value plus `Δt/2` times the sum of the future and current values [08:10]. This uses two time slices — one future, one current — and again requires solving implicitly for `y_{n+1}`, typically yielding very nice stability properties [08:24]. In summary, Adams-Bashforth and Adams-Moulton use multiple steps and approximate the integral term (not the derivative), giving an entirely different architecture for building numerical steppers, with implicit multistep schemes like Adams-Moulton offering strong stability [08:51].

### Predictor-Corrector Methods [09:29-11:39]
The scheme this lecture builds toward is the commonly used **predictor-corrector** method [09:29]. The problem with Adams-Moulton is that it requires the future, which is unknown, leaving an implicit scheme — but its stability properties are attractive [09:38]. A predictor-corrector uses Adams-Bashforth and Adams-Moulton **jointly**: since Adams-Moulton needs the future, use Adams-Bashforth to **predict** that future point, then use the prediction as the future value inside Adams-Moulton [09:53]. This removes the implicit difficulty — the corrector becomes **explicit** because it uses the predicted value rather than the true unknown [10:23]. Moving into the future is thus a two-step predictive process: first predict with Adams-Bashforth, then correct with Adams-Moulton, which walks the solution `Δt` forward [10:33]. The goal is to leverage Adams-Moulton's stability with the ease of Adams-Bashforth's prediction [10:47]. Predictor-corrector schemes — predict, then feed the prediction into an implicit formulation to gain the implicit method's stability — are very common in the community because of their nice accuracy and stability properties, illustrating the great diversity of ways to construct numerical time-stepping schemes [11:03].
