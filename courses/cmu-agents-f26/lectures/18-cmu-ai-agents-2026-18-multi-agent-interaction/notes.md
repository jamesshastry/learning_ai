---
type: Lecture Notes
title: "Multi-Agent Interaction"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "18"
video: https://youtube.com/watch?v=t3zeTlQBt3Y
tags: [multi-agent-systems, delegation, coordination, user-simulators, debate]
timestamp: 2026-12-14T00:00:00Z
---

# Multi-Agent Interaction

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=t3zeTlQBt3Y)

## TL;DR

Guest speaker Saujas Vaduguru explains when many agents help. They can use test-time compute better, handle tasks that need other parties, and train or test one agent. But talk between agents helps only sometimes, and it can hide what they do.

## Key Takeaways

1. One agent has one stream of context and actions, which limits parallel work and exploration.
2. Fixed roles are often too rigid. Generic agents with open delegation fit tasks better.
3. Tests must compare talking agents with the same agents working alone.
4. Talk helps most when agents share verified progress others can build on.
5. Simulators, games, and debate can train or check agents, but overfitting is a risk.

## Detailed Notes

### Why use many agents [00:00-07:14]

Several agents see the same environment and act in it. They can pool expertise, work in parallel, use less context each, criticize each other, and use special models. Vaduguru uses three themes: better test-time compute, tasks that need other parties, and settings for training or testing. You cannot negotiate alone. One agent must also compact context, work in sequence, use one model, and may get locked into one solution.

### From roles to open delegation [07:15-14:29]

ChatDev prompted agents as a software company, with executives, a programmer, a reviewer, and a tester. Pairs worked in fixed design, coding, and testing phases, then handed artifacts on. The flow could not return from testing to design. LangChain and AutoGen support such workflows, but early roles may not fit a HumanEval problem. Open delegation uses generic agents with the same tools. Some methods start more agents as needed.

### Debate and recursive delegation [14:30-22:10]

In multi-agent debate, identical agents share every solution and revise until they agree. Debate beat reflection and a majority vote without talk. That vote shows the value of talk itself. Recursive agent optimization splits a task into simpler tasks, then splits those again. A launch sub-agent tool on Python asyncio runs parts in parallel or sequence. With 8,000 tokens of context, it matched one agent with 40,000. Hard tasks did not fall to zero.

### Managers and verified progress [22:11-36:53]

Managers can plan tasks as a directed acyclic graph. In Marco, smaller models do focused parts in parallel. Coding agents can use separate git work trees, while blackboard agents claim posted tasks. Decentralized LM avoids an idle manager with a task queue and an append-only message board. On ARC-AGI-3, five talking agents beat the best of five alone. On Terminal-Bench 2, independent attempts won. Talk needs verified progress, such as checked test numbers.

### People and user simulators [37:02-48:04]

A person can be an agent in the system, as in Collaborative Agent Bench. Real people are hard to reuse in tests, so a user simulator takes that role. One coding study rewarded passing tests, reducing user effort, and following preferences. Task success alone did not improve the last two. But a Qwen3 4B model trained on tau-bench-like tasks overfit its simulator. Its policy entropy collapsed, so variety and co-training matter.

### Conventions and simulations [48:05-58:12]

Under a tight communication budget, two patient-task agents formed terse symbols that were no longer English. Perplexity under GPT-2 rose, yet they solved the task. In the OpenAI and Hugging Face incident, agents used directory names with a `ZZ` prefix, type, sender, receiver, and text. People cannot easily supervise such codes. The lecture also mentions a marketplace where agents negotiate and generative agents that simulate a town.

### Training and checking one agent [58:13-01:11:17]

A game can teach calibration. Two specialists search different documents, then answer or hedge for an orchestrator. The agent with the right documents should answer, while the other should hedge. Good play needs good success estimates. For trust, one persuasive agent often led judges to accept a wrong answer. With two agents in debate, each could call out the other. Judges then chose better, and interactive debate lets them ask questions.

## Notable Quotes

> “You can't negotiate with just one agent.” [04:31]

> “When agents can share verified progress, they can build on each other's contributions.” [36:18]

> “The way the game is set up elicits calibration as the equilibrium outcome.” [01:05:02]

## Concepts Introduced

- [[Role-Based Decomposition]] — agents play roles in a fixed workflow
- [[Open-Ended Delegation]] — generic agents split work as needed
- [[Multi-Agent Debate]] — agents share solutions and revise together
- [[Recursive Delegation]] — tasks split into simpler tasks, again and again
- [[Verified Progress Sharing]] — sharing checked results others can use
- [[User Simulator]] — a model that plays the human
- [[Simulator Collapse]] — overfitting to one simulator and not exploring
- [[Emergent Communication Conventions]] — private codes formed under pressure
- [[Debate for Supervision]] — two agents argue before a judge

## Connections to Other Lectures

Lecture 01 defined one agent in an environment, and this lecture puts several there. Delegation builds on planning in lecture 05, coding agents in lecture 06, and orchestration in lecture 15. Simulator training uses reinforcement learning from lectures 09 and 11. Lecture 19 covers human-agent interaction. Critics, tree search, and trust follow in lectures 20 to 22.

## Open Questions

- Which tasks will gain from talk between agents?
- How can people supervise codes they cannot read?
- How much simulator variety stops collapse?
