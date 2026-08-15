---
type: Talk Notes
title: "One Environment, Whole Lifecycle: Agentic Post-Training for Nemotron"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "95"
speaker: Shaghayegh Gharghabi
speaker_org: NVIDIA
session_type: talk
video: https://youtube.com/watch?v=CBLUhM25I4A
tags: [post-training, synthetic-data-generation, financial-reasoning, reinforcement-learning, tool-use, nemotron, open-source-models, agentic-pipelines]
timestamp: 2026-08-13T00:00:00Z
---

# One Environment, Whole Lifecycle: Agentic Post-Training for Nemotron

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Shaghayegh Gharghabi (NVIDIA)
**Video:** [YouTube](https://youtube.com/watch?v=CBLUhM25I4A)

## TL;DR
NVIDIA's Nemotron post-training team is building open finance-reasoning models, and the speaker argues that shipping a checkpoint is not enough — the data, the synthetic data generation recipes, the SFT and RL recipes, and the execution environment all have to be released together. Financial question answering is a hard agentic target because a single question ("calculate inventory turnover for US Steel in 2024") requires multi-turn tool calling, web and SEC filing retrieval, comprehension of long mixed structured/unstructured documents, financial math, and citation of the supporting evidence — and today's best closed model reaches only ~64% on a recent finance benchmark, with open models at ~60% and a harder new benchmark topping out at 58%. The team's answer is a single orchestrated pipeline (under NVFlare) in which synthetic data generation, SFT, evaluation, and RL fine-tuning with tool calls all run inside one shared environment with identical tools and formats, eliminating train/generate inconsistency. Results: ~11% improvement on Qwen models and ~7% on Nemotron models after fine-tuning on their generated data, plus 25% fewer tokens at no accuracy loss. The pipeline is already enterprise-ready and running air-gapped at two financial institutions.

## Key Takeaways
- The team's deliverable is the whole "orchestra," not a checkpoint: open model, >1M open data samples, both SDG pipelines, SFT and RL recipes, and the environment itself.
- Finance reasoning is chosen precisely because it stresses every agentic capability at once — multi-turn tool calls, web and SEC filing retrieval, long/complex document understanding across structured and unstructured data, numerical financial math, and evidence citation.
- Benchmark gap motivating the work: best closed model ~64%, best open-source ~60%, and on a newer harder finance benchmark the best result is only 58%.
- Four contributions, framed as pillars: two SDG pipelines (document-based and template-based), >1M publicly released data samples, models trained with their SFT/RL recipes, and single-pipeline RL fine-tuning with tool calling.
- Measured gains: ~11% improvement on Qwen models, ~7% on Nemotron models after fine-tuning on the generated data.
- Efficiency gain: 25% fewer tokens consumed with no accuracy loss — "less token, less cost, better life."
- Everything runs through one NVFlare-orchestrated pipeline covering SDG, fine-tuning, evaluation, and RL training.
- The key design decision is a single shared environment: SDG, SFT, and RL all use the same tools and same formats, so consistency between data generation and training is structural rather than something engineers must maintain.
- Two financial institutions are already using the pipeline without internet access, satisfying their data security requirements; the team calls it enterprise-ready and is soliciting collaborators.

## Detailed Notes

### 00:02 — Team and Goal
Shaya introduces herself as a deep learning scientist at NVIDIA on a team doing post-training of reasoning models for finance using the Nemotron LLM family. The stated goal is an open-source finance reasoning model, but explicitly not just a loadable checkpoint. The team wants to release the data (openly usable), the pipeline that generates that data, the recipe, the model, and the environment — the entire process by which the model came to be.

### 01:10 — Why Finance Is Hard
To answer a finance question a model must run multi-turn reasoning: call multiple tools, do web search, retrieve SEC filings, and then actually comprehend those filings, which are long, complex, and mix structured with unstructured content. Comprehension alone is insufficient — the model must perform financial math on the retrieved documents and then cite which portions of the document supported the answer.

### 02:01 — Worked Example: Inventory Turnover
Concretely: "calculate the inventory turnover for US Steel in 2024." The model needs to know the turnover formula and how to apply it; know which filing and which form it needs; know which tool to call for it (web vs. SEC); extract and understand the retrieved documents; compute the formula; and finally cite the supporting passages so the answer is evidence-grounded and verifiable.

### 02:51 — Current Benchmark Numbers
On a recently released finance benchmark, the best closed model scores approximately 64% and the best open-source model 60%. A newer, more complicated finance benchmark has a current best of only 58%. The speaker frames this as the size of the gap the work is trying to close.

### 03:22 — Four Contribution Pillars
First, two synthetic data generation pipelines: document-based SDG and template-based SDG. Second, more than 1 million data samples released publicly and accessible now. Third, models trained on that data using their own SFT and RL recipes, with substantial measured improvements. Fourth, the pipeline supports RL fine-tuning with tool calling all in one place. Beyond the four pillars, two financial institutions are already customers; because security matters for finance data, they run the pipeline without internet access, and the speaker describes it as enterprise-ready.

### 04:25 — Results
Fine-tuning on the generated data yields roughly 11% improvement on Qwen models and 7% on Nemotron models. Separately and without sacrificing accuracy, the resulting models use 25% fewer tokens, which the speaker translates directly into lower cost.

### 04:58 — One Pipeline, One Shared Environment
All of this runs through a single pipeline orchestrated under NVFlare: synthetic data generation, model fine-tuning, evaluation, and RL training in one place. The team's emphasized design decision is the shared single environment — SDG, SFT tuning, and RL tuning all use the same tools and the same format, so nobody has to worry about keeping them consistent. The talk closes with an invitation to collaborate, noting code and data are shared publicly.

## Notable Quotes
- "It's not just sharing a checkpoint so everyone can load it and run the model, but we want to share the whole pipeline."
- "Basically we want to share all our orchestra that how we are going through this process."
- "Without losing any accuracy, we reached 25% less token usage. Which you know, less token, less cost, better life."
- "All the synthetic data generation, SFT tuning, RL tuning, all of them is just using the same tools, same format. So you no need for the being worried about being consistent."

## Concepts Introduced
- [[Shared Single Environment]] — one execution environment with identical tools and formats reused across synthetic data generation, SFT, and RL, so training and generation cannot drift apart.
- [[Document-Based Synthetic Data Generation]] — SDG pipeline that derives training questions and traces from real source documents such as SEC filings.
- [[Template-Based Synthetic Data Generation]] — SDG pipeline that instantiates parameterized question templates (e.g. financial ratio formulas) to produce training data at scale.
- [[Multi-Turn Financial Reasoning]] — the agentic loop of tool calling, filing retrieval, document comprehension, financial math, and evidence citation required to answer a finance question.
- [[Evidence Citation]] — requiring the model to point at the specific document passages supporting its answer so results can be verified.
- [[Token Efficiency]] — reducing tokens consumed per answered question (here 25%) without accuracy loss, as a first-class post-training objective.
