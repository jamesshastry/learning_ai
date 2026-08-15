---
type: Talk Notes
title: "Reasoning as Control: Adaptive Test Time Compute for Planning Agents"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "114"
speaker: Furong Huang
session_type: talk
video: https://youtube.com/watch?v=GfmK-v8CARk
tags: [self-improving-agents, test-time-compute, controlled-decoding, reward-models, self-reflection, workflow-optimization, agentic-systems, alignment]
timestamp: 2026-08-13T00:00:00Z
---

# Reasoning as Control: Adaptive Test Time Compute for Planning Agents

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Furong Huang
**Video:** [YouTube](https://youtube.com/watch?v=GfmK-v8CARk)

## TL;DR
Huang argues that self-improvement in AI should not be framed purely as a model-capability problem: the model is only one layer, and the surrounding agentic infrastructure — how the model is deployed at runtime — is an equally important and often more tractable place to improve, especially for vertical, in-house applications. She frames runtime decision-making as a three-level hierarchy: token/thinking control, action control, and workflow control, and presents work at each level. At the thinking level, controlled decoding steers a frozen base model with an added reward-derived signal, with a token-level reward model cutting the cost of trajectory-level autocompletion approaches by orders of magnitude. At the action level, "genuine self-reflection" — forcing the agent to judge which action is better in a given state and explain why, rather than imitating a stronger model's reflections — beats imitation learning and RL, improves out-of-distribution performance, and surprisingly transfers to general reasoning. At the workflow level, rather than searching for one best workflow or re-optimizing per query, they precompute a bank of workflows at training time and adapt to the right one efficiently at test time.

## Key Takeaways
- Self-improvement has two layers: the model itself, and the agentic infrastructure around it; the latter matters more for vertical/corporate deployments built on top of general foundation models.
- Runtime decision-making forms a hierarchy: low-level thinking-trace/token control → per-timestep action control → high-level workflow control. Foundation models are increasingly runtime decision-makers, not just static capabilities.
- The alignment-to-a-reward problem has a closed-form solution: take the base model's output and add a steering signal tied to trajectory reward under the optimal policy — meaning no training of the base model is required.
- The core discrepancy in controlled decoding: you want to steer as early as possible during next-token generation, but reward models are trajectory-level and don't support that.
- Transfer Q-star does it "right but way too slow" — autocompletion plus a trajectory reward model needed 14 hours to generate 500 tokens on an A6000 GPU in an academic setting.
- Designing a dedicated token-level reward model family reduced that cost by orders of magnitude, enabling training-free runtime steering, weak-to-strong guidance (a small model steering a much larger one), and real-time multi-objective alignment to user needs.
- Imitation-learned agents fall into a "stuck loop" problem, repeating actions until termination or token-budget exhaustion; imitating a stronger model's self-reflection helps but is not genuine self-reflection.
- Genuine self-reflection — choosing which action is better at a given state and articulating why — is effectively learning a world model; it improves both imitation learning and RL, boosts out-of-distribution performance, and beats prior state of the art.
- Environment-specific critical learning unexpectedly generalizes: improving how agents act in one environment also lifts general reasoning capability.
- For workflows, instead of one-for-all (a single best workflow) or one-for-each (per-query search), precompute a bank of workflows at training time and adapt at test time — a foundation-model philosophy that yields efficiency plus significant performance gains.

## Detailed Notes

### 00:02 — Self-improvement is more than model capability
Huang opens by pushing back on the common framing of self-improvement as a model property — the model improving its reasoning, learning from its own output, acquiring new skills. The model is just one layer. What actually gets deployed is an agentic system, with substantial infrastructure around the model governing how it is built and run. Improving that infrastructure is its own research direction, and she argues it may matter even more for vertical applications where an organization uses language models inside its own environment, corporate setting, and application domain.

### 00:49 — Anatomy of an agentic system and the three-level hierarchy
Given a task, the system observes state transitions from the environment, runs those observations through a thinking process, and at each step makes a decision about the best thing to do. Because tasks are complicated, practitioners decompose them into multiple agents, assign roles, and design a workflow — what she notes is now called "loop engineering." Each agent then decides an action per timestep, and to do so must generate a reasoning trace, typically a chain of thought. This yields a hierarchy of runtime decision-making: thinking traces and token control at the bottom, action control at each timestep in the middle, workflow control at the top. Her thesis: foundation models are becoming runtime decision-makers, so a self-improving agentic system can improve either the model's capability or the deployment infrastructure — across thinking, actions, and workflows.

### 02:56 — Steering the thinking process: controlled decoding
At the thinking level, the starting point is the steering problem: given a reward model, steer a large language model to align with that reward. The math has a closed-form solution, and it reduces to something simple — take whatever the base model produces and add a steering signal, where that signal is a function of trajectory reward under some optimal policy. From an autoregressive next-token-sampling perspective, this means taking the language model's output distribution and nudging it with an external signal that can be learned from your own corporate data. No base-model training is involved.

### 03:54 — The early-steering discrepancy and Transfer Q-star
The practical problem is a mismatch: you want to steer next-token generation as early as possible, before the thinking process is locked in, but the reward model is trajectory-level and does not support early scoring. Transfer Q-star addresses this by doing autocompletion so the trajectory reward model is used in the way it was designed for. This is correct but extremely slow — in an academic setting on an A6000 GPU, generating 500 tokens takes 14 hours, which Huang calls basically impossible. Doing it right but far too slowly.

### 05:04 — Token-level reward models make runtime steering practical
A recent follow-up designs a specific model family of rewards operating at the token level, reducing cost by orders of magnitude. The consequences she highlights: runtime steering of any model with no training at all; weak-to-strong guidance, where a very small model guides a very large one; and multi-objective alignment, adapting the objective in real time to whichever objective a specific user needs.

### 05:48 — Action control: from imitation learning to genuine self-reflection
Thinking exists to serve action, so the next question is how the decision gets made. Agentic systems are typically trained by imitation learning — distilling expert demonstrations — which runs into the stuck-loop failure mode where the agent repeatedly retries actions until termination or until it exhausts its token budget. One response has been world-model training and imitating self-reflection, but Huang notes this isn't really self-reflection: the model is mimicking a stronger model that teaches it how to reflect. It outperforms plain imitation learning, but the results aren't satisfying.

### 07:03 — Genuine self-reflection and its surprising generalization
Their alternative, which she calls genuine self-reflection, is deliberately simple: rather than imitating how a stronger model reflects, force the model to reflect by choosing which action is better at this point in time. This is effectively building a world model — a mental model of which action is better under which state — while also forcing the model to understand why. It improves both imitation learning and reinforcement learning, gives significant out-of-distribution gains, and outperforms previous state of the art. The most striking result is generalization: this environment-specific critical learning has no direct relationship to general reasoning ability, yet it measurably improves general reasoning.

### 08:23 — Workflow control and the meta-designer question
The top level is workflow control: autonomously deciding agent roles and optimizing the topology of the agent graph. She gives the example of a fixed workflow for an agentic safety application, which works well, but asks whether one can instead build a meta-designer that, as a query arrives, produces the best agentic framework and harnessing for that specific task, autonomously. Prior attempts split into one-for-all — find the single best workflow in the world for a task — and one-for-each — find adaptability so a bespoke flow is designed per incoming query.

### 09:49 — A bank of workflows: precompute at training time, adapt at test time
Reasoning from the philosophy of foundation models, Huang's group chose neither extreme. Instead they precompute workflows at something like training time and reuse them at deployment time to gain efficiency. Concretely they build a bank of workflows, then at test time adapt to the specific workflow in real time and efficiently. She reports significant performance improvement (noting the slides were mis-rendering and offering to share a corrected version).

### 10:44 — Summary
She closes by restating the frame: self-improving agentic systems, with three levels of runtime decision-making where one can be smart about allocating compute under a limited budget — steer the thinking process as early as possible so you don't go through a lengthy thinking process in the wrong direction, control action, and control workflow.

## Notable Quotes
- "I think model is just one layer. At the end of the day, it's going to be an agentic system that is going to be deployed and there are a lot of the infrastructure around the model, how the model is actually built."
- "So, you're doing it right, but you're doing it way too slow."
- "When you are trying to self-reflect, you're not actually using yourself to reflect. You are actually mimicking some stronger model which teaches you how to reflect."
- "This kind of critical learning does not relate to any general reasoning capability, but somehow it magically improves the general reasoning capability."

## Concepts Introduced
- [[Runtime Decision-Making Hierarchy]] — Three levels at which an agentic system can be improved at deployment time: token/thinking control, action control, workflow control.
- [[Controlled Decoding]] — Training-free alignment that adds a reward-derived steering signal to a frozen base model's next-token distribution.
- [[Token-Level Reward Model]] — A reward model family that scores partial generations per token, enabling early steering at orders-of-magnitude lower cost than trajectory-level autocompletion.
- [[Transfer Q-star]] — An earlier controlled-decoding method that uses autocompletion so a trajectory-level reward model can be applied correctly, at prohibitive latency.
- [[Genuine Self-Reflection]] — Forcing an agent to judge which action is better in a given state and explain why, instead of imitating a stronger model's reflection traces.
- [[Stuck Loop Problem]] — Failure mode of imitation-learned agents that repeat the same actions until termination or token-budget exhaustion.
- [[Workflow Bank]] — A precomputed library of agent workflows built at training time and adapted to at test time, sitting between one-for-all and one-for-each workflow optimization.
- [[Weak-to-Strong Guidance]] — Using a very small steering model to guide the decoding of a much larger model.
