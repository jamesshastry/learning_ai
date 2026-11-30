---
aliases: ["Q-Value", "Action Value", "Action-Value Function", "action-value function", "Q value function", "Q^pi", "Q-value function", "State-Action Value Function", "Q-function", "Q(s", "a)", "Q(s,a)", "Q Function"]
tags: [mdp, recurrence, reinforcement-learning, value, value-estimation, value-functions, value-based, theory, value-function, policy-gradient, actor-critic, value-learning, q-function]
type: concept
first_seen: cs221/07
sources:
  - course: cs221
    lecture: "07"
    timestamps: ["43:13", "48:38"]
  - course: cs221
    lecture: "08"
    timestamps: ["07:07", "09:53", "46:56", "01:00:55"]
  - course: cs224r
    lecture: "01"
    timestamps: ["49:15", "49:29"]
  - course: cs224r
    lecture: "04"
    timestamps: ["06:54", "28:25"]
  - course: cs224r
    lecture: "05"
    timestamps: ["53:27", "56:54", "58:34"]
  - course: cs224r
    lecture: "06"
    timestamps: ["00:25", "04:37", "23:35"]
  - course: cs224r
    lecture: "T1"
    timestamps: ["02:51", "03:41", "19:20", "20:21"]
  - course: cs234
    lecture: "02"
    timestamps: ["24:41", "26:02"]
  - course: cs4756
    lecture: "06"
    timestamps: []
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: cs4756
    lecture: "09"
    timestamps: []
  - course: mit-6s191
    lecture: "05"
    timestamps: ["13:16", "13:53"]
  - course: scientific-computing
    lecture: "100"
    timestamps: ["03:20"]
  - course: scientific-computing
    lecture: "98"
    timestamps: ["09:23"]
---
# Q-Function

The expected discounted cumulative reward starting from state s, taking action a, and following policy pi thereafter: Q^pi(s,a) = E[sum_{t>=0} gamma^t R(s_t,a_t) | s_0=s, a_0=a, P, pi]. Q conditions on both the state and the initial action, enabling action selection without needing to know the transition model explicitly. The optimal Q* satisfies V*(s) = max_a Q*(s,a) and Q*(s,a) = R(s,a) + gamma * E_{s'}[V*(s')].

## Key Points from Sources

- **cs221 Lecture 07**
- **cs221 Lecture 08**
- **cs224r Lecture 01**
- **cs224r Lecture 04**
- **cs224r Lecture 05**
- **cs224r Lecture 06**
- **cs224r Lecture T1**
- **cs234 Lecture 02**
- **cs4756 Lecture 06**
- **cs4756 Lecture 07**
- **cs4756 Lecture 09**
- **mit-6s191 Lecture 05**
- **scientific-computing Lecture 100**
- **scientific-computing Lecture 98**

## Related Concepts

- [[Policy Evaluation]] (enables) — Plugging in the policy action gives the policy evaluation update
- [[Value Iteration]] (enables) — Maximizing over actions gives the value iteration update
- [[Bellman Equation]] (related to) — Defined by the recurrence over successors
- [[Model-Free Monte Carlo]] (enables) — Estimated directly from rollouts
- [[Value Function]] (related to) — V is Q evaluated at the policy's own action
- [[Advantage Function]] (prerequisite for) — A = Q - V
- [[Soft Actor-Critic]] (component of) — The critic
- [[Action Coverage]] (related to) — Targets are accurate only with sufficient coverage
- [[Policy Improvement]] (enables) — Argmax over Q gives a policy at least as good as the current one
- [[Bellman Equation]] (uses) — Q^pi satisfies the recursive Bellman equation
- [[Policy Iteration]] (component of) — Used for the improvement step
- [[Bellman Optimality Equation]] (related to) — V*(s) = max_a Q*(s,a) and Q*(s,a) = R(s,a) + gamma*E[V*(s')] are the optimal Bellman relations
- [[Value Iteration]] (related to) — Q_i(s,a) = R(s,a) + gamma*E[V_i(s')] is the Q-value intermediary computed during VI
- [[RL Algorithm Anatomy]] (related to) — Value-based RL methods fit Q* directly; actor-critic methods fit Q^pi for the current policy
- [[Value Function]] (contrasts with) — V(s) requires dynamics P(·|s,a) for policy extraction; Q(s,a) does not
- [[Q-Value Iteration]] (related to) — Q-value iteration computes Q by repeatedly applying the Bellman backup
- [[Q-Learning]] (related to) — Q-learning estimates Q from sampled transitions without a dynamics model
- [[Advantage Function]] (related to) — A^pi(s, a) = Q^pi(s, a) - V^pi(s)
- [[Deep Q-Network]] (approximated by) — DQNs use neural networks to approximate the Q-function.
- [[Policy Improvement]] (part of) — Policy optimization specifically targets maximizing the Q function.
- [[Policy]] (prerequisite for) — Used to shape actions and derive an optimal policy.
