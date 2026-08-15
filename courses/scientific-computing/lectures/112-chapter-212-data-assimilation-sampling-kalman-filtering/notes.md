---
type: Lecture Notes
title: "Chapter 21.2 - Data Assimilation, Sampling & Kalman Filtering"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "112"
video: https://youtube.com/watch?v=V2Of90Gj_AM
tags: [data-assimilation, kalman-filter, measurement-model, partial-observability, covariance-propagation, sampling, jacobian, state-estimation]
timestamp: 2026-08-14T00:00:00Z
---

# Chapter 21.2 - Data Assimilation, Sampling & Kalman Filtering

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=V2Of90Gj_AM)

## TL;DR
This lecture upgrades the Kalman-filter view of data assimilation from an idealized full-state setting to the realistic one in which you can only sample the system at a handful of sensor locations. Kutz introduces the measurement model `y = H x + noise`, where `H` is essentially a mask selecting measured locations out of the full state space [00:57], and argues that partial observability is the norm across science and engineering [02:12]. He then builds the filter from the ground up: a scalar discrete-time model `x_{k+1} = x_k + f(x_k)` with model error `Q_{k+1}` [02:34], a Taylor expansion of the model about `x_0` [03:34] that yields the variance recursion `P_{k+1} = P_k · (f'(x_0))² + Q_{k+1}²` [05:12], and the update rule "model prediction plus innovation" with gain `K = P_{k+1} / (P_{k+1} + R)` [05:53]. The final third generalizes everything to vectors — covariance propagation via the Jacobian, `P_{k+1} = J P_k Jᵀ + Q` [08:14], and a Kalman gain riddled with `H`'s so that model variance is compared against sensor variance *at the sensor locations* [09:22]. The payoff is a filter that explicitly accounts for the fact that you cannot instrument the whole field.

## Key Takeaways
- Real systems are only partially observed: weather gives point observations at limited stations even though the model is a continuous field [00:38].
- The measurement model `H` can be as simple as a mask of locations — it "blocks everything out" except the sensor sites, and `Q`/noise corrupts even those [01:05].
- Kutz's airplane-wing example: five sensors on a wing, `H` picks those five locations, and the goal is to infer whole-flow physics by assimilating them with the model [01:36].
- The scalar derivation starts from the true dynamics minus the model, then Taylor-expands `f` about `x_0`; the leading `f(x_0)` terms cancel, leaving derivative terms that get squared into a variance [03:34].
- `P_k` is defined purely as compact notation for the expectation of that variance at step `k`, carried forward rather than rewriting everything [04:40].
- The scalar variance recursion is `P_{k+1} = P_k · (f'(x_0))² + Q_{k+1}²` — initial-condition error propagated by the model derivative, plus fresh model error [05:12].
- The gain balances the two error sources: `K = P_{k+1} / (P_{k+1} + R)` where `R` is the measurement-noise covariance, previously written `σ_y²` [05:53].
- Limiting case: with a perfect sensor `R = 0` ⇒ `K = 1`, the model term cancels and the prediction is just the measurement — correct, since a noiseless measurement *is* the answer [06:45].
- Vector form replaces `f'` with the Jacobian: `P_{k+1} = J P_k Jᵀ + Q` [08:14], and the vector update is `x̂_{k+1} = model + K (y_{k+1} − H x̂_{k+1})` [09:01].

## Detailed Notes

### Measurements, Sampling, and the Model H [00:08-02:23]
The lecture opens by continuing the previous section's data-assimilation and Kalman-filtering thread, but now foregrounding sampling [00:08]. Previously the derivation assumed you could observe the full state space; in practice "that never happens" [00:36]. Weather is the canonical case: you get point observations at a limited set of stations, and even a fairly large number of stations is still sparse relative to a continuous field model [00:38]. The fix is an observation that is a subset of the state space, mediated by a measurement model `H` [00:54]. Kutz stresses that `H` can be nothing more than a mask of locations you are able to measure — it tells you which components of `x` are sampled [01:05] — and that a noise term (written here as `Q`) corrupts the measurement so you never get it perfectly [01:12]. The geometric picture drawn is a small measured slice sitting inside a much larger state space [01:27].

### The Airplane-Wing Example [01:36-02:23]
To make partial observability concrete, consider an airplane wing instrumented with five sensors [01:39]. `H` is then exactly those five measurement locations: block out everything else, take a noisy reading at each, and try to use those five numbers to make a better prediction of the whole flow physics [01:46]. That is assimilation — merging sparse measurement with the model you already have [01:56]. The general lesson is that a measurement matrix `H` appears in almost every system we measure, and partial observability is ubiquitous throughout engineering and science [02:03]. The Kalman-filtering framework is built to account for it [02:23].

### Scalar Kalman Filter and Model Error [02:27-03:37]
The derivation restarts in 1D, focused only on model error [02:27]. The true physics is written as a discrete-time dynamical system: the state at time `k+1` is reached from the current state via the dynamics model `f(x_k)`, i.e. "the future state is what I am now plus `f`" [02:36]. Even with a nominally perfect model form there are two distinct error sources: not knowing `x_0` [03:04], and model error itself, modeled by `Q_{k+1}` [03:12]. Subtracting the model equation from the true-dynamics equation side by side [03:20] gives the error-evolution equation, whose nonlinear term is then expanded in a Taylor series about `f(x_0)` [03:34].

### From Taylor Expansion to the Variance Recursion [03:37-05:30]
In the expansion the leading `f(x_0)` term cancels the corresponding term on the other side, leaving first- and second-derivative contributions [03:39]. Squaring the result puts it in the quadratic form seen earlier in the course, which is precisely a variance [03:48] — explicitly, the variance between the model prediction and the actual dynamics, `x_k` versus `x_0(k)` [04:01]. Kutz separates the two contributions: one measures the difference in initial condition, i.e. the error in your ability to compute the initial condition at all, while the other captures model error accumulated as you project one step into the future [04:15]. To keep the algebra manageable he defines `P_k` as the expectation of that variance at time `k`, computable at both `k` and `k+1`, purely so the notation compactifies [04:40]. The resulting recursion is `P_{k+1} = P_k · (f'(x_0))² + Q_{k+1}²`: prior variance amplified by the squared model derivative evaluated at `x_0`, plus the squared model-error term [05:12].

### Prediction Plus Innovation, and the Role of R [05:30-07:15]
With `P` in hand the full scalar filter is framed as prediction = model + innovation, the innovation being the difference between the measurement and the model [05:44]. The Kalman gain is `K = P_{k+1} / (P_{k+1} + R)` [05:53], where the `P`'s are the variances just derived — in the previous chapter these appeared as `σ_0²` [05:59] — and `R` is the measurement-noise covariance, previously `σ_y²` [06:40]. Kutz walks the degenerate case: if the sensor is perfect then `R = 0`, so `K = 1`, the `x_0` terms cancel, and the prediction reduces to simply using the sensor measurement [06:52]. That is exactly right, because with a noiseless measurement there is no error to trade off [07:08]. In reality measurements are noisy, so the gain balances measurement noise against the variance of model inaccuracy [07:15].

### Vector Form and Jacobian Covariance Propagation [07:27-08:42]
Because PDE solves live in high-dimensional state spaces, the scalar filter must be vectorized [07:27]. The vector ground-truth model again says the future is the current state plus a model increment with error, while the model-only prediction carries the mismatch `Q` [07:42]. Repeating the same algebra gives the vector covariance recursion: `P_{k+1}`, the variance of the state-space/model parameters, equals the Jacobian of `F` times `P_k` times the Jacobian transpose, plus `Q` [08:08]. The Jacobian is the direct replacement for the scalar `f'` — the derivative now taken against every state-space variable [08:22].

### The Vector Kalman Filter and Where H Enters [08:42-10:01]
The vector update is prediction = model prediction plus a vector Kalman gain applied to `y_{k+1} − H x̂` [09:01]. Here `H` is again the measurement model: you cannot measure the full state, only a part of it, and `H` specifies which part [09:08], so you hit `H` against the state estimate to put it on the same footing as the actual measurements [09:14]. The gain expression has `H`'s "everywhere" [09:24], and Kutz gives the reason: the filter needs the variance of the model *at the measurement locations* compared against the variance of the measurements, so `H` is required to cast the model covariance down onto the sensor locations [09:28]. The result is the generalization of the Kalman filter to multiple dimensions [09:56].

### Why Sampling Matters in Practice [10:01-11:06]
The closing argument is about practice: with the vector framing you must recognize that you only have access to a limited number of measurement locations — possibly a large number, but never the full state space — and that all comparison and assimilation happens at those locations [10:11]. `H` therefore becomes the central object: it poses the question "here is what my model predicts, here is what the measurement is at these locations, how do I innovate on my model predictions?" [10:25]. The Kalman gain `K` is the answer, now in vector form, enabling better forward predictions [10:39]. Sampling plays a huge role because sensors can only be placed in limited locations, and the measurement matrix `H` is what makes the Kalman filter explicitly account for that [10:46].
