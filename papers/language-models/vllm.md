---
type: Paper
title: "Efficient Memory Management for Large Language Model Serving with PagedAttention"
authors: [Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, Ion Stoica]
year: 2023
venue: SOSP 2023
resource: https://arxiv.org/abs/2309.06180
tags: [llm-serving, paged-attention, vllm, kv-cache, memory-management, throughput]
timestamp: 2026-09-13T00:00:00Z
---

# Efficient Memory Management for Large Language Model Serving with PagedAttention

## Summary

LLM serving throughput is memory-bound by the key-value (KV) cache, which is large and dynamically growing/shrinking per request; existing systems waste it through fragmentation (over-reservation up to the 2048-token max length, buddy/pow2 allocation) and redundant duplication across samples. The paper introduces PagedAttention, an attention algorithm that stores KV cache in non-contiguous fixed-size blocks (pages) with logical-to-physical block tables inspired by OS virtual memory, and builds vLLM, a distributed serving engine on top of it with block-level management, copy-on-write sharing, preemptive scheduling, and iteration-level (fine-grained) batching. Evaluated on OPT/LLaMA-class models (e.g., OPT-13B on ShareGPT/Alpaca traces on NVIDIA A100) against FasterTransformer and Orca, vLLM improves serving throughput by 2-4x at equal normalized latency (mean end-to-end latency per output token) with zero accuracy change, with larger gains on longer sequences, larger models, and complex decoding.

## Key Contributions

- **PagedAttention** — partitions each sequence's KV cache into fixed-size KV blocks; attention is computed block-wise via a block table mapping logical blocks to non-contiguous physical blocks plus a fused PagedAttention CUDA kernel, achieving near-zero fragmentation waste
- **vLLM serving engine** — block manager with allocate/free, reference-counted physical blocks, and gang-scheduled sequence groups; supports continuous/iteration-level batching and preemption with swap or recompute when traffic exceeds capacity
- **Copy-on-write memory sharing** — shares physical KV blocks within and across requests for parallel sampling (prompt blocks shared; 6-10% saving on Alpaca, 16-30% on ShareGPT for OPT-13B), beam search (prompt plus shared decoding prefix tree via copy-on-write of one block; 38-55% on Alpaca, 44-66% on ShareGPT), and shared system/prefix prompts (provider-cached prefix blocks mapped in like shared libraries)
- **Scheduling and distributed execution** — FCFS-style scheduler with preemption/all-or-nothing eviction per sequence group; Megatron-style tensor-parallel distributed execution; block-size tradeoff analysis (larger blocks raise kernel parallelism but increase internal fragmentation)
- **Evaluation** — 2-4x throughput over FasterTransformer and Orca (Max/Pow2/Oracle baselines) on A100 GPUs; e.g., on OPT-13B/Alpaca, gain grows from ~1.3x in basic sampling to ~2.3x over Orca (Oracle) at beam width 6; notes LLM requests can be ~10x costlier than keyword queries

## Why It Matters

By reframing KV-cache management as OS-style paged virtual memory, vLLM removes the memory bottleneck that caps batch size and throughput in LLM serving, directly lowering cost per request for hosted chat, coding-assistant, and translation workloads. Its block sharing generalizes across parallel sampling, beam search, and prefix caching without changing model outputs, and it became the widely adopted open-source serving stack (https://github.com/vllm-project/vllm), shaping subsequent inference systems.

## Connections

- **Orca (OSDI 2022)** — iteration-level scheduling/selective batching baseline vLLM builds on and outperforms via paging instead of max-length reservation
- **FasterTransformer (NVIDIA)** — high-performance transformer inference baseline used for throughput comparison
- **Transformer / GPT / PaLM lineage** — autoregressive decoder serving context; paper cites GPT-family and PaLM workloads as motivation
- **Beam search and parallel sampling decoding** — standard multi-output decoding strategies whose shared prefixes vLLM exploits with copy-on-write block trees
- **Prompt caching / prefix sharing and later systems (e.g., SGLang RadixAttention, TensorRT-LLM paged KV cache)** — same insight of sharing prompt/prefix KV blocks across requests
- **OS virtual memory and copy-on-write fork** — direct inspiration for block tables, non-contiguous allocation, reference counting, and shared pages
