---
type: Talk Notes
title: "vLLM: Building Open and Efficient Inference for Agents"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "85"
speaker: Woosuk Kwon
speaker_org: Inferact
track: atlas
session_type: talk
video: https://youtube.com/watch?v=sgifUs3JSac
tags: [vllm, llm-inference, model-parallelism, kv-cache, long-context, hybrid-attention, hardware-backends, open-source]
timestamp: 2026-08-13T00:00:00Z
---

# vLLM: Building Open and Efficient Inference for Agents

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Woosuk Kwon (Inferact)
**Video:** [YouTube](https://youtube.com/watch?v=sgifUs3JSac)

## TL;DR
Woosuk Kwon, co-creator of vLLM and co-founder of Inferact, argues that agents have barely changed the *API* of LLM inference — an OpenAI/Anthropic-compatible endpoint still works out of the box — but have completely changed everything underneath it. He frames the agentic era as stressing the inference stack along three axes: trillion-parameter frontier models that force serious model parallelism, agent sessions running hundreds of turns and up to a million tokens that make KV-cache management the dominant performance concern, and near-unbounded token demand growing faster than GPU supply. vLLM's answers are, respectively, seven tunable parallelism strategies with workload-aware configuration, dynamic/hierarchical KV cache management (shared memory pools across hybrid attention types plus KV connectors that offload idle cache to CPU or disk), and support for more than ten hardware backends via a plug-in architecture. The unifying claim is that there is no universal winner configuration — the engine's job is to be the common substrate on which the right one can be found — and that all of it is open source.

## Key Takeaways
- vLLM started ~3 years ago at UC Berkeley during Kwon's PhD and has reached roughly 88k GitHub stars, with major contributors spanning Red Hat, NVIDIA, AMD, Google, Moonshot, and Inferact.
- The agent-facing API barely changed: `LLM.generate()` for offline batch inference and `vllm serve` for an OpenAI-compatible (and Anthropic-compatible) endpoint mean any agent framework speaking those APIs works out of the box.
- Agents change inference along three axes — large (trillion-parameter) models, long context (hundreds of turns, up to ~1M tokens), and effectively unbounded token demand outgrowing GPU supply.
- vLLM supports seven parallelism types: tensor, pipeline, data, expert, sequence, and two kinds of context parallelism — including decode context parallelism, a KV-cache-oriented parallelism with no counterpart in training.
- Concrete tuning result: for DeepSeek prefill on B200 GPUs in a disaggregated serving setup, the naive single-host 8-way tensor-parallel baseline was beaten by a mixed 2-way pipeline × 8-way tensor/expert configuration with sequence parallelism spread over 16 GPUs per replica, giving lower TTFT and higher per-GPU throughput.
- Why the mix wins: pipeline parallelism parallelizes across chunks of a long prefill, sequence parallelism overlaps communication with computation, and expert parallelism yields better GEMM shapes than 8-way TP.
- Modern models are hybrid — global attention interleaved with sliding-window or linear attention (e.g. Kimi Delta Attention) — which is what makes 1M context feasible but creates divergent memory behavior: full-attention KV grows linearly with context while linear-attention state is fixed size per sequence.
- Static GPU-memory partitioning between attention types is suboptimal because the ideal split depends on batch size and context length; vLLM instead uses one shared memory pool with per-attention-type allocators that dynamically rebalance so no GPU memory is wasted.
- Agent sessions are long-lived and intermittent (waiting on tool calls or humans), so vLLM's KV connector abstraction offloads idle KV cache to CPU memory or disk and integrates with Mooncake and prefill/decode disaggregation, so previous-turn tokens are never recomputed as long as storage allows.
- vLLM supports 10+ hardware backends (NVIDIA GPUs as the main focus, plus Google TPU, AMD GPU, and others) through a plug-in structure sharing the vLLM core; coding agents are making new-hardware bring-up easier, though it still means retaking the inference stack from the ground up.

## Detailed Notes

### 00:02 — Intro and what vLLM is
Kwon introduces himself as a co-creator of vLLM and co-founder of Inferact, a startup built around vLLM. vLLM is an open-source LLM inference engine whose goal is to make LLM inference efficient and effortless. It began about three years ago at UC Berkeley during his PhD and has grown rapidly, recently hitting around 88k GitHub stars. He stresses that it is a highly collaborative academia/industry project — Red Hat, NVIDIA, AMD, Google, Moonshot and others contribute — and that it is widely deployed for production inference.

### 01:05 — Two ways to use vLLM
The first is the `LLM` Python class for offline batch inference: pass a Hugging Face model name, call `generate`, and vLLM handles model loading, optimization, scheduling, and memory management under the hood. The second is online serving via `vllm serve`, a single command that produces an OpenAI-compatible endpoint; Anthropic APIs are supported too, so any agent framework speaking those standard APIs works out of the box. His framing point: the API itself looks much like it did a few years ago and hasn't really changed for agents — what has changed enormously is everything underneath it.

### 02:26 — Three axes along which agents change inference
First, large models: frontier agent models are on the order of a trillion parameters, forcing serious model parallelism and opening up many creative sharding options with different trade-offs. Second, long context: agent sessions run hundreds of turns, up to a million tokens, and the context only grows over a session, so managing prior-turn KV cache is essential — the framework must not recompute earlier tokens or it wastes enormous compute. Third, enormous token demand: capable agents create near-infinite places to deploy them, so demand is effectively unbounded and growing faster than GPU supply. vLLM's response to the third axis is to make efficient inference work on more diverse hardware backends so all available compute can be used.

### 04:21 — Seven kinds of parallelism, and why choosing matters
vLLM supports seven parallelism types — tensor, pipeline, data, expert, sequence, and two flavors of context parallelism — including decode context parallelism, a parallelism over the KV cache that has no analogue in the training world. As a general-purpose engine it implements all of these and mixtures of them efficiently. But implementation isn't enough: parallelism strategies must be selected and tuned for the target model architecture, cluster setup, and workload shape. There is no universal winner.

### 05:30 — A concrete tuning case: DeepSeek prefill on B200
In a disaggregated serving setup where a set of B200 GPUs performs only prefill, the most straightforward deployment is plain 8-way tensor parallelism on a single host. The winning configuration was quite different: a mixed setup combining 2-way pipeline parallelism with 8-way tensor/expert parallelism plus sequence parallelism, spread across 16 GPUs per model replica. This achieved much lower time-to-first-token and much higher throughput per GPU than the 8-way TP baseline. The reasons: pipeline parallelism creates parallelism across chunks of a long prefill; sequence parallelism enables more communication/computation overlap; and expert parallelism gives better matrix-multiplication shapes than 8-way TP. The takeaway is that huge models make sharding a necessity, performance varies a lot with how the degrees are chosen, and you need the right insight and performance model to configure it — with vLLM providing the common substrate to explore the space.

### 07:56 — Hybrid attention and the memory-partitioning problem
A critical characteristic of modern LLMs is that they are hybrid: global attention interleaved with cheaper mechanisms such as sliding-window or linear attention (Kimi Delta Attention is his example). This is what makes 1M-token contexts feasible, since global attention alone consumes too much memory at that length. In practice it creates a real systems challenge: full-attention layers have KV cache that grows linearly with context, while linear-attention layers keep a fixed-size state per sequence regardless of context length. How to carve up GPU memory between them becomes a first-class systems question. The straightforward answer — statically reserving X% for full attention and Y% for the rest — works but is suboptimal, because the ideal split depends on batch size and context length, both of which move dynamically during inference.

### 09:45 — Dynamic partitioning in vLLM
vLLM instead uses dynamic partitioning: one shared GPU memory pool, with each attention type getting its own allocator drawing from that pool. The full-attention allocator requests memory for a specific number of tokens; the linear-attention (KDA) allocator allocates one large block for the entire sequence. Logic on top dynamically shares the same memory space between the two and automatically rebalances so no GPU memory is wasted, meaning users don't have to reason about attention-type memory splits themselves.

### 10:55 — KV connectors and hierarchical cache for intermittent sessions
Managing KV cache inside GPU memory alone isn't enough. Agent sessions are long-lived and intermittent: the model generates output, then waits on tool calls or human responses, and during those waits the KV cache has to live somewhere. vLLM's KV connector abstraction lets idle KV cache be stored to external memory — CPU memory or disk — and brought back when needed. Considerable design effort went into making the abstraction work with third-party libraries such as Mooncake and with other KV transfer mechanisms like prefill disaggregation, where KV movement is dynamic and complex (prefill instance to decode instance, prefill instance to a distributed KV storage pool). The payoff is that in many-turn agent sessions, previous-turn tokens are never recomputed as long as storage allows.

### 13:01 — Token economics and diverse hardware
Kwon argues the economics of tokens are flipping: as models get smarter, the value of a token far exceeds the cost of generating it, so demand explodes — and there simply aren't enough GPUs in the world to serve it. The resulting question is whether all available compute on earth can be used to generate tokens efficiently. vLLM's answer is breadth: more than ten hardware backends today, with NVIDIA GPUs the major focus but also Google TPU, AMD GPU, and other industry chips, integrated through a plug-in structure that shares the vLLM core while letting vendors customize backend-specific parts. This is coherent precisely because the inference API layer is standardized — the same OpenAI or Anthropic API, with different silicon underneath. He skips the lessons-learned slide for time, noting only that new-hardware bring-up is getting easier thanks to coding agents but still effectively requires retaking the inference stack from the ground up.

### 15:04 — Summary
The agentic era stresses inference along three axes and vLLM answers each: large models with workload-aware model parallelism, long context with dynamic and hierarchical KV cache, and exploding token demand with diverse hardware backends. Everything shown is open source, with an invitation to contribute.

## Notable Quotes
- "What has changed a lot for agent is everything underneath it."
- "can we use all the available compute on earth to generate tokens efficiently?"
- "the takeaway is that basically there's no winner"
- "everything I showed you today is open source"

## Concepts Introduced
- [[vLLM]] — Open-source LLM inference engine started at UC Berkeley, providing offline batch and OpenAI/Anthropic-compatible online serving.
- [[Decode Context Parallelism]] — Parallelism over the KV cache during decode, with no counterpart in the training world.
- [[Workload-Aware Model Parallelism]] — Selecting and tuning a mix of parallelism strategies per model, cluster, and workload rather than a single default.
- [[Hybrid Attention Models]] — Models interleaving global attention with sliding-window or linear attention to make ~1M-token context feasible.
- [[Dynamic KV Cache Partitioning]] — One shared GPU memory pool with per-attention-type allocators that rebalance automatically instead of a static split.
- [[KV Connector]] — vLLM abstraction for offloading idle KV cache to CPU memory, disk, or external stores and fetching it back on demand.
- [[Prefill Disaggregation]] — Serving setup where separate GPU groups run prefill and decode, with KV cache transferred between them.
- [[Hardware Backend Plug-in]] — vLLM's extension structure letting 10+ accelerator vendors share the engine core while customizing backend-specific parts.
