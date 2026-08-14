---
type: Talk Notes
title: "Accelerated Computing for Agentic AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "05"
speaker: Jonathan Cohen
speaker_org: Nvidia
track: plenary
session_type: talk
video: https://youtube.com/watch?v=sq4Pcljyyj4
tags: [agentic-ai, accelerated-computing, agent-harness, nvidia, post-training, inference-infrastructure, open-weight-models]
timestamp: 2026-08-13T00:00:00Z
---

# Accelerated Computing for Agentic AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Jonathan Cohen (Nvidia)
**Video:** [YouTube](https://youtube.com/watch?v=sq4Pcljyyj4)

## TL;DR
Cohen argues that an agent is not a large language model but an LLM wrapped in
infrastructure — and that "infrastructure" is really just a new name for computer
science: data marshaling, type checking, rule-based policy enforcement, data
structures and algorithms. The value comes from fusing the probabilistic,
non-deterministic intelligence of an LLM with the deterministic, inspectable,
assertable properties of software. Modern agentic systems run on a heterogeneous
substrate (GPUs and CPUs, deep storage hierarchies, sandboxes and secure enclaves,
sub-agents with scoped data) and on a heterogeneous set of models (large, small,
fine-tuned, proprietary API-hosted). Nvidia's answer is the Nvidia Agent Toolkit:
open-weight models (Nemotron, BioNeMo, robotics/physical AI), accelerated CUDA-X
tools exposed agentically, deployment (NIM, Dynamo), tracing and routing, runtime
sandboxing, and reference blueprints — plus research on the *agent harness* itself,
where his group's NeMo object-oriented agents framework shows that harness design
alone can match a score at half the token cost.

## Key Takeaways
- The mental model has shifted from "a human chats with an LLM plus a database" to
  a complete autonomous system: many models (open-weight and proprietary), tools,
  infrastructure, memory, context management, sub-agent spawning, and security —
  possibly kicked off by something other than a human.
- An agent = LLM + infrastructure, and "another word for all of this stuff that we
  surround our large language model with that makes it into an agent is computer
  science."
- The design rationale is complementarity: LLMs are the only known method for many
  long-unsolved problems, but they are probabilistic and non-deterministic;
  software is deterministic, inspectable, and assertable. An agent combines both.
- The execution substrate is heterogeneous at both hardware and software levels:
  some agent-invoked software runs on accelerated (GPU) infrastructure, some on
  CPUs, with complex storage hierarchies, inter-agent scoped data passing, evolving
  communication patterns, sandboxes, and secure enclaves.
- Nvidia Agent Toolkit components named: deployment (Kubernetes through hosted
  infrastructure, computer-use agents), CUDA-X accelerated tools (CFD, differential
  equations, secondary analysis of DNA sequencing data) made agentic, NIM and Dynamo
  for deployment, Nemo Relay for trace capture, Switchyard for routing, Open Shell
  as a firewall controlling agent-to-world access, and open-source blueprints
  (an open coding agent, AI-Q research assistant).
- Open-weight model families: Nemotron (general purpose), robotics/physical AI
  models, and BioNeMo (predictive models for biology).
- Infrastructure should also capture the knowledge flowing in and out of the system
  so it can feed offline post-training — typically RL used to specialize a *small*
  model on one task until it matches a much larger general-purpose model.
- The agent harness matters independently of the model. NeMo object-oriented agents
  treats an agent as a Python object: an ellipsis notation tells the LLM to fill a
  block with code, so the agent writes, calls, and modifies its own methods, and
  persists learned plans as callable methods and state.
- Passing data by reference between Python objects, rather than compacting
  everything into strings in a large context, is a core efficiency lever: reported
  results include equal score at half the tokens and one of the strongest Cyber Gym
  scores, with significant lift attributable to the harness rather than the model.

## Detailed Notes

### 00:02 — From chat to autonomous systems
Cohen opens by tracing where agents came from. When the modern AI era was kicked
off by ChatGPT a few years ago, AI systems were conceived as a human talking to a
large language model, perhaps with the model having access to some database — but
fundamentally the paradigm was chat. That has evolved considerably. Today the unit
of design is a complete autonomous system built from many models (some open-weight,
some proprietary) with access to tools, infrastructure, memory systems, context
management, the ability to spawn sub-agents, and security infrastructure. A human
may start the interaction with a request, or in some cases not even a human. The
result is a complicated set of interlocking AI systems and LLMs performing some
autonomous task.

### 01:16 — "Another word for all of this stuff is computer science"
After a slide mix-up (he talks over the deck for a stretch), Cohen gives his core
definition. An agent isn't just a large language model; it's a large language model
surrounded by infrastructure — the software that lets the LLM actually do things:
marshaling data between an API, potentially type checking, rule-based enforcement
of policies. His punchline is that the collective name for all of that is simply
computer science. The reason this pairing is a good idea is complementarity: LLMs
are incredibly powerful and are the only method we know of for problems that
resisted solution for many decades, but they are probabilistic and
non-deterministic — precisely the opposite of software, which is mostly
deterministic, understandable, state-inspectable, and assertable. An agent takes
intelligence from the probabilistic machine-learned model and surrounds it with the
determinism and power of decades of accumulated software engineering practice.

### 03:10 — A heterogeneous hardware and software substrate
A typical agent has prompt management feeding the LLM plus infrastructure that lets
the LLM access tools and check permissions. All of it now runs on an increasingly
complicated hardware substrate: some agent-invoked software runs on accelerated
computing infrastructure like GPUs, some on CPUs, with very complicated storage
hierarchies, agents and sub-agents, scoped data passed between systems, and
increasingly complicated communication patterns — plus sandboxes and secure
enclaves. The platform is heterogeneous at both the hardware and the software
level. The same is true of models: large models, small models, models fine-tuned
and specialized for an area, and general-purpose proprietary models hosted
externally behind an API, all working together on one autonomous task.

### 04:32 — The Nvidia Agent Toolkit
Nvidia's version of this platform is the Nvidia Agent Toolkit. It spans deployment
(everything from Kubernetes to hosted infrastructure, plus computer-use agents) and
accelerated tools under CUDA-X — a collection covering, for example, computational
fluid dynamics, solving differential equations, and secondary analysis of DNA
sequences coming off sequencing instruments. These are classic computer-science
tasks for which Nvidia already has accelerated solutions, APIs and tools, and they
are now made agentic so an agent has access to a wide variety of accelerated tools.
On top sit open-weight models: the Nemotron family for general purpose, more
domain-specific models in robotics and physical AI, and BioNeMo for predictive
models in biology. Underneath is infrastructure to deploy and run all these models,
sandbox environments that ensure the AI isn't doing something unintended, and
efficient execution.

### 06:00 — Capturing knowledge for post-training
Cohen counts offline model improvement as part of the infrastructure. You typically
want to capture the knowledge flowing in and out of the system and use it to post
train a model to specialize in a task you care about, for example via reinforcement
learning. The characteristic use case is taking a small model and specializing it
until it is as good at that task as a much larger model is at general-purpose work.

### 06:41 — The agent harness: NeMo object-oriented agents
He turns to the interface between the agentic system and the LLM — what people call
the agent harness — and insists the harness really matters even though the LLM
encapsulates the intelligence. Recent work from his group is a harness called NeMo
object-oriented agents (available on GitHub via a QR code on the slide). The idea:
an agent is simply a Python object. You write the agent in Python, and a special
ellipsis notation tells the LLM to fill that block in with code, so the agent can
modify itself. It can call methods it has written and rewrite its own methods; it
can decide some information needs storing and include it as state in the Python
object; it can take a plan or a solution approach, encode it as a Python method,
and call it in the future. A second key idea is that instead of passing information
around as strings compacted into a very large context, everything can be passed by
reference because they are all Python objects.

### 08:00 — Results and the rest of the stack
Cohen points to a tech report for full results: significant lift over a bare LLM
and even over other agent harnesses, purely from integrating these ideas. Concrete
examples given are achieving the same score using half the tokens, and a Cyber Gym
score that is among the strongest — with the harness contributing significant lift.
He closes by enumerating the rest of the toolkit: models; deployment technology
such as NIM and Dynamo; infrastructure tools for capturing traces (Nemo Relay) and
routing algorithms (Switchyard); blueprints, which are open-source reference
implementations showing how to assemble the pieces for specific tasks, such as an
open coding agent or AI-Q, a research assistant agent; and runtime technology like
Open Shell, essentially a firewall controlling access between the agent and the
outside world. Much of this is being deployed and adopted by Nvidia's partners.

## Notable Quotes
- "An agent isn't just a large language model. It's a large language model that's surrounded by what I'm going to call infrastructure."
- "Another word for all of this stuff that we surround our large language model with that makes it into an agent is computer science."
- "They're probabilistic and they're non-deterministic. It's precisely the opposite of software, for the most part."
- "Rather than passing around all this information as strings compacted into some very large context, you can just pass things by reference because they're all Python objects."

## Concepts Introduced
- [[Agent as LLM Plus Computer Science]] — the framing that an agent fuses a probabilistic LLM with deterministic, inspectable software.
- [[Agent Harness]] — the software interface between an agentic system and the LLM, which contributes significant task lift independent of the model.
- [[NeMo Object-Oriented Agents]] — Nvidia harness in which an agent is a Python object that writes, calls, and modifies its own methods and passes data by reference.
- [[Nvidia Agent Toolkit]] — Nvidia's agentic platform spanning open-weight models, accelerated CUDA-X tools, deployment, tracing/routing, sandboxing, and blueprints.
- [[Heterogeneous Agent Substrate]] — the mixed GPU/CPU, multi-tier-storage, sandboxed, multi-model execution environment on which agentic systems now run.
- [[Post-Training Specialization]] — capturing agent traffic and using RL post-training to make a small model as good on one task as a much larger general model.
- [[Accelerated Agentic Tools]] — GPU-accelerated CUDA-X domain solvers (CFD, differential equations, DNA secondary analysis) exposed as callable agent tools.
