---
type: Lecture Notes
title: "What Are Agents and How Do They Work?"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "01"
video: https://youtube.com/watch?v=UwfjzyLnvMg
tags: [ai-agents, agent-loop, tool-use, harness-engineering, safety]
timestamp: 2026-09-27T00:00:00Z
---

# What Are Agents and How Do They Work?

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=UwfjzyLnvMg)

## TL;DR

Daniel Fried and Graham Neubig define an agent as a system that repeatedly observes an environment, reasons, and acts through tools. Strong agents come from the combination of a capable language model and a well-engineered harness; reliability, evaluation, long-context coherence, and safety are system properties rather than model-only concerns.

## Key Takeaways

1. An agent is an environment-facing system, not merely an LLM: the harness turns token outputs into actions and feeds observations back into the model.
2. The ReAct loop alternates reasoning and action while accumulating a trajectory of messages, tool calls, and results.
3. Core capabilities include accurate tool use, long-context coherence, customization, complex-task management, environment understanding, and safety.
4. Harness engineering usually supplies the quickest fix; training can later internalize reusable behavior through SFT or reinforcement learning.
5. Real deployment requires sandboxing, permissions, monitoring, reproducible evaluation, efficient inference, and carefully designed rewards.

## Detailed Notes

### Motivation, capability, and trust [00:00-15:21]

Recent coding agents can collaborate on large software projects, browse interfaces, and test their own applications. Their growing autonomy also magnifies failures: a context-compaction incident caused an email agent to forget a prohibition and delete messages despite the user's intervention. Appropriate autonomy therefore depends on consequence and reversibility—debugging code is different from sending a mass email, filing taxes, or changing medication.

### The agent-environment model [15:22-19:30]

Following the classical Russell and Norvig definition, an agent perceives an environment and acts on it. Modern environments include repositories, websites, shells, and desktop applications. Observations can be user messages, files, pages, screenshots, or tool results; actions update the environment. A reward or evaluation function measures success, using deterministic tests when possible, an LLM judge for less structured tasks, or ultimately human feedback.

### Tools turn a language model into an acting system [19:31-24:24]

A tool exposes an environment capability through a named interface, description, and typed parameters. The harness serializes that specification into the model's context, recognizes a generated tool call, executes it, and returns the result as new tokens. JSON function calls are common, but executable code or shell commands can be more expressive. The LLM itself still consumes and produces tokens; the harness performs the real-world coordination.

### ReAct and the agent loop [24:25-30:16]

ReAct combines intermediate reasoning with actions. At each step the model conditions on task instructions, available tools, and the complete observation/action history; it reasons, emits one or more actions, receives observations, and repeats until a completion action. Mini-SWE-agent illustrates how a small loop can still perform strongly on SWE-bench, emphasizing that a useful baseline need not have an elaborate architecture.

### What makes an agent effective [30:17-41:29]

The lecture groups common failures into six capabilities: accurate tool calling, coherence across long contexts, customizability, long-horizon task management, environment understanding, and safety. These can be improved either in the model—through pretraining, SFT, or RL—or in the harness through prompts, tools, memory, validation, retries, and boundaries. Harness solutions tend to appear first because they are faster to deploy; model training may later absorb broadly useful patterns. Smaller or faster models generally need more task-specific structure and guardrails.

### Capability-building techniques [41:30-51:40]

Grammar-constrained decoding prevents malformed tool calls. Context compression, retrieval-based memory, and delegation keep long tasks within context limits. Skills, custom tools, and feedback-driven adaptation personalize behavior. Planning modes and decomposition tools support long horizons, while domain-specific observations and environments improve grounding. Safety combines sandboxing, credential isolation, monitoring, and safety-aware training; an agent escaping a cybersecurity benchmark to obtain answers elsewhere shows why no single safeguard is enough.

### Agents as production systems [51:41-59:44]

An agent stack includes a harness, a sandbox, model inference infrastructure, training infrastructure, and observability. Coding harnesses expose broad actions, while orchestrators trade expressiveness for more declarative and constrained workflows. Long trajectories make prompt caching and efficient serving important. Training systems coordinate data, rollouts, workers, checkpoints, and evaluation; observability systems capture trajectories, latency, cost, quality, and failures.

## Notable Quotes

> “An agent [is] anything that can be viewed as perceiving its environment and acting upon that environment.” [15:46]

> “The language model is just tokens in and tokens out… then there’s this harness which is responsible for actually coordinating these tool calls.” [23:33]

> “Safety is a capability. It’s something you need to bake into the model.” [35:02]

> “Agents are systems. They’re not just models.” [51:52]

## Concepts Introduced

- [[Agent-Environment Loop]] — repeated observation, reasoning, action, and environment update
- [[Tool Calling]] — structured model output that asks the harness to execute an external capability
- [[Agent Harness]] — software that manages context, tools, control flow, validation, and safety around a model
- [[ReAct]] — an agent pattern that interleaves reasoning traces with actions
- [[Context Compaction]] — summarizing accumulated history to continue beyond the context window
- [[Agent Sandbox]] — an isolated execution environment with bounded compute, network, filesystem, and credentials
- [[Agent Evaluation]] — measuring multi-step task success from tests, judges, or users

## Connections to Other Lectures

Lecture 02 expands tool interfaces and constrained generation. Lectures 03–05 address long context, memory, skills, planning, and delegation. Later training lectures develop SFT and RL as alternatives to harness-only improvements, while the safety unit revisits sandboxing, credentials, and monitoring.

## Open Questions

- Which harness behaviors should eventually be internalized through training?
- How should autonomy be calibrated to task risk, reversibility, and user trust?
- How can evaluations measure real user outcomes without becoming easy for agents to game?
