---
type: Talk Notes
title: "Toward Adaptive Agent Frameworks"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "105"
speaker: Shiva Kasiviswanthan
speaker_org: AWS
session_type: talk
video: https://youtube.com/watch?v=fWZoiBsY2CY
tags: [adaptive-agents, budget-aware-execution, constrained-mdp, parallel-reasoning, continual-adaptation, agent-observability, post-training]
timestamp: 2026-08-13T00:00:00Z
---

# Toward Adaptive Agent Frameworks

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Shiva Kasiviswanthan (AWS)
**Video:** [YouTube](https://youtube.com/watch?v=fWZoiBsY2CY)

## TL;DR
A short research-direction talk from AWS on what has to change before agents can
be trusted in mission-critical deployments such as cloud monitoring and
observability. Today's agents plan, call tools, and iterate well, but their
execution policy is fixed — written into a prompt or a local heuristic — and they
follow a single reasoning path. Kasiviswanthan lays out three directions his team
is pursuing: budget-aware adaptive execution, where the agent *learns* an
execution policy under an explicit computational budget (framed as a constrained
Markov decision process); parallel reasoning, where multiple reasoning paths are
learned during training and then coordinated into one answer; and continual agent
adaptation via principled post-training that avoids forgetting prior tasks.
Reported results show learned adaptive policies beating scalar-reward baselines
and reaching the same competence with far fewer samples, plus consistent gains on
math and coding benchmarks — most notably at pass@1.

## Key Takeaways
- The framing problem: agents today have a **fixed execution policy** defined by a prompt or local heuristic; the goal is for agents to *learn* their execution policy instead.
- **Budget-aware adaptive execution** treats the agent as choosing a next action (retrieve information, use a tool, verify results, update memory) from a context, subject to a hard computational budget.
- That budget is deliberately generic — it can be latency, dollar cost, or tokens; the agent must respect it while executing tools.
- The formulation used is a **constrained Markov decision process**: maximize expected utility subject to the computational budget constraint.
- Empirically, learned adaptive execution policies outperform the **scalar reward model** commonly used in practice, and are also markedly more **sample efficient** — the same level of competence is reached with significantly fewer iterations.
- **Parallel reasoning**: rather than a single reasoning path, models explore multiple paths that are *learned during training, not at inference time*, then coordinated at the end to emit one answer.
- Parallel reasoning gave consistent gains over strong baselines on mathematical reasoning and coding benchmarks across pass@1 through pass@K, with the **pass@1 (K=1) results described as especially impressive** — i.e. the gain is not just from more samples.
- **Continual model/agent adaptation** is the third direction: principled post-training schemes that absorb new tasks without forgetting previously learned ones.
- Motivating deployment context: AWS agents for monitoring and observability of large-scale cloud operations.

## Detailed Notes

### 00:02 — Framing: agents in mission-critical operations
Kasiviswanthan introduces himself as a principal applied scientist at AWS whose
team builds AI agents for monitoring and observability in large-scale cloud
operations. Today's agents are already capable — planning, tool execution,
information retrieval, and iterating over candidate solutions for complex tasks.
The concern is what happens as those agents move into mission-critical
applications: AWS's position is that several research questions must be answered
before wide deployment is safe.

### 00:51 — The three research questions
Three questions organize the talk. First, how should an agent allocate
computational resources — given a fixed computational budget, how does it spend
that budget best on the problem at hand? Second, how do agents reason better,
specifically by exploring multiple reasoning paths efficiently rather than one?
Third, how do agents evolve over time, so they are not static artifacts but
continually adapt and learn to solve tasks better. The talk covers the first two
in detail and closes with a brief note on the third.

### 01:39 — Direction 1: budget-aware adaptive execution
Most agents today carry a fixed execution policy defined by a prompt or a local
heuristic. The goal is for agents to *learn* execution policies over time and then
execute under them. Abstractly: the agent holds some context and must choose the
best next action from an action space — retrieve information, use a tool, verify
results, update memory, and so on — with the crucial extra constraint that a
budget exists and must be respected while executing tools.

### 02:39 — Formulating it as a constrained MDP
The formulation his team uses is a constrained Markov decision process, which
serves as the framework for learning these policies. The objective is to maximize
some expected utility subject to a computational budget, where the budget can be
instantiated as latency, cost, tokens, or any comparable resource notion.

### 03:07 — Does it work? Results on adaptive policies
Two plots are shown. One shows adaptive agents learning a better execution policy
than a scalar reward model, which is the common approach in practice. The other
shows the approach is more sample efficient: the same level of competence is
reached in fewer iterations, so the sample count needed to hit a given competence
level drops significantly when adaptive execution policies are learned.

### 03:48 — Direction 2: parallel reasoning
Current models follow a single reasoning path. The team has been exploring letting
models explore multiple reasoning paths in parallel, with an important design
choice: the parallel paths are learned during training, not spun up at inference
time. A coordinated reasoning step at the end consumes the multiple paths and
produces a single answer.

### 04:20 — Parallel reasoning results
The ideas were implemented and tested on mathematical reasoning and coding
benchmarks, with consistently good results reported from pass@1 through pass@K
against very strong baselines. The K=1 case is highlighted as especially
impressive — the setting where only one result is emitted.

### 04:49 — Recap and Direction 3: continual adaptation
Closing on the three questions: budget-aware adaptive execution (learn an
execution policy that adapts and best uses its constraints), parallel reasoning
(multiple paths to the same problem), and continual model or agent adaptation. The
third aims at principled post-training schemes that adapt to new tasks, with the
main challenge being not forgetting what was learned previously. Solving all three,
he argues, is what will produce the next generation of frontier agents.

## Notable Quotes
- "Today's agents are already pretty capable... They're good at planning, tool execution, retrieving information, like iterating over the solutions to come to solve complex tasks."
- "So today if you look at most of the agents, they have a fixed execution policy that you define using a prompt or like some other local heuristic."
- "The budget could come from latency, cost, token, or whatever you want to think of like some notion of budget."
- "The main challenge there is to make sure that when you learn the new task you don't forget what you learned previously."

## Concepts Introduced
- [[Budget-Aware Adaptive Execution]] — Learning an agent execution policy that picks the next action under an explicit computational budget rather than following a fixed prompt-defined policy.
- [[Constrained Markov Decision Process]] — The formulation used to learn budget-aware policies: maximize expected utility subject to a computational budget constraint.
- [[Computational Budget]] — A generic resource ceiling on agent execution, instantiable as latency, dollar cost, or tokens.
- [[Parallel Reasoning]] — Exploring multiple reasoning paths that are learned during training and then coordinated into a single final answer.
- [[Coordinated Reasoning]] — The final aggregation step that takes multiple parallel reasoning paths and produces one answer.
- [[Continual Agent Adaptation]] — Principled post-training schemes that let an agent absorb new tasks over time without forgetting previously learned ones.
- [[Scalar Reward Model]] — The commonly used baseline for guiding agent execution, outperformed here by learned adaptive execution policies.
