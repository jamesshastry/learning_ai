---
type: Talk Notes
title: "Disaggregated LLM Serving with Shared Memory KV Cache at Rack Scale"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "143"
speaker: Jongryool Kim
speaker_org: SK hynix
session_type: talk
video: https://youtube.com/watch?v=23egdat_wfU
tags: [disaggregated-memory, kv-cache, llm-serving, memory-pooling, rack-scale, prefill-decode-disaggregation, rdma]
timestamp: 2026-08-13T00:00:00Z
---

# Disaggregated LLM Serving with Shared Memory KV Cache at Rack Scale

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Jongryool Kim (SK hynix)
**Video:** [YouTube](https://youtube.com/watch?v=23egdat_wfU)

## TL;DR
A short systems talk arguing that a *physically* disaggregated memory pool sitting in the middle of a rack — not just faster networking — is the right substrate for disaggregated LLM serving. The pool supports two modes: memory *pooling*, where each node dynamically grabs isolated capacity, and memory *sharing*, where multiple nodes see the same address space and therefore the same data. SK hynix wired the sharing mode into an LLM serving stack across four servers and used it to move KV cache from prefill nodes to decode nodes with two simple memory copies (store and load), which is faster than RDMA and avoids PCIe/network contention on the GPU side. Because the KV cache lands in the pool rather than in a node's DRAM, it survives the request and can be reused by later requests with no extra store step, and prefill can keep running even when the decode side hits out-of-memory. The team reports early wins over in-server DRAM KV-cache baselines and is scaling the approach toward agentic AI serving, where large volumes of KV cache get reused.

## Key Takeaways
- The hardware is a rack-scale pooled-memory box ("Niagara") shared by multiple servers, distinct from per-server DRAM expansion.
- Two operating modes: **pooling** (per-node dynamic allocation, isolated regions) and **sharing** (nodes see a common address space and can read each other's data). The sharing mode is what makes KV-cache transfer work.
- KV-cache handoff from prefill to decode becomes two memory copies — a store on the prefill side and a load on the decode side — instead of a network transfer.
- Pooled-memory data sharing measured faster than RDMA, which itself is already faster than TCP/IP; that gap is the primary source of serving speedup.
- Cached KV blocks persist in the pool after the request, so they can be reused by subsequent requests without any additional store operation.
- Reliability benefit: because the KV cache is already uploaded to the pool, prefill can continue even when the decode side (or prefill side) runs out of memory.
- Storing and reusing KV cache normally contends for GPU-side and network-side PCIe bandwidth; routing it through the pool removes that contention.
- Compared against in-server DRAM-based KV cache stores (NIXL-style transfer, and Mooncake / LMCache in the agentic setting), with early performance numbers favoring the pooled design.
- Roadmap: ~25 collaborating parties, five more system proof-of-concepts by year end including multimodal serving and long-term memory management, targeting a real HPC/national-lab-scale system built on pooled memory.

## Detailed Notes

### 00:02 — Framing: physically disaggregated memory
Kim introduces himself as a senior director at SK hynix (also working with SRC) and sets up the topic: memory as a *physically* disaggregated pool, separated from the servers themselves. The reference diagram shows main server nodes plus a separate memory pool box that several servers attach to simultaneously.

### 00:35 — Pooling mode vs. sharing mode
The pool exposes two modes. In **pooling** mode each node can dynamically allocate additional memory, but the allocated region stays isolated to that node — it is capacity expansion, nothing more. In **sharing** mode multiple nodes see the same memory address space and therefore the same data. Kim is explicit that the sharing feature is the interesting one for their purposes.

### 01:01 — Integration with an LLM serving system
The team integrated the pool with an LLM serving system and deployed it, demonstrating it at several events over the past year. The deployment configuration is four servers running the various serving components, with the physical pooled memory ("Niagara") sitting in the middle of the rack.

### 01:33 — KV cache transfer as store + load
In the demo scenario the pool carries the KV cache between disaggregated stages. Prefill runs first; the resulting KV cache must then reach the decode side. Rather than shipping it over the network, the system performs two memory copies — a store from prefill and a load at decode. A side effect falls out of this design: the old KV cache is already sitting in the memory pool, so it can be reused by the next request without any additional storing operation.

### 02:12 — Why it is faster: bandwidth and contention
Kim walks through the sources of gain relative to full recomputation and to in-server DRAM-based KV cache storage (NIXL-style transfers). First, data movement through pooled memory is simply faster: the usual alternative to TCP/IP is RDMA, and pooled-memory-based sharing beats RDMA. Second, storing and reusing KV cache in the conventional setup creates contention on GPU-side PCIe bandwidth and on the network-side PCIe path; moving the transport into the memory pool removes that contention.

### 02:54 — Reliability under memory pressure
A second, less obvious benefit: because the KV cache has already been uploaded to the pool, an out-of-memory condition on the decode side (or prefill side) does not stall the pipeline — prefill can keep going, since its output is already durable in shared memory.

### 03:36 — Agentic AI serving and roadmap
Agentic workloads reuse very large amounts of KV cache, making them a natural fit, so the team applied the system to an agentic AI serving setup and reports improvement over Mooncake and LMCache. Kim flags these as very initial numbers. Looking forward: collaboration with around 25 parties, five additional system proof-of-concepts by the end of the year — including multimodal serving and long-term memory management — and an effort to build a real pooled-memory system for a US HPC/national-scale deployment. He closes by asking how pooled memory can change the AI system.

## Notable Quotes
- "Sharing mode is a multiple node can share can see the same memory address space. So each node can access the same data."
- "Instead of using the TCP IP we generally use RDMA. This is a fast but this pulled the memory based data sharing is a faster than RDMA."
- "If there is out of memory at the decoding side and prefill side but we can continuously do the prefill because we already uploaded that KV cache to the pool memory."
- "Let's see so how how the pool memory can change the AI system."

## Concepts Introduced
- [[Disaggregated Memory Pool]] — a physically separate rack-level memory box that multiple servers attach to concurrently, rather than memory bolted to each server.
- [[Memory Sharing Mode]] — pool operating mode in which several nodes map the same address space and can read one another's data, as opposed to isolated per-node pooling.
- [[Pooled-Memory KV Cache Transfer]] — moving the prefill-to-decode KV cache by a store into shared memory plus a load out of it, replacing a network transfer.
- [[Prefill/Decode Disaggregation]] — splitting LLM inference so prefill and decode run on separate nodes, which is what creates the KV-cache handoff problem.
- [[KV Cache Reuse]] — serving cached attention state to later requests; persists for free once the cache lives in the shared pool.
