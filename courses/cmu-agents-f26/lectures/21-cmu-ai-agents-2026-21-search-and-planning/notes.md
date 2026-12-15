---
type: Lecture Notes
title: "Tree Search, World Models, and Task Decomposition"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "21"
video: https://youtube.com/watch?v=ynZna2zE-Dk
tags: [tree-search, world-models, planning, decomposition, computer-use]
timestamp: 2026-12-14T00:00:00Z
---

# Tree Search, World Models, and Task Decomposition

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=ynZna2zE-Dk)

## TL;DR

Guest JY Koh explains why tree search worked well for chess and Go, but not yet for most language model agents. Real actions cost time, and many cannot be undone. Search helps most when the environment gives clear feedback. World models and decomposition can help, but errors and merging still limit them.

## Key Takeaways

1. Search keeps a frontier of partial solutions. Language has far more possible actions than board games.
2. Tree of Thoughts and Stream of Search help on Game of 24, but they may not fit open-ended work.
3. Environment feedback gives a strong signal, but real actions can change the world for good.
4. A world model can test one step first. Longer predicted paths often drift as errors add up.
5. Decomposition helps when subtasks run in parallel. It helps less when steps depend on each other.

## Detailed Notes

### Classical search and board games [00:00-11:27]

The lecture covers Dijkstra, A*, alpha-beta pruning, and Monte Carlo tree search. Depth-first search follows one branch far first. Breadth-first search checks one level before going deeper. AlphaGo Zero used search and self-play, then trained the policy on search results. Language is not usually zero-sum, and coding rollouts cost much more than chess games.

### Tree of Thoughts and Graph of Thoughts [11:27-20:03]

Tree of Thoughts asks a model to propose actions and score the states that follow. It keeps the top states and repeats, much like beam search. On Game of 24, results rose from about 9% with chain of thought to 74% with breadth five. The baseline was not trained for reasoning. Graph of Thoughts adds node merging, which helps tasks like sorting.

### Stream of Search [20:03-27:26]

Stream of Search writes states, actions, failed paths, and backtracking as text. The authors sampled 500,000 search traces and kept successful ones. They trained a 250 million parameter model, then used reinforcement learning to reward correct, shorter search. Failed attempts can teach backtracking. The method more than doubled performance over correct paths alone, but tests were small.

### Search in real environments [27:27-35:38]

DeepSeek Prover searches proof steps and uses Lean to check them. Related web work searches through environment states, with a reported 30% to 40% relative gain for the same model. Real search is still slow. Clicking back may hide an order the server already saved. Searching many flights can also affect dynamic pricing.

### World models before action [35:38-51:44]

A world model predicts the next state after an action, so the agent need not act first. WebDreamer uses one prompted model as policy and world model. It scores predicted pages and runs only the best action. One predicted step raised results from 26% to 37%, but more steps hurt. Code World Models predict Python state changes. Other work writes code to copy environment rules.

### Decomposition and parallel work [51:45-01:04:47]

Recursive language models treat the prompt as a Python variable. The model can inspect, filter, split, and recombine long inputs, and can call itself again. CMU work trains a shared policy with reinforcement learning to spawn subagents. Planner-executor systems build a dependency graph first. Parallel work still waits for the critical path, and merging results remains hard.

### Summary and questions [01:04:48-01:12:47]

The closing view is cautious. Language models have vocabularies of a few hundred thousand actions and unclear action values. Graph planners in the examples were prompted, while delegation used reinforcement learning. Most multi-agent training gives every subagent the same reward. Swarms may fit the future better, but current models often need clear tasks to cooperate.

## Notable Quotes

> “In agent environments, you cannot always backtrack.” [33:17]

> “If you have a world model, you don't actually have to execute actions in the real environment.” [38:27]

> “Search is not always useful if you have a simple task that is time sensitive.” [59:25]

## Concepts Introduced

- [[Frontier]] — partial solutions that search may expand next
- [[Monte Carlo Tree Search]] — sampled rollouts that estimate action value
- [[Expert Iteration]] — training a policy on decisions found by search
- [[Tree of Thoughts]] — model-proposed branches scored and pruned during search
- [[Stream of Search]] — search and backtracking written as text for training
- [[Environment-Grounded Search]] — search guided by real environment feedback
- [[World Model]] — a model that predicts the state after an action
- [[Recursive Language Model]] — a model that works on the prompt through code
- [[Dependency Graph]] — a plan showing which subtasks must wait for others

## Connections to Other Lectures

Lecture 20 sampled and reranked complete outputs. This lecture instead expands partial work. It builds on planning in Lecture 05, coding and computer use in Lectures 06 and 07, and orchestration in Lecture 15. Reinforcement learning in Lectures 09 and 11 can train search or delegation. Lecture 22 asks how we can trust the agent.

## Open Questions

- How can search score actions well when no clear verifier exists?
- How can world models stay accurate beyond one predicted step?
- How should training give credit to each subagent?
