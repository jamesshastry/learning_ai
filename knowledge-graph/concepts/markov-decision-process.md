---
aliases: ["MDP", "sequential decision making formalism", "POMDP", "Partially Observable MDP", "Markov decision process for RL"]
tags: [mdp, formalism, reinforcement-learning, connections, foundations, objective, theory, decision-making, sequential-decision-making, robot-learning, fundamentals, markov-decision-process]
type: concept
first_seen: cs221/07
sources:
  - course: cs221
    lecture: "07"
    timestamps: ["02:25", "02:30", "17:28"]
  - course: cs221
    lecture: "20"
    timestamps: ["31:10", "31:20"]
  - course: cs224r
    lecture: "01"
    timestamps: ["52:03", "52:18"]
  - course: cs234
    lecture: "01"
    timestamps: ["01:08:25", "01:08:36", "01:13:06"]
  - course: cs234
    lecture: "02"
    timestamps: ["14:03", "16:01"]
  - course: cs312
    lecture: "19"
    timestamps: []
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

- **cs221 Lecture 07**
- **cs221 Lecture 20**
- **cs224r Lecture 01**
- **cs234 Lecture 01**
- **cs234 Lecture 02**
- **cs312 Lecture 19**
- **cs4756 Lecture 01**
- **cs4756 Lecture 03**
- **cs4756 Lecture 20**
- **scientific-computing Lecture 99**

## Related Concepts

- [[Chance Node]] (uses) — Each state-action pair forms a chance node in the MDP graph
- [[Policy]] (prerequisite for) — A solution to an MDP is a policy
- [[Transition Probability]] (composes) — The stochastic dynamics are given by T
- [[Test-Time Compute]] (related to) — Companion link made for search
- [[Large Language Model]] (related to) — RL after pre-training
- [[Markov Assumption]] (uses) — Dynamics depend only on the current state and action
- [[Partially Observable Markov Decision Process]] (contrasts with) — POMDP has only observations
- [[Markov Reward Process]] (composes) — fixing a policy yields an MRP
- [[Policy]] (uses) — agent behavior in the MDP
- [[Mars Rover MDP]] (related to) — running example
- [[Markov Reward Process]] (contrasts with) — MDP adds decisions; MDP plus policy equals an MRP
- [[Policy Evaluation]] (enables) — Reducing to an MRP lets MRP methods evaluate a policy
- [[Mars Rover MDP]] (example of) — Running example of the lecture
- [[Reinforcement Learning]] (part of) — Formal setting for the lecture
- [[Reinforcement Learning]] (enables) — MDP provides the formal framework that RL algorithms optimize within
- [[Robot Control]] (related to) — Robotic control as an MDP is a key fundamentals lecture topic
- [[Markov Assumption]] (part of) — The Markov assumption is the foundational property that makes an MDP well-defined.
- [[Policy]] (enables) — An MDP defines the environment; a policy defines the agent's behavior within it.
- [[Trajectory]] (enables) — Executing a policy in an MDP produces trajectories.
- [[Discounted Return]] (enables) — The return is computed over rewards collected along a trajectory in an MDP.
- [[Contextual Markov Decision Process]] (related to) — Contextual MDPs add a context variable that modulates the reward function.
- [[Value Function]] (prerequisite for) — Value, Q, and advantage functions are defined over the states and actions of an MDP
- [[Reinforcement Learning]] (prerequisite for) — RL algorithms optimize policies within the MDP framework
- [[Model Predictive Control]] (related to) — MPC plans over the transition model P of an MDP
- [[Markov Process]] (composes) — An MDP builds on a Markov model of state transitions.
- [[Policy]] (part of) — A policy over actions is the additional ingredient that turns the model into a full MDP.
