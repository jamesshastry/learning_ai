---
type: Lecture Notes
title: "Long Context Modeling for Agents"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "03"
video: https://youtube.com/watch?v=AiwCCvFW1uE
tags: [long-context, attention, kv-cache, prompt-caching, context-compaction]
timestamp: 2026-09-27T00:00:00Z
---

# Long Context Modeling for Agents

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=AiwCCvFW1uE)

## TL;DR

Long-running agents continually accumulate instructions, actions, and observations, making context both a modeling and a systems problem. The lecture surveys attention architectures and position extension, then focuses on the practical stack—context parallelism, KV/prompt caching, cache-aware routing, and compaction that preserves behavioral state rather than merely producing a readable summary.

## Key Takeaways

1. Long-context quality and serving efficiency are separate goals; a million-token limit is useless if the model cannot retrieve or act on distant information reliably.
2. Dense attention has quadratic work, while recurrent, linear, sparse, and hybrid mechanisms trade exact access for lower memory or computation.
3. Long-context capability requires suitable data and progressive training, not just changing a position-encoding constant.
4. Stable prompt prefixes enable major KV-cache reuse; dynamic data near the beginning of a prompt destroys those savings.
5. Agent compaction should preserve goals, constraints, decisions, identifiers, verified evidence, and recent work, with pointers back to recoverable source material.

## Detailed Notes

### Why agents stress context systems [00:00-10:59]

Every agent turn appends reasoning, actions, and potentially large observations. A useful system must preserve information over the resulting horizon and serve repeated requests at acceptable time-to-first-token, decode rate, throughput, and cost. Which metric matters depends on whether a human is waiting interactively or an autonomous job runs in the background.

### Attention cost and architecture choices [11:00-31:59]

Dense self-attention offers direct pairwise access but its work grows quadratically with sequence length. Sliding-window and sparse patterns limit which tokens interact. Linear and recurrent attention accumulate a fixed-size state; delta-style updates correct or replace stored associations, and gated variants learn different retention rates. Hybrid models combine local exact attention with recurrent or state-space layers to balance recall and efficiency.

### KV memory and positional extension [32:00-47:59]

Grouped-query and multi-query attention reduce the number of key/value heads, while multi-head latent attention compresses their representation. RoPE extension methods such as position interpolation and YaRN stretch long-wavelength dimensions while preserving local distinctions; NoPE and relative-position approaches avoid the same rescaling path. Extending a model requires training on coherent long documents, repositories, trajectories, and synthetic dependencies across a progressive length curriculum.

### Distributed long-context training [48:00-52:59]

Context parallelism shards a sequence across devices and exchanges key/value blocks while computing exact block attention. It complements tensor, expert, and pipeline parallelism and becomes important when a single long training example cannot fit on one accelerator.

### Prompt and KV-cache reuse [53:00-65:59]

Autoregressive decoding stores prior keys and values; subsequent agent turns can reuse the stable prefix after adding a new tool result. Paged allocation avoids memory fragmentation, RadixAttention shares common prefixes, and cache-aware routers balance prefix reuse against worker queues. Cached tokens can be dramatically cheaper than new prefill. Prompts should therefore keep instructions, tools, and examples stable at the front and append changing timestamps or observations at the end.

### Context compaction as state estimation [66:00-75:39]

Compaction replaces older history with a bounded working state. The objective is behavioral fidelity: future actions conditioned on the compacted state should resemble those conditioned on full history. Exact goals and constraints, decisions, progress, artifact identifiers, and the recent active attempt should survive; bulky evidence should be externalized with searchable pointers. Repeated summarization can drift, so evaluations must plant facts and constraints, compact using the production policy, and score later decisions, recovery, cost, and stability.

## Notable Quotes

> “Long context is super, super important for when we’re working on agents.” [00:38]

> “Cached tokens are one tenth of the price of uncached tokens.” [55:02]

> “Do not [append the current time to the system message] because the time and date changes every step and so that will break your cache.” [01:05:04]

## Concepts Introduced

- [[Dense Attention]] — exact all-pairs token interaction with quadratic sequence cost
- [[Linear Attention]] — recurrent or factorized attention that avoids materializing all token pairs
- [[Grouped-Query Attention]] — sharing key/value heads across groups of query heads to shrink KV memory
- [[RoPE Extension]] — altering rotary position frequencies to extrapolate beyond the original training length
- [[Context Parallelism]] — distributing sequence positions across devices for long-context training
- [[KV Cache]] — stored attention keys and values reused during autoregressive generation
- [[Prefix Caching]] — reusing model state for an unchanged prompt prefix across requests
- [[Context Compaction]] — converting full interaction history into a bounded, continuation-ready working state

## Connections to Other Lectures

Lecture 01 introduced context growth and compaction as harness concerns. Lecture 04 adds durable memory and dynamically loaded skills, which externalize information instead of keeping it continuously visible. Planning and multi-agent delegation can further partition context across subtasks.

## Open Questions

- Which long-context evaluations predict an agent's ability to preserve constraints across real trajectories?
- How should systems choose among caching, retrieval, compaction, and architectural changes?
- How can repeated compaction avoid silently weakening critical instructions?
