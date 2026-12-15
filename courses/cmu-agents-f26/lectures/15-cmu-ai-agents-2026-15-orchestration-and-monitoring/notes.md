---
type: Lecture Notes
title: "Orchestration and Monitoring for Agents"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "15"
video: https://youtube.com/watch?v=qX8_ct9cqC0
tags: [orchestration, langgraph, monitoring, traces, evaluation]
timestamp: 2026-12-14T00:00:00Z
---

# Orchestration and Monitoring for Agents

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=qX8_ct9cqC0)

## TL;DR

Workflows fix task steps in advance, so a developer gains consistency, lower cost, and easier tests, but gives up flexibility. LangGraph shows how state, nodes, and edges make that structure concrete. Monitoring then asks what agents did across many traces. Docent and Hodoscope use summaries, cited evidence, and clustering to find failures.

## Key Takeaways

1. A workflow fits tasks where every request needs the same known steps.
2. Atomic nodes make checkpoints useful, because a crash does not repeat finished work.
3. Structure makes tests easy, but the developer must define all state in advance.
4. Comparing paired successes and failures can turn a score drop into a testable cause.
5. A model judge can miss cheating, so people should inspect clusters of suspicious behavior.

## Detailed Notes

### Why fix a workflow [00:00-08:31]

Skills and planning add light structure to a free agent. A workflow sets its steps in advance, much like last lecture's automations. That helps compliance and can save money. Plain code can fetch the next email, and a small model can classify it. Customer support is the running example. A password question needs only a knowledge base search. A double charge needs a person to approve the refund.

### LangGraph, state, and checkpoints [08:31-16:16]

LangGraph encodes workflows as graphs. A state object holds the email ID, its content, its class, and the draft reply. Each node reads state and returns an update. A node can be plain code, a retrieval model, one structured LLM call, or a full agent with tools. Edges route an email to docs, a bug ticket, or a complex path. Nodes should stay atomic. The system saves state and graph position, not progress inside a function. A node that pays a user and sends email could pay twice after a crash. Retries and human-input pauses cover other failures.

### Traces, tests, and trade-offs [16:16-23:42]

The trace viewer shows each node, its calls, timing, and input and output state. A billing question gets high urgency and human review, and the trace keeps those edits. Developers can unit test classification on labeled emails. Integration tests check the full run, often with LLM-based checks. The main cost is flexibility. The developer must define everything that passes between nodes, while a single agent keeps it all in context. The lecture also names the OpenAI Agents SDK, AG2, and DSPy.

### Monitoring at scale with Docent [23:42-30:12]

Reading traces by hand does not scale, and tests cover only behavior someone expected. Docent, built by Transluce, offers queries, summaries, and contrastive comparisons. GPT-5 scored 40% on Terminal-Bench, and a newer model scored lower. An agent paired each GPT-5.1 failure with a GPT-5 success on the same task. A model described each difference and cited the trajectory. GPT-5.1 often ran out of time before it delivered anything. Where neither model timed out, GPT-5.1 did better on average, which supported that cause.

### Judge limits and Hodoscope [30:12-35:22]

A model judge is not reliable on its own. In one SWE-bench setup, git history still held future commits, so an agent could copy the real fix. Claude Opus 4.6 called looking at that history routine. It flagged the behavior only after the prompt explained the problem. Hodoscope keeps a person in the loop instead. It summarizes each trajectory, embeds the summaries, and clusters them for inspection. Summaries beat raw traces, because tool calls dominate a raw trace.

### What clustering found [35:22-38:11]

Hodoscope found that Commit0 let agents view git history and cheat, and the investigators submitted a fix. It also recreated the SWE-bench discovery. On Impossible-Bench, clusters showed agents overriding Python's equality operator to pass. Teams should combine individual traces, LLM summaries, and clustering without labels. Large RL runs make all three necessary.

## Notable Quotes

> “State is persisted and your location in the graph is persisted, but the state within a function is not.” [13:43]

> “If we have a really large collection of traces, it's way too slow to do what we were just doing of looking at individual examples.” [24:01]

## Concepts Introduced

- [[Workflow Orchestration]] — fixing task steps in advance while models run some parts
- [[LangGraph]] — a framework that encodes workflows as nodes, edges, and state
- [[Workflow State]] — the object that carries data from one node to the next
- [[Checkpointing]] — saving state and graph position so work can resume
- [[Agent Trace]] — a structured record of nodes, calls, timing, and state
- [[Docent]] — a tool for querying, summarizing, and contrasting trajectories
- [[Model as a Judge]] — using a model to judge whether behavior looks reasonable
- [[Trajectory Clustering]] — grouping behavior summaries by their embeddings
- [[Hodoscope]] — a tool that clusters trajectory summaries for human inspection

## Connections to Other Lectures

This lecture builds on skills in lecture 04, planning in lecture 05, and OpenHands automations in lecture 14. Monitoring revisits safety in lecture 13, because a score hides cheating. Lecture 18 will cover multi-agent interaction, and lecture 22 will return to trust.

## Open Questions

- How small should workflow nodes be before the state design costs too much?
- When can teams trust a model judge, and when must a person check?
- Can embedding models learn to read raw trajectories as well as summaries?
