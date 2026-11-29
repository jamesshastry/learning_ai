---
aliases: ["MDP", "sequential decision making formalism", "POMDP", "Partially Observable MDP", "Markov decision process for RL"]
tags: [formalism, theory, decision-making, mdp, sequential-decision-making, reinforcement-learning, robot-learning, fundamentals, markov-decision-process]
type: concept
first_seen: cs4756/01
sources:
  - course: cs4756
    lecture: "01"
    timestamps: []
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
  - course: scientific-computing
    lecture: "99"
    timestamps: ["00:15", "11:02"]
---
# Markov Decision Process

The standard mathematical framework for formalizing sequential decision making under uncertainty. Defined by a tuple (S, A, T, R, gamma): state space S, action space A, transition dynamics T(s'|s,a), reward function R(s,a), and discount factor gamma. In robot learning, states correspond to robot and environment configurations, actions to motor commands, and transitions to physical dynamics. The MDP formalism is the bridge between robotics problems and RL algorithms. Covered in the Fundamentals module as "Robotic Control as Markov Decision Processes."

## Key Points from Sources

- **cs4756 Lecture 01**
- **cs4756 Lecture 03**
- **cs4756 Lecture 20**
- **scientific-computing Lecture 99**

## Related Concepts

- [[Reinforcement Learning]] (enables) — MDP provides the formal framework that RL algorithms optimize within
- [[Robot Control]] (related to) — Robotic control as an MDP is a key fundamentals lecture topic
- [[Markov Assumption]] (part of) — The Markov assumption is the foundational property that makes an MDP well-defined.
- [[Policy]] (enables) — An MDP defines the environment; a policy defines the agent's behavior within it.
- [[Trajectory]] (enables) — Executing a policy in an MDP produces trajectories.
- [[Cumulative Reward]] (enables) — The return is computed over rewards collected along a trajectory in an MDP.
- [[Partially Observable Markov Decision Process]] (contrasts with) — POMDPs extend MDPs to settings where the full state is not directly observable.
- [[Contextual Markov Decision Process]] (related to) — Contextual MDPs add a context variable that modulates the reward function.
- [[Value Function]] (prerequisite for) — Value, Q, and advantage functions are defined over the states and actions of an MDP
- [[Reinforcement Learning]] (prerequisite for) — RL algorithms optimize policies within the MDP framework
- [[Model Predictive Control]] (related to) — MPC plans over the transition model P of an MDP
- [[Markov Assumption]] (composes) — An MDP builds on a Markov model of state transitions.
- [[Policy]] (part of) — A policy over actions is the additional ingredient that turns the model into a full MDP.
