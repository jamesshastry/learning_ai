---
type: Lecture Notes
title: "RL Systems for Training Agents"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "12"
video: https://youtube.com/watch?v=dwR6NP9nI-8
tags: [rl-systems, inference, training, rollouts, asynchronous-rl]
timestamp: 2026-12-14T00:00:00Z
---

# RL Systems for Training Agents

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=dwR6NP9nI-8)

## TL;DR

Guest speaker Apurva Gandhi explains why RL frameworks split rollouts from training. Inference makes tokens one by one, while training processes full trajectories and keeps activations for the backward pass. Agents add long uneven rollouts, shared prefixes, complex harnesses, and strict rules for tokens and routing.

## Key Takeaways

1. RL needs sampling, environment steps, rewards, forward and backward passes, and weight syncs.
2. Separate engines use memory well, but small code differences can make rollouts slightly off policy.
3. Prefix caching helps because GRPO groups and later agent steps reuse much text.
4. Trainers pass exact tokens, not strings, because retokenizing can change the training data.
5. Service-based frameworks make harnesses, engines, and environments easier to swap and scale.

## Detailed Notes

### Two engines for one model [00:00-10:11]

Frameworks such as SkyRL, Miles, and verl sample trajectories, run environment actions, score results, and update the model. They do not use one plain forward pass for all of this. An inference engine such as vLLM or SGLang decodes in order and can discard activations. A trainer such as Megatron or FSDP2 processes known sequences in parallel and keeps the computation graph. It must then send updated, sometimes resharded, weights back to inference.

### Making inference fast [10:23-21:00]

KV caching avoids old-prefix work, but the lecture puts 64 trajectories of 32k tokens at about 256 GB for a small Llama 3 model in BF16. Prefix caching shares work across requests, which matters because each agent step is a new request. Continuous batching adds work when a request finishes. Chunked prefill keeps long prompts from blocking decode, and disaggregated inference gives prefill and decode different GPU pools. Speculative decoding drafts tokens with a smaller model that teams may need to keep training as RL changes the main model.

### Training memory and parallelism [21:00-29:16]

Activation checkpointing keeps layer inputs and recomputes missing activations during the backward pass. It can cost about 33% more time, but it saves much memory. Dynamic tree attention in AReaL shares a prefix tree across a batch and frees branch activations after each backward pass. Data parallelism splits batches, while pipeline parallelism splits layers. Expert, tensor, and context parallelism split experts, dense work, and long sequences. Gandhi favors data parallelism and less costly communication when possible.

### Keeping the engines in agreement [29:16-37:42]

RL updates are small. The lecture says about 99% of BF16 parameters may stay bit-for-bit unchanged, so a two-terabyte model might need only 20 to 30 GB of changed data per sync. Mixture-of-experts models add another risk because small differences can change expert choices. Rollout router replay, or R3, saves inference routing choices and makes the trainer reuse them. The lecture says this helps stability, so it is worth checking when reward will not rise.

### Problems that agents add [37:42-53:08]

A harness that only appends history is often easier to train than one that compacts context. The trajectory can stay as one batch item with observations masked out, while compaction repeats prefill work. Default Qwen templates can also break the prefix by removing old reasoning, so frameworks ship custom renderers. Exact tokens must cross between engines because small string changes can change tokenization. Async RL overlaps inference and training, gives more GPUs to inference, often around three to one, and pauses requests to install weights and rebuild stale caches.

### Framework design choices [53:08-01:06:25]

A harness-agnostic proxy speaks a standard API to Codex, Claude Code, OpenHands, or Hermes while it saves tokens, log probabilities, and routing data. SPMD runs one program on every rank and branches by rank. That gives direct control but less flexibility. A service design instead uses a light orchestrator with trainer, inference, weight, harness, and environment services. Standard APIs, including the Tinker API, let users swap parts and scale inference. The lecture closes with multi-tenant LoRA services that run many adapters together.

## Notable Quotes

> "Although you're doing operations with the same model, the characteristics of the operations are very different." [05:37]

> "Almost every RL framework basically keeps track of the exact tokens and passes that to the trainer engine." [46:56]

> "In agent RL, rollouts are often the bottleneck, especially if you have very long horizon tasks." [49:34]

## Concepts Introduced

- [[Inference-Trainer Split]] — separate engines for sampling and weight updates
- [[Prefix Caching]] — reuse of KV work for shared prompts and history
- [[Continuous Batching]] — adding requests as soon as batch space opens
- [[Activation Checkpointing]] — recomputing activations to save trainer memory
- [[Rollout Router Replay]] — reuse of inference expert choices in training
- [[Sequence Extension]] — keeping each step as an extension of one prefix
- [[Token-In Token-Out]] — passing exact tokens instead of retokenizing strings
- [[Asynchronous RL Systems]] — overlapping inference and training
- [[Service-Based RL Framework]] — an orchestrator over standard service APIs

## Connections to Other Lectures

Lectures 08 through 11 define SFT, policy gradients, and advanced RL, and this lecture runs those methods at scale. Long context, memory, coding agents, and deep research explain the prefixes, compaction, and uneven rollouts. OpenHands, orchestration, monitoring, and multi-agent work return to harnesses and services.

## Open Questions

- When is context compaction worth the extra training cost?
- How much off-policy data can async RL use before corrections stop helping?
- Which service boundaries stay stable as harnesses change?
