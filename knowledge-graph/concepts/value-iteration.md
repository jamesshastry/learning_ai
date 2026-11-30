---
aliases: ["VI", "value iteration", "policy iteration", "dynamic programming", "Value Iteration and Policy Iteration"]
tags: [mdp, algorithm, optimality, dynamic-programming, reinforcement-learning, planning, theory, model-free]
type: concept
first_seen: cs221/07
sources:
  - course: cs221
    lecture: "07"
    timestamps: ["1:09:43", "1:10:51", "1:13:14"]
  - course: cs221
    lecture: "08"
    timestamps: ["08:23", "39:27", "46:30"]
  - course: cs221
    lecture: "10"
    timestamps: ["25:19"]
  - course: cs234
    lecture: "02"
    timestamps: ["47:41", "50:06", "57:06"]
  - course: cs234
    lecture: "08"
    timestamps: ["43:37", "48:24"]
  - course: cs4756
    lecture: "06"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# Value Iteration

Two dynamic programming methods for solving MDPs. Value iteration initializes V_0 and repeatedly applies the Bellman equation to compute V_{i+1}, then extracts a greedy policy at the end — it tracks only the value function. Policy iteration initializes a policy π_0 and alternates policy evaluation (compute V^{π_i}) with policy improvement (compute π_{i+1}) — it tracks both the policy and the value function.

## Key Points from Sources

- **cs221 Lecture 07**
- **cs221 Lecture 08**
- **cs221 Lecture 10**
- **cs234 Lecture 02**
- **cs234 Lecture 08**
- **cs4756 Lecture 06**
- **cs4756 Lecture 20**

## Related Concepts

- [[Policy Evaluation]] (related to) — Differs by max over actions instead of the policy action
- [[Q-Function]] (uses) — Maximizes the Q-value over actions
- [[Policy]] (enables) — Constructs the optimal policy as a side effect
- [[Model-Based Reinforcement Learning]] (enables) — Used to plan in the estimated MDP
- [[Expectimax]] (related to) — Analogue in games
- [[Bellman Backup Operator]] (uses) — V_{k+1} = B V_k
- [[Bellman Contraction]] (uses) — Contraction guarantees convergence
- [[Finite-Horizon MDP]] (related to) — Each iterate is the finite-horizon optimum
- [[Maximum Entropy Inverse Reinforcement Learning]] (component of) — step 2 of the algorithm
- [[Bellman Optimality Equation]] (related to) — Each VI update is one application of the Bellman optimality operator
- [[Policy Iteration]] (related to) — VI tracks only the value function; PI tracks both policy and value function
- [[Q-Function]] (related to) — The Q_i(s,a) intermediate quantity in VI is the Q-value at iteration i
- [[Value Function]] (part of) — Both methods are built on the Bellman equations for value and Q functions
- [[Markov Decision Process]] (related to) — These are exact planning methods for a known MDP
