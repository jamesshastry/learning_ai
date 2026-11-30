---
type: Lecture Notes
title: "Agentic Evaluations and Long-Horizon Tasks"
course: CS 329A Self-Improving AI Agents
university: Stanford
lecture_id: "17"
video: https://youtube.com/watch?v=8JAqLnTaZu4
tags: [agent-evaluation, long-horizon, time-horizon, metr, gdpval, deep-research, benchmarks, reliability]
timestamp: 2025-11-17T00:00:00Z
---

# Agentic Evaluations and Long-Horizon Tasks

**Course:** CS 329A Self-Improving AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=8JAqLnTaZu4)

## TL;DR
Single-shot QA benchmarks are saturating, so agentic evaluation has to ask harder questions: how long a task can a model finish (METR time horizons), is the output good enough versus a human professional (GDPval), and can it synthesize research from a knowledge base with verifiable citations (DeepScholar-Bench). The three give different pictures: METR shows an exponential trend (doubling about every 7 months at 50% success), GDPval shows a roughly linear win-rate climb (to about 48%), and DeepScholar-Bench shows no system above 19%. Reliability, context, and reference-data use remain the main gaps.

## Key Takeaways
- **Evaluate what matters, not what is saturated.** Chatbot and single-shot benchmarks no longer separate models. Agentic evals add duration, economic value, and synthesis quality as axes, and each should be validated against humans who can do the task.
- **Time horizon is a duration plus a reliability number.** METR reports the human-time length of tasks a model completes at 50% (or 80%) success. Claude 3.7 Sonnet reached about 59 minutes at 50% but only about 15 minutes (the lecture also says "8 to 10 minutes" in places) at 80%, a large reliability gap.
- **Exponential and linear trends can both be true.** METR's horizon doubles about every 7 months. GDPval win rate versus experts rose from 12.4% (GPT-4o) to 47.6% (Claude Opus 4.1), roughly linearly. They measure different things, so they are not directly comparable.
- **Models behave like low-context contractors.** On internal pull requests, contractors are 5-18x slower than maintainers, and model performance tracks contractor time. Real work is context heavy, and benchmarks that specify everything in the prompt hide this.
- **Failure-mode analysis is the useful part of a benchmark.** Poor planning, wrong tool choice, bad mental math, premature abandonment, repetitive loops (METR); instruction-following and ignored reference files (GDPval); missed foundational papers and unsupported citations (DeepScholar-Bench).
- **Reference-data use is a non-trivial skill.** Even with perfect sources, models extract only about 50% of the key facts. Fluent writing does not imply coverage or verifiability.
- **Humans still architect the problem.** Underspecified prompts hurt, and models struggle to decide what to work on, so AI helps most with human oversight (AI as co-scientist).

## Detailed Notes

### Motivation and the three papers [00:00–04:30]
- The instructor polls the class on which evals they use in projects (HotpotQA multi-hop QA, private wiki QA feeding a coding agent).
- Three papers: METR on measuring the ability to complete long tasks (arXiv 2503.14499), GDPval (OpenAI, economically valuable real-world tasks), and DeepScholar-Bench (Stanford, live benchmark for generative research synthesis, i.e. writing related-work sections).
- Why: early on, producing any explanation was impressive. Now progress is tracked by forecasting economic and safety impact, and traditional benchmarks saturate quickly.
- Two lenses: METR's time horizon, calibrated by human professionals, and GDPval's win rate against experts. Insights are similar but the measured trends differ.

### METR: time horizon methodology [04:30–12:30]
- Multi-turn chatbots used to lose context after a few turns. The question now is task duration and the success rate with which it is completed (50%, 80%).
- The universal anchor is how long a skilled human professional takes.
- Three suites, about 170 tasks total, spanning 1 second to 8+ hours: SWAA (about 66 tasks, 1-30 seconds, atomic actions such as opening a file), HCAST (about 97 tasks, 1 minute to 30 hours, software and research engineering), and RE-Bench (about 7 tasks, up to 8 hours, full ML research tasks).
- Pipeline: collect and vet tasks, get human completion times and agent success, then fit a curve of success rate versus human time and read off the horizon.
- Example tasks: find a shell script (seconds), Wikipedia research, fix a bug in simulation input files (about 10 minutes), JSON data munging, custom CUDA kernels for a target speedup (about 8 hours).
- Human baselines: skilled professionals with roughly 5 years of experience, geometric mean of successful completion times; a few experts per task, with more added if inter-human agreement is poor. Caveat: experts underestimate difficulty relative to what a model finds hard.
- Class discussion: BibTeX/web-tag correctness fits HCAST-style tasks; a large codebase refactor is closer to RE-Bench.

### METR results, drivers, and failure modes [12:30–25:20]
- Success is high on SWAA, spread from 0 to about 0.8 on HCAST, and low on RE-Bench. Longer tasks make it harder to stay on track.
- Horizon at 50% success: about 2 seconds for GPT-2 (2019), about 8 minutes for GPT-4 (2023), a few hours trend by o1 and Claude 3.7, and 59 minutes for Claude 3.7 Sonnet in 2025. Doubling roughly every 7 months. 50% success is like an intern who delivers half the time.
- Drivers: better logical reasoning, code generation, tool use (ReAct-style), reliability (fewer repeated behaviors), error recovery, and goal/state tracking. Students add context engineering, context compaction when the window fills, planning with replanning, user feedback loops, online RL from logs, and memory of a codebase.
- Reliability: the 80% curve has a similar doubling time but is much lower (about 15 minutes for Claude 3.7 versus 59 minutes at 50%), so deployment faces reliability challenges even on moderate tasks.
- Failure modes (GPT-4 versus o1): poor planning and tool choice, incorrect mental math or reasoning, premature abandonment, repetitive loops (high for GPT-4, lower for o1). The instructor ties this to the homework practice of inspecting where self-refinement loops fail.

### METR limitations [25:20–27:30]
- Lower performance on messy tasks without a single correct answer, though trends persist across categories.
- SWE-bench shows similar trends, but annotators underestimate its tasks and models have seen most of the repositories, which biases horizons.
- Internal PRs: contractors are 5 to 18x slower than maintainers and models match contractor speed, so they act as low-context humans rather than experts embedded in the codebase.

### GDPval: economically valuable tasks [27:30–38:30]
- Question shifts from "can AI do this" to "is the output good enough if given instead of a human"; scored as pairwise win rate against industry experts with 10+ years of experience.
- Coverage: top sectors by GDP share (about nine sectors), 44 occupations, about 1,000+ tasks with a 220-task open gold set on Hugging Face (the transcript's count is garbled); focus on digital work, covering about 60% of O*NET computer-based tasks.
- Tasks average several hours (up to about 7) with some taking weeks; text and multimodal (CAD, video, audio, spreadsheets, slides); about $400 average value in the gold set; about 70% need a reference file; about 89% vetted by experts as well specified.
- Example tasks: 3D cable reel stand (manufacturing engineer), competitive landscape (financial analyst), nurse consultation report from images, intro reel for film editor, itinerary for a family of four, purchase order pricing audit, sales brochure, vendor fair layout.
- Win rate (wins plus ties): GPT-4o 12.4% (2024), about 25% next, 30s more recently, Claude Opus 4.1 at 47.6%. This looks linear, not exponential. Subjectivity is acknowledged, and legal and ethical suitability is a separate question from capability.

### GDPval analysis: strengths, failures, and cost [38:30–51:30]
- Model strengths: Claude is better at aesthetics, formatting, PDFs, spreadsheets, slides; GPT-5 is better at instruction following, calculations, and text tasks.
- Failure modes: instruction-following errors dominate. Models promise to read reference data but do not, hallucinate over it, and make formatting mistakes. GPT-5 has fewer instruction-following errors.
- GPT-5 output quality: about half of tasks acceptable but subpar, about 20% better than the expert, and 29% bad or catastrophic. Human graders also disagree.
- Self-improvement angle: trying N times with sequential fix-ups gives GPT-5 about a 1.6x cost improvement and 1.4x speed improvement versus unaided experts, and where it succeeds it costs under 10% of expert salary.
- Near parity in some areas (government, retail, wholesale; counter and rental clerks, real estate brokers, purchasing agents, software developers, compliance officers, health service managers, editors, news analysts). Models do better on tasks under a few hours and decline for longer ones.
- Underspecified prompts lower win rate and models struggle to know what to work on. Humans supply the problem framing and context; the benchmark measures a smart person with context, not context acquisition.
- On the question of weighting dollar values, the instructor says its main value is a quantitative taxonomy of tasks per profession.

### DeepScholar-Bench: research synthesis [51:30–1:01:00]
- Task: write related-work sections from recent arXiv papers across 22 domains; rerun monthly on new papers to stay live and avoid contamination. Context: OpenAI, Gemini, Perplexity deep research, STORM, OpenScholar, and the homework 3 agent.
- Three axes: knowledge synthesis (organization and key-fact "nuggets"), retrieval quality (relevance, document importance via citation counts, reference coverage), and verifiability (citation precision and claim coverage). Metrics agree with humans about 70-80%.
- No system exceeds 19%, so there is large headroom. OpenAI Deep Research synthesizes well but misses key facts and has lower verifiability; document importance stays under 12.5%; one system reaches about 90% citation precision.
- Failure modes: missing foundational papers, poor judgment of importance beyond relevance, weak key-fact extraction (about 50% coverage even with perfect sources), and no system excelling at both synthesis quality and verifiability.

### Cross-paper synthesis and Q&A [1:01:00–1:15:10]
- Research synthesis spans 30 minutes to 8 hours; current capability near 50 minutes, but quality at that horizon can still be poor.
- METR is automatically scored, single-agent, and does not punish mistakes or model resources. GDPval is one-shot, fully specified, and needs tacit knowledge. DeepScholar-Bench exposes the retrieval and verification gap.
- Confident areas: isolated well-specified tasks, software engineering and ML research, well-organized output. Low confidence: heavy context, ambiguous prompts, adversarial settings, 95% reliability, and generalization beyond software and knowledge work.
- Forecast: METR extrapolates roughly one-month tasks around 2028-2031, contradicted in spirit by GDPval's linear trend.
- Q&A: the long tail of reliability will be hard (the "last 20% took a decade" analogy), AI is a co-scientist rather than an autonomous AI scientist, the 50% horizon is averaged over repeated attempts per task, and limits are a mix of data/environments and capability.

## Notable Quotes
- "That's like saying that you gave your task to an intern, but it only completes it 50% of the time." [14:42]
- "Real work is often context heavy." [47:02]
- "The fun thing about this particular benchmark is that none of the existing systems actually exceeds 19%." [55:18]
- "Even if the models are solving longer and longer horizon tasks, that doesn't necessarily mean they're always giving highly reliable or quality outputs." [1:07:59]

## Concepts Introduced
- [[AI Task Time Horizon]] — human-time length of tasks a model completes at a given success rate
- [[METR Task-Length Doubling]] — horizon doubling about every 7 months at 50% success
- [[Reliability Gap]] — 59 minutes at 50% versus about 15 minutes at 80%
- [[METR Task Suites]] — SWAA, HCAST, and RE-Bench spanning seconds to 30 hours
- [[Human Baseline Time Calibration]] — expert completion times (geometric mean) anchor task difficulty
- [[Agentic Failure Mode Analysis]] — categorizing why agents fail to guide improvement
- [[GDPval]] — OpenAI benchmark of real professional tasks scored against experts
- [[Expert Win Rate]] — pairwise preference versus a human professional
- [[Low-Context Contractor Effect]] — models perform like contractors, not codebase maintainers
- [[DeepScholar-Bench]] — live related-work synthesis benchmark
- [[Citation Verifiability]] — whether citations support claims, and claim coverage
- [[Live Benchmark]] — refreshed on new data to avoid contamination
- [[Context Engineering]] — structuring context over many steps
- [[Context Compaction]] — summarizing context when the window fills
- [[Adaptive Replanning]] — revising the plan during execution
- [[SWE-bench]] — coding benchmark with annotator and repository-exposure biases

## Connections to Other Lectures
- Lecture 02 (Test-Time Compute Scaling) and 03 (Robust Verification): parallel and sequential sampling and verification reappear in the GDPval try-N-times result.
- Lecture 05 (Planning and Multi-Step Reasoning): planning and replanning failures are a top METR error class.
- Lecture 08 (Self-Improvement and Deep Research Agents): DeepScholar-Bench evaluates the deep research agents built in homework 3.
- Lecture 14 (Augmenting Agents with Memory): memory of a codebase narrows the contractor gap.
- Lecture 20 (Future Research Areas): reliability, context, and evals are open directions.
- Other courses: cs294-agentic-f25 and llm-agents-sp25 cover agent benchmarks; cme295 lecture 06 covers agents and evaluation basics.

## Open Questions
- How should horizon, win-rate, and synthesis metrics be reconciled when their trends disagree?
- Can models be evaluated on context acquisition and prioritization, not only fully specified tasks?
- How much would human experts underestimating difficulty bias horizon estimates?
- What closes the reliability gap from 50% to 95%: data and environments, or model capability?
- Can any system achieve both high-quality synthesis and high verifiability on deep research tasks?
