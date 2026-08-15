---
type: Lecture Notes
title: "Chapter 21.3 - Assimilation for Lorenz"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "113"
video: https://youtube.com/watch?v=sIUbT0QNvFc
tags: [data-assimilation, kalman-filter, lorenz-equations, chaos, sensitivity-to-initial-conditions, measurement-noise, jacobian, forecasting]
timestamp: 2026-08-14T00:00:00Z
---

# Chapter 21.3 - Assimilation for Lorenz

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=sIUbT0QNvFc)

## TL;DR
This closing lecture on data assimilation works a single concrete example — Kalman
filtering applied to the Lorenz equations — to show why fusing a model with sparse noisy
measurements is so much better than running either alone. The generic assimilation
architecture has three error sources: model error, initial-condition uncertainty, and
sensor noise [00:32]-[00:50]. Here the model is assumed perfect (the model-error
covariance is set to zero) so the demonstration isolates the other two [01:51]-[02:08].
Because the Lorenz system is chaotic, nearby initial conditions diverge: trajectories
track each other to about t = 4–5 and then separate completely [02:57]-[03:10], so a
pure forecast from an imperfect initial condition is worthless past that horizon. Feeding
in occasional noisy measurements through the Kalman innovation — measurement minus model
prediction [05:15]-[05:22] — repeatedly pins the forecast back to the ground-truth
trajectory, keeping error small far beyond the chaotic divergence time [06:43]-[06:56].
Everything needed is computable for this model: the Lorenz Jacobian has a closed form,
so the covariance propagation is straightforward and only the measurement-noise
covariance needs separate estimation [05:31]-[06:00].

## Key Takeaways
- The generic assimilation setup carries three distinct errors — an imperfect model
  (missing physics or missing terms), an imprecisely estimated initial condition, and
  noise on every sensor reading [00:32]-[01:19].
- The demonstration sets the model-error covariance Q1 to zero (perfect model) and keeps
  only initial-condition uncertainty (Q2) and measurement noise (Q3) [01:45]-[02:08].
- The model is the Lorenz equations, a 3×3 nonlinear ODE system whose solutions live on
  the famous butterfly attractor [01:35]-[02:25].
- Chaotic sensitivity is quantified visually: eight simulations from slightly perturbed
  initial conditions in x agree out to about four or five time units, then diverge
  entirely [02:45]-[03:10].
- Ground truth is the true trajectory from an initial condition you never know exactly;
  the plotted circles are noisy sensor readings that sit near but off that line
  [03:52]-[04:36].
- The Kalman innovation is the noisy measurement minus the model prediction, evaluated
  only at the sparse measurement times [05:01]-[05:22].
- Covariance propagation requires the Jacobian of the Lorenz right-hand side, which can
  be written down explicitly, making the whole filter cheap for this model
  [05:31]-[05:50].
- Without assimilation the forecast tracks truth only to t ≈ 4–5 and the error then
  becomes very large; with occasional measurements the bold prediction hugs the light
  ground-truth line and the error stays small [06:08]-[06:48].
- Each assimilation step effectively hands the model a corrected initial state to
  re-simulate from — "as I start to go off, it pins me back to reality" [06:51]-[07:21].

## Detailed Notes

### The Generic Assimilation Architecture [00:07-01:21]
The lecture opens as a capstone on data assimilation: one worked example on the Lorenz
equations showing how to use the Kalman filter for best predictions and how real
measurements improve forecasting capability [00:07]-[00:30]. The recurring architecture
diagram has a model that carries an error, an initial condition that can only be
estimated to within some tolerance, and measurements that are themselves noisy [00:32]-
[00:48]. Kutz enumerates the resulting problems plainly: the model may be "mostly
correct, but maybe missing some physics or missing some terms" [00:54]-[00:59]; the
initial condition cannot be estimated with precision, so you hold only a guess or an
approximation [01:02]-[01:13]; and because sensors are not perfect, every measurement
adds error [01:15]-[01:19].

### Setting Up the Lorenz Test Problem [01:23-02:08]
This lecture builds directly on the two previous ones, which developed the Kalman filter
and then its vector form [01:25]-[01:32]. The model here is the Lorenz equations, a 3×3
nonlinear ODE system [01:35]-[01:38]. To keep the demonstration focused, one simplifying
assumption is made: the model is assumed perfect, so the model-error covariance Q1 is set
to zero and only Q2 (initial-condition uncertainty) and Q3 (measurement noise) are active
[01:45]-[02:03]. The question posed is therefore narrow and concrete: suppose I do not
know the initial conditions perfectly, or I have noisy measurements — what do I do
[02:01]-[02:09]?

### Chaos and Sensitivity to Initial Data [02:10-03:30]
Anyone who has taken dynamical systems has seen the first thing you check for this
equation: sensitivity to initial conditions [02:10]-[02:17]. The dynamics trace the
butterfly attractor, famous in dynamical systems [02:20]-[02:25]. Kutz then shows the
key experiment: start two initial conditions very near each other and the resulting
trajectories differ dramatically [02:27]-[02:40]. Concretely, eight simulations of the x
variable from slightly perturbed initial conditions are overlaid; the mismatch between
the light and dark lines stays small out to roughly four or five units in time, and then
"all of a sudden they're very different from each other" [02:42]-[03:10]. The
consequence for forecasting is direct: if you cannot approximate the initial conditions
well, prediction is already hard, and imprecision in the initial state only makes it
worse [03:11]-[03:30].

### Ground Truth, Noisy Measurements, and the Goal [03:32-04:58]
The remedy is to take measurements once in a while and use them to pin the solution down
to the true trajectory [03:32]-[03:48]. In the figure, the light line is ground truth —
the model run from a very specific initial condition that you do not know and can only
approximate [03:52]-[04:05]; since any offset drops you right off that line [04:07]-
[04:10], a free-running forecast is doomed. The circles are measurements, and they
visibly sit off the line because they are noisy [04:11]-[04:20]. The sensors have access
to the true trajectory but corrupt it [04:20]-[04:28]: some readings land clearly away
from where they should be, yet in aggregate the dots track the true location of the
trajectory [04:29]-[04:44]. The objective is to use those measurements so that instead
of drifting onto some arbitrary chaotic trajectory, the estimate stays pinned to the
ground-truth line [04:46]-[04:57].

### Assembling the Filter: Innovation and Jacobian [04:59-06:00]
With measurement locations fixed, the Kalman filtering machinery is instantiated: the
model prediction is a simulation of the Lorenz equations from an initial condition that
is not quite right, and the innovation is the noisy measurement minus that model
prediction [05:01]-[05:22]. Two ingredients must be computed. First, the covariance
propagation — "the P's" — requires the Jacobian of the Lorenz right-hand side, which can
be written out explicitly for this system [05:25]-[05:38]. Kutz stresses that this makes
the framework "not that hard": once the Jacobians are in hand, the model variance follows
[05:41]-[05:56]. Second, the only remaining quantity is the covariance of the measurement
noise itself [05:56]-[06:00].

### Results: With and Without Assimilation [06:02-06:56]
Code for the example is available on the course GitHub [06:05]-[06:08]. The no-
assimilation case is shown first: the bold line is the prediction of the future, the
light line the actual future, and the two fall off from one another, with the error panel
showing good agreement until about time 4 or 5 and then error that is "just all over the
place. Pretty large, actually" [06:08]-[06:31]. The assimilated case adds the occasional
measurement as the simulation marches forward, and each one helps pin the estimate to the
trajectory [06:32]-[06:42]. Now the bold prediction follows the light ground-truth line
closely and the error stays small [06:43]-[06:50]. Kutz summarizes the mechanism: "as I
start to go off, it pins me back to reality" [06:51]-[06:56].

### The Assimilation Principle and Further Reading [06:56-07:54]
The intended use of assimilation is to employ model and data jointly so that the estimate
sticks to the true trajectory [06:56]-[07:05]. Operationally this happens entirely
through the Kalman innovation, which contrasts what the model predicts against what was
measured and corrects toward the measurement, yielding a new initial state to simulate
the model forward from [07:05]-[07:21]. Kutz notes the theoretical background is
extensive and recommends the data-assimilation book by Kody Law and Andrew Stuart as a
starting point [07:21]-[07:38]. He closes by calling assimilation a revolutionary tool
for modern science and engineering, worth keeping in mind for any real problem where real
data can be collected [07:38]-[07:52].
