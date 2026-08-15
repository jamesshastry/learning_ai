---
type: Lecture Notes
title: "Chapter 21.1 - Data Assimilation"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "111"
video: https://youtube.com/watch?v=bdkbAkn4BbA
tags: [data-assimilation, kalman-filter, bayes-theorem, gaussian-distributions, variance-reduction, model-error, measurement-noise, weather-prediction]
timestamp: 2026-08-14T00:00:00Z
---

# Chapter 21.1 - Data Assimilation

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=bdkbAkn4BbA)

## TL;DR
This lecture opens a new chapter on data assimilation, the mathematical framework for using an imperfect physics model and imperfect sensor measurements jointly to make the best possible forecast — the technique behind modern advances in weather prediction. Starting from a generic dynamical system `dy/dt = f(y)` with an initial condition, Kutz introduces three error sources: Q1, the mismatch between the model and true physics; Q2, the error in the measured initial condition; and Q3, the noise in the sensor measurement. These are packed into a weighted quadratic form (a variance) integrated over the trajectory, which is then connected to Bayes' theorem: `P(x|y) ∝ P(y|x) P(x)`, with the normalizer `P(y)` discarded. Assuming Gaussians for the model distribution (centered on x₀ with variance σ₀²) and the observation distribution (centered on x with variance σ_y²), taking the negative log turns the product of exponentials into exactly that quadratic form. Differentiating and setting to zero gives the assimilated estimate, which rearranges into the Kalman filter update `x̄ = x₀ + K(y − x₀)` with gain `K = σ₀²/(σ₀² + σ_y²)`. The payoff is a double win: a better prediction *and* a posterior variance strictly smaller than either the model's or the measurement's variance.

## Key Takeaways
- Data assimilation is the framework for using models and data *jointly*; it is the reason weather forecasting has improved so much, because forecasts are pinned to reality by continual measurement [00:21].
- A model is more than the governing equations `dy/dt = f`: running it also requires prescribing an initial condition, so both `f` and `y₀` are potential sources of error [01:37].
- Q1 represents model–reality mismatch — neglected physics or unmodeled noise-driven stochastic terms at small or large scales; you never have access to Q1, it is just an acknowledgement that pieces are missing [02:43].
- Q2 is the inability to measure the initial state exactly, and Q3 is sensor measurement error; no perfect sensor exists, so a measurement is always close-but-not-exact and Q3 captures its error distribution [03:18], [04:55].
- The three errors are combined into a quadratic form with weighting matrices: Q1 is *integrated over the trajectory* from 0 to T because it accumulates, while Q2 (initial condition) and Q3 (measurement) are point terms [06:43].
- Bayes' theorem `P(x|y) = P(y|x)P(x)/P(y)` is used with `P(y)` dropped as a mere normalization; `P(x)` is the model distribution (computable by running the model under perturbed initial conditions) and `P(y|x)` is the observation distribution, both directly accessible, whereas `P(x|y)` is not [08:27].
- Assuming Gaussian distributions and taking the negative log converts the product of two exponentials into a sum of quadratics — exactly the variational quadratic form already constructed, with the constant `C3` cancelling the normalization [11:08].
- The posterior (product of the two Gaussians, normalized) is a much narrower Gaussian; setting the derivative of the variational function to zero gives the maximum-likelihood estimate x̄ that weights model and observation together [14:05].
- Written formally this is the Kalman filter: `x̄ = x₀ + K(y − x₀)` with gain `K = σ₀²/(σ₀² + σ_y²) ≤ 1`, and `K(y − x₀)` is called the innovation [16:24], [18:55].
- Both expressions for the posterior variance σ̄² are strictly less than either σ₀² or σ_y², so assimilation improves the prediction *and* reduces uncertainty — it should always be used when both a model and measurements exist [15:14].

## Detailed Notes

### Why Assimilate: Models and Data Together [00:08-01:07]
The chapter opens on data assimilation as a technique for building models, collecting data, and using the two jointly [00:08]. Kutz frames it as the reason for major advances in weather prediction and longer-time forecasting: forecasts are made by combining data and models rather than relying on either alone [00:21]. The practical motivation is that once you can collect real data, the assimilation procedure lets you take a model — which is only an approximation to your physics — and improve on it [00:44].

### The Model Side and Its Two Errors, Q1 and Q2 [01:07-04:09]
The generic model is a dynamical system `dy/dt = f`, where `f` is the prescription of the governing equations [01:14]. This is deliberately generic: it could be a global-circulation weather model, electromagnetism, or fluid dynamics; whatever the domain, the object is a machine for making a future-state prediction [01:21]. Crucially, running the model requires an initial condition, so the model prescribes both `f` and `y₀` [01:37]. This is how science and engineering practice has traditionally worked — take a model, simulate it, and learn to build things or make predictions [01:52].

But "your model is wrong and your initial conditions are often only measured to a certain degree of accuracy" [02:11]. Q1 collects everything the function `f` fails to capture: neglected physics beyond the dominant physics, and noise-driven stochastic terms at small or large scales [02:29]. Kutz is explicit that Q1 is not something you can access — it is an acknowledgement that pieces of physics are missing from your model [03:05]. Q2 is the separate failure of being unable to measure the initial state exactly; in weather prediction you must state what the weather is *right now* to forecast the future, but the measurement only approximates y₀, and Q2 is that mismatch [03:18]. Together these move the discussion beyond building quantitative models of reality toward tying those models directly to reality while acknowledging that all models are inadequate for capturing true reality [03:50].

### The Data Side: Measurement Noise Q3 [04:09-05:23]
A measurement can always be written as a constraint `G = 0` — for example, if the pressure reads 10, then `pressure − 10 = 0` is the G [04:14]. Q3 represents the noise in that measurement: the measuring device has a finite accuracy, and Q3 identifies the imperfection, measurement error, or sensor noise [04:31]. "There's no way you can make really a perfect sensor" — a reading is close to but never exactly the true value [04:58]. What matters for the framework is the *error distribution* of the noisy measurements, and noisy sensors are the assumption carried throughout the rest of the architecture [05:08].

### The Quadratic Form: Variance as an Objective [05:23-08:27]
Much of the book has focused on either simulating models or building models directly from data; the assimilation framework instead acknowledges two facts at once — that the model and its initial condition are imperfect (Q1, Q2), and that any measurement of the system is inaccurate with some error (Q3) [05:37], [06:02]. The goal is a forecast of a dynamical system where the model produces the forecast and the measurement pins the model more accurately to reality [06:18].

This is encoded in a quadratic form [06:35]. The Q1 term is integrated over the trajectory of the dynamics from time zero to some final time T, because as the system is solved the model error is a function of t and accumulates [06:43]. It enters as a quadratic form with a weighting matrix W1 [07:10]. Q2 is a point term at the initial condition and Q3 a point term at the measurement [07:06]. Because each term is a quadratic form, each represents an error or variance: the variance of the trajectories, the variance of the initial conditions, and the variance of the measurements, all contributing to the overall error in making predictions [07:29], [08:09]. The strategy is then to optimize over this quadratic form — to minimize the variance in the error and use the measurements and errors together for the best possible prediction [07:55].

### Bayes' Theorem and the Gaussian Assumption [08:27-11:08]
This leads directly to Bayes' theorem, stated as a conditional probability: the probability of X given Y equals `P(y|x) P(x) / P(y)` [08:27], [08:55]. Since `P(y)` is only a normalization, it is ignored, leaving the two informative terms [09:01]. Here X is the model distribution: running the model under perturbations or different initial conditions and asking what the distribution of the model outcomes is [09:13]. `P(y|x)` is the distribution of the observation Y given the model X [09:36]. Both of these are computable — the observations can be made and the model distribution can be simulated — whereas `P(x|y)`, the probability of the model given the observation, is the hard object one actually wants [09:44].

In the simplest treatments one assumes both distributions are Gaussian; absent better information, a Gaussian is always the first thing to try in these statistical models [10:06]. The model distribution is centered on x₀, the initial condition, with variance σ₀², and the observation distribution is centered on x itself with variance σ_y² [10:26], [10:39]. The conditional probability `P(y|x)` then follows from putting those Gaussians together [10:56].

### From Log-Likelihood Back to the Quadratic Form [11:08-12:26]
The resulting distribution is inserted into the quadratic form by taking its *negative* log [11:15]. Adding `log C3` cancels the constant prefactor associated with `P(y)`, removing the normalization term [11:23], [11:40]. Because the log of a product breaks into a sum of logs and the log of an exponential brings the exponent down, what remains from the two Gaussians is precisely the sum of quadratics [11:46]. Kutz notes this is why one often writes the log explicitly in these quadratic forms: under a Gaussian assumption the exponent drops out directly [11:57]. This is how the variance model — the quadratic form — is constructed [12:11].

### The Picture: Product of Two Gaussians [12:26-15:02]
Geometrically, three curves are drawn. The first bump is `P(x)`, the model distribution — the model is known to be wrong, but this is its spread [12:37]. The second is `P(y|x)`, the observational distribution given the model's X values [12:49]. Bayes' theorem says the posterior `P(x|y)` is the product of these two Gaussians, normalized, drawn as the bolded line [13:04], [13:19]. The intuition: if the observations lie in one region it is awkward to pick a value elsewhere just because the model allows it, when the observations say it cannot be there — so the estimate is biased toward the measurements while still using the model [13:26], [13:46]. The product is a very narrow Gaussian [13:58].

The most likely value is found by computing the derivative of the variational function with respect to X and setting it to zero [14:05]. If one had only the model, the prediction would be the maximum of the model Gaussian; if only data, it would be Y [14:22], [14:37]. The assimilated solution x̄ uses both, weighting model and observation together so that the model itself is informed by the observation [14:40], [14:51].

### Variance Shrinkage [15:02-16:24]
A short bit of linear algebra gives the posterior variance σ̄², which can be written in terms of either σ₀² or σ_y² together with K — either form works [15:14], [15:23]. The key observation is that both expressions are less than the model variance σ₀² *and* less than the measurement variance σ_y² [15:34]. So the assimilation trick delivers a double win: an improved prediction and a shrinking variance, i.e. lowered uncertainty [15:45], [16:00]. Kutz concludes it is a very powerful framework in any system where both a model and measurements are available, and "it should essentially always be used if you can use it" [16:09].

### The Kalman Filter and the Innovation [16:24-19:33]
Writing this more formally gives the Kalman filter [16:24]. Adding and subtracting x₀ in the earlier expression and rearranging yields `x̄ = x₀ + K (y − x₀)`: the improved assimilated prediction equals the model prediction plus the Kalman term times the difference between the measurement y and the model prediction x₀ [16:35], [16:44]. The gain is `K = σ₀² / (σ₀² + σ_y²)`, which is less than or equal to one [17:07].

Two limits make the formula intuitive. If the sensor is perfect, σ_y = 0, then `K = σ₀²/σ₀² = 1`, so `x̄ = x₀ + (y − x₀) = y` — with a perfect measurement the assimilated solution is simply the measurement [17:19], [17:43], [17:50]. Conversely if the sensors are awful and σ_y² is very large, the denominator blows up and K → 0, so the estimate falls back on the model [18:05], [18:24]. Terrible measurements: use your model; excellent measurements: weight the measurement much more strongly [18:32], [18:38]. What one hopes to do in practice is get good estimates of these variances [18:47].

The term K(y − x₀) is called the innovation: you take the model, make a prediction, and update the model with this term [18:55], [19:00]. Kalman filtering therefore gives a pathway to building better models — using the model you have, but pinning its predictions down to reality as measured by sensors in the system [19:09]. Kutz closes this as "data assimilation in a little nutshell," a very basic example with more to be built shortly [19:31].
