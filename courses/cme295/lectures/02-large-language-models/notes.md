---
type: Lecture Notes
title: "Large Language Models"
course: CME295 Transformers & Large Language Models
university: Stanford
lecture_id: "02"
video: https://youtube.com/watch?v=GaIeu3npx04
tags: [llm, bert, decoder-only, scaling-laws, mixture-of-experts, rope, grouped-query-attention, rms-norm, sampling, prompting]
timestamp: 2026-11-29T00:00:00Z
---

# Large Language Models

**Course:** Transformers & Large Language Models
**Video:** [YouTube](https://youtube.com/watch?v=GaIeu3npx04)

## TL;DR
Afshine Amidi first traces how the original encoder-decoder Transformer split into encoder-only (BERT) and decoder-only (GPT) families. Decoder-only won because it is simpler and treats every task as text-to-text. Scaling laws then justified making these models much larger, and sparse Mixture of Experts made that size affordable at inference. He goes through the layer-level changes that separate a 2026 LLM from the 2017 Transformer: RoPE in place of additive position embeddings, sliding-window (local) attention, GQA to shrink the KV cache, and pre-norm with RMS norm. Shervine Amidi then covers decoding: greedy and beam search versus top-k/top-p sampling, temperature, why temperature 0 is still not deterministic (batch invariance and floating-point non-associativity), and guided decoding for structured output. He closes with context windows, context rot, and prompting techniques (in-context learning, chain of thought, self-consistency).

## Key Takeaways
- **Decoder-only won the text-to-text race.** Encoder-decoder models treat the input specially with bidirectional self-attention. Decoder-only models apply causal attention to everything, which makes them simpler and more general. "The decoder only one is the one that actually lived through today."
- **Scaling is governed by laws, and early LLMs were undertrained.** Loss falls predictably with data, parameters and compute, and bigger models are more token-efficient. The 2022 compute-optimal study found a sweet spot of roughly 20 training tokens per parameter: a ~70B model trained on 1.4T tokens beat a 200B+ model trained with the same compute.
- **Sparse MoE grows parameter count without growing per-token compute.** A learned router sends each *token* to its top-k feed-forward experts. A load-balancing auxiliary loss prevents routing collapse ("rich get richer"). Current frontier open models use hundreds of fine-grained experts (e.g. 384, 256), about 8 active per token, and sometimes a shared expert.
- **Position information belongs inside attention, not added to the input.** Additive embeddings, whether learned or sinusoidal, carry position into every layer, including the FFN, which has no use for it. RoPE rotates q and k by position-dependent angles, so q·k depends only on the offset n − m. It needs no training, extends to any length, and its scores roughly decay with distance.
- **The modern recipe is RoPE + local attention + GQA + pre-norm + RMS norm.** Sliding-window attention still reaches distant tokens because stacked layers widen the receptive field. GQA shares K/V projections across groups of heads to shrink the KV cache. Pre-norm keeps the residual path clean for gradient flow, and RMS norm drops re-centering and the bias term.
- **Decoding is a choice between determinism and diversity.** Greedy and beam search are deterministic and feel "robotic". Top-k and top-p sampling add variety, and temperature T controls how sharp the softmax is. Even at T = 0, batched inference engines can be nondeterministic because floating-point addition is not associative.
- **A bigger context window does not always help.** Generated tokens also take up context. Context rot means needle-in-a-haystack retrieval gets worse as context grows, which is why context compaction and fresh chats are good practice.

## Detailed Notes

### Recap and Encoder-Only Models: BERT [00:05–13:47]
- Recap of Lecture 01: subword tokenization trades vocabulary size against sequence length. Word2Vec gives context-free embeddings. RNNs forget long-range information. *Attention Is All You Need* (2017) dropped recurrence in favor of direct query/key/value connections. MHA appears in both the encoder and the decoder of the machine-translation Transformer.
- **BERT (2018), Bidirectional Encoder Representations from Transformers**, keeps only the encoder. Every token self-attends to every other token. A special `[CLS]` token is prepended, and its final embedding has interacted with every token, so it serves as a representation of the whole sequence.
- Downstream uses: project the `[CLS]` embedding onto classes (e.g. tweet sentiment), or project individual token embeddings (e.g. noun vs. verb tagging).
- **Training happens in two stages.**
  1. *Pretraining* (expensive, done once) on proxy tasks:
     - **Masked Language Modeling (MLM):** randomly corrupt or mask tokens (in practice with a slightly more complex scheme to avoid bias), then predict the original token from bidirectional context. Example: in "a cute teddy bear is reading", mask "cute" and "reading".
     - **Next Sentence Prediction (NSP):** given two sentences, predict whether the second follows the first. This teaches document-level structure rather than only sentence-level structure.
  2. *Fine-tuning:* add a projection head on `[CLS]` and tune on a small labeled set (on the order of hundreds of examples).
- Pros: strong performance, bidirectional context, and little labeled data needed. Cons: fine-tuning is still required, and there is no obvious way to generate text. Lecture 08 (diffusion LLMs) will show that encoder-only generation is in fact possible.

### Decoder-Only Models and the Text-to-Text Paradigm [13:50–19:22]
- **GPT (Generative Pre-trained Transformer)** appeared at about the same time and keeps only the decoder. Every task is framed as text-to-text next-token prediction, decoded autoregressively (BOS → "A" → "teddy" → "bear" → "is" → "reading"...).
- No fine-tuning is required: for sentiment, prompt "Is this sentence positive or negative? <tweet>" and the model answers. Fine-tuning becomes optional, used only to improve quality further.
- **Decoder-only vs. encoder-decoder:** both generate autoregressively, but:
  1. Encoder-decoder gives the input *bidirectional* attention inside the encoder, while decoder-only gives the input *causal* attention: each token sees only itself and earlier tokens.
  2. Encoder-decoder needs an extra encoder and a source/target split. That fits translation, but for open-ended generation "it's not super clear what should be as input."
- Both paradigms were tried for text-to-text, and practitioners "overwhelmingly" chose decoder-only because it is simpler and treats every token the same way.
- The two paradigms in summary: (a) compute embeddings and fine-tune, or (b) frame everything as text-to-text. Whether (b) is always *efficient* is a separate question.

### Scaling Laws and Compute-Optimal Training [19:22–26:46]
- **Scaling laws (2020 paper):** test loss (cross-entropy on next-token prediction, lower is better) follows smooth power laws in tokens trained, model size and compute. This drove the 2020–2022 push toward ever-larger models trained on more tokens.
- **Larger models are more token-efficient:** on loss-vs-tokens curves colored by model size, bigger models reach a given loss with fewer tokens.
- **Notation warning:**
  - **FLOPs** (lowercase s) means floating-point operations, a quantity of compute. Training an LLM takes about 10^25 FLOPs.
  - **FLOPS** (capital S, or FLOP/s) means operations per second, a measure of hardware speed.
- **Compute-optimal training (2022 paper):** for a fixed compute budget there is a sweet spot between parameters and tokens, and most 2022 models were *undertrained* (too large for their token count).
  - Demonstration: two models trained with the same compute. A ~70B model trained on 1.4T tokens outperformed a 200B+ model trained on fewer tokens.
  - Rule of thumb: about **1 parameter : 20 tokens**.
- Caveat on serving: "training compute-optimal" ignores inference. A model that will serve many requests has a reason to be smaller than the training optimum.
- Q&A: the loss here is cross-entropy. For pretraining, data *size* matters more than quality, and quality matters more in later stages (Lecture 03).

### What Makes an LLM, and Mixture of Experts [26:49–44:13]
- **LLM = Large Language Model.** A language model assigns probabilities to token sequences (here, the next token). "Large" refers to:
  - parameters: billions to trillions
  - training data: hundreds of billions to tens of trillions of tokens
  - compute: many GPUs
- **Backbone:** the decoder with the cross-attention block also removed, leaving causal MHA followed by an FFN ("where the compute happens"), stacked N times.
- **Motivation for MoE:** do you need every parameter for every input? Analogy: you would put a math question to the math expert in the room, not to everyone.
- **Mixture of Experts:** a set of experts plus a **gate/router** that decides which experts to use, and with what weight, for an input x.
  - **Dense MoE:** every expert runs, with weighted outputs. All parameters are still active, so this does not save compute.
  - **Sparse MoE:** select the **top-k** experts (k = 1, 2, ...) and ignore the rest. ŷ = Σ_{i∈TopK} G(x)_i · E_i(x).
- **Placement:** the experts replace the **FFN** sublayer. Attention is where tokens *communicate*, and the FFN is where per-token compute lives. A student asked about treating attention heads as experts; that idea is plausible and leads into the head-sharing discussion below.
- **Routing is per token**, and the router is learned by backpropagation.
- **Routing collapse:** experts chosen early get updated first, improve, and are chosen again ("rich getting richer"). The effective model ends up smaller than the total parameter count.
- **Load-balancing auxiliary loss:** pushes the fraction of tokens routed to each expert toward uniform. It has the form L_aux ∝ N · Σ_i f_i · P_i:
  - f_i is the fraction of tokens sent to expert i, treated as a constant via **stop-grad** because top-k selection is not differentiable.
  - P_i is the mean routing probability for expert i, and gradients flow through it.
  - The factor N (number of experts) appears because f_i and P_i are each about 1/N, so their product is about 1/N²; multiplying by N, summed over the N experts, keeps the loss independent of the expert count.
- **Mixtral of Experts (2024)** visualization: tokens at a given layer, colored by the expert they were routed to, show diverse expert usage.
- **2026 practice:**
  - **Shared experts** are always active and learn computation every token needs, so routed experts do not each relearn the same basics.
  - **Fine-grained experts:** expert counts are in the dozens to hundreds rather than 8 or 16, and empirically perform better.
  - Frontier open models: 384 or 256 experts, about 8 active per forward pass, a shared expert in some models but not all, and hundreds of billions to around a trillion total parameters.
- Q&A: the scaling-law papers studied dense models. MoE authors typically rerun small-scale scaling experiments on their own setup to pick hyperparameters.

### Position Embeddings: Learned, Sinusoidal, Bias-Based [44:17–1:02:04]
- Self-attention's direct links lose word order, so position has to be injected.
- **Learned absolute embeddings:** one learned vector per position index, *added* to the token embedding. They fail for sequences longer than the training length, because those positions were never seen.
- **Sinusoidal (fixed) embeddings** from the original paper generalize to any length and performed about as well as learned ones.
  - Clock analogy: hour, minute and second hands move at different frequencies, and together they pin down the exact time.
  - PE(m)_{2i} = sin(ω_i m) and PE(m)_{2i+1} = cos(ω_i m), with ω_i = 1/10000^{2i/d}. Low indices have high frequency and vary quickly down the position axis; high indices vary slowly.
  - Dot-product property: using cos(a−b) = cos a cos b + sin a sin b, PE(m)·PE(n) = Σ_i cos(ω_i (m − n)). This depends only on m − n and is maximized at m = n, so nearby positions are more similar.
- **The drawback that ended additive schemes:** position matters only in attention, where tokens compare with each other. Adding position to the input pushes it through *every* layer, including the FFN, which does not care whether a token sits at position 5 or 12.
- Q&A: down-weighting distant tokens is not the RNN problem again. Direct connections remain, and position only biases relevance on a relative basis.
- **Methods applied only inside attention**, in softmax(QKᵀ/√d_k)V:
  - **T5-style learned relative bias:** add a learned bias b(m, n) to the attention logits. It still has to be learned, can absorb dataset biases, and does not generalize to unseen distances.
  - **ALiBi (Attention with Linear Biases):** the bias is a linear function of the distance n − m.

### RoPE: Rotary Position Embedding [1:02:04–1:09:21]
- RoPE adds no bias. It **rotates q and k** by angles proportional to their positions.
- 2D derivation, worked on the board:
  - Write x = (r cos θ, r sin θ).
  - The rotation matrix R(φ) = [[cos φ, −sin φ], [sin φ, cos φ]] gives R(φ)x = (r cos(θ+φ), r sin(θ+φ)), so multiplying by it rotates the vector by φ.
- Rotating the query at position m and the key at position n gives (R_m q)ᵀ(R_n k) = qᵀ R_{n−m} k, which depends only on the **relative offset n − m**.
- **Generalization to d dimensions:** apply 2D rotations block-wise to dimension pairs, with an angle θ_i that depends on the pair index (different frequencies, as in the sinusoidal scheme).
- **Properties:**
  - nothing is learned
  - it extends to arbitrary positions
  - the magnitude of q·k roughly decays as |m − n| grows (not strictly monotonically)
- Summary: the original Transformer used additive position embeddings, and modern LLMs use RoPE.

### Attention Variants: Sliding Window, KV Cache, MQA/GQA [1:09:24–1:18:10]
- **Sliding window attention (local attention):** each token attends only to tokens within a fixed window behind it.
  - This is not the RNN forgetting problem. With L stacked layers, information moves one window per layer, so the effective reach is about L × window. This is the same idea as **receptive fields** in CNNs.
  - Example: with a window of 1, the top layer still sees tokens far back.
- **Why K/V memory matters:** in autoregressive decoding, each new token's query is compared against the keys of *all* previous tokens.
  - Recomputing those keys at every step is wasteful, so keys and values are cached as you decode. This is the **KV cache**, covered in depth in Lecture 05.
  - The cache grows with sequence length × layers × **heads**.
  - Queries are used once and discarded, so "no one cares about the query".
- **Reducing K/V heads:**
  - **MHA:** each head has its own Q, K and V projections.
  - **Multi-Query Attention:** one K/V projection shared across all heads.
  - **Grouped-Query Attention (GQA):** heads are split into G groups, and each group shares a K/V projection. This middle ground is the most common choice today.
- "Nowadays people use GQA quite a lot," along with RoPE and sliding-window local attention.

### Normalization: Pre-Norm and RMS Norm [1:18:10–1:21:07]
- **Post-norm (original):** LayerNorm(x + Sublayer(x)). Because x sits inside the normalization, the residual connection cannot pass the input through cleanly, which hurts gradient flow.
- **Pre-norm (modern):** x + Sublayer(LayerNorm(x)). Normalize first, then add back the untouched x.
- **LayerNorm:** re-centers by subtracting the mean, divides by the standard deviation, then applies a learned gain γ and bias β. This helps stability and convergence.
- **RMS norm:** x / RMS(x) · γ, with no re-centering and only one learned scale. It "does the job just as well."
- **Summary of the shift:**
  - normalization moved from post-norm + LayerNorm to pre-norm + RMS norm
  - the full modern recipe is RoPE, local attention, GQA, pre-norm and RMS norm

### Decoding: Greedy, Beam Search, Sampling, Temperature [1:21:11–1:33:39]
(Shervine takes over.) The final hidden state is projected from d_model to vocabulary size, and a softmax turns it into a distribution over the next token.
- **Greedy decoding:** take the argmax at each step. Locally optimal choices may not give the highest *joint* sequence probability.
- **Beam search:** keep the k best partial paths at each step (e.g. "a" and "the" after BOS). This approximates joint optimization without the cost of an exhaustive search.
- **The weakness both share is determinism.** The same prompt always gives the same output, which makes a chatbot feel "robotic" (e.g. always "Good, and you?"). In practice the context changes (date, time), so this is partly a thought experiment.
- **Sampling** draws from the distribution:
  - **Top-k:** sample among the k most probable tokens.
  - **Top-p:** sample among the smallest set of tokens whose cumulative probability reaches p.
- **When determinism is wanted:** reproducible NLP tasks such as summarization, and LLM-as-a-judge, where ratings need to be consistent (Lecture 07).
- **Temperature:** p_i = exp(x_i/T) / Σ_j exp(x_j/T), and the standard softmax is T = 1.
  - T > 1 flattens the distribution toward uniform.
  - T → 0 sharpens it toward a one-hot argmax.
  - Determinism is therefore a continuous dial, not a switch.
- **Temperature 0 is still not deterministic in practice:**
  - Inference engines batch your request together with others, and kernels are not always **batch invariant**: the order of reductions changes with batch composition.
  - Floating-point addition is non-associative, e.g. (big + small) − big can give 0 instead of small.
  - The instructor recommends a blog post on building batch-invariant kernels.

### Structured Output, Context Window and Prompting [1:33:41–1:43:08]
- **Guided (constrained) decoding:** asking for JSON in the prompt "usually works well" but is not 100% reliable. Guided decoding masks the set of allowed next tokens according to the target syntax (e.g. JSON must start with `{`), which guarantees output that parses.
- **Context window:** the input at any next-token step, meaning the prompt *plus every generated token so far*. Output length therefore uses up the context budget.
- **Orders of magnitude:**
  - input context: about 1M tokens (industry standard)
  - output: about 100k tokens, possibly moving toward millions (the slide was reworked two days before the lecture)
  - 1 token ≈ 3/4 of a word, 1 page ≈ 500 tokens, 100k tokens ≈ a book, 1M ≈ a large book
- **Context rot:** in needle-in-a-haystack tests, retrieval accuracy drops as context grows. Part of this is model quality, but part is conceptual: noise drowns out the signal. This is why context compaction and starting new chats are good practice, and why the maximum context is limited (beyond the computational cost).
- **In-context learning:** improving output without changing weights, by putting examples in the prompt (zero-shot vs. few-shot; e.g. asking the teddy bear's age with worked Q/A pairs). The model picks up the format and implicit reasoning.
  - Downsides: overfitting to the given examples, plus more input tokens, which means more cost and latency.
  - With reasoning models, few-shot is used less. Examples are often turned into handcrafted instructions instead.
- **Chain of thought:** few-shot examples that show the reasoning *path* improve performance. The idea goes beyond prompting, as with thinking tokens in reasoning models (Lectures 03–04).
- **Self-consistency:** sample several reasoning paths and take a majority vote. This stabilizes answers, e.g. in arithmetic.

## Notable Quotes
- "The decoder only one is the one that actually lived through today. And one of the reasons is, well, it's simpler and there is no special treatment of the inputs." — Afshine [18:36]
- "So it's the problem of the rich getting richer." — on routing collapse in MoE [37:24]
- "You don't want to let your feedforward neural network know that your token is at position 5 or at position 12 because the feedforward neural network doesn't care." — motivating RoPE [59:39]
- "So long story short, nowadays RoPE, local attention, GQA, pre-norm, and RMS norm." — Afshine [1:20:52]
- "In theory, it should still be deterministic. But there is this concept of batch invariance that is not respected in some cases." — Shervine [1:31:50]

## Concepts Introduced
- [[BERT]] — encoder-only Transformer with a `[CLS]` token, pretrained with MLM + NSP, then fine-tuned
- [[Masked Language Modeling]] — predict corrupted tokens from bidirectional context
- [[Decoder-Only Transformer]] — causal-MHA + FFN backbone that frames every task as next-token prediction
- [[Scaling Laws]] — loss falls as a power law in data, parameters and compute
- [[Compute-Optimal Training]] — fixed-budget sweet spot of about 20 tokens per parameter
- [[Mixture of Experts]] — router sends each token to its top-k FFN experts
- [[Load Balancing Loss]] — auxiliary loss against routing collapse
- [[Positional Encoding]] — additive learned or sinusoidal position vectors
- [[RoPE]] — rotate q/k by position so attention depends on relative offset
- [[Sliding Window Attention]] — local attention whose reach grows with depth
- [[Grouped-Query Attention]] — share K/V projections across head groups to shrink the KV cache
- [[Pre-Norm]] — normalize before the sublayer to keep the residual path clean
- [[Sampling Temperature]] — softmax temperature that sharpens or flattens the next-token distribution
- [[Top-p Sampling]] — sample from the smallest set of tokens with cumulative probability p
- [[Context Rot]] — retrieval degrades as the context window fills

## Connections to Other Lectures
- **Lecture 01 (Transformers):** tokenization, the attention formula, the encoder-decoder architecture and sinusoidal embeddings, all extended here.
- **Lecture 03 (LLM Training):** pretraining data quality vs. size, SFT/fine-tuning, and reasoning models built on chain of thought.
- **Lecture 04 (RL with LLMs):** reasoning with thinking tokens, and self-consistency-style sampling of multiple paths.
- **Lecture 05 (LLM Systems):** the KV cache introduced here motivates GQA. Batch invariance and kernels connect to inference engines.
- **Lecture 06 (AI Agents):** context compaction as a fix for context rot.
- **Lecture 07 (LLM Evaluation):** LLM-as-a-judge needs deterministic, consistent decoding.
- **Lecture 08 (Diffusion LLMs):** text generation with encoder-only (bidirectional) models.
- **CS336 Lecture 03 (Architectures):** the same modern-architecture consensus (pre-norm, RMS norm, RoPE, GQA, sliding window) from a survey of open models.

## Open Questions
- How should the GQA group count and the sliding-window size be chosen relative to model depth?
- Do compute-optimal ratios (about 20 tokens per parameter) carry over to sparse MoE, or to inference-heavy deployments where a smaller model trained on more tokens is better?
- How much of context rot is a fixable model weakness, and how much is a basic signal-to-noise limit?
- What does RoPE's long-range decay cost for very long contexts (1M+ tokens), and how do RoPE variants address it?
- How much latency or throughput does batch-invariant inference cost in exchange for true determinism?
