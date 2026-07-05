---
type: Lecture Notes
title: "Koopman Operators: Linearizing Nonlinear Dynamics via Observables"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "84"
video: https://youtube.com/watch?v=ygEN5iecGQE
tags: [koopman-operator, nonlinear-dynamics, observables, dmd, extended-dmd, time-delay-embedding, takens-theorem, flow-map]
timestamp: 2026-07-05T00:00:00Z
---

# Koopman Operators: Linearizing Nonlinear Dynamics via Observables

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=ygEN5iecGQE)

## TL;DR
Koopman operator theory generalizes DMD by fitting a linear model not to the raw state data but to functions (observables) of that data. The central idea is that a finite-dimensional nonlinear dynamical system can be represented as a linear evolution in an infinite-dimensional space of observables. In practice we approximate this by lifting the state into a larger finite-dimensional set of observables — either via nonlinear functions (extended DMD) or time-delay embeddings — and then running DMD on the lifted data.

## Key Takeaways
- DMD assumes a linear dynamical system fits the data, but for strongly nonlinear dynamics this linear fit often falls short.
- Koopman's core theorem: a finite-dimensional nonlinear system has an infinite-dimensional linear (function) space in which its evolution is exactly linear.
- The Koopman operator linearizes the flow on the observable space rather than the state space, advancing a set of observables one time step into the future.
- Taking the eigenvalue decomposition of the Koopman operator lets you push observables into the future simply by multiplying by eigenvalues.
- Observables are nonlinear functions of the state (e.g., X squared, X cubed, cosine X); stacking many of them is called extended DMD.
- Always include the original variable X of K among the observables — otherwise there is no clear map back from the lifted space to the original variables.
- A second, more interpretable route to a Koopman operator uses time-delay embeddings (leveraging Takens' theorem) to enrich the space before running DMD.
- Both lifting strategies aim to make strongly nonlinear dynamics "more linear," so DMD becomes a much better fit.

## Detailed Notes

### From DMD to Koopman [00:07-01:35]
The lecture generalizes DMD to Koopman operators, giving a practical, computation-focused view rather than the full theory (a SIAM Review article is cited for deeper theory) [00:30]. As in DMD, we work with space-time data and assume we can fit a linear model to the dynamics [00:53]. DMD fits the best linear dynamical system to data even when that data is strongly nonlinear — the optimized DMD fits the solution of a linear dynamical system to the data [01:12]. The problem is that when strong nonlinearities are present, this linear fit is often not as good as desired [01:30].

### The Core Koopman Idea: Move to Observables [01:35-02:37]
Instead of fitting DMD directly to the measured data, Koopman moves to a function of observables of that data — projecting into a function space and fitting there [01:42]. Koopman's main idea is that if you take a finite-dimensional nonlinear dynamical system, there exists an infinite-dimensional linear (function) space in which the evolution is linear [02:12]. In practice this must be computed, so we move from one finite-dimensional vector space to another finite-dimensional vector space, focusing on the computational aspect [02:23].

### Flow Maps and the Koopman Operator [02:37-04:32]
The dynamics has a flow map F that advances a solution from time K to K plus one [02:43]. For strongly nonlinear dynamics this flow map can be very complex; for a linear system it is just a matrix operation A, where A of X K gives X of K plus one — which is exactly the DMD approximation, treating the flow map as a matrix A [02:56]. The Koopman operator's purpose is to linearize the flow on the observables rather than on the state space [03:22]. Acting on a set of observables G of X of K, the Koopman operator advances them one time step through the flow map [03:32]. Taking the eigenvalue decomposition of the Koopman operator is especially powerful: you can take the current set of observables, multiply by the eigenvalues, and project yourself into the future [04:15].

### What Observables Are; Extended DMD [04:48-06:06]
A set of observables replaces working with the raw variable X of K. Observables G1, G2, ..., G of P are different functions of X of K — for example X of K squared, X of K cubed, or cosine X of K [05:01]. Stacking many observables together is often called extended DMD: don't just look at X of K, look at a bunch of its observables [05:20]. It is critical to include X of K itself among the observables, because when you project into the higher-dimensional space and build a good DMD model you must be able to come back to the original variables [05:26]. If you only had X squared, X cubed, and so on without X of K, there would be no map back to the original variable [05:52].

### Lifting to a Finite-Dimensional Space and Running DMD [06:06-07:13]
Once you have the set of observables, call the stacked vector Z of K — you have "lifted" the state to a higher-dimensional space [06:10]. Koopman would lift you to infinite-dimensional space, but computationally we work in a finite-dimensional lifted space where the Koopman operator lives [06:17]. You build a new data matrix from these observables (the Z's) and simply run optimized DMD on them, exactly as in the previous lecture [06:44]. Lifting into a higher, still finite-dimensional set of observables and doing DMD on it is an effective way to compute the Koopman operator [07:09].

### Time-Delay Embeddings and Takens' Theorem [07:13-08:23]
A second route builds the Koopman operator using time-delay observables instead of new nonlinear functions [07:16]. Here Z of K is the time-delay embedding of the original variable X of K, with values shifted back in time [07:29]. This leverages Takens' theorem: the time-delay embedding enriches the space and can faithfully represent the full state of the system [07:39]. You form the big matrix Z from the time-delay embedding and then do DMD on it — a more interpretable way to reach a better Koopman operator than lifting to observables [08:07]. As shown earlier, at least one time-delay embedding is always used to handle stationary states, but more embeddings can be taken to further enrich the space before running DMD [08:23].

### Why Lifting Works [08:36-09:36]
Both strategies — more observables or time-delay embeddings — lift strongly nonlinear dynamics into more variables to make the dynamics "more and more linear," so the DMD model becomes a better approximation [08:43]. Running DMD directly on strongly nonlinear variables gives a poor fit, but lifting to higher dimensions yields a more linear representation where DMD fits the data well [08:58]. Much more can be said about Koopman operators; everything covered here amounts to simple approximations of the Koopman operator that are practical extensions of the DMD paradigm [09:19].
