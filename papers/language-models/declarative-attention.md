---
type: Paper
title: "Language Models Can Control Their Own Attention"
authors: [Namgyu Ho, Huzama Ahmad, Woosung Koh, Se-Young Yun, Tal Schuster, Cicero Nogueira dos Santos]
year: 2026
venue: arXiv
resource: https://arxiv.org/abs/2609.02737
tags: [long-context, sparse-attention, kv-cache, inference-efficiency, chain-of-thought, declarative-attention]
timestamp: 2026-09-13T00:00:00Z
---

# Language Models Can Control Their Own Attention

## Summary

Ho et al. introduce Declarative Attention (DA), an intrinsic sparse-attention protocol in which the model itself declares where to attend inside its chain-of-thought, replacing extrinsic proxy scorers that cost O(N) per decoding step. Long context is divided into labeled segments ("magic chunks"); the model partitions generation into three modes — `<global>` (attend full context, for navigation), `<focus magic_chunks="k">` (attend one named region plus scaffold, for focused reasoning), and `<local>` (attend only recent output plus scaffold, for follow-on reasoning) — and the inference engine (custom vLLM integration) parses these tags like tool calls to skip most KV-cache reads. In zero-shot evaluation across 15 long-context sources (RULER, LongBench v1/v2, LooGLE, ZeroScrolls; single-span retrieval and multi-span reasoning, up to 244K tokens, ~128 examples/source, LLM-judge scoring) on off-the-shelf Gemma-4-31B and Qwen-3.6-27B, DA cuts total attended tokens during decoding by 52.0% (13.43M to 6.45M) on Gemma and 31.1% (22.54M to 15.52M) on Qwen, with modest average accuracy drops of 1.27pp (87.01% to 85.74%) and 2.75pp (85.31% to 82.56%) that shrink with model scale.

## Key Contributions

- **Declarative Attention protocol** — three generation modes: `<global>` (full context), `<focus>` (a specific magic chunk), `<local>` (recent output only), with the scaffold (system instruction, question, DA instruction) always attended; mask derived purely from response text, no auxiliary scorer, no training
- **Intrinsic vs. extrinsic sparsity framing** — prior methods pre-select tokens with lightweight proxy scores at O(N) per step; DA elicits relevance judgments from the model itself, so per-step KV reads drop without a retriever
- **Magic-chunk segmentation and vLLM integration** — context split into labeled chunks referenced by name; engine parses declarations and applies segment-level masks at decode time
- **Zero-shot results on 15 tasks** — Gemma-4-31B: −52.0% attended tokens, −1.27pp accuracy; Qwen-3.6-27B: −31.1% attended tokens, −2.75pp accuracy; matches/improves vanilla on 7/15 (Gemma) and 5/15 (Qwen) tasks, with gains on `longdep_qa` (+3.1pp Gemma) and `code_repo` (+5.6pp Qwen); largest absolute savings on million-token `code_repo` (41.8M Gemma, 52.0M Qwen) and `dialogue_history` (22.1M, 39.1M)
- **Ablations and scaling** — DA-no-mask baseline isolates the mask as the efficiency source (chunked prompt alone costs more); six-model study (Gemma-4-31B/12B/E4B, Qwen-3.6-27B, Qwen-3.5-9B/4B) shows accuracy gap shrinks with scale; roofline wall-time analysis shows savings concentrate in large-batch long-context decode where global-attention KV reads dominate

## Why It Matters

DA opens a new axis of sparse attention — model-declared sparsity — that runs on off-the-shelf models with no training and attacks the true long-context decode bottleneck (KV-cache memory bandwidth, e.g. ~15 GB/step at 1M tokens), trading a small accuracy cost for roughly one-third to one-half fewer attended tokens. Because the protocol is zero-shot today, it is a floor: training models to declare attention well (RL, thinking-mode compatibility) could push both efficiency and accuracy further.

## Connections

- **Sparse attention with proxy scores (Quest, SparQ, ShadowKV, Loki/@attn)** — extrinsic pre-selection baselines DA replaces with intrinsic declarations; DA avoids their O(N) scoring step
- **Static eviction heuristics (StreamingLLM, H2O)** — fixed recency/magnitude rules that DA generalizes by letting the query decide the span per reasoning step
- **Retrieval-augmented / chunked reasoning (RAG, LongBench v2, RULER NIAH)** — magic chunks act as citable retrieval units; evaluation reuses these suites plus LooGLE and ZeroScrolls
- **Tool-calling / structured CoT** — `<global>/<focus>/<local>` tags parsed like tool calls, similar to answer-tag (`<answer>`) and scaffold conventions
- **Efficient serving (vLLM, roofline/GDN/SWA hybrid backbones)** — custom vLLM kernel integration; analysis situates gains in large-batch decode alongside grouped-delta and sliding-window efficient layers
