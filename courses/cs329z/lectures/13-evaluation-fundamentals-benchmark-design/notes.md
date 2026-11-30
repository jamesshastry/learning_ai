---
type: Lecture Notes
title: "Evaluation Fundamentals & Benchmark Design"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "13"
video: https://youtube.com/watch?v=_iVIugwpiUI
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture13.pdf
tags: [evaluation, benchmarks, agent-benchmarks, benchmark-design, goodhart, contamination, reproducibility, swe-bench, terminal-bench, web-agents]
timestamp: 2026-11-04T00:00:00Z
---

# Evaluation Fundamentals & Benchmark Design

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=_iVIugwpiUI)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf)

## TL;DR
After two lectures on data, the course turns to measurement: how do we know any of the agent-building or training techniques actually work? The lecture traces how LM benchmarks evolved (T5-style "prompt in, response out" tasks, task bundles, exam, chat and safety benchmarks), argues that benchmarks supply measurement, direction and a shared language, and warns about Goodhart's Law and "benchmaxxing". It then defines an agent benchmark as **task formulation** (problem statement, environment, verification) plus an **evaluation protocol** (attempts, termination, model config, harness, aggregation). A tour of agent benchmarks (TextWorld, ALFWorld, WebShop, SWE-bench, WebArena, tau-bench, Terminal-Bench, OSWorld, CodeClash, BrowseComp and others) shows how those components vary. The lecture closes with seven qualities of a good benchmark and the benchmark lifecycle (propose, adapt, saturate, replace). The slides also give a four-part checklist for a trustworthy score (fair, reproducible, transparent, honest). The lecturer ran out of time before presenting it, so it is covered here from the slides only.

## Key Takeaways
- **A benchmark is a set of prompts or tasks plus a metric.** Everything else, such as task type, expected response format and grading method, varies widely. Benchmarks give measurement (develop against empirical experiments), direction (they unite a field around shared problems) and communication ("+5 on X" means the same thing in every paper and model card).
- **Agent benchmarks differ from LM benchmarks in input, interaction and output.** The input is a task plus an environment, not a prompt. The interaction is many action-observation turns, not one response. The output is a trajectory and a changed environment, not text.
- **Decompose every agent benchmark into task formulation and evaluation protocol.** The task formulation is a problem statement, an environment and verification. The protocol covers the parameters that must be held constant for apples-to-apples comparison: rollouts per task, termination rule, temperature/reasoning effort, harness and tools, internet access, and aggregation.
- **The design choices span clear spectrums.** Problem statements range from prescriptive (WebShop) to vague (SWE-bench) to goal-only (CodeClash, VendingBench). Environments range from simulated clones to live sites, Docker sandboxes and real hardware. Verification is binary or continuous, and static or relative (Elo).
- **Goodhart's Law applies directly.** Optimizing hard for a benchmark ("benchmaxxing") can hurt overall model quality. The examples given are a model that scores about 85% on SWE-bench Verified but answers "hi" with "let me look up that GitHub issue", and models that wrap code in try/except to suppress errors that post-training tasks penalize.
- **Seven qualities make a benchmark good:** challenging, natural, discriminative, easy to run, easy to verify, interpretable and durable. They pull against each other, and because benchmarks are "living software" the balance shifts as models improve.
- **Static benchmarks follow a lifecycle: propose, adapt, saturate, replace.** MMLU led to MMLU-Pro, GPQA and Humanity's Last Exam. SWE-bench Verified led to Multilingual, Pro and DeepSWE. Durability tools include private splits, freshly authored tasks, live refreshed indexes, and competition/Elo formats that resist saturation.

## Detailed Notes

### Motivation and Roadmap [00:05–02:40]
- The first half of the course covered building agents (ReAct, memory, multi-agent) and optimizing them (GEPA and DSPy for prompt/system optimization, plus data for training). This lecture asks "against what?" Better on which tasks, measuring a capability or a behavior, and is the model solving GitHub tasks in the intended way or reward hacking?
- Roadmap (slides): what a benchmark is (~25 min), why benchmarks matter, agent benchmarks, what makes a benchmark good, and what makes a score trustworthy. The next lecture covers LLM-as-judge in depth.

### From Next-Token Prediction to Benchmarks [02:40–10:49]
- Pretraining optimizes next-token prediction (minimize a loss over a normalized distribution), which does not map onto any daily task. Older NLP and linguistics tasks (part-of-speech tagging, named entity recognition, spam classification, word-sense disambiguation such as "bat" the animal vs. the sporting equipment) were the earliest benchmarks.
- Example: SQuAD (Stanford Question Answering Dataset, Rajpurkar et al. 2016). Given a Wikipedia paragraph, answer "what year did the Golden Gate Bridge open?"
- **The T5 unification moment (Raffel et al.).** Before it, researchers built custom solutions for one benchmark or a small suite. T5 recast every task as `response = LM(prompt)`, so one model could do all of them. That formulation shaped how later LM benchmarks were built.
- **Task bundles:** many small datasets (about 100 each for entailment, NLI, part-of-speech tagging and so on) were merged into umbrella suites: GLUE and SuperGLUE, MMLU, BIG-bench, HELM. These became standard test suites for pretrained models. The lecturer notes the bundling idea returns in agent benchmarks.
- As models improved, benchmark categories branched: **exam** (human tests like SAT, AMC 12, AIME, GRE, APhO, bar exam), **chat** (open-ended and multi-turn), **safety** (refusals, constraints) and **agent** (acting in an environment over many turns). The course focuses on the last.

### Exam Benchmarks [10:49–16:48]
- Early exam benchmarks (2020-2022) could be scraped in volume from online textbooks. The recurring pattern was to collect grade-school math and call it a benchmark, then AMC 8 and AMC 12, then AIME, and so on as models saturated each level.
- **MMLU** (Hendrycks et al.): multiple choice, knowledge questions across 57 domains. Multiple choice puts a floor on performance (25% by random guessing with 4 options), and free response is harder.
- **MMLU-Pro** (Wang et al. 2024): 4 options become 10, and noisy questions were removed. Accuracy drops for existing models. The paper also shows chain-of-thought (about 1,000 thinking tokens of scratchpad) beating direct answers. The lesson for builders: a benchmark paper must specify how to run it, with defensible instructions, so everyone is on a level playing field.
- **GPQA** (Rein et al. 2023): graduate-level, Google-proof questions written by PhD students. **Humanity's Last Exam** (Phan et al. 2025): harder still, multiple choice and short answer.
- As tasks get harder, they get sparse online, so curation shifts from scraping to **recruiting human experts and annotators** to write questions.

### Chat and Safety Benchmarks [16:48–27:17]
- **Chatbot Arena** (Chiang et al. 2024, UC Berkeley SkyLab, now LM Arena): live, in-the-wild prompts, blind pairwise votes (A better, B better, tie, both bad). The head-to-head win-rate heatmap (for example GPT-4 Turbo beating Mistral 7B Instruct about 90% of the time) feeds an **Elo** rating.
- Unlike static exam sets with fixed answers, there is no ground truth, only "better than your opponent". Elo is **harder to saturate** because performance is bounded by the strongest opponent. Saturated static sets (grade-school math) become regression tests that check the model doesn't start failing what it should pass.
- **AlpacaEval** (Stanford, Hashimoto group): replaces paid human voters with an LLM auto-annotator (GPT-4-class) applying rubrics, both per-question and general principles in the spirit of Constitutional AI. The paper argues the judge is reliable, reproducible and aligned with humans. Math deferred to lecture 15.
- **Safety:** HarmBench (how often red-teaming attacks elicit harmful output) and AIR-Bench (5,694 prompts over 314 risk categories that should be refused). Safety benchmarks test **behavior** (does it refuse?) rather than capability. The course does not draw the safe/unsafe line. The task is to build a benchmark whose distribution captures the clearly-refuse, clearly-answer and gray-zone cases you care about. The lecturer floats future "permissioned" models that answer sensitive queries given authorization.
- **Q&A on acting on a bad score.** If you trust the benchmark, you can intervene with data (SFT on refusal demonstrations or RL), change the surrounding system (a prompt rule, turning internet access off or using an allow/block list because the model looks up solutions), or change the evaluation itself if the question is unrealistically formatted. Look at the results first.

### Why Benchmarks Matter and Their Dark Side [27:17–33:41]
- Benchmarks are old (computer vision, recommender systems, ML for science) and serve as a common language. Today model cards from Anthropic, Google and OpenAI are largely benchmark tables aimed at customers. The community "hill-climbs" whichever benchmarks it collectively adopts.
- **Goodhart's Law:** when a measure becomes a target, it ceases to be a good measure (the slide's analogy: grade essays by length and you get long essays). Applied to model releases: be skeptical of numbers that keep rising, because the model may be **benchmaxxed** (hyperfit and overoptimized).
- Examples from Q&A: heavy SFT and RL on coding traces to hit SWE-bench Verified can degrade instruction following and non-coding use (browsing). Around the Claude Opus 4.5 era, observers noted models sprinkling try/except around all code, an RL artifact from penalizing exceptions that hides errors rather than fixing them. The root cause is post-training data leaning too far into one domain. Benchmarks are proxies and should not be over-indexed.

### What Is an Agent Benchmark? Definition and Protocol Sensitivity [33:41–39:20]
- Benchmarks and environments for training data look the same in form. What differs is what you attend to when constructing a benchmark. An agent benchmark needs a task that motivates multi-turn work, tool calls, search and retrieval. Non-agentic math benchmarks, even with long reasoning, involve no external interaction.
- Two components: **task formulation** (what you ask, what assets exist, how it is verified) and **evaluation protocol** (what must be held constant).
- **SWE-bench history as the example.** The original paper was a workflow, not an agent: BM25 retrieves files for a GitHub issue, then the model edits them. SWE-agent, Devin and OpenHands then turned it into an agentic benchmark where the model sits in a terminal and chooses what to do (edit directly, explore, do TDD).
- A protocol must specify: sampling temperature; a turn limit versus a cost budget (a dollar cap is unfair when per-token prices differ by orders of magnitude, such as about $20 per million tokens versus about $0.10); and the scaffold.

### Task Formulation: Problem Statement, Environment, Verification [39:20–45:38]
- **Problem statement spectrum:** WebShop ("red basketball shoes under $30", scored 1 if the product satisfies the constraints) is prescriptive. SWE-bench states an issue without saying how to fix it. CodeClash and VendingBench give only a goal (two codebases compete, or "make money") with no correct answer and a competitive metric.
- **Environment choices:** terminal (Terminal-Bench), local machine vs. Docker vs. VM or Mac Mini, live websites (non-determinism, reproducibility) vs. simulated clones (legal and cost reasons), text games, and robotics simulators (NVIDIA or custom) vs. the real world. Cost and ease of running for others are part of the choice.
- **Verification as a grid:** binary (0/1) vs. continuous; static (fixed solution) vs. relative (competition, Elo). SWE-fficiency (Ma et al.) looks like SWE-bench but asks for speedups. If the expert solution is 50x and the model gets 20x, the score can be 20/50 = 0.4 rather than 0 or 1, which is a design choice that gives more signal. The lecturer wonders whether competition becomes the default once models are superhuman and humans cannot easily write tasks the model fails.
- **Q&A on harness.** The same model can score differently under different scaffolds (Claude Code, Codex, Open Code, mini-SWE-agent, which exposes a single bash tool). Whether the harness is tied to the benchmark is the designer's call. SWE-bench and Terminal-Bench leaderboards allow multiple harnesses, so reporting the harness matters. On reward hacking at the leaderboard level, leaderboards can audit trajectories with an LM to check the problem was solved legitimately.

### Evaluation Protocol Details [48:54–51:46]
- Protocol details take only half a page in a paper but make results reproducible, and the things not held constant become your ablations.
- Open questions to settle: how many attempts per task and how to aggregate (mean of five runs, best, worst, pass@k vs. pass^k, previewed for next lecture); how an agent signals it is done and what the wall-clock cutoff is; whether waiting on external jobs counts against the budget (for example in PostTrainBench, SFT jobs on a congested Slurm cluster that take 4 hours instead of 3 would unfairly cost the agent an hour); and LM configuration and harness. Best practices differ for web and coding agents.

### Case Studies I: Text Games, Web, and User Interaction [51:46–1:02:34]
- **Text games** (TextWorld, NetHack) were early because they avoid multimodal perception, and are "conveniently agentic" (a minimal action sequence is required). Early work including Karthik Narasimhan's used them for LMs and RL policies.
- **ALFWorld** (used in the ReAct paper) was built for embodied agents rather than LMs and mirrors a 3D simulator in text. **WebShop** (same first author as ReAct) replaced a toy World of Bits with a simulated Amazon whose HTML noise is stripped. Early models received text renderings, not screenshots. Over time benchmarks do less of this "babysitting" as models become more capable.
- **WebArena:** self-hosted replicas of several site types (OpenStreetMap instead of Google Maps to avoid lawsuits, shopping, forums, GitLab), each with its own databases and serving needs, and the hard problem of rendering maps as text for weak models. Most of these benchmarks have no user, which is convenient but less realistic.
- **tau-bench** (Yao et al., from Sierra): customer-service agents (e.g., an airline domain) follow a domain policy while talking to an LLM-simulated user. Grading does an equivalence check on the **final database state**, not a surfaced answer. Lineage: WebShop to WebArena adds environment diversity, and adding a user component to tau-bench changes verification. The problem statement stays text throughout.

### Case Studies II: Terminal, Computer Use, Competition, Long Horizon [1:02:34–1:10:32]
- **Terminal-Bench** generalizes SWE-bench's terminal setting beyond GitHub: a pytest-style harness verifies arbitrary end states or actions. SWE-bench tasks can be crawled at scale from issues and PRs, but Terminal-Bench is hand-authored by paid experts, so throughput is capped by the number of authors. That pressure pushed toward scalable pipelines using Docker images and Dockerfiles, and helped start today's data-vendor ecosystem.
- **OSWorld** (HKU, Tao Yu's group): full-OS computer use. A good task should require the whole environment. A SWE-bench task dropped into OSWorld would just use the VM terminal, so tasks are human-curated to chain the file system, git push, the browser and account sharing.
- **CodeClash** (lecturer's own work): agents improve a codebase across multi-round tournaments in "arenas" (poker bots, Battle Snake) and are scored by Elo against opponents. It is less saturable than unit-test benchmarks and requires inferring the opponent's behavior across rounds. The lecturer's self-critique: the arenas were all programming games, so why does anyone care that a model writes a better Battle Snake bot?
- **Long-horizon and research agents:** BrowseComp (Wei et al.; hard to find, easy to verify, suited to multi-agent systems), VendingBench (run a virtual vending business, scored by net worth), AIRS-bench (20 ML research tasks from SOTA papers, scored against human SOTA), plus PaperBench and MLE-bench as related.

### What Makes a Benchmark Good [1:10:32–1:18:11]
- The seven qualities are in tension. Make a task arbitrarily hard (bundle 200 GitHub issues into one environment) and you lose naturalness. The unifying view: a benchmark communicates what a model can and cannot do, and it should be as easy as possible for others to run.
- **Challenging:** a benchmark released at about 90% will not be hill-climbed. **Natural:** hard puzzle games may not translate to a meaningful capability. **Discriminative:** if all systems score 0% or 100% you learn nothing. The lecturer draws the analogy to GRPO, which needs some rollouts to succeed and some to fail.
- **Easy to run:** ideally one command, one setup script, explicit system requirements and configs exposed via the CLI. A multi-step Hugging Face download, Postgres import and port juggling means people will not climb it. Verification cost counts too: early SWE-bench (500 instances, 10-100 tests each, poorly parallelized) was unpopular for the first four or five months. The slide checklist asks "can a classmate run it in an afternoon?"
- **Easy to verify:** smoothly runnable and a useful metric. The slide's example is grading "write a really good TV show" three ways. An LM judge favors length and its own style and is gameable. Live release metrics suffer marketing confounds, one sample per release and months per data point. Heuristic proxies such as awards have small juries and lag. Reliability of verification is deferred to lecture 15.
- **Interpretable:** a readable paper, website, repo and, ideally, a **trajectory viewer** so practitioners can study failure modes. **Durable:** resists contamination and gaming, and tasks cannot be reward hacked.

### Durability and Benchmark Lifecycle [1:18:11–1:21:03]
- SWE-bench variants share one task formulation but trade off contamination. SWE-bench Pro adds a private test split. DeepSWE (Datacurve) uses human experts working with Claude to author fresh issue-style tasks rather than crawl GitHub. SWE-rebench, SWE-bench-Live and LiveCodeBench use continuously refreshed indexes, taking only issues created after a model's training cutoff. Public benchmarks will eventually be contaminated as people hill-climb them, but a fresh release is a defensible claim.
- Lifecycle on the slides: propose, adapt, saturate, replace. Exams: MMLU, MMLU-Pro, GPQA, HLE. Math: GSM8K, MATH, AIME, FrontierMath. Chat: MT-Bench, length-controlled AlpacaEval, Arena-Hard. Coding: SWE-bench Verified, Multilingual, Pro, DeepSWE. CUA/Web: WebShop, WebArena, OSWorld, BrowseComp. Terminal: Terminal-Bench 1.0, 2.1, 4.0. Tool use: ToolEmu, tau-bench, tau2-bench.

### What Makes a Score Trustworthy (slides only; not presented)
- Benchmark design gives guidelines for task formulation, and score trustworthiness is about respecting the protocol when reporting.
- **Fair:** match the benchmark's scaffold and tools, turn/time/cost budgets, model settings, attempts per task and internet/resource access. Explain any deviation.
- **Reproducible:** pin and record model snapshot, harness, dataset and image versions.
- **Transparent:** report runs, error bars, costs, settings and excluded tasks. Example: 70% vs. 67% looks like a win, but the gap sits inside the error bars and the higher score costs 3x more per task.
- **Honest:** do not tune on the test set (a team was disqualified from ImageNet 2015 for submitting to the test server too often), do not cherry-pick runs (reporting pass@1 when 10 passes were run picks the luckiest), and ship the same system you report.

## Notable Quotes
- "Benchmarks and data in terms of their form factor, at least when it comes to environments, it really doesn't look that different at the end of the day." [33:41]
- "As the tasks get harder, they become a little bit sparser online... you need to find human experts and human annotators to actually create these questions." [16:18]
- "I can have a model that gets like 85% on SWE-bench Verified and then I try to talk to the model and say hi, and it says, okay, let me look up that GitHub issue." [30:14]
- "Benchmarking is a very human endeavor." [1:16:45]
- "Why do I care that my model can code up a better Battle Snake than this other model? Like who cares?" [1:14:20]

## Concepts Introduced
- [[Benchmark]] — a set of tasks/prompts plus a metric, used to measure whether an LM-based system has improved
- [[Agent Benchmark]] — a task plus environment where the agent acts over many turns, graded on the resulting trajectory and environment state
- [[Task Formulation]] — problem statement, environment and verification for an agent benchmark
- [[Evaluation Protocol]] — benchmark-independent parameters for running an agent: rollouts, termination, model config, harness, aggregation
- [[Verification Methods]] — binary vs. continuous and static vs. relative grading; LM judge, live evaluation and heuristic proxies
- [[Goodhart's Law]] — when a measure becomes a target it stops being a good measure
- [[Benchmaxxing]] — overfitting a model to benchmarks at the expense of general quality
- [[Chatbot Arena]] — blind pairwise human voting turned into Elo, a hard-to-saturate chat benchmark
- [[Bradley-Terry / Elo Rating]] — relative ratings from head-to-head outcomes; basis for competitive benchmarks like Arena and CodeClash
- [[Benchmark Saturation and Lifecycle]] — propose, adapt, saturate, replace
- [[Seven Qualities of a Good Benchmark]] — challenging, natural, discriminative, easy to run, easy to verify, interpretable, durable
- [[Benchmark Contamination]] — test problems leaking into training data; countered by private splits, fresh authoring and live refresh
- [[Agent Harness Sensitivity]] — the same model scoring differently under different scaffolds
- [[Trustworthy Score Checklist]] — fair, reproducible, transparent, honest reporting
- [[CodeClash]] — tournament benchmark where coding agents' codebases compete head-to-head

## Connections to Other Lectures
- **Lectures 11 and 12 (data):** benchmarks and RL environments have the same form factor, and reward hacking and verification design carry over directly.
- **Lecture 10 (Terminal-Bench):** the guest lecture covers the benchmark that generalized SWE-bench. Hand authoring and Docker-based task pipelines come up here again.
- **Lecture 9 (Optimization):** optimizing against a benchmark risks Goodhart effects and benchmaxxing.
- **Lecture 6 and 8 (design patterns, multi-agent):** scaffold and harness choice change benchmark scores, and BrowseComp-style long-horizon tasks suit multi-agent systems.
- **Lecture 15 (LLM-as-Judge):** continues the verification discussion (judge reliability, pass@k vs. pass^k). **Lecture 16 (SWE-bench):** deeper on the contamination and lineage themes. **Lecture 17 (safety):** behavior-oriented benchmarks like HarmBench.
- **Other courses:** cme295 covers LLM evaluation basics, and cs294-agentic-f25, cmu-agents-f26 and llm-agents-sp25 cover agent benchmarks such as SWE-bench, WebArena and OSWorld.

## Open Questions
- If models become superhuman and humans cannot write tasks they fail, does competition (Elo) become the default way to rate models?
- How should cost-bounded protocols compare models whose per-token prices differ by orders of magnitude?
- Should a harness be tied to a benchmark, or should leaderboards report scores per harness?
- How do you keep a public benchmark durable once everyone hill-climbs it, and are private splits or fresh authoring enough?
- How do we detect benchmaxxing from outside (for example behavioral artifacts like blanket try/except) rather than after the fact?
- How do we make benchmarks natural when "hard" and "realistic" pull in opposite directions?
