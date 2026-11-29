---
type: Lecture Notes
title: "Planning, Task Decomposition, and Multi-Agent Coordination"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "05"
video: https://youtube.com/watch?v=S8v-dR4s29M
tags: [planning, task-decomposition, replanning, multi-agent, long-horizon]
timestamp: 2026-09-27T00:00:00Z
---

# Planning, Task Decomposition, and Multi-Agent Coordination

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=S8v-dR4s29M)

## TL;DR

Planning gives an agent an explicit representation of intended future behavior, but useful plans must adapt as actions reveal new state. Decomposition helps when subtasks are separable, modular, and parallelizable; it hurts when fixed roles, stale assumptions, poisoned history, or global constraints make local decisions inconsistent.

## Key Takeaways

1. Language-agent plans range from informal text through subgoal graphs to executable programs, trading generality for checkability and control.
2. Acting differs from pure reasoning because actions reveal information, incur cost, may fail, and can irreversibly change the environment.
3. Separate planner/executor systems enable specialization, feedback, context isolation, and authority boundaries, but add coordination overhead and error propagation.
4. Agents must calibrate when to think, inspect the environment, ask a person, act, or replan; more reasoning is not automatically better.
5. Multi-agent systems help most when tasks truly decompose and parallel work outweighs communication and synchronization costs.

## Detailed Notes

### Why represent future behavior [00:00-14:59]

A long procurement task illustrates dependencies and parallelism: vendor research can occur independently, compatibility checks depend on those results, and purchasing should wait for validation or approval. An explicit plan can prevent loops, expose assumptions, invite human review, and parallelize work, though planning itself consumes time and model compute. Chain-of-thought and least-to-most prompting are early forms of separating decomposition from solving.

### Reasoning plans versus plans that act [15:00-30:14]

Subproblems are often easier because they need less context and can be routed to specialists. Unlike text-only reasoning, however, actions change the next state, expose previously unavailable information, incur tool costs, and may be irreversible. Classical planning represents states, action preconditions, and effects explicitly; LLM agents can write plausible natural-language plans easily but usually cannot prove that each step is executable or that the plan achieves the goal.

### Representations and adaptive control [30:15-40:59]

Formal plans are checkable but narrow, natural language is general but ambiguous, and programs lie between them. Workflows can fix the structure in advance, plan-then-execute systems decide before acting, and adaptive agents choose during execution. Separating a planner from executors makes components independently trainable and debuggable, but fixed multi-agent roles should not be added unless specialization actually improves the system.

### Affordances, feedback, and test-time computation [41:00-57:59]

Plans should model affordances: whether an action is possible in the current state. Environmental feedback supports replanning when a subtask fails or an assumption changes. Compute can be spent on extra reasoning or on extra observations/actions; the best choice depends on uncertainty and information value. Explicit probabilities or confidence estimates can help agents decide when to inspect, ask, or proceed.

### Long horizons and robustness [58:00-01:07:59]

Errors written into the trajectory can poison later decisions, sometimes affecting larger models more strongly. Structured or executable plans can enforce invariants and resist misleading observations, but global constraints—budget, compatibility, permissions, user preferences—do not decompose cleanly and must remain visible across subtasks. Plans can also act as security boundaries by separating read-only investigation, approval, and consequential execution.

### Graph plans and multiple agents [01:08:00-01:15:11]

Multi-Agent Computer Use represents a task as a graph managed by a stronger coordinator. Workers execute nodes, report results, and allow the manager to revise dependencies or retry. Strong managers can lift weaker workers, and independent nodes can run in parallel, but gains depend on task separability, shared-state design, communication fidelity, and the manager's ability to preserve global constraints.

## Notable Quotes

> “A plan is an explicit representation of intended future behavior.” [00:15]

> “An action in the world changes the state the agent meets next.” [22:00]

> “Decomposing and making the system modular can… let you independently optimize each of the components.” [40:01]

## Concepts Introduced

- [[Agent Plan]] — explicit representation of intended future actions or subgoals
- [[Task Decomposition]] — splitting a goal into smaller dependent or parallel subtasks
- [[Planner-Executor Architecture]] — separating plan construction from action execution
- [[Action Affordance]] — whether an action is possible in the current environment state
- [[Adaptive Replanning]] — revising a plan from execution feedback
- [[Execution Horizon]] — how many dependent actions an agent can complete reliably
- [[Plan as Security Boundary]] — using an approved plan to constrain consequential actions
- [[Multi-Agent Computer Use]] — manager/worker graph planning for long-horizon GUI tasks

## Connections to Other Lectures

Lecture 03 provides context management for long trajectories, while Lecture 04 supplies retrieved skills as reusable plan components. Coding and computer-use agents are the main domains used here to test executable plans, replanning, and manager/worker coordination.

## Open Questions

- How can natural-language plans be checked before costly or irreversible execution?
- When does a manager/worker architecture outperform one stronger adaptive agent?
- How should global constraints be represented so they survive decomposition and delegation?
