---
aliases: ["Action-Value Function", "Q-function", "Q^pi", "Q-Value", "State-Action Value Function", "Q(s", "a)", "action-value function", "Q(s,a)"]
tags: [theory, reinforcement-learning, value-function, value-functions, policy-gradient, actor-critic, value-learning, q-function]
type: concept
first_seen: cs4756/06
sources:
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

- **cs4756 Lecture 06**
- **cs4756 Lecture 07**
- **cs4756 Lecture 09**
- **mit-6s191 Lecture 05**
- **scientific-computing Lecture 100**
- **scientific-computing Lecture 98**

## Related Concepts

- [[Value Function]] (related to) — V^pi(s) = E_{a~pi}[Q^pi(s,a)]; Q adds the action dimension to V
- [[Bellman Optimality Equation]] (related to) — V*(s) = max_a Q*(s,a) and Q*(s,a) = R(s,a) + gamma*E[V*(s')] are the optimal Bellman relations
- [[Value Iteration and Policy Iteration]] (related to) — Q_i(s,a) = R(s,a) + gamma*E[V_i(s')] is the Q-value intermediary computed during VI
- [[RL Algorithm Anatomy]] (related to) — Value-based RL methods fit Q* directly; actor-critic methods fit Q^pi for the current policy
- [[Value Function]] (contrasts with) — V(s) requires dynamics P(·|s,a) for policy extraction; Q(s,a) does not
- [[Q-Value Iteration]] (related to) — Q-value iteration computes Q by repeatedly applying the Bellman backup
- [[Deep Q-Network]] (related to) — Q-learning estimates Q from sampled transitions without a dynamics model
- [[Advantage Function]] (related to) — A^pi(s, a) = Q^pi(s, a) - V^pi(s)
- [[Bellman Equation]] (related to) — Q^pi(s, a) = R(s, a) + gamma * E[V^pi(s')] by Bellman decomposition
- [[Deep Q-Network]] (approximated by) — DQNs use neural networks to approximate the Q-function.
- [[Reinforcement Learning]] (part of) — Policy optimization specifically targets maximizing the Q function.
- [[Policy]] (prerequisite for) — Used to shape actions and derive an optimal policy.
