---
aliases: ["Monte Carlo evaluation", "Monte Carlo value estimation", "Monte Carlo value fitting", "Monte Carlo value estimate", "Simulation-Based Policy Evaluation", "MC Policy Evaluation", "MC Return", "MC Value Estimation"]
tags: [mdp, sampling, reinforcement-learning, value-estimation, value-learning, policy-evaluation, value-functions, training, bias-variance]
type: concept
first_seen: cs221/07
sources:
  - course: cs221
    lecture: "07"
    timestamps: ["35:05", "36:42"]
  - course: cs224r
    lecture: "04"
    timestamps: ["34:20", "39:06", "40:51"]
  - course: cs224r
    lecture: "T1"
    timestamps: ["23:34", "29:41", "31:46"]
  - course: cs234
    lecture: "02"
    timestamps: ["1:09:15", "1:10:11"]
  - course: cs234
    lecture: "03"
    timestamps: ["14:19", "16:58", "28:03", "36:18"]
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Monte Carlo Policy Evaluation

Estimating the value function by using full trajectory returns as targets: y_i = sum_{t'=t}^{T-1} R(s_{i,t'}, a_{i,t'}). A function approximator V^pi_phi is then fitted by minimizing the MSE loss L(phi) = (1/N) sum_i ||V^pi_phi(s_i) - y_i||^2. MC targets are unbiased estimates of V^pi but have high variance due to compounding randomness across the full trajectory.

## Key Points from Sources

- **cs221 Lecture 07**
- **cs224r Lecture 04**
- **cs224r Lecture T1**
- **cs234 Lecture 02**
- **cs234 Lecture 03**
- **cs4756 Lecture 09**

## Related Concepts

- [[Policy Evaluation]] (contrasts with) — Policy evaluation is exact and avoids sampling noise
- [[Temporal Difference Learning]] (contrasts with) — TD targets bootstrap instead of using the full return
- [[Bias-Variance Tradeoff]] (example of) — Unbiased, high variance end of the spectrum
- [[Policy Evaluation]] (example of) — Sampling-based alternative to dynamic programming
- [[Markov Assumption]] (contrasts with) — Does not rely on the Markov structure
- [[First-Visit Monte Carlo]] (composes) — Variant that counts the first visit per episode
- [[Every-Visit Monte Carlo]] (composes) — Variant that counts every visit
- [[Bias-Variance Tradeoff]] (related to) — Low bias, high variance
- [[Bootstrapped Estimation]] (contrasts with) — Bootstrapped targets trade unbiasedness for lower variance
- [[Value Function]] (related to) — MC evaluation provides unbiased training targets for the value function critic
