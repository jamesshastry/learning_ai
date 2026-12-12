---
title: "Inference Engineering"
author: Philip Kiely
publisher: Baseten Books
year: 2026
isbn: 979-8-9943597-2-3
url: https://www.baseten.co/inference-engineering/
tags: [inference-engineering, llm-serving, vllm, quantization, speculative-decoding, kv-cache, gpus, cuda, disaggregation]
---

# Inference Engineering

**Original:** [Baseten](https://www.baseten.co/inference-engineering/)

**Author:** Philip Kiely | **Publisher:** Baseten Books, 2026

---
## Preface (pp. 9–14)

### TL;DR
Inference — serving generative AI models in production — is the most valuable category in the AI industry, yet inference engineering was nearly nonexistent at ChatGPT's launch (November 30, 2022, "a few hundred" practitioners at labs like OpenAI, Midjourney, Anthropic, Google, NVIDIA). The expected future of a handful of closed-model API vendors never arrived: a Cambrian explosion of 2M+ open models on Hugging Face means every engineer can deploy their own intelligence, so every company building differentiated AI products now needs an inference strategy.

### Key Concepts
- Closed vs. open models: closed = proprietary weights unavailable (e.g., GPT-5, Claude Sonnet); open = publicly available weights (e.g., Llama, DeepSeek), usually MIT or permissive license, though some restrict commercial use.
- The intelligence gap closed in December 2024 with DeepSeek V3 and R1; since then new closed models are matched by open models within months or weeks, with occasional open models (e.g., Kimi K2 Thinking) briefly exceeding closed models.
- Capability-threshold dynamics: closed models first unlock product categories (customer-service voice agents, AI IDEs — slow, expensive, unreliable at first); open models then cross the same thresholds, and fine-tuning lets builders cross faster or exceed closed quality for their domain.
- Why switch to open models: latency (closed APIs are built for throughput; open models can be optimized for real-time), availability (GPT/Claude APIs stuck at two nines vs. four nines or better achievable with dedicated open-model deployments), cost (open models often at least 80% less expensive at scale).
- Broad adoption: AI-native startups (Cursor, Clay, Gamma, Mercor), digital natives (Notion, Superhuman), blended research/engineering teams training their own foundation models (World Labs, Writer, Mirage), plus enterprise/regulated adoption (OpenEvidence, Abridge, Ambience in healthcare).

### Notable Techniques/Frameworks
- None yet (scene-setting); context is the author's four years at Baseten powering mission-critical inference, interviews with the Baseten engineering team, talks at NVIDIA GTC, PyTorch Conference, AWS re:Invent, AI Engineer World's Fair.

### Key Takeaway
Open weights plus inference engineering give product builders control over latency, reliability, and economics — making inference skill the lever for differentiated, competitive AI products.

## Chapter 0: Inference (pp. 15–22)

### TL;DR
Inference is the second phase of a generative model's lifecycle (after training), and unlike classic ML inference (e.g., XGBoost on lightweight CPUs), generative-AI inference cannot be done well by just putting weights on GPUs — it requires three cooperating layers: runtime (single-instance performance), infrastructure (multi-cluster/region/cloud scaling with uptime), and tooling (the right abstraction between black-box API and raw compute).

### Key Concepts
- Three layers: Runtime (one model on one GPU-backed instance, as performant as possible) → Infrastructure (autoscaling, then capacity past ~a few hundred GPUs, ending in a global unified compute pool; multi-cloud also buys reliability and near-user latency) → Tooling (developer experience between "weights in, API out" black box and raw compute/network/disk primitives).
- Runtime technique roster: batching (weave requests token-by-token in parallel for throughput), caching (KV-cache prefix re-use), quantization (lower precision to gain compute, cut memory), speculation/speculative decoding (draft-and-validate >1 token per forward pass in decode), parallelism (multi-GPU without new bottlenecks), disaggregation (split LLM prefill and decode onto independently scaling workers).
- Infrastructure scaling ladder: autoscaling (when/how fast to add/remove replicas) → capacity (spread across regions and clouds past a few hundred GPUs) → silos (starved vs. idle clusters) → global unified pool of compute.
- Applies across modalities: vision-language, embedding, ASR, speech synthesis, image and video generation — many reuse LLM architectures and the same tools, while image/video models have their own architectures and optimizations.

### Notable Techniques/Frameworks
- Software stack: CUDA → PyTorch → inference engines vLLM, SGLang, TensorRT-LLM; kernels such as FlashAttention with significant gains; NVIDIA Dynamo for large-scale distributed serving.
- Infrastructure pattern: unified global capacity across multiple cloud providers (Fig. 0.3); speculation diagrammed as a latency optimization (Fig. 0.2).
- Roadmap: Ch. 1 Prerequisites (use case, latency/cost budgets, model selection/eval); Ch. 2 Models (architectures, bottlenecks, attention); Ch. 3 Hardware (GPU specs, NVIDIA datacenter SKUs, other accelerators); Ch. 4 Software (CUDA→PyTorch/Transformers/Diffusers→engines→Dynamo); Ch. 5 Techniques (quantization, speculative decoding, KV-cache re-use, parallelism, disaggregation); Ch. 6 Modalities (voice/visuals); Ch. 7 Production (ops + apps); Appendices A (glossary), B (resources). Book finished January 2026.

### Key Takeaway
Fast, cheap, reliable generative-AI serving comes from stacking runtime optimizations, global infrastructure, and productive tooling — and this book maps all three layers.

---

## Chapter 1: Prerequisites (pp. 23–38)

### TL;DR
Inference engineering is the practice of serving generative models fast and cheaply at scale by finding the right balance among latency, throughput, and quality for a specific product. Before optimizing, teams should pin down model requirements, application interface, latency budget, unit economics, and usage patterns; early-stage products should stay on shared pay-per-token APIs and only move to dedicated GPU deployments when scale, specialization, or multi-model orchestration demands it.

### Key Concepts
- Optimization = tradeoffs, not maxima: balance latency, throughput, and quality; specialize the system to the model, product, and traffic (NFL-player vs. sumo/sprinter/powerlifter analogy).
- Know your constraints first: model(s) to serve; input/output interface; end-to-end latency budget; per-request/per-user/per-month unit economics; concurrent users and usage patterns (e.g., business-hours peaks).
- Shared vs. dedicated inference: shared = public API endpoint, pay per million tokens, zero overhead, always available, minimal work, but linear cost scaling, provider-capped uptime, noisy neighbors, no control over latency/quality/rate limits; dedicated = rent GPUs (or on-prem), pay per GPU-hour, full control, but larger engineering surface and higher spend floor. Switch only on clear business need.
- Three drivers to go dedicated: scale (GPU-hour cheaper than per-token at volume); specialization (custom/fine-tuned model, strict latency or uptime needs); orchestration (multi-model, multi-step pipelines where colocating cuts network latency and deployment complexity).
- Most AI-native apps are vertical (code editors, customer-service agents) — add constraints by getting specific; only foundation-model vendors and inference platforms must build at full generality.
- App taxonomy and what matters: agents (one user action triggers many inference calls); chat with RAG (time to first token makes chat feel fast); voice/real-time translation (end-to-end latency for natural conversation); media/virtual try-on (quality vs. speed); search/legal discovery (offline corpus fill vs. online requests); RecSys (consistent latency at high volume); IDE tab completion (full chunk at typing speed); moderation/safety scanning (high throughput for cost-effective checks).
- Online vs. offline: online (chat, completion, voice) optimizes latency for an impatient waiting user; offline batch (catalog podcast transcription, document embedding/conversion, corpus prep for training) optimizes throughput — more requests/hour in parallel even if each request is slower. Same model (e.g., Whisper for dictation vs. batch transcription) may deserve two separate deployments.
- Consumer vs. B2B: consumer = cost-sensitive, spiky/viral traffic, prioritize marginal cost and flexibility with decent latency/availability; B2B = better margins, steadier usage, mission-critical/revenue-path software demands low latency and high availability. Both face compliance limits: data sovereignty (GPU region), user privacy, regulatory compliance — work with security/legal.
- Model selection dominates performance: same hardware/runtime, smaller model = faster and cheaper; choosing the model matters more than the runtime engine or speculation algorithm. Early stage: use frontier pay-per-token APIs (book names Kimi, DeepSeek, plus closed GPT and Gemini); at scale: find or create the smallest model smart enough for the task, and prefer popular architectures for broad inference-engine support.
- Measuring LLM performance: TTFT (time to first token, compute-bound prefill; lower = better latency) vs. TPS (tokens per second, bandwidth-bound decode; higher = better). Disambiguate TPS: perceived TPS (per-user latency) vs. total TPS (whole-service throughput) vs. inter-token latency — ITL of 10 ms = 100 tok/s per user. TTFT/TPS fit streamed chat; for agent tool calls measure total response time.
- Latency percentiles: LLM response times are right-skewed, so means hide outliers; report P50 (median, 1-in-2 slower), P90 (1-in-10), P95 (1-in-20), P99 (1-in-100). Drive down averages and P90/P99 for reliability — one slow request in ten destroys trust even if the mode feels snappy.
- Inference-only vs. end-to-end: on-GPU token time measures model-performance work; end-to-end (network + queue time) measures user-perceived speed. Fast inference but slow end-to-end means fix infrastructure, not the model.

### Notable Techniques/Frameworks
- Model evaluation (evals): systematic, product-specific measurement of model intelligence — prerequisite for inference work; ensures the model is useful before optimizing it and baselines quality since optimizations can regress it. Distinct from generic benchmarks (MMLU, SWE-bench), which are saturated/gamed (Goodhart's Law: "when a measure becomes a target, it ceases to be a good measure"); Elo head-to-head win rate is a better general gauge but no substitute for own-app evals. Tips: look at your data, be precise about hardest cases, use existing tools (tooling in Appendix B).
- Fine-tuning: retrain foundation-model weights on new domain data, same architecture; a tiny fine-tuned model (a few billion parameters) can match hundred-billion-parameter general coding models on a constrained task — book's example is English-to-SQL text-to-SQL. Needs clean scope, strong evals, high-quality labeled data.
- Distillation: train a small "student" on the large "teacher's" full probability distributions (not just input-output pairs as in synthetic-data fine-tuning) to emulate its behavior, good and bad. Less used in practice than fine-tuning; frontier labs usually train small models independently to avoid inheriting large-model biases, but distill when only a large model exists. Examples: DeepSeek-R1 (671B parameters, released January 2025) distilled onto Llama 3 and Qwen 2.5 architectures — similar reasoning behavior, worse benchmark scores, but small and reuseable with existing Llama/Qwen performance tooling; also Whisper and image-generation distills popular on Hugging Face.

### Key Takeaway
Pick the smallest model that passes your own evals (via fine-tuning or distillation when possible), stay on shared APIs until scale or specialization forces dedicated GPUs, and measure what users feel — TTFT plus P90/P99 end-to-end latency — optimizing latency for online paths and throughput for offline ones.

---

## Chapter 2: Models part 1 — Neural Networks and LLM Architecture (pp. 39–54)

### TL;DR
Inference engineering requires intuition for how generative models work under the hood: modern generative AI is built on deep neural networks, and since Vaswani et al.'s 2017 "Attention Is All You Need," on transformers — used both for autoregressive token generation (LLMs) and iterative denoising/diffusion (image/video). LLM inference is a two-phase loop (prefill building a KV cache, then autoregressive decode producing vocabulary-sized logit vectors and sampling tokens), executed through a stack of embedding layer, dozens to hundreds of transformer blocks (feed-forward + attention + normalization sublayers), and an LM head, with Mixture of Experts adding routed sparsity for large models.

### Key Concepts
- Neural network basics: fundamental unit is a node/neuron (input × weights + bias); nodes form layers (input, hidden, output); hidden-layer outputs are hidden states; key property is internal-representation dimensionality (text encoders expand chunks into vectors of hundreds/thousands of numbers; image models reduce millions of pixels to manageable size).
- Encoder vs decoder: encoder creates an internal representation with semantic meaning; decoder generates output from it; networks are composable into models and pipelines. Modern LLMs are decoder-only; encoder-only models (e.g., BERT family text embeddings) are rare today; other modalities use encoder-decoder (e.g., Whisper: audio encoder + text-token decoder).
- Linear layers / matmul: the essential op — output vector y = input vector x × weight matrix W + bias vector b; a layer's weights are a small slice of total model weights, set during training.
- Activations: stacked matmuls would collapse into one (composition of linearity), so layers are separated by non-linear, (mostly-)differentiable activation functions enabling deep networks and backprop. ReLU (max(0,X)) is the basic example; SiLU, Swish, SwiGLU follow the same pattern (zero/near-zero negatives, pass positives), are fast and break linearity.
- Tokens and vocabulary: subword tokenization (one token per common word/punctuation, multiple tokens for rare words); mapping via a tokenizer, no neural net needed; vocabularies typically 100,000+ tokens (plus audio-waveform tokens in speech models); fewer tokens per output = faster end-to-end inference.
- Sequences and context window: input sequence (prompt/chat/context/functions), optional reasoning sequence (thinking tokens for reasoning models), output sequence; total bounded by context window, plus per-request max_tokens cap on output; chat template merges multi-turn roles, tool/function signatures, multimodal inputs into one sequence and must be implemented correctly per model.
- Prefill vs decode: prefill processes the input sequence, computing attention per input token and storing it in the KV cache; decode runs autoregressive forward passes, each yielding a logits vector of length = vocabulary size, normalized to per-token probabilities.
- Sampling controls: temperature (adjusts logits before normalization), top-k (keep k likeliest, renormalize), top-p (smallest set summing to p); lower values = more predictable; temperature 0 or top-k 1 = deterministic greedy decoding. Structured/JSON output and tool use rely on post-forward-pass tools like logit biasing.
- Stopping: loop continues until the stop token, or context-window / max-tokens limit is hit; KV-cache generation (prefill) and logit-vector generation (decode) dominate inference time and resources.
- Model architecture (Hugging Face config.json, a few dozen lines): decisions about each component's nature/shape; one architecture spans multiple sizes (e.g., Llama 8B and 70B), base vs instruct variants, and unlimited fine-tunes (e.g., LoRA changes behavior, not architecture). Name parsing example Qwen3MoeForCausalLM: Qwen family, 3rd major version, MoE, causal LM (predicts next token from previous tokens; all generative LLMs today are causal, not masked).
- Transformer blocks: main body = dozens to hundreds of blocks between an embedding layer (tokens → embeddings) and output LM head (hidden states → per-vocabulary-token logits). Each block has attention, feed-forward MLP, and normalization sublayers; feed-forward linear sublayers hold the majority of trainable weights, attention is second-largest, norm/activations are rounding error — but attention is the more complex inference op.
- Attention: relates a token to other tokens (e.g., resolving "it" → "writing a book"); standard form is scaled dot-product attention (Dao et al. FlashAttention formulation cited). Inputs Q (query: token being generated/updated), K (keys: all prior tokens), V (values: computed attention values); multi-head = parallel attention ops per sublayer, each potentially capturing different relations (subject-verb agreement, co-reference). Self-attention (Q,K,V same sequence; LLMs add causal mask) vs cross-attention (Q from one sequence, K/V from another, e.g., image conditioned on text prompt).
- Attention complexity and KV cache: naive attention is quadratic in sequence length; KV cache (key-value pairs per prior token, built in prefill, used/updated in decode, resident in GPU memory) makes it linear per step; its storage/access/reuse is a major inference-engineering topic (Sec. 5.3).
- MoE sparsity: density = number of inter-layer connections; MoE replaces one giant matrix with hundreds of small expert matrices, routing each input to a few (activating experts). Example Qwen3-235B-A22B: 22B of 235B params active per request; per token, the per-layer router (a tiny model) picks 8 of 128 experts at each of 94 layers. Efficient for single-request local inference (low active params) but in batched production serving, requests hit different experts so nearly all params are active absent large-scale Expert Parallelism (Sec. 5.4.2). Popular at 100B+ params (exist down to 20–30B); dense architectures remain efficient under ~32B (especially under ~8B), and narrow domain models (e.g., tab completion) gain little from MoE.

### Notable Techniques/Frameworks
- Transformer (Vaswani et al. 2017, "Attention Is All You Need") — foundation of generative AI across text, embedding, voice, image, video.
- Autoregressive token generation vs iterative denoising/diffusion — the two transformer usage styles covered (LLMs vs image generation).
- Historical lineage: 1950s perceptrons (hardware binary classification) → multi-layer perceptrons + backpropagation with hidden states → 2000s deep nets (dozens of layers) → 2012 AlexNet (GPUs for deep learning) → word embeddings, GANs → transformers.
- Hugging Face config.json architecture inspection; Qwen3-MoE naming; Llama 8B/70B sizing; LoRA fine-tuning (behavior, not architecture).
- FlashAttention formulation of scaled dot-product attention (Dao et al. 2022) as the reference attention equation.
- Expert Parallelism for MoE multi-GPU high-throughput inference (Sec. 5.4.2); MoE diagram with sharding + replication.

### Key Takeaway
LLM inference is autoregressive decode over a deep decoder-only transformer stack where feed-forward weights dominate size but attention (made linear by the GPU-resident KV cache) dominates complexity — and MoE trades total parameter count for sparsely activated experts, winning on single-request efficiency but requiring expert parallelism at production batch scale.

---

## Chapter 2: Models part 2 — Image/Video Generation and Inference Bottlenecks (pp. 55–70)

### TL;DR
Unlike monolithic autoregressive LLMs, image models are multi-model pipelines (text encoder + denoising transformer + VAE) operating in latent space over 30–50 denoising steps with two forward passes per step, and video models extend the same idea to XYT latent volumes at 3–5x the parameters; all of this is compute-bound like LLM prefill (LLM decode alone is memory-bound), a fact the book makes quantitative with ops:byte ratio vs. arithmetic intensity (H100 FP16: 295 vs. attention-decode example of 62) and then addresses with lossless kernel work (FlashAttention, PagedAttention) and sub-quadratic attention variants plus non-transformer options like Mamba.

### Key Concepts
- Image generation predates public LLMs slightly: Midjourney (closed) and Stable Diffusion (open) both first released summer 2022; models are pipelines, not monoliths.
- Pipeline components: text encoder (prompt → conditioning), denoising model (the heart; refines noise → image), VAE (latent space → pixel space); plus ecosystem add-ons LoRAs (lightweight style/quality fine-tunes), ControlNets (edges/outlines steering shape and color), and ComfyUI for composing pipelines.
- Everything runs in latent space: a 1024x1024 HD image (>1M pixels) becomes roughly a 128x128 latent matrix (~1% of pixel-space values), because denoising attention over the whole image in parallel would be infeasible in pixel space.
- Denoising loop: latent noise refined over 30–50 steps, updating the whole latent each step (vs. LLMs emitting one token at a time); each step runs two forward passes (conditioned + unconditioned) fused by a guidance scale, so 50 steps = 100 forward passes.
- Per-request inference arguments: prompt, negative prompt, step count (30–50, speed/quality tradeoff), guidance scale (integer, generally ~4, creativity vs. adherence), image size (fixed menu of resolutions/aspect ratios).
- Architecture: diffusion transformers — same lineage as LLM transformers but over image patches (overlapping 2x2 or 4x4 patches embedded to latent; inference runs the reverse, latent → pixels).
- SDXL as canonical pipeline example: two denoisers — base (pure noise → coherent image) plus refiner (detail + prompt adherence).
- Scale-up illustrated by SDXL (2023) vs. Qwen Image (2025): text encoder CLIP-based → Qwen 2.5 VL (7B); denoiser <4B → 20B params (~5x); VAE single → dual encoding; gains are prompt adherence, correct faces/hands, legible text rendering, image-to-image support — driven by swapping tiny NLP encoders for full LLMs and bigger denoisers.
- LLM-architecture blending: anything tokenizable can be an LLM; LLMs bring baked-in text understanding, variable-length autoregressive output (vs. fixed-size diffusion outputs), and one forward pass per token (vs. up to ~100 passes per image); HunyuanImage-3.0 cited as LLM-style image model.
- Few-step models: 8 or fewer denoising steps, 80–90% faster out of the box with noticeably lower quality; good for latency-sensitive uses like real-time generative filters. Two creation methods: latent consistency (predict target latent directly, repeat 2–4x) and distillation (adversarial and/or progressive distillation of a small fast model from a large one — more common today; community distills each new FLUX / Qwen Image release alongside style LoRAs).
- Video generation: architecturally similar but bigger — 3–5x more parameters, 10–100x more latent information; latent gains a time axis (image XY → video XYT).
- Framewise generation (frame N conditions frame N+1) abandoned because of error accumulation; modern models hold the whole video in latent space with every frame attending to every other frame on every forward pass.
- Video limits are compute: fixed frame counts / few-second clips (like fixed image aspect ratios); even on latest GPUs, attention over the huge latent costs several seconds of inference per second of video; typically batch size 1 with a full 8-GPU node per request; step count same as images (~50).
- Explicit analogy table — LLMs (late 2023) vs. video models (late 2025): high TTFT + low TPS ↔ slow generation; hallucinations ↔ unrealistic physics; maxed-out Ampere ↔ maxed-out Blackwell GPUs; limited context ↔ short outputs. Active research: cinematic video, world models, 3D generation (XYZ instead of XYT); Self Forcing combines global quality view with iterative (autoregressive-flavored) generation to soften the attention bottleneck.
- Bottleneck framing: ideal GPU keeps compute (FLOPS) and memory bandwidth (bytes/s) both saturated; real systems idle one waiting on the other. Rule of thumb: LLM prefill (KV-cache construction) is compute-bound; LLM decode (token generation) is memory-bound; image/video generation is compute-bound (batching decodes raises compute per byte moved, easing the memory bottleneck).
- Ops:byte ratio vs. arithmetic intensity: GPU spec example H100 FP16 — 989 TFLOPS dense / 3.35 TB/s bandwidth ≈ 295 ops per byte for perfect balance; algorithm's arithmetic intensity (work ÷ memory traffic for one function execution, visualized on a roofline chart: diagonal bandwidth ceiling, horizontal performance ceiling) above the ratio → compute-bound, below → memory-bound.
- Worked decode example (standard unoptimized attention, d=128 head dim, N=4096 sequence): Q/K/V are 4096x128, S/P are 4096x4096 (~32 MiB each in FP16 — "about a high-resolution RAW DSLR photo"); summing reads+writes vs. FLOPs across the three lines gives arithmetic intensity ≈ 62, far below H100's 295 → memory-bound. Prefill contrasts: weights loaded once then big matrix-matrix multiplies over the whole sequence in parallel → high intensity → compute-bound; decode loads all weights per token for cheap vector-matrix work → low intensity. Book notes this hand calculation is for intuition, not routine work.
- Attention cost across modalities: image/video models have ~1/10th the parameters of frontier LLMs but equally demanding attention; iterative denoising attends over the whole latent object at once (like prefill), hence compute-bound; details deferred to §§6.5–6.6.
- Attention optimization matters because even decode's linear-time KV-cache form is expensive, and errors compound (every token depends on all prior ones).

### Notable Techniques/Frameworks
- FlashAttention series: most famous implementation-level fix; tens of thousands of lines of hand-fused per-GPU kernels (H100 code differs from B200 code); removes excess S/P reads+writes and tiles the algorithm to the GPU; best for compute-bound prefill and video generation. Lossless, but still quadratic.
- PagedAttention: partitions KV cache into blocks (pages) behind a lookup table so it can live fragmented across GPU memory instead of one contiguous block; attacks KV-cache capacity/read cost.
- Sub-quadratic attention variants (quality-for-complexity tradeoffs, ideally trained in): sliding-window (last w tokens, O(N²) → O(Nw), w often 8K–32K); gated attention (linear-time approximations over chunks); linear attention (linear replacement for quadratic softmax); compressed attention (compress old context, attend to compressed past + uncompressed recent); multi-latent attention (attention approximated in low-dim latent space).
- Non-transformer path: Mamba (selective state-space model — recurrent state update replacing self-attention, linear in sequence length); hybrids mixing Mamba-style blocks with transformer blocks, e.g. NVIDIA Nemotron 3 Nano.
- Image/video stack: SDXL (base + refiner), Qwen Image family, FLUX (+ community distillations), HunyuanImage-3.0 (LLM-style), Midjourney, Stable Diffusion, ComfyUI, LoRA, ControlNet, Self Forcing (video).

### Key Takeaway
Image/video inference is a compute-bound whole-latent attention problem (unlike memory-bound LLM decode), so after picking the right operating point — step count, guidance, few-step distillation, batch size 1 on 8 GPUs for video — the wins come from lossless kernel engineering (FlashAttention, PagedAttention) and, where quality allows, sub-quadratic or non-attention architectures.

---

## Chapter 3: Hardware (pp. 71–92)

### TL;DR
Inference runs on accelerators — overwhelmingly NVIDIA datacenter GPUs rented in the cloud — so hardware choice comes down to matching the workload bottleneck: Tensor Core FLOPS for compute-bound prefill/image/video generation versus VRAM capacity and memory bandwidth for memory-bound LLM decode, then scaling across NVLink/NVSwitch nodes or slicing GPUs with MIG, while alternative ASICs and local desktop/mobile inference trade raw performance for efficiency, cost, or latency/privacy.

### Key Concepts
- Three GPU classes: datacenter (e.g., NVIDIA B200, racked, high-bandwidth interconnects, available by the millions), workstation (e.g., RTX Pro 6000), personal (e.g., GeForce RTX 5090); inference at scale uses racked datacenter GPUs in cloud (AWS/GCP, neoclouds Coreweave/Nebius), on-premise, or air-gapped modes — most engineers use cloud.
- GPU architecture — throughput machines for uniform parallel vector/matrix work: Streaming Multiprocessors (SMs) each with CUDA Cores (scalars), Tensor Cores (vectors/matrices, MMA — Matrix Multiply and Accumulate), and SFUs (sin/cos/log, used in softmax); tens to hundreds of thousands of threads, single-cycle task switching; measure inference compute in Tensor Core FLOPS.
- Dense vs. sparse FLOPS: sparse = 2:4 structured sparsity (50% zeros, skip ×0), often ~2× dense; inference is dense by default — compare dense numbers at identical precision; FLOPS roughly double per halving of precision (1 PFLOPS FP16 → 2 PFLOPS FP8).
- Memory hierarchy: VRAM = HBM3/HBM3e/HBM4 DRAM (dozens–hundreds of GB) plus on-chip SRAM caches — L0 (per-Tensor-Core instruction cache), L1 (per-SM shared), L2 (global; e.g., H100: 256 KB L1/SM, 50 MB L2); VRAM bandwidth (TB/s) feeds the cache hierarchy.
- Sizing rules: VRAM must hold weights + ≥50% headroom for KV cache (more for long context, large batch, video); otherwise OOM or slow/crashing inference; compute is the bottleneck for LLM prefill and image/video generation (pick more FLOPS), memory bandwidth for LLM decode at low–medium batch (e.g., pick H200 over H100 for more tokens/s).
- Naming: letter = architecture generation, number = model within it (bigger = larger/more powerful; e.g., H100 replaces A100, H200 is larger same-gen, B200 supersedes); new architecture every 1–2 years, named for scientists; recent generations: Turing (T4), Ampere (A10/A100), Lovelace (L4/L40), Hopper (H100/H200), Blackwell (B200/B300), Rubin (2026), Feynman (2028).
- Hopper (Grace Hopper, Mar 2022, H100/H200): FP8 support (2× FP16 speed, half memory movement); 4th-gen Tensor Cores, more/faster SMs, thread-block clusters, distributed shared memory, async transfers; FlashAttention-3 exploits it; table — H100: 1,979 dense FP8 TFLOPS, 80 GB, 3.35 TB/s; H200: same compute, 141 GB, 4.8 TB/s; widely used, well-supported sweet spot.
- Ada Lovelace (six months after Hopper, L4/L40): also FP8 but graphics-oriented, no NVLink — must run standalone or via inefficient pipeline parallelism; L4 (242 FP8 TFLOPS, 24 GB, 300 GB/s) OK for cheap small models (embeddings, vision); L40 (362 TFLOPS, 48 GB, 864 GB/s) generally poor value vs. fractional H100 via MIG.
- Blackwell (David Blackwell, Nov 2024, B200/B300; B100 exists but uncommon): FP4 + microscaling formats (MXFP8, MXFP4, NVFP4); async tensor↔global-memory pipelines; FlashAttention-4 with tiled async pipelines; B200 (~5 FP8 PFLOPS, 192 GB, up to 8 TB/s) and B300 (~5 PFLOPS, 288 GB, up to 8 TB/s) are the new gold standard for LLMs/video.
- Rubin (Vera Rubin, 2026): HBM4 (helps bandwidth-bound decode), plus separate CPX chip for compute-bound prefill in rack-scale systems; reserve judgment until real benchmarks + ~1 yr software saturation; Feynman (2028) few details, larger chips/faster memory expected.
- Grace/Vera CPUs: ARM superchips (GH200, GB200); Grace↔GPU via NVLink Chip-to-Chip up to 900 GB/s bidirectional — several × faster than PCIe — speeding retrieval of offloaded LoRA weights/KV caches from large CPU memory; Vera CPU replaces Grace on Rubin systems.
- Instances = VM unit (GPUs + host CPUs/RAM + storage + networking + interconnect); providers differ, even GPU form factor matters (A100 SXM has ~5% more bandwidth than PCIe); any component can bottleneck.
- Multi-GPU: standard node = 8 GPUs; NVLink (1:1, 900 GB/s Hopper, 1800 GB/s Blackwell) + NVSwitch (all-to-all over NVLink) within node; InfiniBand between nodes (up to 400 Gb/s per NIC; NVIDIA bought Mellanox 2019) vs. Ethernet (100 Gb/s/NIC); check provider interconnect; NVL72 (72 Blackwell GPUs + 36 Grace CPUs per rack) and Rubin NVL144 CPX serve largest models; parallelism/disaggregation (Ch. 5) navigates this topology.
- Multi-Instance GPU (MIG) for GPUs too big for small (≤~2B param) models: A100/H100/H200/B200 splittable into up to 7 slices (7 = SM packing artifact; e.g., SXM H100 has 132 SMs, leftovers idle); each slice gets proportional CPU/RAM/storage/net; e.g., 3-slice H100 ≈ 3/7 compute + up to half VRAM (40 GB); used for models like Orpheus TTS 3B where two MIGs beat one full GPU.
- Other datacenter accelerators and their bets: AMD MI350, AWS Inferentia/Trainium, Cerebras WSE-3 (wafer-scale, huge bandwidth vs. decode bottleneck), Etched Sohu (transformer ASIC), Furiosa RNGD, Google TPU, Groq LPU (SRAM bandwidth), Qualcomm Cloud AI 100 Ultra, SambaNova RDU (large memory for trillion-param models); edges = memory bandwidth (Cerebras/Groq), power efficiency (Furiosa/Qualcomm), platform integration (AWS/Google); shared hurdles = rebuilding CUDA stack, manufacturing, distribution.
- Local/edge inference (on-device, client-side): advantages = zero network latency (saves tens–hundreds of ms), offline independence, privacy, zero developer GPU cost; weaknesses = weak hardware vs. datacenter, thermals, fragmented hardware/software matrix, battery drain; design for median, not enthusiast, devices.
- Desktop: Apple (M-series unified memory) leads vs. enthusiast NVIDIA/AMD rigs; tradeoff table — RTX 5090: 32 GB, 1,792 GB/s, ~$5K full PC vs. Apple M3 Ultra: 512 GB, 819 GB/s, ~$10K; quantized 100B+ models runnable via Ollama/llama.cpp; MoE (fewer active params) helps; ComfyUI popular for image pipelines; WebLLM/browser standards emerging; Chromebooks can't do meaningful local inference.
- Mobile: majority of on-device workloads; Android AI Edge SDK + ML Kit GenAI (Gemini Nano, Gemma), iOS Foundation Models + Core ML; phones capped at ~1–2B params; good fits = latency-sensitive small speech transcription/synthesis and fine-tuned translation; future is hybrid local + cloud.

### Notable Techniques/Frameworks
- CUDA compute model: SMs, Tensor Cores, MMA instructions, thread-block clusters, distributed shared memory, asynchronous data transfer/execution pipelines.
- FlashAttention-3 (Hopper) and FlashAttention-4 (Blackwell) kernels exploiting async tiled loads/compute/writes.
- Low-precision + microscaling formats: FP8 (Hopper/Lovelace), FP4/MXFP8/MXFP4/NVFP4 (Blackwell); 2:4 structured sparsity.
- Interconnect/scale systems: NVLink, NVSwitch, InfiniBand (vs. Ethernet), NVL72 GB200 rack system, Rubin NVL144 CPX, NVLink Chip-to-Chip (Grace/Vera superchips), MIG slicing.
- Alternative stacks: AMD software stack, AWS Inferentia/Trainium, Google TPU, Groq LPU, Cerebras WSE-3, Etched Sohu, Qualcomm Cloud AI 100 Ultra, SambaNova RDU.
- Local inference tooling: Ollama, llama.cpp (aggressively quantized 100B+ models), ComfyUI (image pipelines), WebLLM/browser inference, Android AI Edge SDK / ML Kit GenAI (Gemini Nano, Gemma), Apple Foundation Models / Core ML.

### Key Takeaway
Pick datacenter GPUs by bottleneck — FLOPS for prefill/generation, VRAM size and bandwidth for decode — defaulting to Hopper today and Blackwell for the heaviest workloads, and treat MIG, multi-GPU fabric, rival accelerators, and local inference as cost/latency/privacy tradeoffs around that core choice.

---

## Chapter 4: Software (pp. 93–116)

### TL;DR
Software iterates far faster than hardware (nightly builds for day-zero model support), so the inference stack spans CUDA kernels up to distributed serving orchestration; most engineers work at the inference-engine layer (vLLM, SGLang, TensorRT-LLM, optionally under NVIDIA Dynamo), but need a working mental model of the adjacent layers — CUDA kernel selection/fusion, PyTorch compilation and model formats, and realistic benchmarking plus profiling — to configure, optimize, and verify deployments.

### Key Concepts
- Abstraction ladder: CUDA (direct GPU control) → deep learning frameworks (PyTorch over CUDA) → inference engines (configurable PyTorch-backed serving) → NVIDIA Dynamo (multi-engine orchestration at scale).
- CUDA components: kernel (parallel function on GPU), CUDA graph (DAG of kernels/ops for repeated workflows), driver (low-level HW interface), runtime (developer API); CUDA = Compute Unified Device Architecture; code (usually C++, compiled with nvcc) splits into CPU + GPU parts.
- Kernels vs algorithms: same math, very different implementation — attention is a few dozen lines, FlashAttention is tens of thousands of lines of memory-efficient GPU-specific code.
- Kernel libraries: cuBLAS (BLAS on CUDA) and cuDNN (neural-net primitives); GEMM (General Matrix-Matrix Multiplication) is the dominant inference op (every linear layer); CUTLASS/CuTe template libraries raise the abstraction (FlashAttention 3 uses CUTLASS); FlashInfer supplies LLM attention and fused-sampling kernels.
- Kernel selection: kernels hard-code memory bandwidth, Tensor Core count/layout — an H100 kernel underuses a B200, and a B200 kernel may break on Hopper; selection is mostly automatic (PyTorch `torch.compile`, TensorRT-LLM), with manual plugins for hot ops, e.g. DeepSeek's DeepGEMM for FP8 GEMM on Hopper (Blackwell support added by publication).
- Kernel fusion: back-to-back kernels waste memory round-trips (multiply_by_2 then multiply_by_3 = extra write+read of [2,4,6]); fusing into multiply_by_6 halves traffic; critical in bandwidth-bound decode; common pattern fuses matmul + bias + activation; compilers auto-fuse simple cases, FlashAttention-style fusions are handwritten plugins.
- PyTorch: Meta-origin, now Linux Foundation industry standard for training and inference; Python tensor ops with optional CUDA kernel plugins; `torch.compile` targets a specific GPU for automatic kernel selection/fusion but cannot fuse plugin/custom kernels (DeepGEMM, FlashAttention), so it suits uncommon architectures and long chains of lightweight kernels.
- Model formats: safetensors (Hugging Face) holds only tensor data — no executable code, unlike pickle/bin — split across dozens of files for 100s of GB of weights, memory-mapped for fast safe loading; ONNX bundles weights plus execution graph, portable across hardware, deeply integrated with PyTorch.
- Inference-engine tradeoff: vLLM/SGLang are general, easy, day-zero friendly; TensorRT-LLM is narrower, harder, usually fastest; all support continuous/in-flight batching plus quantization, speculative decoding, prefix caching, parallelism, disaggregation.
- Dynamo scope rule: built for scale (big models, big traffic — e.g. trillion-parameter Kimi family); adds KV-aware routing, disaggregation, multi-node parallelism with SLA-based TTFT/TPS planners; unnecessary overhead for low-volume deployments — use engines directly.
- Benchmarking discipline: shadow production traffic if possible; otherwise match ISL/OSL, concurrency/jitter, prompt contents (cache hit, draft acceptance), and input params (temperature, reasoning effort); baseline first, change one variable at a time, average multiple runs; some optimizations conflict (e.g. speculative decoding with large batches).
- Profiling vs benchmarking: benchmark gives one number (e.g. P90 TTFT 350 ms); profiler shows where each ms went; configure+benchmark loop suffices on TensorRT-LLM, profiling matters when writing PyTorch services, contributing to vLLM/SGLang, or pushing new modalities like video.

### Notable Techniques/Frameworks
- PyTorch / `torch.compile`, autograd; TensorFlow (2010s-era, faded), JAX (research, "sharp edges").
- ONNX Runtime (open, Linux Foundation, multi-GPU-vendor) vs TensorRT (NVIDIA-only, strong for image/video); Torch-TensorRT bridges PyTorch→TensorRT; export caveat: DeepSeek V3's Multi-Latent Attention (MLA) is hard to export.
- Hugging Face transformers/diffusers: reference implementations + config.json + weight-download utilities and model-card sample code — learn/local use, not production serving.
- vLLM (UC Berkeley, summer 2023, now PyTorch Project/Linux Foundation; ~2x GitHub stars of SGLang+TensorRT-LLM combined): broadest HW (NVIDIA/AMD/Intel GPUs, Google TPUs) and model coverage, day-zero support, vLLM Omni for image/audio/video; `vllm serve` + flags; pip or Docker.
- SGLang (Dec 2023; engine of choice at xAI; co-developed with DeepSeek, Qwen, Kimi, Z AI incl. MLA support): frontend language + fast backend for per-component customization; NVIDIA+AMD; strong on large MoE multi-node jobs (e.g. GB200 NVL72); `sglang.launch_server` + flags; SGLang Diffusion adds pipeline abstraction, diffusion parallelism, reused scheduler/kernels for image/video.
- TensorRT-LLM (NVIDIA, Apache 2.0): V0 (0.X.Y) = TensorRT plugin; V1 (1.X.Y, summer 2025) = standalone PyTorch, no TensorRT dependency; closed-source NVIDIA kernels, first-class Hopper/Blackwell and NVFP4 support; `trtllm-serve` + flags plus config.yaml; official Docker containers recommended.
- NVIDIA Dynamo (announced GTC March 2025, Apache 2.0): works over vLLM/SGLang/TensorRT-LLM with KV-cache reuse/prefix routing, prefill/decode disaggregation with independent scaling, multi-node (usually expert) parallelism.
- Benchmarking/load tools: SGLang Genai-bench (CLI+dashboard, any framework), NVIDIA GenAI-Perf (client-side latency/throughput), Locust (MUs of simulated users); eval sets as realistic inputs + quality spot-checks (MMLU, GSM8K, SWE-bench, HumanEval for code latency work).
- Profilers: PyTorch Profiler (CPU/GPU time, memory per step), NVIDIA Nsight Systems (system-wide multi-GPU/interconnect tracing), Nsight Compute (per-kernel compute/memory), plus built-in TensorFlow/TensorRT profilers.

### Key Takeaway
Learn the full software ladder but deploy at the highest layer that fits: a tuned inference engine for most models, Dynamo only at real scale — and prove every optimization with production-faithful benchmarks, using profilers to aim fusion and kernel work at the true bottleneck.

---

## Chapter 5: Techniques part 1 — Quantization and Speculative Decoding (pp. 117–135)

### TL;DR
Chapter 5 opens with two governing principles — constrain the system for performance, and use high traffic volume to afford deeper optimizations — then covers the first two of five acceleration techniques: quantization, which cuts precision (typically 16→8 bit for ~30–50% LLM speedup, improving both TTFT/prefill and TPS/decode) at the risk of compounding precision errors, and speculative decoding, a lossless technique that uses spare decode-phase compute to validate draft tokens and emit N+1 tokens per forward pass, boosting TPS but not TTFT, and only at low batch sizes.

### Key Concepts
- Inference optimization principles: more constraints = better performance (e.g. disaggregation constrains engines to prefill vs decode); more traffic = more optimizations affordable (model parallelism across GPUs/nodes, KV-aware routing, dynamic disaggregation); techniques can be symbiotic or incompatible (KV-cache quantization helps disaggregation; large batches starve speculation of compute).
- Real-world tuning is continuous: iterative deployments or dynamic runtime adjustment of engine parameters, speculation algorithms, and servers; anecdote of a Baseten engineer trying 77 hand-scripted configs to double TPS on a code-autocomplete model.
- Quantization mechanics: post-training conversion of weights/values from native format (usually BF16/FP16) to lower precision; prefill is compute-bound (lower-precision Tensor Cores, ~2x FLOPS) while decode is memory-bound (half the bytes loaded ≈ 2x effective bandwidth); overhead means one precision step yields ~30–50% real gain, not 2x.
- Quality risk: precision errors compound over tokens (Pi square/cube example: 3.14159 vs 3.14 vs 3); production bar is zero perceptible quality loss.
- Number formats: FP64 (Fermi 2010, science only), FP32 (Kepler 2012, rarely inference), FP16 (Pascal 2016), BF16 (Ampere 2020), FP8 (Hopper 2022), MXFP8/4-bit FP4/MXFP4/NVFP4/FP6 (Blackwell 2024), INT8 (Pascal 2016), INT4 (Turing 2018); each format has precision, type (int vs float), and scale factor mapping back to high precision.
- Dynamic range vs granularity: 16-bit = 65,536 values vs 8-bit = 256; float formats (sign + exponent + mantissa, e.g. FP8 E4M3 = 4-bit exponent + 3-bit mantissa + sign) beat integer formats (sign + value only) on outliers; granularity levels are tensor (one scale per QKV tensor), channel (per feature vector), block (N-value blocks per vector) — finer granularity preserves outliers at the cost of storing/applying more scale factors.
- Microscaling: MXFP8/MXFP4 use block size 32; NVIDIA NVFP4 uses block size 16 plus a 32-bit global scale factor; Blackwell Tensor Cores accelerate scale-factor application; tradeoff is extra memory/compute for scale factors.
- Quantization sensitivity (least→most): weights/linear layers → activations (functions themselves rarely quantized) → KV cache (moderate; speeds prefix caching and disaggregation but errors compound token-to-token) → attention/softmax (highest; thousands of sequential attention steps accumulate error, so softmax stays in original precision).
- Measuring quality: (1) perplexity (minimal increase = good), (2) intelligence benchmarks like MMLU or SWE-bench (minimal score drop, within nondeterministic noise), (3) product-specific custom evals; best practice is all three apples-to-apples vs original weights; de-risk by using FP8 instead of FP4 or weights-only quantization.
- Speculative decoding mechanism: (1) speculator emits draft tokens, (2) target model validates them (validation much cheaper than generation — "checking a sudoku vs solving it"), (3) accepted drafts kept plus one fresh target token = N+1 tokens per forward pass; three performance factors are draft cost, draft sequence length, and acceptance rate (high early, decaying deeper; one rejection kills the rest of the sequence).
- Speculation limits: helps TPS/ITL only, not TTFT; high temperature (harder-to-predict distributions) and subject mismatch lower acceptance; must be dynamically disabled at high batch sizes when compute saturates.

### Notable Techniques/Frameworks
- GGUF + dynamic quantization for edge/local: binary distribution format popular on Hugging Face; leaves some layers in original precision while pushing others to very low-bit integers (e.g. Unsloth's 1.58-bit average precision; squeezing models like DeepSeek onto Apple consumer hardware) — impressive but integer formats unsuitable for quality-sensitive production, which should stay floating-point.
- FP8/MXFP8 sweet spot: recommended moderate scheme is high-dynamic-range FP8 (preferably microscaling MXFP8) on select linear layers, activations, and often KV cache, leaving attention unquantized; NVFP4's fine granularity makes FP4 promising but less flexible, especially for KV cache.
- Quantization-aware training vs post-training quantization (PTQ): QAT co-trains weights and scale factors (e.g. GPT-OSS in MXFP4, Kimi K2 Thinking in INT4); open-model inference engineers normally only have finished weights so they use PTQ with calibration — leading tool is NVIDIA TensorRT ModelOpt (open source; also pruning/distillation/sparsity; outputs work with vLLM, SGLang, TensorRT-LLM).
- Draft-target speculative decoding: original method with small draft model (rule of thumb ≥10x smaller, same family/tokenizer, e.g. Qwen 0.5B drafting) plus fine-tuning/distillation for alignment; quick to set up with no training, but highest overhead (extra weights/activations/KV cache in memory, draft prefill compute, draft↔target orchestration handled by engines like TensorRT-LLM).
- Medusa: fine-tunes target model with 2–4 extra decoder heads grafted on (base LLM has one) to emit sequential drafts validated next pass; limited draft count/acceptance, rarely used in production now, but inspired EAGLE.
- EAGLE: purpose-built draft model (<1B params typical) trained from scratch on hidden states (early + middle + late layer) to emit up to ~8 drafts (2x Medusa) with high acceptance; attaches to the same PyTorch module as the target for a unified forward pass (no extra CPU round trips); go-to general-purpose algorithm where teams can train EAGLE heads, supported by TensorRT-LLM; costs throughput since it needs reduced batch sizes.
- N-gram speculation / Lookahead Decoding: no draft model; builds an n-gram dictionary (start token → observed N-token suffix) during prefill from input text, then matches generated tokens to suffixes as drafts; sequences can exceed 10 tokens (longer than EAGLE's ~8) but acceptance is high only when output resembles input — dominates EAGLE in code completion/revision with predictable syntax; Lookahead generates n-grams during inference instead, more general but extra compute.

### Key Takeaway
Default to FP8/MXFP8 quantization on weights, activations, and KV cache (never attention) with full perplexity/benchmark/custom-eval validation, and add lossless speculative decoding — EAGLE for general traffic, n-gram methods for code — at low batch sizes to multiply tokens per forward pass.

---

## Chapter 5: Techniques part 2 — Caching, Parallelism, Disaggregation (pp. 136–152)

### TL;DR
After prefill builds the per-request KV cache, the big wins come from re-using that cache across requests (prefix caching), placing it across the memory hierarchy, routing requests to the replica that already holds it, and scaling beyond one GPU with topology-aware parallelism — reserving disaggregated prefill/decode serving (e.g., NVIDIA Dynamo) for large, prefill-heavy, high-volume workloads.

### Key Concepts
- KV cache basics: prefill builds keys/values for the input, decode updates them per token; every engine uses per-request KV caching by default, since recomputing all prior values per token would be unbearably slow.
- Prefix caching: re-uses the first request's KV cache on a later request with a shared prefix, skipping prefill on those tokens — pay-per-token APIs charge less for "cache hit" input tokens for this reason; improves TTFT and throughput.
- Prefix ends at first unique token: only the run from token 0 until the first non-repeated token is reusable; later identical tokens (e.g., a shared "?" after a differing token) are not read from cache, so put novel tokens as late in context as possible.
- Where prefix caching pays: complex system prompts (agents, chatbots, RAG, tool calls), code completion (thousands of lines of shared context), documents/retrieval, and multi-turn conversations where savings grow every turn.
- KV cache sizing: configurable VRAM allocation (e.g., TensorRT-LLM setting); example given is a B200 with 180 GB VRAM, 100 GB for weights/buffers, 80% of remainder = 64 GB to KV cache; once full, evictions cause more cache misses.
- Four KV-cache storage tiers by GPU bandwidth: G1 device VRAM (TB/s, 10s–100s of GB), G2 host CPU RAM (10s–100s of GB/s, 100s of GB to TBs), G3 local SSD (5–10 GB/s, terabytes), G4 networked SSD (GB/s, 10s of TB); keep hot blocks high, cold blocks low. GB200 SKUs with faster CPUs/interconnects are noted as good for G2 offload.
- Cache-aware routing: route a user (long chat, repeated codebase questions) to the same replica for cache hits instead of pure load balancing; alternatively build a global KV cache on G4 networked storage shared across replicas (hot G1 still faster), which also survives node cycling/autoscaling.
- Long context: defined tautologically as sequences whose KV cache causes problems; cutoffs like 32K/64K/128K tokens depending on model/hardware/engine/traffic; attention scales linearly with sequence length including KV cache and can become the main VRAM consumer that decode is bottlenecked on.
- Model-parallelism sizing: FP8 ≈ 1 GB VRAM per 1B params; DeepSeek-V3.1 (671B params) OOMs a single B200 on weights alone; 4×B200 (720 GB VRAM) could hold weights but leaves no room for KV cache (often 80%+ of post-weight VRAM), so a full 8-GPU B200 node is needed for production; midsize models like GPT OSS may still want extra GPUs for bigger KV caches and better per-user latency.
- Parallelism tradeoff table: PP (each GPU a forward/backward stage) — poor latency/utilization, only for multi-node; TP (split matmuls within each layer, all-reduce per layer) — best low-latency single-node, not for multi-node; EP (whole MoE experts per GPU, e.g., 128 experts in EP8 = 16 experts/GPU) — less communication, better total throughput, scales multi-node.
- Multi-node rules: TP needs too much communication for InfiniBand (vs. intra-node NVLink/NVSwitch); dense models use TP within node + PP between nodes (e.g., TP8PP2); MoE models can use EP (e.g., EP16); TP8PP2 = lower per-user latency, EP16 = higher system throughput; otherwise prefer horizontal replica scaling or disaggregation over multi-node.
- Disaggregation mechanics: prefill (compute-bound, sets TTFT) and decode (memory-bound, sets TPS) interfere under load, so split into separate prefill/decode engines: prefill builds KV cache + first token, ships KV cache over interconnect, decode generates the rest; conditional disaggregation first checks the decode engine for cached/short inputs and only forwards cache-miss/long inputs to prefill; each side gets its own tuning (e.g., lower TP for compute-bound prefill).
- When to disaggregate (all three): ≥100M–1B tokens/day (by model size), model ≥100B params, prefill-heavy long-input traffic; otherwise extra hardware is wasted or better spent on horizontal replicas (short sequences / prefix-cache hits favor decode engines). Textbook case: frontier trillion-param LLM in a code editor with many developers sending large varied code contexts.

### Notable Techniques/Frameworks
- Prefix caching plus non-prefix research tools CacheBlend and LMCache (cache mid-prompt sequences via positional-embedding correction and selective KV recompute).
- Attention/memory optimizations: FlashAttention (fused kernels, fewer memory reads/writes), PagedAttention (fixed-size KV pages, less fragmentation/duplication), Chunked Prefill (split long prefills to run alongside decode), sliding-window / compressed / sparse attention (model-specific), RoPE scaling for longer windows.
- NVIDIA Dynamo: KVBM (KV Block Manager) APIs for moving KV blocks across memory tiers; production disaggregation with prefill queue, conditional-disaggregation routing on thresholds (ISL after prefix cache, prefill queue size), NIXL-based KV transfer with transpose kernel for mismatched TP layouts, dynamic xPyD scaling (e.g., 5P3D = five prefill + three decode engines) tuned at runtime; watch bottlenecks: prefill queue size and decode-side KV exhaustion (mitigate with quantization + offloading).
- Interconnects and topology-aware parallelism: NVLink/NVSwitch intra-node, InfiniBand inter-node; Context Parallelism noted as rare in LLM inference but essential for video generation (Ch. 6.6).

### Key Takeaway
Re-use KV cache across requests, keep it in the fastest memory that fits, route to the replica that holds it, parallelize with TP inside a node and PP/EP across nodes — and only pay for disaggregated prefill/decode serving when volume, model size, and prefill-heavy traffic justify it.

---

## Chapter 6: Modalities (pp. 153–176)

### TL;DR
Beyond text-in/text-out LLMs, generative AI spans vision-language, embedding, ASR, TTS, speech-to-speech, image, and video modalities — but architecturally almost everything reduces to two archetypes: autoregressive token generation (LLMs, VLMs, embedding models, Whisper's decoder, TTS) versus iterative denoising (image/video generation, increasingly as hybrid diffusion-transformers). The chapter's theme is that LLM inference tooling (vLLM, SGLang, TensorRT-LLM, quantization, prefix caching, parallelism) transfers to autoregressive modalities with modality-specific twists in metrics and bottlenecks, while image/video denoising pipelines need a different stack (PyTorch/TensorRT kernels, attention optimization, guidance/caching tricks, Context Parallelism) because they are compute-bound with direct quality-vs-speed tradeoffs.

### Key Concepts
- Two archetypes: autoregressive next-token prediction (tokenized sequence → most likely next token) vs. iterative denoising (random noise → refined output); hybrid diffusion transformers are setting the frontier in image/video quality.
- Metrics change per modality: a single audio token is useless, so TTS uses time-to-first-byte (TTFB), time-to-first-word/sentence instead of TTFT; ASR long-file uses Real-Time Factor (RTF); TTS decode speed in tokens/sec only matters up to real-time (~80–100 tok/s), beyond that it converts to concurrent-stream throughput.
- VLMs = standard LLM + small vision encoder (e.g., Mistral Large 3: 2B vision encoder vs. 673B LLM); rule of thumb: one high-res image ≈ 1,000 visual tokens, so the core problem is longer prefill context and larger KV cache in both prefill (patch/embed/tokenize images) and decode.
- VLM video blowup: 24 fps cinematic video × ~1,000 tokens/frame means a 4-second clip ≈ 100,000 tokens, so resolution/frame-rate downsampling (high-res ≈ 4× tokens of low-res) is practically obligatory; prefix caching, KV offload, and optimized attention matter even more at tens of thousands of tokens.
- Embedding workloads have two traffic profiles — high-throughput backfills (indexing millions of docs) vs. low-latency lookups — best served by separate systems; Matryoshka representations allow dynamic dimensionality-vs-quality tradeoffs, and dimensionality barely affects inference time but affects storage/retrieval/similarity cost.
- Whisper (open standard, dozens of languages; largest is 1.55B params; Whisper 3 Large / 3 Turbo satisfy most latency budgets) is encoder-decoder: encoder takes log-Mel spectrogram → audio features, decoder (autoregressive transformer, where almost all time is spent) converts to text; runs fast on fractions of H100 via MIGs.
- Whisper limits and targets: 30-second max chunk; real-time single-chunk target ~200 ms round-trip (average human reaction time); long-file transcription can reach ~1000× RTF (1 hour of audio in <4 s) with VAD + parallel multi-GPU/MIG chunk processing, improving roughly linearly with GPU count.
- TTS models are fine-tuned LLMs (Orpheus TTS derived from Llama 3.2 3B, ~3B params is the large end; open lifelike voices broke out in 2025 with Orpheus + fine-tunes) with vocabulary expanded by tens of thousands of audio tokens plus a separate audio decoder (e.g., SNAC) that is a real bottleneck — compile with PyTorch, dynamic batching with short timeout (~15 ms), no in-flight batching; Orpheus TTFB as low as ~150 ms on a single H100; TTS weights/KV cache quantize to FP8 (vs. typically FP16 for ASR).
- Voice pipelines are usually cascading (ASR → LLM → TTS plus VAD and embedding models), while speech-to-speech models (e.g., OpenAI gpt-realtime) unify audio in/out on an LLM core — but at publication no commercially viable open speech-to-speech model exists, and closed options are less capable and more expensive than cascades.
- Image/video generation is compute-bound (not bandwidth-bound), models are 10–20× smaller than frontier LLMs, and quality is judged by human preference votes over thousands of images (VLM auto-evals give only directional signal); each denoising step runs at batch size 2 (with and without prompt guidance), and total time scales linearly with step count (~50 steps typical).
- Video is the most demanding modality: ~50 denoising steps like images but over 3D latent space (width, height, time) instead of 2D; attention is 70–80% of compute; standard serving is a full 8-GPU node, batch size 1, Context Parallelism (not Tensor Parallelism) — replicate weights on every GPU, shard attention via ring attention across independent attention heads (8+ heads); VAE latent decode is only 3–5% of time but also parallelizable; run on Blackwell (or Rubin when available) for memory capacity, Tensor Cores, and microscaling formats.

### Notable Techniques/Frameworks
- VLMs: vLLM and SGLang (fragmented vision-encoder support makes them important); quantization (esp. KV cache), EAGLE speculative decoding, prefix caching (multi-turn image reuse), Tensor Parallelism, disaggregated prefill; downsampling resolution/frame-rate; omni-model pipelines with separate OCR/PDF/audio preprocessors each independently scaled.
- Embeddings: runtimes vLLM, SGLang, Infinity, Hugging Face TEI, with best performance from TensorRT-LLM (optimized XQA attention kernel + kernel fusion); FP8 weight quantization validated by ≥99% cosine similarity vs. unquantized vectors; no prefix caching/disaggregation, no multi-GPU parallelism (scale horizontally, one replica per GPU); large batching (dozens–hundreds of inputs per request, many requests per GPU) plus robust queuing.
- ASR: TensorRT-LLM for the decoder (in-flight batching, optimized C++/CUDA kernels, Hopper/Blackwell-friendly); streaming via WebSocket API layer + Voice Activity Detection (VAD) segmentation (dedicated VAD hardware for long files; silence removal, semantic chunking to avoid cutting words); sequential same-GPU prefix chaining for streaming quality; long-file quality fixes — hallucination detection via compression ratio + words-per-minute, then re-run hot with higher temperature or re-chunk smaller; diarization via pyannote-style segmentation/embedding/clustering pipelines + torch.compile, but ≥2× transcription time even optimized.
- TTS: TensorRT-LLM + FP8 + compiled SNAC/PyTorch audio decoder; streaming over WebSockets with batch size matched to measured concurrent real-time streams; note TTS degrades on long inputs (after ~30 s).
- Image generation: SGLang Diffusion, TensorRT (black-box model implementations), or hand-tuned PyTorch (control + best high-end); FlashAttention 2 → 3 (Hopper) → 4 (Blackwell); fuse small kernels (e.g., RMSNorm); quantize GEMMs to FP8 for ~2× Tensor Core FLOPS (CuTe/CUTLASS/DeepGEMM, model-dependent); torch.compile with kernel plugins, cache compiled engine (minutes-long compile; compile on the deployment GPU, e.g., B200); guidance turn-off trick — disable classifier-free guidance for the last ~20 of 50 steps (80 instead of 100 denoiser passes) since early steps fix the outline (won't switch cat→dog late) with little quality loss; few-step/latent-consistency models as the step-count lever.
- Video generation: kernel bake-off across FlashAttention, DeepGEMM, CuTe, CUTLASS; output-reuse caching (30–40% speedups) via timestep-based (skip whole steps) or transformer-based (skip layers, reuse hidden states) — quality ranges from negligible loss to unusable, test carefully; attention quantization with blockwise/MXFP8 microscaling (Hopper/Blackwell) to protect outliers, plus selective quantization (keep early steps in FP16, quantize later steps; keep first/last layers, quantize hidden layers) as in SageAttention 8-bit kernels; Context Parallelism with ring attention over sharded context.

### Key Takeaway
Treat autoregressive modalities (VLM, embedding, ASR, TTS) as LLM-serving variants with new metrics and front-end plumbing (VAD, WebSockets, audio decoders), and treat image/video denoising as a compute-bound kernel-and-parallelism problem where guidance, step/layer caching, selective quantization, and Context Parallelism buy speed directly against human-judged quality.

---

## Chapter 7: Production (pp. 177–208)

### TL;DR
Production inference is an infrastructure problem, not a CUDA problem: once traffic scales, latency comes from the server, network, client, and GPU supply — not just prefill/decode — so the chapter prescribes containerized builds, traffic-plus-utilization autoscaling with fast cold starts, multi-cloud capacity with geo-aware routing and active-active reliability, canary deploys with end-to-end testing, total-cost (not per-token) accounting, deep observability, and latency-aware client code, closing with Baseten's managed production inference offering.

### Key Concepts
- Containerization: containers share the host Linux kernel; compose via base image + additional layers + thin ephemeral container layer; start from official vLLM/SGLang base images rather than from scratch; registries include Docker Hub (images as Hugging Face is to weights / PyPI is to Python packages), plus NVIDIA and cloud registries.
- Dependency management: pin everything — CUDA toolkit/cuDNN/drivers, Python packages (torch, transformers, diffusers), inference engine (vLLM, SGLang, TensorRT-LLM), system packages (e.g. ffmpeg); use uv/poetry/pip to flag incompatibilities; keep images lean (multi-GB otherwise); new models (e.g. DeepSeek day-zero support) often force fragile overnight/dev pre-release builds, rebuilt on stable releases later.
- NIMs: NVIDIA Inference Microservices are prebuilt Docker containers — Multi-LLM NIM (one family of models on a GPU architecture) vs LLM-specific NIM (one model on one GPU, max performance); usable as-is, as reference, or as base, but build from a less-opinionated base image for maximum control.
- Autoscaling goal: enough replicas to meet latency SLAs with no idle-GPU waste; Kubernetes cluster = control plane (routing/scaling decisions) + worker plane (containers, one or more replicas per model per instance); scale on utilization (GPU mem/compute — lagging) *and* traffic (proactive), since e.g. a few huge uncached prefill requests can out-utilize many small cache-hit requests.
- Five traffic-autoscaling knobs: min replicas, max replicas, autoscaling window (sliding measurement timeframe), scale-down delay (longer avoids premature scale-down on spikes but wastes spend), concurrency target (requests per replica); at max concurrency on all replicas, spin more up; half-full batches signal scale-down.
- Concurrency/batch sizing: static batching (wait for full batch — long waits), dynamic batching (full batch or timeout), continuous/in-flight batching (vLLM, SGLang, TensorRT-LLM; token-level swap-in, lowest latency); bigger batches = more throughput but worse per-user latency; match autoscaler concurrency target to replica batch size.
- Cold starts (four stages: GPU procurement, image loading, model loading, engine startup): slow starts force over-provisioning; shrink images/quantize weights and maximize bandwidth — hundreds of GB at gigabytes-per-second requires loading from a cache physically near the GPU in the same datacenter, not Hugging Face egress or S3 (latency + transfer cost); small models can bake weights into the image, but dozens-to-hundreds-of-billions-parameter models must load weights separately; TensorRT-LLM/PyTorch hardware-targeted compilation takes minutes — cache built engines, which only run on the exact same GPU type, CUDA version, and dependencies.
- Routing/load balancing/queueing: routers answer "where should this request go?" (per-request), load balancers "where could it go?" (system-level); intelligent routing uses sequence length/prefix/LoRA state via engine signals and orchestrators like NVIDIA Dynamo — KV cache-aware routing (matching prefix) and LoRA-aware routing (weights already in memory); uneven input sizes (100 vs 10,000 tokens) defeat naive equal splits; queues (FIFO standard; priority e.g. paid over free) absorb overflow while scaling, and each new replica must immediately take up to its concurrency limit from the queue.
- Scale to zero: requires fast cold starts + robust queueing; good for bursty dev/test, periodic agents (e.g. business-hours-only), daily batch/offline jobs; wrong for latency-sensitive light unscheduled traffic — use pay-per-token APIs until scale justifies dedicated infra.
- Independent component scaling: compound multi-model pipelines (e.g. lightweight voice-activity detector → transcription model → multi-GPU LLM) need per-step right-sizing, but keep all steps in one cluster — 10 ms in-cluster vs 50 ms cross-cluster per hop means a 5-step pipeline burns 40 ms × 5 = 20% of a 1-second SLA.
- Multi-cloud capacity: single-cluster autoscaling tops out; global scale needs thousands of GPUs worldwide treated as fungible via a multi-region/multi-provider bin-packing layer (control plane for global deploy/scale decisions + event streams; workload planes serving traffic and reporting demand, able to survive control-plane failure); unlocks capacity pooling, active redundancy, user-proximate latency, and data-sovereignty compliance.
- GPU procurement: hyperscalers (AWS, GCP) vs neoclouds (CoreWeave, Nebius) vs resellers (SF Compute); premium for hyperscalers/uptime SLAs/support/regions/configs/cluster size; latest hardware and hundred-node blocks are scarce and mostly reserved by largest customers, forcing multi-provider sourcing; mechanisms are reserved (100s–1000s of GPUs, months–years, discounted), on-demand (as-needed up to quota, expensive per-hour), spot (discounted, preemptible on minutes notice); typical blend is reserved baseline + on-demand/spot for peaks across worldwide clusters.
- Geo-aware load balancing: rule of thumb ~5 ms per time zone (≈15 ms one-way New York→San Francisco); serve users from the nearest region, spilling over only when local queues exceed remote-transfer cost.
- Reliability: expect failure — Llama 3 training (Grattafiori et al., 2024): 16,000 GPUs × 54 days with 419 unexpected interruptions (mostly hardware), ≈1 failure per 50,000 GPU-hours, while one 8-GPU inference node for a year exceeds 70,000 GPU-hours; GPU health is node-level (cordon nodes, cycle pods); multi-cloud postures are active-active (all regions serve live; seamless failover) vs active-passive (idle hot standby cut over on failure).
- Security/compliance: protect user data (inputs/outputs — simplest win is not storing them), model weights (trade secret), and infrastructure/GPU access; standard stack is encryption, container security, network/access controls, workload isolation, third-party pen testing; multi-cloud helps because providers must themselves hold certs like SOC 2 Type II / HIPAA, and per-region clusters satisfy data residency (e.g. Toronto cluster for Canadian data, New York cluster for US data).
- Testing/deployment: test end-to-end beyond replica benchmarking — manual/synthetic scripts, load tests, shadow traffic (cheap path: random sample of prod traffic, then short load test); account for daily/weekly cycles and GPU cost of testing; blue-green (100-GPU blue needs another 100-GPU green before cutover — too costly at scale) vs 4-step canary (stand up new deploy → shift small % live traffic → monitor/revert on issue → ramp to 100%), which stays cheap under autoscaling but must pre-warm enough min replicas to avoid queue-induced latency spikes.
- Cost estimation: API cost is linear (price per million tokens × tokens, modulated by cache-hit/miss and volume discounts); dedicated cost is a function of batch sizing, traffic saturation, and average/outlier sequence lengths (input vs output tokens priced differently) — compare total API cost vs total dedicated cost over ≥1 week, and add engineering build/maintain time for full total cost of ownership (TCO).
- Observability: track volume, input/output sequence lengths, 2XX/4XX/5XX counts, TTFT / tokens-per-second / end-to-end P50/P90/P99 latency, active vs starting replica counts, CPU/host-mem/GPU/GPU-mem utilization, and queue depth together (a latency spike may be volume or long inputs); pair metrics with server + audit logs and integrate into Grafana/Datadog/PagerDuty/Sentry rather than siloing.
- Client code: OpenAI SDK is the standard (plus LangChain, Vercel AI SDK, LiteLLM, LlamaIndex); session setup costs dozens of ms — a TLS handshake alone eats ≥10% of a 300 ms P95 end-to-end SLA, so reuse sessions (automatic in OpenAI SDK); synchronous calls time out in minutes while async fire-and-forget jobs acknowledge immediately, return via webhook, and run for hours with server-side queueing (right for bulk docs/embeddings); streaming: plain HTTP suffices for text, but live voice/video need bidirectional WebSockets (unstructured real-time audio; fixed configurable per-server client cap) or gRPC (structured service-to-service with schema validation; slightly slower).
- Production inference with Baseten: Baseten (founded 2019) runs mission-critical inference on open and custom models plus pre/post-training and RL for customers including Cursor, World Labs, Notion, OpenEvidence, Clay, Abridge, Gamma, Ambience, Writer; four pillars are Performance (Baseten Inference Stack, consistent low latency at scale), Infrastructure (multi-cloud, fast granular autoscaling, security), Tooling (logging, observability, programmatic access), Applied expertise (hands-on forward-deployed engineers); hiring across roles at baseten.com/careers.

### Notable Techniques/Frameworks
- Docker images/registries (Docker Hub), official vLLM and SGLang base images, TensorRT-LLM, NVIDIA Dynamo, NVIDIA Inference Microservices (Multi-LLM and LLM-specific NIMs)
- Kubernetes (control/worker planes, replicas/instances), uv / Poetry / pip pinning, continuous (in-flight) batching, KV cache-aware and LoRA-aware routing, FIFO and priority queues
- Multi-cloud control/workload planes, geo-aware global load balancing, active-active vs active-passive failover, blue-green vs canary deployments, shadow-traffic and load testing
- Client/async stack: OpenAI SDK, LangChain, Vercel AI SDK, LiteLLM, LlamaIndex; WebSockets vs gRPC; Grafana, Datadog, PagerDuty, Sentry observability integrations

### Key Takeaway
Treat production as end-to-end infrastructure — pinned containers, traffic-aware autoscaling with fast cold starts and smart routing, multi-cloud capacity with failover and compliance, canary deploys, TCO accounting, and latency-aware clients — because single-instance speed means nothing if the service cannot absorb viral spikes within SLA and budget.

---

## Appendix: Glossary and Recommended Reading (pp. 209–257)

### TL;DR

Appendices A (Inference Glossary, ~20 pages) and B (Recommended Reading) serve as the book's reference layer: the glossary defines the full inference stack from GPU hardware to serving tradeoffs, and the reading list maps each layer to its canonical papers, docs, open models, and tools, plus three follow-up books (Huyen's AI Engineering, Raschka's Build a Large Language Model From Scratch, Fregly's AI Systems Performance Engineering) and the Baseten blog.

### Key Concepts

The glossary spans roughly 200 terms across hardware (GPU architectures, memory, interconnect), model architecture (attention, MoE, diffusion), inference execution (prefill/decode, batching, caching, parallelism), optimization (quantization, speculation, kernel tooling), and production operations (autoscaling, deployments, SLOs); the ~15 most load-bearing terms are:

- Prefill vs. decode: input processing is compute-bound and builds the KV cache; decode emits one token per forward pass and is memory-bandwidth-bound.
- KV cache: stored K/V tensors per token that turn attention from quadratic- to linear-time; its size in VRAM gates context length and batch size.
- Continuous (in-flight) batching: token-level interleaving of requests so GPU slots stay full; supersedes dynamic batching for LLMs.
- Prefix caching: reuses KV for shared prefixes (multi-turn chat, code completion, agents) to skip prefill and cut TTFT.
- PagedAttention: stores KV blocks in fixed-size pages for efficient long-context memory management.
- Disaggregation: splits prefill and decode onto independently scaling engines/hardware.
- Tensor Parallelism (TP): splits tensors within a node; best per-user latency but needs frequent all-reduce — too chatty for InfiniBand, so multi-node uses PP or EP.
- Expert Parallelism (EP): shards MoE experts across GPUs with low communication overhead; Pipeline Parallelism (PP) splits layers into stages but introduces idle bubbles.
- Quantization: post-training lowering of weights/activations/KV precision; weights-only is safest but slowest, microscaling formats (MXFP8/MXFP4/NVFP4, block size 16–32) recover accuracy.
- Speculative decoding (EAGLE, Medusa, lookahead, n-gram): draft-and-verify schemes generating multiple tokens per forward pass.
- FlashAttention (v3 for Hopper, v4 for Blackwell): IO-aware attention kernels minimizing memory traffic.
- Blackwell B200/B300: 192 GB / 288 GB VRAM, ~8 TB/s bandwidth, 5 petaFLOPS FP8; NVLink reaches 1800 GB/s on Blackwell (900 GB/s Hopper), scaled rack-wide in the 72-GPU NVL72 system.
- Latency metrics: TTFT/TTFB, inter-token latency (2 ms ITL = 500 TPS perceived), P50/P90/P99 percentiles; throughput is total tokens/s.
- MoE: router activates a subset of sparse experts per forward pass, trading total parameters for active compute.
- Roofline model / arithmetic intensity: ops-per-byte-moved vs. the GPU's ops:byte ratio diagnoses compute-bound vs. memory-bound kernels.

### Notable Techniques/Frameworks

- Architecture: "Attention Is All You Need" (Vaswani et al., 2017), GPT-3 few-shot learners (Brown et al.), Llama 3 herd, MoE (Shazeer et al. 2017), Mamba state-spaces, RoFormer/RoPE, DDPM diffusion, SDXL, DiT, Imagen Video/Video Diffusion Models, CLIP, BLIP-2, Whisper weak-supervision, Segment Anything, Sentence-BERT/Matryoshka embeddings, FlashAttention 1–4.
- Developer Tools: vLLM, SGLang, TensorRT-LLM/TensorRT, Triton Inference Server, NVIDIA Dynamo (disaggregation/KV reuse), Hugging Face Transformers and Diffusers, ONNX Runtime, CUTLASS/CuTe/cuBLAS, DeepGEMM (FP8), BitsAndBytes, LMCache, ComfyUI, Nsight Systems, PyTorch Profiler/tuning guide, CUDA C++ Programming Guide.
- Frontier Open Models: DeepSeek, Llama, Qwen, Gemma, Mistral, GPT OSS, GLM, Kimi, MiniMax, Nemotron, FLUX (images), Wan (video), Whisper (ASR), Orpheus (TTS).
- GPU Infrastructure: Hopper H100 and Blackwell technical briefs, Grace Hopper/Blackwell superchips (GH200/GB200, NVLink-C2C for KV offload/LoRA swap), NVLink/NVSwitch, InfiniBand, Kubernetes, Kleppmann's Designing Data-Intensive Applications, Google SRE book, Hwu/Kirk Parallel Processors, Modal GPU Glossary, SemiAnalysis.
- Inference Optimization Research: PagedAttention (Kwon et al.), Megatron-LM parallelism, Ring Attention/context parallelism, GPTQ/AWQ/SmoothQuant/LLM.int8()/SparseGPT quantization, EAGLE 1–3/Medusa/lookahead/speculative-decoding papers, FlashInfer/SageAttention, CacheBlend/Cache-DIT/TeaCache KV-cache work, latent diffusion and Latent Consistency Models, ControlNet, adversarial diffusion distillation, disaggregation analysis.
- Intelligence Evaluation: MMLU, HumanEval, GSM8K, SWE-bench, MTEB, Humanity's Last Exam, ARC AGI Prize, plus Shankar/Husain Evals for AI Engineers (2026) and a Qwen3-to-GPT-4o fine-tuning case study.

### Key Takeaway

Treat the glossary as the working vocabulary of inference engineering — prefill/decode, KV cache, parallelism, quantization, and latency metrics — and the reading list as the per-layer deep-dive map from transformer and diffusion foundations to the serving engines, open weights, and evals that put them into production.

---

