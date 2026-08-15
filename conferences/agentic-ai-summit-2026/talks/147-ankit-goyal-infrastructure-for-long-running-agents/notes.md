---
type: Talk Notes
title: "Infrastructure for Long Running Agents"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "147"
speaker: Ankit Goyal
speaker_org: LinkedIn
session_type: talk
video: https://youtube.com/watch?v=FJUrsZn1BSI
tags: [agent-infrastructure, ml-platform, gpu-scheduling, sandboxing, harness-as-code, checkpointing, autonomous-research, linkedin]
timestamp: 2026-08-13T00:00:00Z
---

# Infrastructure for Long Running Agents

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Ankit Goyal (LinkedIn)
**Video:** [YouTube](https://youtube.com/watch?v=FJUrsZn1BSI)

## TL;DR
Goyal, a principal staff engineer on LinkedIn's AI platforms team, gives a short tour of the agentic platform LinkedIn runs in production and the infrastructure shifts it forced. Three agents deliver business value today: a model migration agent porting 400+ production TensorFlow models to PyTorch at parity or better, a performance optimization agent that finds low-utilization cluster jobs and opens pull requests, and an autonomous research agent that runs architectural sweeps and hyperparameter tuning against an engineer-defined objective. All three share a hypothesis → code → GPU run → evaluate loop that can run autonomously for hours or days. Supporting that changed three things: UX shifted from rich pipeline abstractions toward authoring agentic workflows and guardrails, compute had to absorb hundreds of jobs launched in bursts rather than a few long-running ones, and agent-generated code had to be treated as untrusted. The platform's answers are harness-as-code (stages, scorers, and evaluators defined in code rather than natural-language prompts, to prevent reward hacking and divergence), robust checkpoint/restore for unattended recovery, a custom control plane with a warm pool of GPU pods for low-latency launch, and a locked-down execution environment with no egress, no credentials, read-only data, and proxied communication under the agent's own identity. Experiments in the cluster have doubled in six months.

## Key Takeaways
- LinkedIn runs 400+ production models written in TensorFlow; an agentic workflow migrates them to PyTorch, with the hard constraint that generated models must match or beat production models that engineers hand-tuned over months or years.
- A performance optimization agent scans the cluster for low-utilization jobs, profiles and benchmarks them against a knowledge base the team built over years, optimizes them, and files pull requests for the owning teams to review.
- An autonomous research agent takes an engineer-defined objective and runs architectural sweeps and hyperparameter tuning on its own.
- All agents share one lifecycle — engineer states an objective, agent forms a hypothesis, generates code, runs on GPUs, evaluates the outcome — looping for hours or days without human intervention.
- Three infrastructure shifts: UX (LLMs now write the pipeline code, so users focus on workflows and guardrails), compute (agents launch hundreds of jobs in bursts, not a handful of long jobs), and trust (human code is trusted by default, agent code is not).
- Natural-language prompts degrade over long runs, so LinkedIn uses a harness-as-code approach: every stage is defined in code with its own responsibilities, and critically the scorers and evaluators are also code, so agents can't reward hack or drift off the path.
- Agent jobs are ordinary platform tasks written like any PyTorch or TensorFlow job, but run in a highly restricted environment — no egress, no credential access, all communication through proxies using the agent's own identity, unprivileged mode, read-only data.
- Robust checkpointing and restore lets long-running agents recover from failures autonomously with no human involved.
- The existing control plane's layers of abstraction became a bottleneck under agent-scale job launch, so the team built a custom control plane maintaining a warm pool of GPU pods for low-latency launch.
- Cluster experiment volume grew 100% in six months; ongoing investments are stronger evaluations, SLMs for specialized tasks, and GPU sharing to raise utilization as GPUs outgrow individual tasks.

## Detailed Notes

### 00:02 — Production agents at LinkedIn
Goyal introduces himself as a principal staff engineer on LinkedIn's AI platforms team and frames the talk as an overview of their agentic platform plus the trends they see as agentic experimentation scales. He starts with three agents already delivering business value. Model generation: LinkedIn runs over 400 models in production written in TensorFlow, and an agentic workflow migrates them to PyTorch — the hard part being that the generated models must perform on par with or better than deployed models that engineers hand-tuned over months or years. Performance optimization: an agent runs in the cluster looking for low-utilization jobs, profiles and benchmarks them, draws on a knowledge base the team accumulated over years, optimizes them, and opens pull requests for the relevant teams. Autonomous research: built on top of the previous two, engineers define an objective and the agent autonomously runs architectural sweeps or hyperparameter tuning against it.

### 01:28 — The shared agent lifecycle
All three agents share a fundamental lifecycle. An engineer writes a hypothesis or objective; the agent forms a hypothesis, generates code, runs it on GPUs, and evaluates the outcome. This loop runs continuously and autonomously for hours or even days without human intervention — which is the property that drives all of the infrastructure requirements that follow.

### 01:54 — Three shifts: UX, compute, trust
Introducing agents into the infrastructure changed how it must be architected. First, UX: the platform traditionally focused on rich abstractions so engineers could easily write ML pipelines, training loops, and data access. Those still matter, but that code is now generated by LLMs, so users' attention has shifted toward composing agentic workflows and defining guardrails that keep agents from deviating from the original task. Second, compute: engineers used to launch a limited number of long-running jobs where a couple of minutes of launch delay amortized away over the training run, whereas agents can launch hundreds of jobs in a short window, ranging from minutes to hours to days each. Third, trust: code written by humans is inherently trusted, but agent-generated code must run in a heavily constrained environment.

### 03:08 — Agents as ordinary tasks in a locked-down sandbox
In LinkedIn's infrastructure an agent is just another task — users write agents the way they'd write any PyTorch or TensorFlow job. The difference is that agent code is untrusted, so it runs in a highly restricted environment: no egress, no access to credentials, and all communication routed through proxies using the agent's own identity.

### 03:30 — Harness-as-code instead of natural-language prompts
Natural language prompts don't hold up when agents run for long periods, so the team follows a harness-as-code approach. Each stage is defined in code with its own responsibilities, and — more importantly, Goyal stresses — the scorers and evaluators are also defined in code, so agents can't reward hack or diverge from the intended path. Around this sits an ecosystem of tasks, memory management governing how agents share learnings with other agents of the same or different type, and notifications for human-in-the-loop interactions. Because these agents run for long periods, robust checkpointing and restore lets them recover from failures autonomously without human intervention.

### 04:22 — Custom control plane and restricted warm pool
Agent-scale job launch created a bottleneck in the control plane, which had been designed with a lot of abstraction — and those abstraction layers add up once agents start launching many jobs. The team built a customized control plane that maintains a warm pool of GPU pods to provide very low latency job launch. Because agents run on this pool, it is itself highly restricted: no egress, read-only access to data, and running in a highly unprivileged mode.

### 04:59 — Impact and what's next
The impact is clear in the numbers: experiments in the cluster have grown 100% over the last six months. The team continues investing in evaluations so experiments translate into real production value, in SLMs for specialized tasks, and in GPU sharing techniques to raise utilization as GPUs get bigger while not every task is big enough to use one fully. Goyal closes on the framing that the goal of agents is to take more shots at the goal — more shots means more model improvements, which means a better member experience and more business value.

## Notable Quotes
- "This loop can run over hours or even days continuously autonomously without human intervention."
- "We inherently trust the code written by humans or engineers. However, agent-generated code needs to run in a very constrained environment."
- "The scorer and evaluators are also defined in code, so that agents don't do reward hacking or they don't diverge from the path."
- "The number of experiments in our cluster has grown by 100% over the last 6 months."
- "The goal with agents for us is to take more shots at the goal."

## Concepts Introduced
- [[Harness-as-Code]] — Defining every agent stage, scorer, and evaluator in code rather than natural-language prompts so long-running agents can't reward hack or drift.
- [[Agent Lifecycle Loop]] — Objective → hypothesis → code generation → GPU run → evaluation, cycling autonomously for hours or days.
- [[Untrusted Agent Execution Environment]] — A no-egress, no-credential, unprivileged, proxy-mediated sandbox for running agent-generated code.
- [[Warm GPU Pod Pool]] — A pre-provisioned, restricted pool of GPU pods behind a custom control plane that gives agents low-latency job launch.
- [[Agent Checkpointing and Restore]] — Persisting agent state so long-running agents recover from failure without human intervention.
- [[Autonomous Research Agent]] — An agent that takes an engineer-defined objective and runs architectural sweeps and hyperparameter tuning on its own.
- [[Cross-Agent Memory Sharing]] — Memory management letting agents share learnings with other agents of the same or different type.
