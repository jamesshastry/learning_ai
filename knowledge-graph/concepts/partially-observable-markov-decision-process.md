---
aliases: ["POMDP", "fog of war", "incomplete information", "partial observability", "partially observable MDP", "partially observable Markov decision process"]
tags: [agents, challenges, decision-making, pomdp, partial-observability, robot-learning, formalism, theory, RL, POMDP]
type: concept
first_seen: cs294-agentic-f25/10
sources:
  - course: cs294-agentic-f25
    lecture: "10"
    timestamps: ["07:47"]
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: cs4756
    lecture: "19"
    timestamps: []
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# Partially Observable Markov Decision Process

A sequential decision-making formalism defined by the tuple M = <S, Omega, A, P, O, R>: state space S, observation space Omega, action space A, transition probability P(s'|s,a), observation probability O(o|s), and reward function R(s,a,s'). Unlike a fully observed MDP, the agent never sees the true state directly and instead receives an observation o_t generated from the hidden state through O. Robot learning with raw sensors is naturally a POMDP because sensors provide only partial information.

## Key Points from Sources

- **cs294-agentic-f25 Lecture 10**
- **cs4756 Lecture 03**
- **cs4756 Lecture 19**
- **cs4756 Lecture 25**

## Related Concepts

- [[AlphaStar]] (challenge for) — StarCraft's fog of war was a key partial observability challenge
- [[Markov Decision Process]] (related to) — A POMDP is a generalization of an MDP where the state is not fully observable.
- [[Markov Assumption]] (related to) — The POMDP state satisfies the Markov assumption; the observation does not.
- [[Contextual Markov Decision Process]] (contrasts with) — In a Contextual MDP the context c_t is observed; in a POMDP the full state is hidden.
- [[History-Dependent Policy]] (prerequisite for) — Partial observability is what makes the optimal policy depend on history
- [[End-to-End Visuomotor Policy]] (related to) — Visuomotor policies act under partial observability, i.e., in a POMDP
- [[Transformer Policy]] (addressed by)
- [[Recurrent Neural Network]] (addressed by)
