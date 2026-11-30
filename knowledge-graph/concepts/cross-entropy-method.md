---
aliases: ["CEM", "Cross-Entropy Optimization"]
tags: [optimization, planning, policy-search, reinforcement-learning, continuous-control, cross-entropy-method]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["37:35", "47:15"]
  - course: cs234
    lecture: "05"
    timestamps: ["19:20"]
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: cs4756
    lecture: "11"
    timestamps: []
---
# Cross-Entropy Method

An iterative stochastic optimization algorithm that concentrates sampling in promising ("elite") regions of the search space. Each iteration: (1) sample N candidates from a distribution p_k (initially uniform/Gaussian), (2) evaluate the objective for each, (3) select the top-M elite candidates, (4) refit p_{k+1} to the elites. The distribution narrows around the optimum across iterations. In practice K <= 3 iterations suffice. Applied to MPC, CEM searches over action sequences rather than raw actions uniformly, making search tractable even when |A|^{H_p} is large.

## Key Points from Sources

- **cs224r Lecture 11**
- **cs234 Lecture 05**
- **cs4756 Lecture 07**
- **cs4756 Lecture 11**

## Related Concepts

- [[Sampling-Based Optimization]] (example of) — Concrete algorithm for iterative sampling
- [[PDDM]] (prerequisite for) — PDDM uses a modified CEM planner
- [[Gradient-Free Policy Optimization]] (example of) — A member of this family
- [[QT-Opt]] (used in) — QT-Opt uses CEM to solve the continuous action maximization in π(s) = argmax Q
- [[Q-Learning]] (related to) — CEM replaces the discrete argmax in Q-learning when actions are continuous
- [[Trajectory Optimization]] (enables) — CEM provides an efficient sampling strategy for trajectory optimization, replacing uniform random search.
- [[Model Predictive Control]] (part of) — CEM is the standard inner-loop optimizer used within MPC's planning step.
- [[Elite Samples]] (has component) — The elite selection step is what drives CEM's progressive concentration of the sampling distribution.
- [[Latent-Space CEM]] (related to) — Latent-space CEM extends standard CEM by sampling in a learned compact latent space rather than the raw action space.
