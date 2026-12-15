---
type: Lecture Notes
title: "Lessons from Building OpenHands"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "14"
video: https://youtube.com/watch?v=VAzZkT68h2Q
tags: [openhands, coding-agents, agent-harness, automations, single-agent]
timestamp: 2026-12-14T00:00:00Z
---

# Lessons from Building OpenHands

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=VAzZkT68h2Q)

## TL;DR

Guest speaker Graham Neubig explains what he learned from building OpenHands, an open-source coding agent. He favors one flexible agent with skills and MCP over fixed multi-agent workflows. Many agents still help for parallel work, review, and cost. Repeated automations also create data that can improve the system.

## Key Takeaways

1. Good defaults help users start fast, but users must be able to replace each part.
2. Skills and MCP tools pull in the right context only when an agent needs it.
3. Multi-agent systems help with parallel work and review, but context and integration stay hard.
4. Where an agent runs and how people talk to it matter as much as the model.
5. Repeated automations give feedback data, so improving them becomes a machine learning problem.

## Detailed Notes

### What OpenHands does [00:00-05:42]

A person can type a task in a chat window and stay in the loop. A team can also set up automations, such as code review, issue triage, and Slack monitoring. OpenHands does not tie users to one model family. Users can switch models and add MCP servers, skills, plugins, and apps.

### A short history [05:42-13:37]

SWE-bench came out in 2023, and early scores were about 5%. Devin appeared in March 2024, but it was not open source. A call to reproduce it drew 10,000 GitHub stars for a readme-only repository. OpenDevin, later OpenHands, followed within days. Agents still worked poorly until about November 2024. Claude Sonnet 3.5 worked fairly well, and 3.7 much better. In 2026, the focus moved to deployment, interfaces, and parallel tasks.

### The software agent SDK [13:41-30:10]

Version two replaced a harness that was hard to extend. Its replaceable defaults cover models, tools, state, and workspaces. About ten lines of Python can set up an agent with terminal and file editing tools. A conversation saves actions and observations, and an ID lets users restore it. Condensation, now often called compaction, turns older events into a summary while it keeps the first instructions and recent work. The SDK also offers sandboxes, confirmation rules, a security analyzer, secrets, routing, and observability. Its main users are large companies that want agents on their own clouds.

### One agent or many [30:10-43:38]

Early systems used fixed roles, such as manager, reproducer, editor, and verifier. Neubig argued in late 2024 that better instruction following lets one prompt describe those steps instead. Skills, which OpenHands first called microagents, load special prompts only when a task needs them. Many agents still help in three cases. They can run ten pull requests in parallel, review work without the author's context, and use cheaper models for some parts. Conflicts, missing context, and integration work make these gains far from automatic.

### Where agents run and how people use them [43:40-50:49]

People like local computers for bug fixes, despite early worry about prompt injection. The cloud fits background work. Interfaces include IDEs, agent apps, CLIs, Slack, and GitHub. In one study, agent users took about half the time and finished about twice as many tasks as GitHub Copilot users. They also felt bored while waiting, and checking output was hard.

### Automations that learn, and questions [50:49-01:09:17]

An automation starts from a trigger, gathers context, runs in an isolated workspace, and makes an artifact for a person or policy to check. The triage bot asks for missing details or writes acceptance criteria. Skill Refiner clusters successful and failed traces from past reviews, proposes instruction edits, and checks evidence before it merges an edit. Mining workflows from traces or training a model could go further, but both need strong evaluation. Questions covered moving context and subagent cost. Neubig noted that subagents cost more in one paper, but finished more often.

## Notable Quotes

> “The additional flexibility that you get from a single agent system kind of outweighs the advantage that you get from having a very fixed workflow.” [32:27]

> “Now we have the opportunity to do the same process over and over and over again, which essentially makes this a machine learning problem.” [56:04]

## Concepts Introduced

- [[Agent Harness]] — the code around a model that provides tools, state, and a workspace
- [[Context Condensation]] — turning older events into a summary while keeping recent work
- [[Confirmation Policy]] — rules for what an agent may run on its own
- [[Single-Agent System]] — one flexible agent that follows steps in a prompt
- [[Agent Skills]] — special prompts that load only when a task needs them
- [[Multi-Agent System]] — several agents that split work, review it, or control cost
- [[Software Development Automations]] — repeated agent jobs that start from a trigger
- [[Skill Refiner]] — a method that turns review feedback into checked instruction edits

## Connections to Other Lectures

Condensation builds on lecture 03 on long context, and skills build on lecture 04. The coding agents in lecture 06 and safety rules in lecture 13 appear here as real product choices. Lecture 15 next covers orchestration and monitoring, including how to follow many agents.

## Open Questions

- How can a person follow the reasoning traces when several agents work at once?
- When do subagents save token cost, and when do they cost more?
- How should teams evaluate vague tasks like issue triage and code review?
