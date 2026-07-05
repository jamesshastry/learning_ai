---
type: Lecture Notes
title: "Time-Stepping Errors and Stability Analysis for ODEs"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "36"
video: https://youtube.com/watch?v=PvcfBUo-lkA
tags: [time-stepping, truncation-error, round-off-error, stability-region, euler-method, backward-euler, implicit-schemes, runge-kutta]
timestamp: 2026-07-05T00:00:00Z
---

# Time-Stepping Errors and Stability Analysis for ODEs

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=PvcfBUo-lkA)

## TL;DR
When choosing a time-stepping scheme for a differential equation you must first guarantee accuracy and stability (speed comes later). Both properties are analyzed through Taylor series expansions: dropping higher-order Taylor terms gives a local truncation error, which accumulates into a global error, while finite-precision arithmetic adds round-off error that blows up if the step is made too small. Stability is studied by asking whether a tiny round-off in the initial condition grows or decays as the scheme marches forward, which produces stability regions — forward (explicit) Euler is stable only in a small ball, whereas backward (implicit) Euler is stable almost everywhere.

## Key Takeaways
- The primary goal in scheme design is accuracy and stability; speed is a secondary concern that modern hardware has largely helped, so effort focuses on error and stability analysis.
- Everything is built on Taylor series expansions, which provide the theoretical framework for making statements about both accuracy and stability.
- Local (truncation) error is what a single step throws away — for Euler this is the dropped `delta t`-squared term, so the local error is order `delta t` squared.
- Global error is the accumulation of local errors over all `k` steps; substituting `k = (b - a)/delta t` cancels one factor of `delta t`, so Euler's global error is only order `delta t` — poor, which is why Euler is rarely used.
- Round-off error is separate from truncation error: because the derivative estimate divides by `delta t`, shrinking `delta t` too far makes round-off blow up, giving an optimal minimum step size (around `10^-8` for double precision) below which accuracy gets worse.
- Stability is assessed by injecting a round-off `epsilon` into the initial condition and watching the amplification factor raised to the nth power; forward Euler is stable only when `|1 + lambda*delta t| < 1`.
- Backward (implicit) Euler evaluates `f` at the future time, requiring a solve of equations (costly), but its stability condition `|1/(1 - lambda*delta t)| < 1` makes it stable almost everywhere — a huge advantage.
- Fourth-order Runge-Kutta gives global error of order `delta t` to the fourth with good stability and speed, making it the recommended balanced default despite harder stability analysis.

## Detailed Notes

### Framing: Accuracy, Stability, and Speed [00:08-01:19]
The lecture continues the discussion of time-stepping schemes for differential equations, now diving into both error analysis and stability analysis [00:08]. What we ultimately want is the most accurate scheme that is also stable and fast, but the thing to ensure upfront is a stable and accurate scheme — speed is something worked on later and, with modern computational architectures, processor speed has improved so much that people focus more on accuracy and stability [00:33]. All of this comes down to Taylor series expansions, which provide the theoretical framework to make statements about stability and accuracy [01:06].

### Setup: Differential Equations and the Euler Scheme [01:19-04:01]
This falls broadly under scientific computing — numerical differentiation, integration, differential equations, and eventually partial differential equations — schemes that solve science-based problems by relating derivatives in space and time to produce observed dynamics [01:19]. The generic form is `dy/dt = f`, where `f` is the governing equation specifying the evolution of the system (for example `F = ma`); many models fit this form, and generalizations to space and time give PDEs [01:50]. Starting from a Taylor series expansion `y(t + delta t)`, an exact formula truncated at the second derivative with a point `c` between `t` and `t + delta t` is written [02:46]. Rearranging gives the Euler scheme `y_{n+1} = y_n + delta t * f` plus an error term of order `delta t` squared coming from that truncation; previously this term was ignored, but now its consequences are examined [03:16].

### Local and Global Truncation Error [04:01-08:53]
Error analysis begins by defining the error as the estimate of the future state versus the actual (ground-truth) future solution — the time-stepping scheme walks to the future and we compare against the true value, calling the difference `epsilon_{k+1}` [04:01]. The error breaks into two pieces. The local error is the mistake made in a single step, which from the Taylor point of view is exactly the dropped correction term of size `delta t` squared [05:19]. But what matters is the cumulative or global error `E_k`, the sum of all step errors; replacing each unknown second-derivative value by an average and noting there are `k` steps gives the average times `k` [06:06]. Since the interval runs from `a` to `b` with steps `delta t`, we have `delta t * k = b - a`, so `k = (b - a)/delta t`; the `delta t` in the denominator cancels one factor, making the global error order `delta t` [07:02]. Thus Euler's local error is `delta t` squared but its global error is only `delta t`, which is quite large — a key reason nobody uses Euler; by contrast fourth-order Runge-Kutta gives accuracy of order `delta t` to the fourth [07:55].

### Round-off Error and the Optimal Step Size [08:53-12:42]
Error is not only from Taylor truncation — numerical round-off, swept under the rug earlier, means you cannot simply take smaller and smaller `delta t` [08:53]. Finite precision (about `10^-16` for double precision) means each evaluation of `y_{n+1}` carries a round-off term, so the total error combines round-off and truncation [08:55]. Because the round-off contribution is divided by `delta t`, as `delta t` shrinks that term grows large [09:40]. Bounding round-off by `epsilon_r` (about `10^-15` to `10^-16`) and the second derivative by a maximum `M`, one builds an error formula that would blow up as `delta t` goes to zero [10:50]. Taking the derivative with respect to `delta t` and minimizing gives an optimal step size — for `epsilon_r` around `10^-15` to `10^-16` this is roughly `10^-8`, so you should not take steps below about `10^-8` or the error will increase due to round-off, not truncation [11:47].

### Stability Analysis of Forward Euler [12:42-16:55]
Beyond accuracy, stability is analyzed on the simple test ODE `dy/dt = lambda*y` with initial condition `y_0`, whose exact solution is known [12:42]. Applying Euler with `f = lambda*y` gives `y_{n+1} = (1 + lambda*delta t) * y_n`, so after `n` steps the amplification factor `(1 + lambda*delta t)` is raised to the nth power times the initial condition [13:25]. To assess stability, suppose the initial condition carries a small round-off `epsilon`; that round-off is multiplied by the same factor raised to the nth power as `n` grows large [14:36]. If `|1 + lambda*delta t| < 1`, the error goes to zero and round-off causes no issue; but if it exceeds one, the round-off blows up to infinity — an unstable scheme [15:46]. A time-stepper is just an iteration map from `t` to `t + delta t`, and if that iteration blows up, the numerical method is unstable [16:39].

### Backward Euler and Stability Regions [16:55-20:46]
Backward Euler makes a small change: `f` is evaluated at the future time rather than the current time, making it an implicit scheme — costly because you cannot easily evaluate the future and must solve a set of equations, but chosen because implicit schemes tend to be far more stable than explicit ones [16:55]. The same analysis gives future iterations `1/(1 - lambda*delta t)` raised to the nth power times `y_0` [17:48]. Comparing stability conditions with `z = lambda*delta t`: forward Euler is stable when `|1 + z| < 1` and backward Euler when `|1/(1 - z)| < 1` [18:17]. Plotted, forward Euler is stable only in a small ball, so stepping anywhere else blows up; backward Euler is stable everywhere except a little ball, so as long as you stay out of that ball the scheme is stable [19:03]. This is why people commit to implicit schemes — a large stable region means you can step without worrying about the solution blowing up, though such stability-region pictures are very hard to generate for most schemes, especially nonlinear ODEs [20:00].

### Balancing the Design: Runge-Kutta as the Go-To [20:46-22:08]
Stability must be balanced against accuracy [20:46]. When implementing a scheme, fourth-order Runge-Kutta should be the go-to because it has great accuracy, great stability, and retains good speed — a balanced profile that explains its common use [20:46]. Everyone is trying to balance accuracy, stability, and speed, and the field has developed many bespoke steppers tuned for specific application regimes that exploit particular properties to run faster while keeping accuracy and stability [21:16]. The natural next step is to implement these ideas in practice, but these are the considerations that go into designing a stepping scheme [22:01].
