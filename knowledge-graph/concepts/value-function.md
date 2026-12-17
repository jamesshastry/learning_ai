---
aliases: ["value model", "critic", "value of a policy", "state value function", "V-function", "State-Value Function", "V^pi", "State Value Function", "Critic", "Value Network", "value function", "Q-value function", "advantage function", "Bellman equations", "expected discounted reward", "V(s)", "V_pi(s)", "value vector", "V", "value functions", "learned value estimate", "Critic Network", "Value and Q Functions"]
tags: [reinforcement-learning, credit-assignment, training, mdp, evaluation, value, value-estimation, scaling, actor-critic, variance-reduction, theory, value-functions, neural-networks, decision-making, model-free, value-function, open-problem]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["44:54", "45:38", "50:00"]
  - course: cmu-agents-f26
    lecture: "11"
    timestamps: ["10:27", "11:51", "12:37"]
  - course: cs221
    lecture: "07"
    timestamps: ["33:44", "34:09"]
  - course: cs224r
    lecture: "01"
    timestamps: ["48:45", "49:02"]
  - course: cs224r
    lecture: "04"
    timestamps: ["04:35", "08:42", "33:08"]
  - course: cs224r
    lecture: "18"
    timestamps: ["16:17", "16:31", "16:54"]
  - course: cs312
    lecture: "19"
    timestamps: []
  - course: cs4756
    lecture: "06"
    timestamps: []
  - course: cs4756
    lecture: "09"
    timestamps: []
  - course: cs4756
    lecture: "09"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
  - course: scientific-computing
    lecture: "100"
    timestamps: ["01:22", "01:38"]
  - course: scientific-computing
    lecture: "98"
    timestamps: ["07:28", "08:32"]
  - course: scientific-computing
    lecture: "99"
    timestamps: ["05:06", "05:37"]
  - course: agentic-ai-summit-2026
    lecture: "16"
    timestamps: ["10:21", "10:55"]
---
# Value Function

Core RL quantities. The value function V^π(s) = E[Σ γ^t R(s_t,a_t) | s_0=s, π] is the expected discounted return from state s; Q^π(s,a) conditions additionally on the first action a. Bellman consistency links them: V^π(s) = E_{a~π}[Q^π(s,a)] and Q^π(s,a) = R(s,a) + γ E_{s'~P}[V^π(s')]. Bellman optimality: V*(s) = max_a Q*(s,a) and Q*(s,a) = R(s,a) + γ E_{s'~P}[V*(s')]. The advantage A^π(s,a) = Q^π(s,a) − V^π(s) measures how much better action a is than average and multiplies the score function in policy gradients.

## Key Points from Sources

- **cme295 Lecture 04**
- **cmu-agents-f26 Lecture 11**
- **cs221 Lecture 07**
- **cs224r Lecture 01**
- **cs224r Lecture 04**
- **cs224r Lecture 18**
- **cs312 Lecture 19**
- **cs4756 Lecture 06**
- **cs4756 Lecture 09**
- **cs4756 Lecture 09**
- **cs4756 Lecture 20**
- **scientific-computing Lecture 100**
- **scientific-computing Lecture 98**
- **scientific-computing Lecture 99**
- **agentic-ai-summit-2026 Lecture 16**

## Related Concepts

- [[Advantage Function]] (enables) — Naive advantage = V_t - V_{t-1}
- [[Q-Function]] (related to) — State-value counterpart of the action-value function
- [[TD Error]] (enables) — Changes in value across a turn show whether that turn helped.
- [[Advantage Function]] (related to) — The critic supplies the baseline for turn-level advantages.
- [[Policy Evaluation]] (related to) — Policy evaluation computes it exactly
- [[Monte Carlo Policy Evaluation]] (related to) — Monte Carlo estimates it by sampling
- [[Baseline Subtraction]] (enables) — V serves as the natural baseline
- [[PPO]] (related to) — PPO uses the value function for variance reduction
- [[Actor-Critic]] (prerequisite for) — Accuracy matters for direct policy optimization
- [[Bootstrapping in RL]] (enables) — Estimates replace future rewards
- [[Bellman Equation]] (enables) — The value function satisfies the Bellman self-consistency recursion by definition
- [[Actor Template]] (related to) — The critic provides low-variance advantage estimates to train the actor
- [[Bootstrapped Estimation]] (related to) — Bootstrapped targets use the critic itself to form next-step estimates
- [[Markov Decision Process]] (part of) — Value and Q functions are defined over the states and actions of an MDP
- [[Value Iteration]] (prerequisite for) — Both dynamic programming methods rely on the Bellman equations
- [[Policy Gradients]] (related to) — The advantage function is used to reduce variance in the policy gradient
- [[Discount Factor]] (composes) — Uses discounting of future reward in its expectation.
- [[Expected Return]] (related to) — Maximizing expected return is done through the value function.
- [[Q-Function]] (prerequisite for) — The Q function extends the value function to also depend on actions.
- [[Policy]] (related to) — V_pi(s) evaluates the value of a given policy.
- [[Bellman Equation]] (composes) — Its recursion is written in matrix form and solved as a Bellman relationship.
- [[Discount Factor]] (related to) — Uses gamma to discount future value.
- [[Quadratic Learning Signal Decay]] (enables) — would break the quadratic decay by supplying denser learning signal
