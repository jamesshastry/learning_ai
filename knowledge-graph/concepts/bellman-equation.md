---
aliases: ["Bellman expectation equation", "Bellman Consistency Equation", "Bellman Backup", "Bellman Optimality Equation", "value recursion", "closed-form value solution"]
tags: [reinforcement-learning, math, theory, bellman-equation, linear-algebra]
type: concept
first_seen: cs224r/06
sources:
  - course: cs224r
    lecture: "06"
    timestamps: ["02:30", "26:40"]
  - course: cs4756
    lecture: "06"
    timestamps: []
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: scientific-computing
    lecture: "99"
    timestamps: ["07:08", "07:32"]
---
# Bellman Equation

A self-consistency recursion for the value function: V^pi(s_t) = E_{a~pi}[R(s_t,a_t) + gamma * E_{s'~P(·|s_t,a_t)}[V^pi(s_{t+1})]]. It decomposes expected cumulative return into immediate reward plus discounted expected value of the next state, enabling iterative computation of V^pi without full trajectory rollouts.

## Key Points from Sources

- **cs224r Lecture 06**
- **cs4756 Lecture 06**
- **cs4756 Lecture 07**
- **scientific-computing Lecture 99**

## Related Concepts

- [[Bellman Optimality Equation]] (contrasts with) — The optimality version has a max over a' instead of an expectation under pi
- [[Value Function]] (related to) — The Bellman equation is the defining self-consistency property of the value function
- [[Bellman Optimality Equation]] (prerequisite for) — The Bellman optimality equation replaces the expectation over pi with a max over actions
- [[Value Iteration]] (enables) — Value iteration repeatedly applies the Bellman optimality operator to converge to V*
- [[Policy Evaluation]] (enables) — Policy evaluation repeatedly applies the Bellman consistency operator to compute V^pi
- [[Q-Value Iteration]] (related to) — Q-value iteration iteratively applies the Bellman backup
- [[Temporal Difference Learning]] (related to) — TD learning minimizes the Bellman error using bootstrapped targets
- [[Probability Transition Matrix]] (related to) — Requires the transition matrix P to form and invert (I - gamma P).
