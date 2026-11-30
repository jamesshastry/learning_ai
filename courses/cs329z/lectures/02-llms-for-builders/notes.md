---
type: Lecture Notes
title: "LLMs for Builders"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "02"
video: https://youtube.com/watch?v=Vr1NzH8bT44
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture02.pdf
tags: [llm-fundamentals, transformers, attention, linear-attention, kv-cache, inference, test-time-scaling, structured-output, context-engineering, agents]
timestamp: 2026-09-28T00:00:00Z
---

# LLMs for Builders

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=Vr1NzH8bT44)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf)

## TL;DR
Michael Ryan gives a builder's tour of the LLM that sits at the core of an agent. It runs from the language-modeling objective and sampling, through the decoder-only transformer, linear attention and hybrids, to pre-/mid-/post-training (including RL with verifiable rewards and synthetic agent environments). It then covers inference (prefill vs. decode, the KV cache, speculative decoding, test-time scaling) and ends with agent-facing practice: structured input/output and context engineering. The unifying argument is that each design decision (O(n^2) attention, KV-cache growth, how a model was trained) shows up later as a limit on what an agent can do, so it should inform model choice and harness design.

## Key Takeaways
- **An LM is just a product of next-token probabilities.** P(sequence) = prod P(token_t | previous tokens), computed in practice as a sum of log-probabilities. Because it models the whole sequence it is called generative, and you can sample from it: greedy, top-p, top-k, temperature, or beam search. Math and code usually want low temperature, creative writing higher.
- **Attention's cost profile drives most agent constraints.** Softmax attention is O(1) in sequential steps (great for parallel training) but O(n^2) in sequence length, and the KV cache grows O(n). Linear attention keeps a constant-size state but degrades on retrieval-style long-context tasks, so frontier open models (e.g. Kimi K3) interleave linear and global attention layers.
- **Context length is a training artifact.** Nothing in the architecture enforces a limit except positional embeddings, which the model must learn to use, so usable context is bounded by the lengths it was trained on.
- **Training happens in stages with progressively more targeted data.** Pre-training uses heavily filtered web text (DCLM keeps about 1.4% of Common Crawl), mid-training shifts the mix toward target domains, and post-training uses SFT plus preference RL or RL with verifiable rewards. Agent skills increasingly come from synthetic, auto-verified environments (SWE-smith).
- **Prefill is compute-bound, decode is memory-bound.** Prefill processes the whole prompt in one forward pass. Decode generates one token at a time and must reread the K/V activations. The latency metrics are time to first token and time per output token. Speculative decoding trades a cheap draft model for better hardware use.
- **Inference compute is a second scaling axis the user controls.** Chain of thought, trained reasoning models, reasoning-effort settings (low/medium/high), repeated sampling with a verifier, and self-consistency all buy accuracy with tokens.
- **Agents need a contract with the model, and a curated context.** Constrained decoding, DSPy signatures, classifier heads and tool-call formats make outputs parseable. Context engineering (avoid bloat, retrieve, append-only to keep the KV cache valid, evaluate empirically, compact carefully, or use recursive LMs) fights context rot.

## Detailed Notes

### Where the Course Sits in the LLM Stack [00:05–03:57]
- Michael's own three-layer "LLM stack": **LLM engineering** (distributed training, GPU kernels, architectures, scaling laws, tokenizers, pre-/post-training, RL), **LLM adaptation** (fine-tuning, distillation, in-context learning, LoRA, RLHF/DPO), and **applications** (agents, chatbots, RAG).
- CS336 (language models from scratch) covers the bottom, CS224N (intro NLP) the broad middle, and CS329Z operates at the top. The circles overlap, so some material is not in CS224N.
- Learning objectives: explain the core design decisions in training and inference, and synthesize how they limit applications. Knowing how the KV cache and attention variants work lets you pick a model for long-context settings.

### The Language-Modeling Objective and Sampling [04:00–16:03]
- P(x_1..x_n) = prod_t P(x_t | x_<t). The slide's example sentence "The class was about agents ." has per-token probabilities such as P(The)=0.0377 and P(class|The)=0.0001, and multiplying 6 such factors gives about 1.2e-17. In practice you sum log-probs for numerical stability.
- **Generative vs. discriminative:** discriminative models (logistic regression, SVMs) learn a separator between classes. Generative models (Naive Bayes, diffusion) learn the data distribution. Michael calls the boundary fuzzy but classes LMs as generative, since they model the probability of any token sequence and can be sampled.
- **Sampling:** at each step you get a distribution over the vocabulary (the example has "to" at 0.317 after "The class was about"). Options: **greedy** (argmax), **top-p / nucleus** (sample from the smallest set whose mass exceeds p), **top-k** (only the k most likely, e.g. five), and **beam search** (keep several partial continuations; costs more time and memory, and needs a way to rank beams such as an external verifier or the model's own look-ahead probability).
- **Temperature T:** divide the logits by T and renormalize. High T gives more diverse text, low T approaches argmax. It is a pure scaling factor, not tied to a fixed range.
- Q&A: vocabularies are about 128k tokens (a design choice, and the lecture glosses over tokenization); temperature is not used or learned in training but is used when sampling RL rollouts; changing temperature mid-generation should not invalidate the KV cache; reasoning models also have temperature as a tuning knob.

### The Decoder-Only Transformer [16:05–28:33]
- History in one line: n-grams (pre-2010s), first neural LM (2003), RNNs (2010), LSTMs (1997, popularized for LMs in 2014), then the 2017 *Attention Is All You Need* transformer (originally encoder-decoder; modern LLMs are mostly decoder-only).
- Walk-through for tokens "The class was about": embed tokens, add **positional embeddings**, layer-norm, then three matmuls (W_Q, W_K, W_V) give Q, K, V. Compute QK^T, an n x n score matrix, apply the **causal mask** (a token cannot attend to later tokens, so training matches generation), scale by sqrt(d), softmax each row, multiply by V, project back with W_O, and add a **residual connection**.
- Q&A: positional embeddings are needed because attention otherwise has no notion of order (the causal mask provides only weak ordering information); weights are randomly initialized, so an untrained model emits nonsense.
- **Multi-head attention:** several sets of W_Q/K/V in parallel, concatenate the outputs, and project with a larger matrix back to model size, giving multiple representations of the same sequence.
- **Transformer block** = multi-head causal self-attention + feed-forward, each with layer norm and a residual. Stack many blocks, then an **LM head** maps the hidden size to vocabulary size, and softmax at the last position gives the next-token distribution.

### Attention vs. Recurrence, Linear Attention, and Hybrids [28:37–36:03]
- From the original paper's complexity table: self-attention needs O(1) sequential operations (all tokens in one forward pass, ideal for GPUs) but O(n^2) cost in sequence length. RNNs are O(n) sequential. At the time transformers were better and cheaper (the benchmarked "big" models were around 200M parameters, versus trillions today).
- **Linear attention:** drop the softmax so everything is linear and the matmul order can change: compute K^T V first, giving a d x d state instead of an n x n matrix. The update rule per token is to add the new K^T V outer product to the state, multiply by Q for the output, and discard what is not needed. Memory is constant and cost is O(n), with a d^2 state.
- **Downside:** the model must compress the whole history into one small state. On needle-in-a-haystack-style tests (RULER figure), Mamba and RWKV degrade on long sequences while Llama (full attention) holds up. Full attention lets a token look back at any prior token, at the price of a KV cache that grows O(n).
- **Context length caveat:** only the learned positional embeddings limit length, so the effective limit is whatever length was seen in training.
- **Hybrids:** DeltaNet-style linear layers with an occasional global (or sliding-window) attention layer. Adding them improves retrieval tasks without hurting simple common-sense tasks. Kimi K3 (slide cites arXiv 2607.24653), described as one of the best open models, interleaves gated linear attention, latent multi-head attention, and feed-forward layers.
- **Why it matters for agents:** agents face very long contexts and inference efficiency is a design constraint. Knowing a model uses linear attention can push you to a global-attention model for long-context work, and to build the harness around the model's weaknesses.

### Training: Loss, Pre-training, Mid-training [36:05–44:07]
- **Loss:** cross-entropy, i.e. the negative log-probability the model assigns to the true next token. For "The class was about how agents work..." the true token "how" had P=0.0124, so loss = -log(0.0124) = 1.907. A higher probability on the right token gives lower loss.
- **Pre-training data pipeline:** web crawl HTML, rule-based text extraction (Resiliparse, Trafilatura), language ID, heuristic filters (symbol-to-letter ratios, repetition), model-based quality filtering, deduplication, and decontamination. **DCLM** (a competition-style open dataset effort) keeps only about 1.4% of Common Crawl. Michael shows random surviving DCLM documents (an anime forum post, a culinary-school article, Fortran EOSHIFT documentation) to illustrate the broad, quirky distribution.
- **Data mixing:** sources beyond the web (The Pile: academic text, dialogue, code) are combined, with mixture weights (e.g. 30% web, 20% GitHub) tuned by training small proxy models (Olmix is cited on the slide).
- **Mid-training:** change the mix toward target domains (math, code, agentic data). Marin's "cooldown" mix upweights domains like business software relative to its pre-training mix. Slides cite work showing that mixing finetuning-domain data into pre-training helps the target domain and even other domains, and that mid-training bridges the pre- and post-training distributions. Michael's heuristic for the stages is "vibes": in pre-training you do not know what is in the data, in mid-training you know roughly, in post-training you know exactly.

### Post-training, RLVR, and Agent-Specific Training [44:07–52:40]
- **Instruction fine-tuning (SFT):** curated prompt-answer pairs teach the model to behave like a chat assistant, which is very different from raw web text.
- **Learning from human preferences** (InstructGPT recipe): SFT, then collect rankings of sampled responses, train a reward model, and run RL against it.
- **Problems with human feedback:** annotators are inconsistent (Michael's personalization studies found people flip preferences weeks later), preferences differ across people, optimizing for them produces sycophancy and over-authoritativeness, and data sourcing has been ethically questionable (low-paid annotators viewing disturbing content).
- **RLVR:** replace the learned reward with a checkable one (unit tests, Lean proofs, exact match, system state). It suits math and code, but verifier design needs care.
- **SWE-smith example:** have an agent set up a GitHub repo, build a Docker image, procedurally inject bugs (revert PRs with an LLM, break functions on purpose), write a task description, and use the test suite as the reward. Per the lecture, this lifted a Qwen 2.5 32B model to about 40% on SWE-bench Verified from roughly 9%, and the solutions can be self-generated and filtered by tests.
- Q&A: long-context extension is part of training (longer documents plus learning the positional embeddings); long-horizon agent skills come mostly from RL environments, a booming business, with code the easiest and most common (GDPval-style work tasks are emerging); data scarcity: open models use at most about 36T tokens, much data is already synthetic, and RL will matter more once the internet is saturated.

### Inference: GPUs, Prefill vs. Decode, KV Cache [52:42–57:33]
- GPUs trade control logic for massive parallel arithmetic. The **roofline model** plots achievable FLOP/s against arithmetic intensity: below the ridge point you are bound by memory bandwidth (GB/s), above it by peak FLOP/s.
- **Prefill:** the whole prompt (e.g. a pasted essay) is processed in one forward pass, many matmuls over little data, so it is **compute-bound**. Metric: **time to first token**.
- **Decode:** generate one token at a time. Only the new token's row is computed, but every step needs all earlier K and V activations. That stored state is the **KV cache**, which grows with context and is what you must manage. Decode is **memory-bound**. Metric: **time per output token**.

### Speculative Decoding [57:33–59:54]
- A small draft model proposes several tokens, and the large target model scores them all in one parallel pass (like a mini prefill). Under greedy decoding it accepts each draft token that matches its own argmax and rejects from the first mismatch, resuming from the draft model there.
- Results from the cited paper: tuning the number of draft tokens changes speedup, and acceptance rates differ by domain (code on HumanEval is accepted more than summarization on XSum, since code is more predictable).

### Inference-Time (Test-Time) Scaling [59:54–01:05:00]
- **Chain of thought** (zero-shot "let's think step by step" or few-shot reasoning examples) makes the model generate reasoning before the answer, spending more compute per task.
- **Reasoning LLMs** are trained, not just prompted, to reason at length. The slide example is a jacket priced at $80, raised 25%, then discounted 25%. The model first guesses $80, says "Wait...", notices the discount applies to the larger base, and checks that $80 + $20 - $25 = $75. This self-correction costs tokens, which is why it is inference-time scaling.
- Release plots show score vs. cost per task (cost is really tokens) on a hard agentic benchmark across reasoning modes. Unlike parameter scaling, this knob is in the user's hands. GPT-OSS takes "Reasoning: low/medium/high" in the system prompt.
- **How effort control is trained:** Thinking Machines' Inkling penalizes token usage with a lambda that is higher for low effort and lower for high effort. Moonshot's Kimi K3 uses reward 1 for correct, 0 for wrong, and -1 for wrong and over budget; it RL-trains teachers at high/medium/low effort for general-task, general-agent, and coding-agent domains (nine in all) and distills them into one student.
- **Repeated sampling** with a hard verifier ("Large Language Monkeys") lifts the chance of at least one correct sample as samples grow. Without a verifier, **self-consistency** takes the majority answer across samples (e.g. $18 beats $26).

### Structured Input/Output for Agents [01:05:08–01:10:16]
- Compound AI systems need a shared contract between model and components.
- **Constrained decoding:** SGLang compiles the output format into a finite-state machine. The model is called only where the next token is not deterministic, and where there is a branch the vocabulary is restricted to the valid options. It improves format accuracy and also speeds decoding.
- **DSPy signatures:** declare typed inputs/outputs (message -> name, email, intent where intent is a literal of meeting/intro/follow-up). DSPy turns this into a system prompt with field markers and can lean on SGLang to enforce it. Michael defers DSPy to a later lecture.
- **Classifier heads / "system 1" models:** put a small head on embeddings, or embed states and candidate actions and score them by dot product (a Stanford blog example picks a Mario action). Useful for fixed decision sets such as sentiment or tool choice.
- **Tool calling:** whatever mechanism you use (Toolformer-style calls, or the most common and arguably most effective, writing code or bash), the output must be parseable so the harness knows which tool to run.

### Context Engineering [01:10:17–01:16:00]
- Prompt engineering (clever phrasing) has been subsumed by context engineering: deciding what to include and how to trim it. The agent context holds the system prompt, message history, memories, tool-call results, and attached files.
- **Why not include everything:** attention is O(n^2) and, more importantly, **context rot**. On OOLONG (counting economy-related news articles in September vs. August across many documents), Gemini goes from near 90-100% on short contexts to roughly 10% with many documents.
- **Practical tips** (Homework 1 asks you to design the agent's context): **avoid bloat** (the "Harness Tax" write-up found Pi, an open harness with only read, write, edit, bash, beat Codex and Claude Code on Terminal-Bench for every model tested except one); **use retrieval** for relevant memories/files (next lecture); **add sequentially**, because prepending a document shifts every position embedding and invalidates the whole KV cache; **evaluate context choices empirically** (Markdown vs. YAML, with and without tools) with benchmarks.
- **Compaction:** once the context is huge you must decide what to keep. Keep too much and you compact again soon, drop too much and you lose task-critical context. Cautionary example: an agent told to confirm before deleting emails was fed a huge inbox, compacted away the instruction, and deleted the emails.

### Recursive Language Models [01:16:04–01:17:25]
- Instead of compaction, store the prompt as a variable in a code environment. The model can inspect and slice it (first 100 characters, split on a delimiter) and call itself through an LLM-query function on pieces, which are themselves prompts, so the structure is recursive. Sub-calls return only the parsed results.
- Reported result: RLMs take GPT-5 Mini to the best performance on OOLONG, ahead of GPT-5. Next up: Wednesday's RAG lecture.

## Notable Quotes
- "Language models have a lot of depth to them... today's goal is to teach you a bit more about how they work, because there are pieces of it that you need to understand that will inform how you build things with language models." [02:47]
- "O of 1 sequential operations is a huge deal for parallel training on GPUs. And this is a big reason why transformers were as incredible as they were." [28:54]
- "Nothing in the transformer or linear attention enforces a strict context length except for the positional embeddings... our context length limitations come from how long context did we train the model with." [33:12]
- "Prompt engineering and context engineering are kind of hot terms... now what matters is context engineering, which is kind of a whole layer on top of this." [01:10:21]
- "You should add sequentially over time to your context." [01:14:40]

## Concepts Introduced
- [[Next-Token Prediction]] — the LM objective: product of conditional token probabilities, trained with cross-entropy
- [[Sampling Temperature]] — dividing logits by T to trade determinism for diversity
- [[Top-p Sampling]] — nucleus sampling, one of several decoding strategies with greedy, top-k and beam search
- [[Decoder-Only Transformer]] — embeddings, causal multi-head attention, feed-forward, residuals and an LM head
- [[Linear Attention]] — softmax-free attention with a constant-size state, and its long-context weaknesses
- [[KV Cache]] — stored K/V activations that grow with context during decode
- [[Prefill vs Decode]] — compute-bound prompt processing vs. memory-bound token-by-token generation
- [[Speculative Decoding]] — draft model proposes tokens, target model verifies them in parallel
- [[Mid-training]] — shifting the data mix toward target domains between pre- and post-training
- [[Reinforcement Learning with Verifiable Rewards]] — RL with checkable rewards like tests or exact match
- [[SWE-smith]] — synthetic bug-injection environments for training software-engineering agents
- [[Inference-Time Compute Scaling]] — spending more tokens (CoT, reasoning effort, sampling) for better answers
- [[Self-Consistency]] — majority vote over sampled answers when no verifier exists
- [[Constrained Decoding]] — forcing output structure via finite-state machines, schemas or signatures
- [[Context Engineering]] — choosing and structuring what goes into an agent's context
- [[Context Rot]] — accuracy degradation as context grows, e.g. on OOLONG
- [[Context Compaction]] — summarizing/trimming a long context, with the risk of dropping critical instructions
- [[Recursive Language Models]] — the prompt lives in a code environment and the model recursively calls itself on pieces

## Connections to Other Lectures
- **Lecture 01 (Foundations & Landscape):** the agent architecture with an LLM core, and the memory/compaction story, are what this lecture zooms into.
- **Lecture 03 (RAG):** retrieval is the recommended answer to context bloat and context rot.
- **Lecture 04 (Tool Use & Function Calling):** structured output and constrained decoding are the mechanics behind parseable tool calls.
- **Lecture 05 (Frameworks & Orchestration):** DSPy signatures are previewed here and covered later.
- **Lecture 07 (Agent Memory):** memories are one of the five context components, and compaction is its stopgap.
- **Lectures 09 and 11-12 (Optimization, Data):** RLVR, synthetic environments like SWE-smith, data mixing and mid-training reappear here.
- **Lecture 13 (Evaluation):** the advice to evaluate context choices empirically, plus OOLONG and Terminal-Bench as benchmarks.
- **Other courses:** cme295 (Transformers & LLMs) covers attention, KV cache and prefill/decode in more depth and its agents lecture overlaps on context compaction and prompt caching; cs294-agentic-f25 and llm-agents-f24 cover agent harnesses and structured output.

## Open Questions
- How should one choose the mix of linear and global attention layers, and which long-context agent tasks break hybrids?
- When does a verifiable reward (unit tests) stop capturing what we actually want from a coding agent?
- What should survive compaction, and can that be learned or verified rather than hand-designed?
- Do recursive language models and other prompt-as-environment approaches replace compaction, or only complement it?
- If internet data saturates, how far can synthetic data and RL environments push pre-training and agent capabilities?
- Is a minimal tool set (Pi-style) a general lesson or specific to the models and benchmarks tested?
