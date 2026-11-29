---
type: Lecture Notes
title: "LLM Systems"
course: CME295 Transformers & Large Language Models
university: Stanford
lecture_id: "05"
video: https://youtube.com/watch?v=25KIyaeI_Fg
tags: [llm-systems, flash-attention, distributed-training, parallelism, inference-optimization, kv-cache, paged-attention, speculative-decoding, roofline-model]
timestamp: 2026-11-29T00:00:00Z
---

# LLM Systems

**Course:** Transformers & Large Language Models
**Video:** [YouTube](https://youtube.com/watch?v=25KIyaeI_Fg)

## TL;DR
This lecture is about how LLMs are actually trained and served on real hardware. It keeps coming back to two questions: **how do we make it fit** in limited GPU memory, and **how do we make it fast**? Afshine covers the single-GPU and training side. First comes FlashAttention, derived from scratch as an online softmax with running-max rescaling, which avoids materializing the n x n attention matrix in slow HBM. Then come the parallelism dimensions: data parallelism with ZeRO sharding, and tensor, pipeline, context and expert parallelism. Shervine covers inference. He frames latency as queueing + prefill + autoregressive decode (TTFT, TPOT, TTLT) and uses arithmetic intensity and the roofline model to show that decode is memory-bound. He then walks through KV caching, PagedAttention (block size around 16), GQA and MLA for shrinking the cache, and speculative decoding. For speculative decoding he proves on the board that rejection sampling recovers the target distribution exactly.

## Key Takeaways
- **GPU memory, not compute, is the first wall.** A 100B-parameter model in fp16 needs about 200 GB just for its weights, more than an H200's 141 GB of HBM. Training also has to store activations, gradients and Adam optimizer states.
- **FlashAttention is exact, not an approximation.** It rewrites softmax(s)·v as a ratio of two running sums (numerator and denominator), rescaled by exp(m_old − m_new) whenever the running max changes. Tiles of Q, K, V stream through fast SRAM, so the n x n score matrix is never written to HBM.
- **Recomputing can be faster than storing.** In the backward pass, FlashAttention recomputes attention scores instead of reading them back from HBM. FLOPs go up (75.2 vs 66.6 GFLOPs in the cited table) while wall-clock time drops sharply.
- **The "5D" of parallelism can be combined freely.** Data parallelism (with ZeRO sharding of optimizer states, gradients and parameters) splits the batch. Tensor, pipeline, context and expert parallelism split the model's computation by matrix, by layer, by sequence and by expert. Each one costs communication and leaves some devices idle.
- **Decode is memory-bound and prefill should be compute-bound.** Arithmetic intensity (FLOPs per byte moved) places each workload on the roofline. Generating one token at a time loads all the weights for very little compute. This is why output tokens cost roughly 5x input tokens across providers.
- **The KV cache is the central inference resource.** PagedAttention removes fragmentation by allocating fixed-size blocks through a lookup table. GQA cuts the number of KV heads (g=2 out of h=24 saves about 91% of the memory). MLA compresses keys and values into a single small shared latent per token.
- **Speculative decoding trades cheap verification for expensive generation.** A draft model proposes k tokens and the target checks them all in one parallel pass. Accepting with probability min(1, T(x)/D(x)), and resampling from the residual max(0, T−D) on rejection, reproduces the target distribution exactly.

## Detailed Notes

### Motivation: GPUs, FLOPs and the Two Questions [00:05–14:23]
- LLMs scale up the transformer decoder to billions or trillions of parameters and train on tens of trillions of tokens. Underneath, the two decoder layers (masked multi-head attention and the FFN) are just matrix multiplications, and GPUs excel at those because every output element (row·column dot product) can be computed in parallel across many cores.
- Two metrics to keep apart: **FLOPs** (count of floating-point operations, a compute budget) and **FLOP/s** (operations per second, a measure of hardware speed). This lecture uses the second one for the first time.
- H200 datasheet: compute in teraflops (depends on data type), **141 GB** of memory, and memory bandwidth on the order of TB/s.
- Back-of-envelope: 100B params × 2 bytes (fp16) = **200 GB**, which already exceeds one H200 before any activations, gradients or optimizer states.
- The organizing questions for the whole lecture: **(1) How do we make it fit? (2) How do we make it fast?**
- GPU memory hierarchy:
  - **HBM (high bandwidth memory):** off-chip, around 100 GB (the 141 GB figure), around 1 TB/s. Big but relatively slow.
  - **SRAM:** on-chip next to the compute units, around 100 MB, tens of TB/s. About an order of magnitude faster but far smaller.
  - Computation happens in the on-chip compute units. Naive attention has to write the n x n QKᵀ matrix to HBM. Even n=1,000 gives 1M entries per head, and n can reach tens of thousands.

### FlashAttention I: Deriving the Online Softmax [14:27–38:41]
- softmax(x)_i = exp(x_i) / Σ_j exp(x_j). The denominator needs the **whole row**, so naive attention runs as: load Q,K → compute S → write S to HBM → read S → softmax → write P to HBM → read P,V → output. That is three round trips through slow memory.
- Setup: a single query row of scores s = (s_1..s_n), where s_i = q·k_i, and value rows v_i. The goal is o = softmax(s)·v = Σ_i exp(s_i) v_i / Σ_j exp(s_j).
- Key observation: pull the sum into the numerator so that both pieces are **running sums**:
  - N_t = Σ_{i≤t} exp(s_i) v_i, with recurrence N_{t+1} = N_t + exp(s_{t+1}) v_{t+1}
  - D_t = Σ_{i≤t} exp(s_i), with recurrence D_{t+1} = D_t + exp(s_{t+1})
  - The output is N_n / D_n, computed in one pass and fused, with no full row stored.
- Worked example with 3 keys: N_1 = e^{s1} v1, D_1 = e^{s1}; then add e^{s2} v2 and e^{s2}; then e^{s3} v3 and e^{s3}; output = N_3/D_3.
- **Numerical stability:** exp of a large score overflows. Multiplying the numerator and denominator by the same constant c leaves the ratio unchanged, so choose c_t = exp(−m_t), where m_t = max_{i≤t} s_i is the **running max**.
  - Step 1: m_1 = s_1, N_1 = e^{s1−m1} v1, D_1 = e^{s1−m1}. Compute the exponent s−m first and then exponentiate, so c itself is never formed.
  - Step t+1: m_{t+1} = max(m_t, s_{t+1}).
    - N_{t+1} = N_t · exp(m_t − m_{t+1}) + exp(s_{t+1} − m_{t+1}) v_{t+1}
    - D_{t+1} has the same form.
  - Two ingredients: the **new scaling** for the incoming element, plus a **rescale of everything summed so far** by c_{t+1}/c_t = exp(m_t − m_{t+1}). This keeps a single consistent constant across the whole sum.
- Underflow is harmless. If exp(m_t − m_{t+1}) rounds to 0, the earlier terms really were negligible next to the new maximum. Overflow is the dangerous case, because a huge term actually contributes to the sum.

### FlashAttention II: Tiling, Recomputation and Versions [38:41–50:47]
- In practice, small blocks (q_i, k_j, v_j) are moved into SRAM and N and D are updated there. Iterating over all key and value blocks fills in the output without **ever materializing the n x n softmax matrix** in HBM, which means far fewer HBM reads and writes.
- **Backward pass:** gradients need the attention matrix. Rather than storing it in HBM during the forward pass and reading it back, FlashAttention **recomputes it on the fly** in SRAM with the same fused trick.
  - Cited table: FlashAttention uses **more** GFLOPs (75.2 vs 66.6 for standard attention) but much lower runtime.
  - Lesson: when an intermediate is huge and lives in slow memory, discarding it and recomputing it can be faster than storing it.
- **Exactness:** dividing N by D gives exactly standard softmax attention. The method only exploits the asymmetry between HBM and SRAM read/write speeds.
- Forward-pass fusion helps at both training and inference time. Backward-pass recomputation is training-only. (At inference, avoiding redundant recomputation across steps is the KV cache's job, covered later.)
- FlashAttention 2/3/4 add further optimizations and are tuned to particular GPU generations: Hopper (H100/H200) and Blackwell (B100/B200).
- Recap. **Fit:** no n x n matrix stored. **Fast:** HBM traffic avoided.

### Why Training Needs Many GPUs; Data Parallelism and ZeRO [50:48–01:00:19]
- What has to be held in memory during training:
  1. **Parameters**: billions to trillions.
  2. **Activations** from the forward pass. These grow with model size, **sequence length** (every token gets its own activations, and tokens interact through attention) and **batch size**.
  3. **Gradients** from the backward pass.
  4. **Optimizer states**: Adam-style optimizers keep several extra quantities per parameter.
- **Data parallelism:** split the batch across devices and run forward and backward passes on each sub-batch, then synchronize the gradient updates. The naive version replicates parameters, gradients and optimizer states on every device, which is highly redundant.
- **ZeRO (Zero Redundancy Optimizer):** **shard** those quantities across GPUs instead of duplicating them. Optimizer states can be sharded first, then gradients, then parameters (the ZeRO-3 variant). This is not a free lunch: a device fetches the parameters it lacks from its peers when it needs them, which adds communication cost.
- Q&A: why is sharding optimizer state *not* model parallelism? Under ZeRO, **all of a sub-batch's computation runs on one device**, which pulls the missing parameters through communication. Each GPU only stores the gradients and optimizer states for its own parameter shard. Model parallelism instead places *different parts of the computation* on different devices.
- Q&A: doesn't fetching parameters cost time? Yes. But the choice is between training slowly and not being able to train at all.

### Model Parallelism: Tensor, Pipeline, Context, Expert [01:00:19–01:09:49]
- **Tensor parallelism:** split the matrix multiplications themselves.
  - Attention heads are independent, so each device computes one or more heads plus its share of the projection, and the results are combined.
  - In the FFN, matrix A is split along one axis and B along the other, so the two matmuls chain without intermediate gathers.
  - It can be combined with data parallelism. The choice is not either/or.
- **Pipeline parallelism:** split by **layers**. Device 0 runs the first stages and sends activations forward, while keeping what it needs for its own backward step. The problem is the **bubble**: device 0 sits idle until the backward pass returns to it. Many scheduling strategies exist to shrink the bubble (not covered).
- **Context parallelism:** split by **sequence length**. Each device owns a group of queries and computes the matching K and V. Devices attend locally, then pass their K and V to a neighbor and repeat until every query has seen every key. Two-device example: device 1 holds q1, k1, v1, device 2 holds q2, k2, v2; they compute locally, then swap K and V.
- **Expert parallelism** (for MoE models, Lecture 02): put different experts on different devices. Tokens run attention on their assigned device. At the FFN the router picks an expert, the token is sent to the device hosting it, and the result comes back.
- The **"5D" parallelism**: data, tensor, pipeline, context, expert. They can be mixed. Pushing parallelism to the limit costs device utilization (GPUs are rented by the hour) and communication (for example, ZeRO-3 parameter gathers).
- Recap. **Fit:** distribute parameters, activations, gradients and optimizer states across GPUs. **Fast:** process batches in parallel (DP) and parallelize the model's computation (MP).

### Inference Latency: Prefill vs Decode, Metrics and Pricing [01:09:54–01:16:26]
(Shervine takes over.)
- Warm-up: is a 10-token prompt with a 10k-token output faster than a 10k-token prompt with a 10-token output? **The second is faster.** The prompt is processed in parallel (teacher-forcing style), while every output token needs its own sequential autoregressive step.
- Latency decomposition: **T_queue** (batching and scheduling across users, not covered), then **T_prefill** (compute keys and values for all prompt tokens in parallel, fast per token), then autoregressive **decode** (the slow part).
- Metrics:
  - **TTFT (time to first token)**, roughly queue + prefill.
  - **TPOT (time per output token)**.
  - **TTLT (time to last token)**.
  - Infra teams watch TTFT and TPOT most closely. TTLT depends heavily on the workload (long reasoning traces, users asking for long stories) and is less a measure of system quality.
- Prefill is "fast" in per-token terms. Prompt and system-prompt caching from earlier turns hides more of it.
- **Pricing:** across major labs, output tokens cost about **5x** input tokens (an empirical pattern, not a law). That gap reflects how expensive decode is.
- Serving objectives: **fast** (TTFT ≤ τ1, TPOT ≤ τ2) and **cheap** (cost ≤ some budget).

### Arithmetic Intensity and the Roofline Model [01:16:26–01:22:50]
- **Computational throughput:** peak FLOP/s from the spec sheet. It depends on data type, since lower precision gives more operations per second.
- **Memory bandwidth:** how fast data moves from HBM to SRAM and the compute units.
- **Arithmetic intensity** = FLOPs performed / bytes moved.
- Orders of magnitude on the GPU diagram: HBM around 100 GB, SRAM around 100 MB, bandwidth around TB/s, compute around thousands of TFLOP/s (depending on data type). Why not make SRAM bigger? On-chip SRAM takes much more physical area, so it is a design trade-off.
- **Roofline model:** plot achievable FLOP/s against arithmetic intensity.
  - Left of the **ridge point**, performance rises linearly: it is memory-bound and limited by bandwidth.
  - Right of it, performance is flat: it is compute-bound and capped at peak FLOP/s.
  - The ridge point is where a workload is neither memory-bound nor compute-bound. Plots are usually log-scale, so the line appears not to start at 0.
- **Decode is memory-bound:** all the weights are loaded to predict a single token, which means low arithmetic intensity.
- **Prefill should be compute-bound** if it is implemented well (for example with FlashAttention): many tokens are processed in parallel per byte loaded.

### KV Caching and PagedAttention [01:22:51–01:28:04]
- **KV cache:** past tokens' keys and values are reused when attending from new tokens, so they are cached rather than recomputed. Provider pricing shows **cached input at about 1/10** the price of fresh input. That discount is for *cross-turn* prompt caching (earlier conversation turns already computed by the provider). The within-generation KV cache used during decode is already built into the output price.
- **Fragmentation problem:** providers advertise a maximum output length. A naive allocator reserves one contiguous block of that maximum size per request. Real completions are usually much shorter, so the reserved memory stays allocated but unusable. At scale, large amounts of memory end up neither used nor usable for new requests, however small their prompts.
- **PagedAttention:** allocate the KV cache in **fixed-size blocks of B tokens**, mapped through a **lookup table** (logical to physical) that records where each request's keys and values live. Fragmentation is then limited to within one block.
  - Trade-off: a small B means huge metadata, and a large B brings fragmentation back.
  - **B = 16** is the typical choice in practice.

### Shrinking the Cache: GQA and MLA [01:28:04–01:32:50]
- **MHA** has h query heads and h K/V projections. **GQA** uses only g K/V projections, with each K/V head shared by a group of query heads.
  - g = h gives MHA back. g = 1 gives **MQA**, which is usually too inexpressive.
  - Example: h = 24, g = 2 means KV memory shrinks by 1 − 2/24, about **91%**. g = 2 is used in a recent Qwen model.
  - g is chosen by grid search and ablations. Values close to h bring only marginal quality gains.
- **MLA (multi-head latent attention)** goes further and can replace GQA. Instead of storing 2g (or 2h) vectors per token, it stores **one small latent vector per token**.
  - It applies a LoRA-like low-rank factorization: a down-projection produces the latent, and learned up-projections ("decoders") reconstruct per-head keys and values when needed.
  - The trick is that the down-projection is **shared across all heads and across both K and V**, so only that single compact latent goes into the cache.

### Speculative Decoding [01:32:51–01:46:52]
- Idea: generating tokens is slow (sequential), but **verifying them is cheap**, because a sequence can be fed in parallel as in prefill or training. So a **draft model** proposes k tokens d_1..d_k, and the **target model** scores the prompt plus all the drafts in one forward pass.
- Acceptance rule for each draft token x, with draft probability D(x) and target probability T(x):
  - If T(x) ≥ D(x), accept.
  - Otherwise accept with probability T(x)/D(x). Together this is P(accept | x) = min(1, T(x)/D(x)).
  - On rejection, stop and sample a replacement from the **residual distribution** max(0, T(x) − D(x)) / Σ_{x'} max(0, T(x') − D(x')). This is a form of **rejection sampling**.
- **Proof that the output follows T exactly** (derived on the board):
  - Law of total probability: P(X=x) = P(accepted, d=x) + P(rejected)·P(X=x | rejected).
  - Accepted term: D(x)·min(1, T(x)/D(x)) = min(D(x), T(x)).
  - P(rejected) = 1 − Σ_{x'} min(D(x'), T(x')). Write 1 = Σ_{x'} T(x') to get Σ_{x'} max(0, T(x') − D(x')), which is exactly the residual's normalizer, so it cancels.
  - P(X=x) = min(D(x), T(x)) + max(0, T(x) − D(x)) = T(x). Check the two cases D ≥ T and T > D.
- **Bonus token:** the target's forward pass also yields the next-token distribution after the last accepted draft, so one extra token comes for free.
- Rejections waste every draft token after the rejection point, so the draft and the target need to be **aligned**:
  - **Knowledge distillation:** train the small draft on the target's next-token distributions (Lecture 03).
  - **Multi-token prediction:** one LLM is both draft and verifier. It trains k linear+softmax heads instead of one, uses the k heads to draft, and uses the first (standard next-token) head to verify.
- Recap. **Fit:** PagedAttention, fewer KV heads (GQA), smaller KV representations (MLA). **Fast:** generate several tokens per step (speculative decoding).
- Closing: inference metrics take up about 2/3 of the homepage of Artificial Analysis (a benchmark aggregator), which shows how much users care about speed and cost.

## Notable Quotes
- "Throughout this lecture, we'll try to answer two key questions, which are, how do we make the model fit within the piece of hardware? And the second question is, how do we make it fast?" — Afshine [08:50]
- "If something is very, very small, if you cannot represent it, you just set it to 0, and problem solved." — Afshine, on underflow in the online softmax [34:31]
- "It is sometimes worth it... to just discard these results and recompute that results on the fly again to lead to these speedups." — Afshine [44:02]
- "I want to emphasize, is an exact method. We're not approximating anything." — Afshine [45:46]
- "Verifying tokens is cheap because you can input them all in parallel, but generating them is slow." — Shervine [01:33:30]

## Concepts Introduced
- [[Flash Attention]]: exact, IO-aware attention that tiles Q/K/V through SRAM and never stores the n x n matrix in HBM
- [[Online Softmax]]: running numerator and denominator with running-max rescaling, computing softmax·V in one pass
- [[Activation Checkpointing]]: recomputing intermediates in the backward pass instead of storing them
- [[FSDP/ZeRO]]: sharding optimizer states, gradients and parameters across data-parallel workers
- [[Tensor Parallelism]]: splitting matmuls and attention heads across devices
- [[Pipeline Parallelism]]: splitting layers across devices, which leaves pipeline bubbles
- [[Context Parallelism]]: splitting the sequence and rotating K/V between devices
- [[Expert Parallelism]]: placing MoE experts on different devices and routing tokens to them
- [[Time to First Token]]: queue plus prefill latency, a key serving SLO alongside TPOT
- [[Arithmetic Intensity]]: FLOPs per byte moved, which sets memory- vs compute-boundness
- [[Roofline Analysis]]: the throughput vs intensity plot with a ridge point; decode is memory-bound
- [[PagedAttention]]: block-allocated KV cache (B≈16) with a lookup table to stop fragmentation
- [[Grouped-Query Attention]]: g shared K/V heads across h query heads, cutting the KV cache by 1 − g/h
- [[Multi-Latent Attention]]: a single shared low-rank latent per token replaces per-head K/V in the cache
- [[Speculative Decoding]]: draft-then-verify with a rejection-sampling rule that exactly matches the target distribution

## Connections to Other Lectures
- **Lecture 01 (Transformers):** the self-attention softmax(QKᵀ/√d)V that FlashAttention reorganizes, and the decoder blocks that get parallelized.
- **Lecture 02 (Large Language Models):** MHA, MQA and GQA return here as KV-cache optimizations. MoE motivates expert parallelism. FLOPs vs FLOP/s and the sampling strategies appear again.
- **Lecture 03 (LLM Training):** LoRA's low-rank factorization reappears inside MLA. Pretraining scale motivates distributed training. Distillation is used to align draft models for speculative decoding.
- **Lecture 04 (RL with LLMs):** RL rollouts are decode-heavy, so KV caching, PagedAttention and speculative decoding speed up GRPO and PPO generation.
- **Lecture 06 (AI Agents):** long agent contexts and multi-turn tool use rely on prompt/KV caching (cached input at about 1/10 the price) and drive context-compaction strategies.
- **Other courses:** CS336 covers arithmetic intensity, GQA/MQA and sliding-window attention as inference-motivated architecture choices (CS336 Lecture 03), with fuller treatments of GPUs/kernels, parallelism and inference in its systems lectures.

## Open Questions
- How do FlashAttention 2/3/4 change the work partitioning to exploit Hopper and Blackwell features, and how much of the gain comes from each change?
- Which pipeline schedules best shrink the bubble, and how do practitioners pick the mix of the five parallelism dimensions for a given cluster?
- How much quality does MLA give up compared with GQA at equal cache size, and how does it interact with RoPE?
- What acceptance rates do distilled drafts and multi-token-prediction heads reach in practice, and how does the best draft length k depend on that rate?
- Why has the output/input price ratio settled near 5x, and how will prefill/decode disaggregation or SRAM-heavy chips change it?
