---
type: Talk Notes
title: "RELAI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "50"
speaker: Soheil Feizi
speaker_org: RELAI / University of Maryland
track: plenary
session_type: startup-spotlight
video: https://youtube.com/watch?v=bCKYMspL-pc
tags: [continual-learning, agent-optimization, regression-testing, root-cause-analysis, terminal-bench, agent-harness, simulation-environments]
timestamp: 2026-08-13T00:00:00Z
---

# RELAI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Soheil Feizi (RELAI / University of Maryland)
**Video:** [YouTube](https://youtube.com/watch?v=bCKYMspL-pc)

## TL;DR
Soheil Feizi pitches RELAI's Verifiable Continual Learning (VCL) engine, which
attacks the fact that improving a deployed agent today is "vibe-based" — a human
spots a failure, asks a coding agent to patch the target agent, and nobody knows
whether the change helped or silently broke other cases. VCL turns every signal
from agent behavior (a described scenario, or a real production log plus
feedback) into a replayable learning environment with simulated personas, mocked
tools, and evaluators, so every failure becomes a test. It then runs holistic
root cause analysis to find the smallest durable change and hands that to a
lifelong agent optimizer with in-loop regression control, emitting a pull request
that explains what changed in the harness and memory and why. On a two-phase
continual-learning variant of Terminal Bench, RELAI compounds improvements across
phases where Meta Harness and GEPA either plateau or exhibit negative transfer.

## Key Takeaways
- Continual learning for agents can happen at three layers — the model layer, the
  harness layer, and the memory layer — and the goal is improvement from
  experience *without regression*.
- Current practice is manual inspection plus asking a coding agent to edit the
  target agent: it is vibe-based, unverified, and risks hidden regressions on
  samples nobody re-checked.
- Prompt/harness optimizers are an alternative but only apply when you have a
  benchmark, not real agent logs, and they are prone to shortcut learning and
  overfitting.
- RELAI's pipeline has three stages: (1) convert every behavioral signal into a
  replayable learning environment, making everything testable; (2) holistic root
  cause analysis to find the smallest durable change; (3) a lifelong agent
  optimizer with in-loop regression control.
- The workflow is a few commands: initialize RELAI in the agent repo (one-time
  scan that builds a learning harness), `relai learning environment create` to
  build an environment with personas, mocked tools, verifiers and evaluators, and
  `relai optimize` to improve the agent under a rollout budget.
- Optimization output is a pull request showing both the changes and the reasons
  for them across the agent harness, agent memory, and other components.
- Environments can be created two ways: from a described scenario (e.g. an
  adversarial user pursuing an unauthorized refund over a multi-turn customer
  support conversation) or from an existing failing log plus feedback.
- Evaluation used a continual-learning version of Terminal Bench with two phases —
  12 hard tasks in phase one, 10 hard tasks in phase two — specifically to test
  whether optimizers *compound* when re-optimizing an already-optimized agent.
- Meta Harness and GEPA improved slightly over baseline but either stopped
  improving or showed negative transfer from phase one to phase two; RELAI showed
  significant improvement over both the baseline and those methods.

## Detailed Notes

### 00:03 — Speaker and framing
Soheil Feizi introduces himself as founder and chief scientist at RELAI and an
associate professor of computer science at the University of Maryland. The talk's
subject is verifiable continual learning for AI agents. Agents in the world
interact with diverse users, tools, and data, and the objective of continual
learning is to continuously improve the agent from that experience without
introducing regressions — a process that can operate on the model layer, the
harness layer, or the memory layer.

### 00:38 — Why today's improvement loop fails
Current approaches are described as heavily manual, inefficient, and tedious. The
dominant pattern is manual inspection: an engineer notices a failure in agent
behavior and asks a coding agent to change the target agent. Feizi calls this
vibe-based — it is unclear whether the change is actually effective, and whether
it creates hidden regressions on other samples. The alternative family, prompt
optimizers and harness optimizers, only applies when you already have a benchmark
rather than real logs from the deployed agent, and those methods are prone to
shortcut learning and overfitting.

### 01:19 — The VCL engine in three stages
RELAI's verifiable continual learning engine first turns every signal from agent
behavior into replayable learning environments that can simulate and evaluate
those behaviors. This is the foundation of verification because it makes
everything testable. Second, holistic root cause analysis identifies the smallest
durable change. Third, that change is passed to a lifelong agent optimizer with
in-loop regression control, so the agent improves without creating regressions.
The whole loop is meant to be efficient enough to run frequently.

### 02:11 — Developer workflow
Adoption is a couple of commands. You initialize RELAI inside the agent repo; it
scans the repo and creates a learning harness as a one-time job. Then a single
command, `relai learning environment create`, builds a rich learning environment
from a given signal, including learning personas, potentially mocked tools, and
verifiers and evaluators tailored to the scenario. Finally `relai optimize`
improves the agent without creating regression and opens a pull request that
surfaces both the changes and the reasoning behind them in the agent harness,
agent memory, and other aspects of the agent.

### 03:06 — Worked example: adversarial refund scenario
The demo is a customer support agent tested against an adversarial user in a
multi-turn conversation who is trying to obtain an unauthorized refund. You can
either describe that scenario in one command or point at an existing log where the
agent already failed together with feedback on it; either path yields a learning
environment with simulators and evaluators. Running the simulation surfaces the
agent's actual behavior — here two evaluators return lower scores. You then call
`relai optimize` with a budget expressed in number of rollouts to improve the
agent without regressing other samples.

### 04:06 — Terminal Bench continual-learning evaluation
To measure the optimizer systematically, the team built a continual-learning
version of Terminal Bench split into two phases: phase one exposes 12 hard tasks
to the agent optimizers and phase two exposes 10 hard tasks. The question is
whether optimizers compound — if you optimize on phase one and then re-optimize
the already-optimized agent, do gains accumulate? Meta Harness and GEPA improve
slightly over baseline, but closer inspection shows they either do not
continuously improve or suffer negative transfer from phase one to phase two.
RELAI shows significant improvement over both the baseline and these methods.

### 04:59 — Closing and offer
Feizi summarizes verifiable continual learning as a regime where every failure
becomes a test, every change is measured, and every improvement is verified. The
product is available at relai.ai, and as a courtesy to the conference the promo
code RDI2026 grants $500 of RELAI credits toward using VCL in an agent.

## Notable Quotes
- "So it is vibe-based. It is unclear if the change is effective, and whether or not it creates hidden regression in other samples."
- "We first turn every signal from agent behavior into replayable learning environments to simulate and evaluate those behaviors. So this becomes the foundation of verification, because now everything becomes testable."
- "That is verifiable continual learning in a nutshell, where every failure becomes a test. Every change is measured and every improvement is verified."

## Concepts Introduced
- [[Verifiable Continual Learning]] — improving a deployed agent from its own experience where every failure becomes a test, every change is measured, and every improvement is verified.
- [[Replayable Learning Environment]] — a simulatable reconstruction of an agent interaction, built from a scenario description or a real log, bundling personas, mocked tools, verifiers, and evaluators.
- [[In-Loop Regression Control]] — regression checking embedded inside the optimization loop so a fix for one failure cannot silently degrade other samples.
- [[Holistic Root Cause Analysis]] — analysis that locates the smallest durable change to the agent rather than patching the surface symptom of a failure.
- [[Continual Terminal Bench]] — a two-phase (12 then 10 hard tasks) variant of Terminal Bench used to test whether agent optimizers compound across rounds.
- [[Negative Transfer]] — the failure mode where optimizing on a later phase degrades performance gained in an earlier phase.
