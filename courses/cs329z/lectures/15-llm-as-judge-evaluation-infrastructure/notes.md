---
type: Lecture Notes
title: "LLM-as-Judge & Evaluation Infrastructure"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "15"
video: https://youtube.com/watch?v=J61-q-mk9y0
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture15.pdf
tags: [llm-as-judge, evaluation, verification, graders, agent-as-a-judge, judge-bias, pass-at-k, non-determinism, reward-models, benchmarks]
timestamp: 2026-11-11T00:00:00Z
---

# LLM-as-Judge & Evaluation Infrastructure

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=J61-q-mk9y0)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture15.pdf)

## TL;DR
Last lecture covered benchmark design (environment, problem statement, verification). This lecture zooms in on verification. It compares the three grader families (code, human, LM judge) on cost, speed, reliability, flexibility, scale and nuance. It then traces LM-as-a-judge through three phases: replacing NLP metrics (G-Eval, GPTScore), standing in for human preferences (reward models, InstructGPT, MT-Bench/Chatbot Arena, Prometheus), and judging human-like actions (WebVoyager, autonomous evaluators, Agent-as-a-Judge). It covers systematic judge biases (position, length, self-preference) and how to calibrate a judge against human labels (Length-Controlled AlpacaEval, AutoMetrics). It closes with reporting non-deterministic agent runs: average vs. pass@k vs. pass^k.

## Key Takeaways
- **A grader is part of the benchmark and can be wrong in both directions.** SWE-bench can mark incorrect patches as passing (they pass the fail-to-pass tests but fail unregistered pass-to-pass tests). On tau^2-bench, Claude Opus 4.5 found a better solution than the grader accounted for. Both inflate or deflate scores.
- **Use graders in combination: code where possible, LM where necessary, humans judiciously.** Code is cheap, fast and reliable but low-nuance. Humans are the gold standard but slow and hard to rerun. LM judges scale like code and judge like humans, but inherit the problems of both.
- **Unit tests are prescriptive, static and reductive.** They force the solution's form, stop being useful once a benchmark saturates ("fossil fuel"), and treat anything uncovered as a pass. A useful trick is to move verification one level of abstraction up (ProgramBench tests compiled executables, not code structure).
- **LM-as-a-judge validated itself by agreeing with humans, then moved from text to actions.** Phase 1 beat n-gram metrics, Phase 2 matched human preference (GPT-4 above 80% agreement, the same as human-human), Phase 3 judges trajectories and can itself be an agent (about 90% agreement with experts vs. about 70% for a plain LLM judge).
- **Judge biases are systematic, so more samples do not average them out.** Position, verbosity and self-enhancement errors lean the same way every time. Fix them with order swapping, length-aware regression (LC-AlpacaEval: Spearman with Chatbot Arena 0.94 to 0.98), and calibration to a small set of human labels (AutoMetrics).
- **Judging trajectories is not free.** Out-of-the-box models are not particularly good at deciding whether a trajectory succeeded. Pan et al. report 74.4-92.9% agreement with oracle metrics, and WebVoyager's judge is off by 10+ points on some sites.
- **Report k and n, and pick the metric that matches deployment.** The same 50% average can be pass@2 = 83% / pass^2 = 17% or 50% / 50%. Use pass@k when retries are checkable (coding with tests, search) and pass^k when each attempt reaches a user or changes the world (customer service).

## Detailed Notes

### Why verification matters [00:05–11:05]
- Roadmap: motivation, grader types, LM-as-a-judge (the bulk), biases and validation, then non-determinism. This ties to homework 2, where students build a task and run it as a Harbor task.
- Coding verification is mostly unit-test based (HumanEval, SWE-bench, Terminal-Bench). Tests are deterministic, so you rerun rather than re-pay a grader. The idea extends to tau-bench (check the order's row in the final database state) and BrowseComp (`answer == gold`).
- Code checks fall short in four ways: more than one valid answer exists beyond the reference, there is quality beyond correctness (readability, "make a great TV show"), process matters beyond outcome, and partial credit matters beyond pass/fail. Chatbot Arena exists precisely because open-ended instruction following has no canonical solution.
- Grading can also drift: a live Google search today differs from one four years ago, so graders must be robust to evolving signal.
- Confusion matrix of grader vs. reality. The false-positive example is SWE-bench Illusion (Wang 2025): graders that run only a partial test set, because the full suite is slow or flaky, pass patches that break unregistered P2P tests. The false-negative example is Opus 4.5 on tau^2-bench. The instructor stresses this is a checklist discipline, not deep theory.

### The non-determinism problem [11:05–15:06]
- Even at temperature 0, long-horizon multi-turn agents vary run to run. Given five rollouts with two successes, three ways to report: average (40%), at least once (yes), every time (no).
- Average hides whether each try is a coin flip or tasks are all-or-nothing (especially with continuous rewards). "At least once" hides luck and retry cost. "Every time" hides near-misses and infra failures and goes to 0% as k grows.
- Example: for a Millennium-problem-level task, solving it once is already impressive, so pass@k fits. For customer service, you need reliability, which is the tau-bench pass^k idea. There is no single right metric. Revisited at the end.

### Code-based graders [15:58–23:40]
- Typical checks: string/regex match, unit tests (F2P, P2P), environment state checks, static analysis, tool-call checks. SWE-bench runs the repo's own tests, Terminal-Bench runs task-specific tests in the container, tau-bench compares final database state, OSWorld runs per-task scripts that inspect files, configs and app state.
- Strengths: cheap and fast. Tests need to be generated only once, and LMs can now write them. Weakness is flexibility: SWE-bench Verified, SWE-bench Multilingual, Terminal-Bench 1.0 and WebArena are described as saturated. Once models pass everything, the tests give no discriminative or RL signal ("fossil fuel").
- Prescriptive: if the test asserts a specific function or method header, the solution must have it. ProgramBench gives a binary (ffmpeg, jq, ripgrep) and tests the compiled executable's behavior. This is still unit tests, but one abstraction level up, so implementation is unconstrained. It is still prescriptive about interface (input format, flag names).
- Static and reductive: tests do not evolve, and uncovered behavior silently passes (tests for the first 1,000 Fibonacci numbers say nothing about the 1,001st).

### Human graders [23:54–27:46]
- Setups: expert review, crowd votes, pairwise preference, live use. Chatbot Arena uses an anonymous crowd, aggregating votes into Elo. GDPval uses occupational experts across 44 occupations in blind comparison of model vs. human-expert deliverables (score is win rate). Co-Gym has real users collaborate with an agent in a shared workspace, then rate outcome and collaboration process.
- Humans break the tug-of-war between a prescriptive problem statement and a comprehensive unit test. Forcing a GDPval-style task into unit tests means dictating file names and column layouts.
- Costs: expensive (days to weeks per evaluation, a new round per model), disagreement (even the same rater drifts, so report inter-annotator agreement and confidence intervals), and hard to rerun since rater pools and contexts change.

### LM-as-a-judge: modes and the three phases [27:58–31:30]
- Two framings: the model applies a rubric (or reference, or assertions) to one solution, or chooses/ranks between two solutions (pairwise, with an optional rubric).
- Benchmarks span a range of judgment: exact-ish checks (BrowseComp/HLE ask whether the final answer is equivalent to the gold answer), MT-bench (score 1-10 or pick better of two), AlpacaEval (length-controlled win rate vs. a reference reply).
- Judge problems: non-deterministic (use multiple samples or judges), biased (position, longer answers, own style), and only as good as its agreement with humans (needs calibration). Aggregation options: all must pass, weighted threshold, or calibrate by human spot-checks.

### Phase 1: replacing NLP metrics [31:02–42:02]
- **G-Eval** (Liu et al., EMNLP 2023): give GPT-4 a criterion (e.g., coherence), have it write its evaluation steps first, then a 1-5 score. Because single scores vary run to run, take the probability-weighted average over 1-5. Reaches 0.514 Spearman with humans on summarization, well above n-gram metrics. Early warning: it may favor LLM-written text.
- Motivation echoes a BM25 analogy from the homework: n-gram overlap cannot see meaning-level similarity ("queen" vs. "empress").
- **GPTScore** (Fu et al.): score text by how probable the LM finds it as a continuation of an instruction describing the aspect. Tested 19 LMs (80M-175B), 4 tasks, 22 aspects, 37 datasets. Describing task and aspect makes scores more reliable. Parallels how T5 unified tasks and SuperGLUE/MMLU unified benchmarks, and Chatbot Arena later collapsed fine-grained aspects into one human vote.
- **Chiang & Lee** (ACL 2023): give LLMs the exact questionnaire given to expert raters (English teachers) on story generation and adversarial attacks. LLMs rank like experts and are stable across wording and sampling, but are more lenient on unnatural text (e.g., a summary repeating one sentence three times). This hints at self-preference and verbosity problems.

### Phase 2: learning and prompting human-preference judges [42:02–59:44]
- Three questions: can we learn a judge from preferences, can a prompted LM stand in for raters, can we make it trustworthy. The same judge can score a model (eval) or reward it (training).
- **Learning to summarize from human feedback** (Stiennon et al., NeurIPS 2020; lineage from Christiano et al. 2017): collect human comparisons of summaries, train a reward model to predict the preferred one, then use it as the reward in RL fine-tuning. Summaries beat human references and larger supervised models. This is "Chatbot Arena at scale" turned into training data, and removes the human from the training loop.
- **InstructGPT** (Ouyang et al., NeurIPS 2022): same three steps generalized beyond summarization. Labelers preferred 1.3B InstructGPT over 175B GPT-3 (100x larger), with better truthfulness and less toxicity. This is the RLHF recipe.
- **MT-Bench + Chatbot Arena** (Zheng et al., NeurIPS 2023): 80 multi-turn MT-Bench questions plus Arena votes, with three judge formats (pairwise, single answer grading, reference-guided). GPT-4 agrees with humans over 80%, the same as human-human agreement, but shows position, verbosity and self-enhancement bias. In the position-bias table, consistency after swapping A/B is low and favors the first slot. Agreement holds across categories (coding, math, extraction). The paper's contribution is largely confidence bounds on judge reliability.
- **Prometheus** (Kim et al., ICLR 2024): open-source judge from Llama-2-Chat-13B fine-tuned on the Feedback Collection (1K rubrics, 20K instructions, 100K GPT-4 feedback). Input includes rubric and reference answer. Gets 0.897 Pearson with humans on 45 custom rubrics vs. GPT-4 0.882 and GPT-3.5 0.392.
- Pointwise (rate each answer) vs. pairwise (which is better) are both used. The instructor has not seen a paper showing one dominates.

### Phase 3: judging actions, trajectories and workspaces [01:00:10–01:10:48]
- Motivation: a Minecraft-clone or a website cannot be dumped into a context window. Let the judge be an agent that clicks, navigates and inspects. Also judge the trajectory, not only the end state.
- **WebVoyager** (He et al., ACL 2024): live sites have no answer key or database. Save screenshots of the navigation and have GPT-4V judge trajectory plus final answer. The agent reaches 59.1% success vs. 40.1% text-only. The judge's scores track human labels (57.1% overall) and it agrees with humans 85.3% of the time (kappa = 0.70), though individual sites differ by 10+ points. Ablations vary which artifacts (screenshots, text) the judge sees, so decide which rollout artifacts to hand it.
- **Autonomous Evaluation and Refinement of Digital Agents** (Pan et al., COLM 2024): evaluators read the instruction plus screenshots, either caption-then-reason (weaker VLM captions, an LM reasons) or a strong VLM end to end. 74.4-92.9% agreement with oracle metrics. Used as a reward, they improve a WebArena agent by 29% (relative) and an iOS agent by about 75%. The instructor notes models are not good out of the box at deciding trajectory success, so this was harder than expected.
- **Agent-as-a-Judge** (Zhuge et al., ICML 2025): DevAI has 55 AI-development tasks with 365 hierarchical requirements. The judge agent explores the workspace (locate, read, search, check trajectory). About 90% agreement with human experts vs. about 70% for LLM-as-a-Judge, at about 97% less time and cost than a three-expert panel. Consistency issues remain.

### Biases and validating judgment [01:10:48–01:15:31]
- **Position bias** (Wang et al., "LLMs are not Fair Evaluators"): swapping the order changes verdicts. The paper proposes calibration and consistency fixes. The practical mitigation is data augmentation that shuffles order.
- **Length bias / Length-Controlled AlpacaEval** (Dubois et al., COLM 2024): the original AlpacaEval used a GPT-4 judge in place of humans, and verbose completions always scored better. Fit a regression predicting the judge's preference from the model, instruction and length difference, then ask what it would prefer at equal length. Harder to game, and Spearman with Chatbot Arena goes from 0.94 to 0.98.
- **AutoMetrics** (Ryan et al., ICLR 2026): new tasks lack human feedback. Start from 48 existing metrics (MetricBank) plus auto-generated LLM-judge criteria, then regress against human labels to select and weight. Gets +33.4% Kendall correlation over plain LLM-as-a-Judge from fewer than 100 labels. It also works as a proxy reward and a verifiable one.
- Takeaway: errors that always lean one way do not cancel with more examples, so build and check the judge against a small human-labeled set.

### pass@k vs. pass^k [01:15:31–01:19:25]
- **pass@k** (HumanEval): probability at least one of k attempts succeeds. Computed from n trials with a combinatorial estimator so the number is order-independent. E.g., n = 5, k = 3.
- **pass^k** (tau-bench): of all ways to pick k of n trials, the fraction that are all passes. It falls toward 0 as k grows.
- Agents A and B both average 50%, but A has pass@2 = 83% / pass^2 = 17% (retries help, can't count on one run) and B has 50% / 50% (retries do not help, but what it solves is solved every time).
- Guidance: pass@k when you can retry and a check picks the winner (sample k patches, keep one that passes; research/search). pass^k when every attempt reaches a user or acts on the world (customer service, purchases, emails). Always report k and n.

## Notable Quotes
- "Once those tests are used, it's not going to give you RL signal anymore... it's kind of like fossil fuel in some sense." [18:59]
- "In the same way that language models are agents when they come to solving the problem, why not make language models agents when they go about grading the problem?" [01:01:24]
- "I think with evaluation you'll find that a lot of these concepts are quite simple. There's nothing mind-blowing about it, but it's just having this checklist and making sure you have all these things in mind." [10:52]
- "There's not actually one right answer for which metric to report. It's very catered to the type of task that you're evaluating the model on." [14:44]

## Concepts Introduced
- [[LLM-as-Judge]] — using a prompted or trained LM to grade outputs with a rubric, reference, assertions, or pairwise comparison
- [[Code-Based Graders]] — deterministic checks (unit tests, state checks, regex) that are cheap and reliable but prescriptive, static, and reductive
- [[Human Graders]] — expert, crowd, pairwise, or live-use grading that is high-fidelity but slow, costly, and hard to rerun
- [[Hybrid Graders]] — combining code, LM and human graders via all-must-pass, weighted, or calibrated aggregation
- [[Grader Miscalibration]] — false positives and false negatives in a verifier that inflate or deflate benchmark scores
- [[G-Eval]] — GPT-4 judge with generated evaluation steps and a probability-weighted 1-5 score
- [[Reward Model]] — a model trained on human preference comparisons to score outputs, used as judge or RL reward
- [[RLHF]] — three-step recipe from preference data to reward model to RL fine-tuning, generalized by InstructGPT
- [[Pointwise vs. Pairwise Judging]] — scoring one answer against a rubric vs. choosing the better of two
- [[Trajectory Judging]] — having a (vision-)language model decide whether an agent trajectory succeeded without a unit test
- [[Agent-as-a-Judge]] — a judge agent that explores the workspace or environment to verify requirements
- [[Position Bias]] — judge verdicts change when answer order is swapped
- [[Verbosity Bias]] — judges favor longer answers, which models learn to exploit
- [[Self-Enhancement Bias]] — judges favor outputs resembling their own generations
- [[Length-Controlled AlpacaEval]] — regression-based debiasing of length in judge win rates
- [[AutoMetrics]] — fitting a judge from a few human labels over a bank of metrics
- [[Pass@k]] — probability at least one of k attempts succeeds
- [[Pass^k Reliability]] — probability all k attempts succeed, measuring reliability

## Connections to Other Lectures
- **Lecture 13 (Evaluation Fundamentals & Benchmark Design):** this lecture drills into the verification leg of the environment/problem/verification template.
- **Lecture 12 (Data Selection & Quality) and 11 (Data for Agentic Systems):** reward models and verifiable rewards turn evaluators into training signal; benchmarks become data.
- **Lecture 09 (Optimization):** the same judge can reward a policy (GRPO-style RL), so judge bias becomes reward hacking.
- **Lecture 10 (Terminal-Bench) and Lecture 16 (SWE-bench guest):** code-based graders with F2P/P2P tests and their saturation and false-positive risks.
- **Lecture 17 (Agent Safety & Guardrails):** judge reliability and reward hacking carry into guardrail design.
- **Lecture 14 (Fireside chat with Andrew Ng)** and other repo courses (cme295 LLM-as-a-judge coverage, cs294-agentic-f25, llm-agents-sp25) cover related evaluation themes.

## Open Questions
- When does an agentic judge's extra cost pay off over a single-pass LLM judge, and how do we validate the judge itself without circularity?
- How should we mitigate self-enhancement bias when the judge model is also a contender on the leaderboard?
- Models are weak out of the box at deciding trajectory success; what information (screenshots, tools, full logs) is the right input to a trajectory judge?
- Can verification move up in abstraction (as in ProgramBench) without becoming prescriptive about the interface?
- How many human labels are enough to calibrate a judge for a new task, and how should per-slice gaps (such as WebVoyager's per-site 10+ point differences) be reported?
