---
type: Talk Notes
title: "Building Frontier Inference and Training Infra for Agents: A Case Study of SGLang and Miles"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "86"
speaker: Banghua Zhu
speaker_org: RadixArk
track: atlas
session_type: talk
video: https://youtube.com/watch?v=-ixqcjGixyE
tags: [sglang, inference-engine, agentic-infrastructure, kv-cache, reinforcement-learning, long-context, train-inference-mismatch, low-precision-training]
timestamp: 2026-08-13T00:00:00Z
---

# Building Frontier Inference and Training Infra for Agents: A Case Study of SGLang and Miles

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Banghua Zhu (RadixArk)
**Video:** [YouTube](https://youtube.com/watch?v=-ixqcjGixyE)

## TL;DR
Banghua Zhu presents RadixArk's two open-source pillars — SGLang for inference and Miles for reinforcement learning — arguing that 2026 is "the year of agentic infrastructure," where inference demand is exploding with uniquely agentic characteristics and post-training is still early but unforgiving of detail. On the inference side, agentic workloads impose three pressures: very high prefix-cache reuse, trillion-parameter models, and 1M-token context as the new norm; SGLang answers with a hybrid KV cache for new hybrid architectures, HiCache tiering from HBM to DRAM to external storage, 5D-plus parallelism with prefill/decode (and encoder) disaggregation, chunked pipeline parallelism, sequence-splitting context parallelism, and HiSparse sparse attention — yielding a day-zero-best GLM 5.2 deployment that improved 2.2x over time to ~500 tokens/sec/user. On the training side, Miles (a fork co-evolving with Slime, using SGLang as the rollout engine and Megatron as the training backend) targets diverse hard-to-execute RL environments, train/inference mismatch, and throughput, with deterministic kernels for zero-KL matching, chat-template alignment, rollout routing replay, truncated importance sampling, fully async RL, and 8-bit/4-bit low-precision rollout including NVFP4. The through-line is that silent train/inference divergence quietly turns on-policy RL off-policy and wrecks training runs, so correctness must be engineered, not assumed.

## Key Takeaways
- RadixArk's mission is to make frontier-level AI infrastructure open and accessible; SGLang is its production inference engine and Miles its enterprise-grade RL/post-training framework.
- The SGLang ecosystem spans LLM/VLM inference, SGLang Diffusion (image/video, plus VLA and world models), and SGLang Omni (ASR/TTS), with day-zero model support across NVIDIA, AMD, TPU, Trainium, and Intel hardware.
- Miles is forked from and co-evolves with Slime — the framework Zhipu AI built with the SGLang community for GLM-series training — and natively pairs SGLang rollout with NVIDIA Megatron training.
- Three agentic-inference pressures: high cache reuse (DeepSeek-style low cache-hit pricing makes hit rate a cost lever), trillion- to multi-trillion-parameter models, and 1M-token context as the norm.
- SGLang's cache answers are a hybrid KV cache that keeps prefix caching working on new hybrid model architectures, and HiCache, which tiers KV cache from HBM down to DRAM and external storage.
- Long-context handling uses chunked pipeline parallelism (chunking a long prompt instead of prefilling it all at once) plus a second chunking dimension that splits sequences across GPUs, and HiSparse, which processes full KV through a hot buffer for lower memory and higher throughput.
- On GLM 5.2, SGLang was already best-in-class at day zero and reached over 2.2x further improvement, up to ~500 tokens per second per user.
- Train/inference mismatch is the central RL correctness problem: mismatch between engines "silently turns your RL to be more off policy" — mitigated with deterministic kernels for exact zero-KL match, chat-template fixes for multi-turn agentic conversations, rollout routing replay, and truncated importance sampling for large-scale MoE.
- Miles natively supports open RL environments including Harbor, OpenAI, Prime Intellect, verifiers, Daytona, Nemo Gym, and AgentAI (used for recent Kimi K2 post-training), and every new model gets an in-house training run verifying KL stays controlled and reward goes up.
- Throughput work includes mature fully async RL (overlapping and disaggregating rollout and training) and heavy investment in low-precision training: 8-bit and 4-bit rollout with quantization-aware training on the backend, including NVFP4 native rollout with no reported performance loss.

## Detailed Notes

### 00:02 — RadixArk's mission and the two projects
Zhu opens by framing RadixArk's mission as making frontier-level AI infrastructure open and accessible to everyone, pursued entirely through open source. Two artifacts carry that mission: SGLang, the inference engine now adopted as a production serving stack "all over the places," and Miles, the newer RL framework positioned as production-grade, frontier-level infrastructure for post-training. The pairing is deliberate — inference and post-training are treated as one stack rather than two independent problems.

### 00:37 — The SGLang ecosystem and hardware breadth
SGLang is described as a production-grade open-source inference engine covering language and vision-language models, extended by SGLang Diffusion for image and video generation (also serving VLA and world-model inference) and, more recently, SGLang Omni for audio-side ASR and TTS. The whole ecosystem is optimized for agentic workloads, offers performant day-zero support for newly released models, and runs broadly across NVIDIA, AMD, TPU, Trainium, and Intel.

### 01:21 — Miles, Slime, and the training stack
Miles is RadixArk's enterprise-grade RL framework, forked from and co-evolving with Slime — the project Zhipu AI built together with the SGLang community for GLM-series model training, and therefore battle-tested at very large production training scale. Miles adds features for the latest NVIDIA and AMD hardware and provides day-zero support for open models including Kimi, GLM, Thinking Machines' releases, and NVIDIA's Nemotron, so a model can be trained and customized the day it ships. Architecturally, Miles uses SGLang as the rollout stage and NVIDIA Megatron as the training stage.

### 02:15 — Adoption and ecosystem collaborations
Both projects are already widely adopted by hardware companies, hyperscalers, enterprises, AI labs (especially new labs), developer-tool companies, and neoclouds. Named collaborations include close work with Google Cloud to improve throughput of their internal inference stack, and Cloudflare, IBM, xAI, and Meta all using SGLang as a backend for their inference engines.

### 02:56 — 2026 as the year of agentic infrastructure
Zhu's framing thesis: on the inference side demand is exploding and the challenges are unique to agentic workloads; on the training side every detail matters and the field is still early, but everything has to be done right so that post-training doesn't damage the base model's generalization capability.

### 03:24 — Three agentic-inference challenges
First, high cache reuse. Agentic traffic is heavily prefix-repetitive, and DeepSeek's low cache-hit pricing made cache hit rate a direct lever on total serving cost. Second, model scale: the field is moving to trillion-parameter models, which stresses the open-source stack. Third, context length — 1M tokens is now the norm, demanding dedicated super-long-context optimization.

### 04:08 — Cache: hybrid KV cache and HiCache
SGLang's two cache technologies address reuse. The hybrid KV cache is designed for the recent wave of hybrid model architectures so that prefix caching keeps working rather than silently degrading on new designs. HiCache is a tiered cache system that moves KV cache down from HBM to DRAM and further to external storage, giving an efficient policy for shuttling cache between memory layers. On a coder-model deployment, this combination substantially improved cache hit rate, time-to-first-token, and throughput.

### 05:01 — Scaling to trillion-parameter models
Standard 5D parallelism (data, tensor, context, pipeline, expert) is table stakes; SGLang adds newer strategies such as DP attention and DCP/PCP context parallelism. Deployment topology has also evolved: teams start collocated, move to prefill/decode disaggregation as scale grows and prefill/decode load becomes imbalanced, and for vision-language models extend to EPD, which additionally disaggregates the encoder. Runtime optimizations layer on top — speculative decoding from Eagle and MTP through DeepSeek's newer DeepFlash and sparse variants, plus scheduling work including the overlap scheduler and the recent Spec V2 for better native speculative-decoding speedup.

### 06:17 — Long context: chunking, sequence parallelism, HiSparse
For 1M-token windows, chunked pipeline parallelism avoids sending an entire prefill sequence at once — the long prompt is broken into smaller chunks processed in parallel. A second, orthogonal chunking dimension splits sequences across GPUs. Sparse attention work in HiSparse processes the full KV through a hot buffer so sparse attention occupies less memory and delivers much higher throughput.

### 07:26 — Results and inference summary
The concrete payoff: on GLM 5.2, SGLang's day-zero performance was already the best available, and continued tuning delivered over 2.2x improvement, reaching up to roughly 500 tokens per second per user. Zhu summarizes SGLang as consistently first to bring new techniques into large-scale production — RadixAttention, sparse/speculative decoding, PD disaggregation, sparse attention, native RL support via Miles, and most recently the DeepFlash, DeepSparse, and HiSparse family.

### 08:18 — Agent training challenges
Three problems dominate long-context agent training. Environments are far more diverse than "more tool calls, longer context" — some are hard to execute at all, and some require large experiments just to produce a reward signal. Train/inference mismatch is a hot topic in frontier labs: a large mismatch between the rollout and training engines naturally and silently turns RL off-policy and hurts the whole run. Third, throughput determines iteration speed on RL experiments and GPU utilization.

### 09:16 — Environments and correctness engineering
For environments, RadixArk works directly with most environment suppliers; Miles natively supports Harbor, OpenAI environments, Prime Intellect, verifiers, Daytona, Nemo Gym, and AgentAI (used for recent Kimi K2 post-training). For correctness, the biggest Miles focus, the mitigations stack up: deterministic kernels in the inference engine as the prerequisite for exact zero-KL match between inference and training engines; chat-template fixes so multi-turn agentic templates align token-for-token with prior turns' tokens; and algorithmic fixes including rollout routing replay and truncated importance sampling, which enable stable large-scale MoE RL. Finally, an engineering discipline: every newly supported model gets an in-house training run verifying KL stays controlled and reward goes up before users are asked to trust it.

### 11:06 — Throughput: async RL and low-precision rollout
Miles has mature support for fully async RL, which relative to the synchronous case overlaps rollout and training time and disaggregates the two stages for better GPU utilization. RadixArk also invests heavily in low-precision training, running rollout in lower precision while the training backend uses quantization-aware training — natively supporting 8-bit and 4-bit, including recent work with a partner to support NVFP4 native rollout with no performance loss. Zhu closes by inviting contributions and feedback on both projects.

## Notable Quotes
- "The mission of RadixArk is to make frontier level AI infrastructure open and accessible to everyone."
- "2026 is actually the year of agentic infrastructure."
- "If you have very large train inference mismatch between different engine, then that will naturally and silently turn your RL to be more off policy and hurt your entire training run."
- "Whenever we support new models... we always have our own in-house training run to make sure the KL is controlled, the reward goes up, so that people can use the framework directly without any concern."

## Concepts Introduced
- [[SGLang]] — Production-grade open-source inference engine for LLM, VLM, diffusion, and audio models, optimized for agentic workloads across many hardware backends.
- [[Miles]] — RadixArk's enterprise-grade RL post-training framework, forked from and co-evolving with Slime, pairing SGLang rollout with Megatron training.
- [[HiCache]] — Tiered KV cache system that spills cache from HBM to DRAM to external storage to raise prefix-cache hit rate.
- [[Prefill-Decode Disaggregation]] — Deployment mode separating prefill and decode (and, for VLMs, the encoder) onto distinct resources to handle imbalanced load at scale.
- [[Chunked Pipeline Parallelism]] — Long-context prefill technique that splits a long prompt into chunks processed in parallel instead of prefilling the whole sequence at once.
- [[Train-Inference Mismatch]] — Divergence between the rollout engine and training engine that silently makes RL off-policy and destabilizes training.
- [[Fully Async RL]] — RL execution mode that overlaps and disaggregates rollout and training stages to maximize GPU utilization and iteration speed.
- [[Low-Precision Rollout]] — Running RL rollout at 8-bit, 4-bit, or NVFP4 precision with quantization-aware training on the backend, without performance loss.
