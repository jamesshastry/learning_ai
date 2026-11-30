---
aliases: ["Contextual MDP", "CMDP", "constrained MDP", "Constrained Markov Decision Process"]
tags: [contextual-mdp, multi-task, context, multi-task-learning, mdp, formalism, reinforcement-learning, constrained-optimization, agent-planning]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: cs4756
    lecture: "23"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "105"
    timestamps: ["02:39"]
---
# Contextual Markov Decision Process

An MDP augmented with an observable context variable c_t in C that modulates the reward function. Defined by M = <S, C, A, P, R> where r_t ~ R(s_t, a_t, s_{t+1}, c_t). The dynamics P are context-independent; only the reward depends on context. Enables multi-task learning where different contexts specify different objectives.

## Key Points from Sources

- **cs4756 Lecture 03**
- **cs4756 Lecture 23**
- **agentic-ai-summit-2026 Lecture 105**

## Related Concepts

- [[Markov Decision Process]] (related to) — A Contextual MDP extends the standard MDP with an observable context.
- [[Goal-Conditioned Reinforcement Learning]] (enables) — Goal-conditioned MDPs are a special case where the context is a goal g_t in C subset S.
- [[Partially Observable Markov Decision Process]] (contrasts with) — The context in a Contextual MDP is observed by the agent, unlike the hidden state in a POMDP.
- [[Markov Decision Process]] (broader)
- [[Task-Conditioned Policy Learning]] (used by)
- [[Budget-Aware Adaptive Execution]] (enables) — provides the learning framework for budget-respecting policies
