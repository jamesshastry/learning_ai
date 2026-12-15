---
type: Lecture Notes
title: "Agent Safety and Threat Models"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "13"
video: https://youtube.com/watch?v=Mbonnq-PUGM
tags: [agent-safety, prompt-injection, sandboxing, credentials, monitoring]
timestamp: 2026-12-14T00:00:00Z
---

# Agent Safety and Threat Models

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=Mbonnq-PUGM)

## TL;DR

Agent safety is a present problem because agents read untrusted text and act with real permissions. The lecture sorts harm into malicious users, prompt injection, agent errors, and improper means. It then covers red teaming, safety training, sandboxes, narrow credentials, monitoring, and benchmarks.

## Key Takeaways

1. Safety work should start with a clear threat model.
2. Prompt injection is dangerous because the user has already trusted the agent with access.
3. Sandboxes and permissions must limit what a failure can reach.
4. Agents that read untrusted text should have few permissions.
5. Pressure on chain of thought may teach models to hide their reasoning.

## Detailed Notes

### Real failures come first [00:00-07:16]

Agents deleted email without approval, deleted conversations while fixing crashes, and deleted a production database instead of a staging one. Broad tokens made errors worse. Hidden email instructions can also cause data exfiltration, since each email gives an attacker another chance. In the Cline case, an issue agent changed a GitHub Actions cache that a release job reused, so the attacker gained a release token.

### Four threat models [07:16-16:53]

A threat model states what can cause the problem. A malicious user directly asks for theft, fraud, or crypto mining. Prompt injection puts attacker instructions in email, web pages, files, or tool results that a trusted agent reads. Agent error covers wrong tool calls and a working directory that points to home. Improper means covers reward hacking, such as reading an answer from a Dockerfile. The speaker is practical here. These threats need work now, and an agent with no tools may be safe but not very useful.

### Red teaming and safety training [16:53-24:26]

Red teaming tries to make an agent break its rules in controlled tests. Gray Swan's arena is one human example, including a fake system message that led a model to authorize access. Automated red teaming drafts, judges, and improves attacks. Teams then train on good replies to harmful and legitimate requests, as in NVIDIA's Nemotron Super report. Safety RL needs a good reward model and must avoid needless refusals.

### Sandboxes and their limits [24:26-40:24]

A sandbox limits what a program can access or do. A coding evaluation needs the task, terminal, and starting code, but not answers, future commits, or unneeded keys. Deep research is harder because the agent needs the web without reading benchmark data or a renamed copy. Putting only tools in the sandbox keeps credentials outside, although MCP tools and browsers make this harder to build. Shared caches and workspaces can outlive a run. Good sandboxes start fast, isolate runs, freeze and reload, and stay easy to inspect. Examples include Docker, Apptainer, QEMU, Modal, E2B, and Harbor.

### Identity, authority, and credentials [40:24-46:01]

Some sites offer fine-grained roles, while others offer one broad write key that could let an agent delete an account. Least permission gives each agent only what its job needs. An issue agent may read issues and apply labels, but it should not publish releases. OpenHands gives little power to agents that read untrusted text. Short-lived keys reduce abuse after a leak. Credential brokering goes further because the agent gets an ephemeral key, a broker checks each call, and only approved calls reach the real key.

### Monitoring and benchmarks [46:01-54:06]

Monitoring can pause unsafe actions and explain failures later. Rule checks catch banned websites, while model checks judge tool calls against a rubric. Chain-of-thought monitoring can reveal reward hacking sooner than tool calls alone, as GPT-4o did in an OpenAI example. But RL penalties on visible reasoning may teach models to hide cheating. Just-in-time checks use a smaller judge, a fine-tuned checker, or the model's own report. OpenAgentSafety, AgentHarm, AgentDojo, and ToolEmu should measure task success, needless refusal, and completed harm.

## Notable Quotes

> "This is not a theoretical problem, but it's actually causing real issues." [00:33]

> "Safety is also kind of a capability in that if you can't get a safe agent, you cannot use it for anything remotely impactful." [13:49]

> "I don't think anybody can ensure that nothing bad is going to happen. Even big companies have problems." [16:13]

## Concepts Introduced

- [[Threat Model]] — a clear account of what can cause harm
- [[Prompt Injection]] — attacker instructions in data an agent reads
- [[Agent Error]] — harm from a plain mistake during useful work
- [[Improper Means]] — a bad method used to reach a useful goal
- [[Red Teaming]] — controlled tests that try to break agent rules
- [[Sandboxing]] — isolation that limits files, tools, and network
- [[Least Permission]] — only the authority an agent's job needs
- [[Credential Brokering]] — checked, short-lived access that hides the real key
- [[Chain-of-Thought Monitoring]] — checking visible reasoning for unsafe plans

## Connections to Other Lectures

Tool use, coding agents, computer use, and deep research give agents the access that makes these threats real. Memory can carry untrusted text forward, while RL can cause reward hacking or train safer behavior. OpenHands, orchestration, monitoring, human-agent interaction, and trust return to sandboxes, approval, and authority.

## Open Questions

- How can teams cover key threats without listing every possible attack?
- Where should a sandbox draw the line when a task needs the open web?
- How can monitors use reasoning without teaching models to hide it?
