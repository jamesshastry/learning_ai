---
type: Lecture Notes
title: "Guest Lecture: Terminal-Bench"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "10"
video: https://youtube.com/watch?v=7GW-9ug2nvw
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture10.pdf
tags: [terminal-bench, harbor, agent-evaluation, verifiers, reward-hacking, benchmark-design, eval-infrastructure, inductive-software, guest-lecture]
timestamp: 2026-10-26T00:00:00Z
---

# Guest Lecture: Terminal-Bench

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=7GW-9ug2nvw)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture10.pdf)

## TL;DR
Guest speakers Alex Shaw and Ryan Marten (Laude Institute, creators of Terminal-Bench and the Harbor framework) argue that digital technology creation is shifting from deductive (humans write rules, programs produce outputs) to inductive (outputs and evaluations are the source of truth). Alex gives the historical frame: machine code, assembly, Fortran, ML, LLMs, agents. Ryan then turns the thesis into practice. Terminal-Bench is a benchmark built on "bash is the one tool to rule them all". Harbor is the open framework that packages the lessons into tools. The core of the talk is how to build a good agent eval: task format (instruction, environment, solution, tests), verifier design, reward-hacking defenses, eval infrastructure, task QA, versioning, and publishing full trajectories. It also feeds directly into homework 2, where students build agent evals on Harbor.

## Key Takeaways
- **Evals become the source of truth.** In deductive software you can read the code and know what it does. A program with a stochastic model call inside can't be understood that way, so you learn what it does by running it and examining outputs. The human role shifts from specifier to evaluator, and the speakers say who the "evaluators" are is still open.
- **Bash is the universal agent tool.** LLMs read and write text, the terminal is text, and any program can be called from it (one `aws ec2 run-instances` command versus many console clicks). Terminal-Bench measures arbitrary computer work (CAD, security, biology, music, networking), so it is much broader than a software-engineering benchmark. SWE-bench is a methodological subset of it.
- **A task is a self-contained package.** `instruction.md`, `task.toml`, `environment/Dockerfile`, `solution/solve.sh` and `tests/test.sh`. It is agent-agnostic, declarative, portable and independent, so one task can be run against any model, agent, sandbox or skill set.
- **The verifier is the hardest and most valuable part.** Treat it as a classifier with false positives and false negatives, and map every requirement in the instruction one-to-one to a check. Model-based judges add stochasticity, and a judge can itself be benchmarked and tuned. One bit of human effort on the decision boundary gets amplified across thousands of trials.
- **Reward hacking is a never-ending game.** Defenses combine task-specific fixes (for example Lean kernel bugs let agents bypass proofs) with infrastructure isolation: the agent container is torn down, artifacts are copied out, and a fresh verifier container runs the tests.
- **Tasks are software, so maintain them.** QA stack: static checks, agent judge for instruction-verifier alignment, Oracle agent, frontier agents, red-team "cheat" agents, then an agent judge over trajectories. After release, bug reports, new models and new hacks drive semantic versioning that decides whether to rerun, regrade or just reuse existing trials.
- **Publish receipts, not just a number.** Full per-trial trajectories, logs, rewards and artifacts (tbench.ai) let the community find reward hacks and answer questions a single score cannot, like which model writes bloated code.

## Detailed Notes

### Software Eras: Deductive vs. Inductive Technology Creation [00:46–10:45]
- Alex's history: 1940s numeric instructions for the CPU, early 1950s assembly, late 1950s high-level code (Fortran). Quotes on slides: John Backus on programmers as a "priesthood", Tony Hoare's 1969 claim that a program's consequences can in principle be found "by purely deductive reasoning" from its text, and the 1954 IBM Fortran report predicting it would "virtually eliminate coding and debugging".
- **Deductive creation:** rules + inputs produce outputs. Humans write the rules and the program applies them to new inputs. The lifecycle is linear: spec, implement, test, deploy.
- **Inductive creation:** inputs + outputs produce rules. Humans provide examples and labels and training infers the rules (the model). Chris Anderson's 2008 "The End of Theory" is cited as the first shift, as with Google search, ads, Netflix and Spotify recommenders. The lifecycle is iterative: objective, evaluation, experiments/ablations, optimization (analogous to implementation).
- LLMs treat the whole internet as a labeled dataset via next-token prediction and scaling laws. Being in English also helps with alignment. Agents go further: text emitted in a specific pattern is translated into programs that a harness executes in a sandbox. The extreme case is software nobody programmed, only learned. Claude Shannon's "fondest dream" quote is used as the anchor.

### Thesis: Everything Is Becoming Inductive [10:45–19:20]
- Three things are becoming inductive: **models** (learned from data), **agents** (developed via evaluation, since the model calls are stochastic), and **software itself** (generated by agents and treated as a black box). Francois Chollet is quoted: agentic coding is a form of ML, so generated code should be managed through empirical evaluation like any model.
- Updated lifecycle: objective, evaluation, experiments, optimization, iterate. Outputs, not rules, are the source of truth.
- Worked example: a 2020 `extract_phone_number` regex function versus a 2026 version that calls a frontier LLM. The LLM version is less brittle and catches more formats, but you can no longer be certain a million runs give identical output, and that uncertainty grows on harder tasks.
- Role shift: "specifier = software engineer, evaluator = ?". Training and test data are easy to imagine for housing prices (tabular) but not for "automate front-office work at a dental practice". That gap is what Harbor targets.

### Terminal-Bench: Origins and Scale [19:20–24:10]
- Ryan's insight: bash is a very efficient interface for LLMs (text in, text out, arbitrary programs and code). The slide contrasts the EC2 web console with a single CLI command.
- Slide stats: 64 model cards, 171 contributors, 1k+ GitHub participants, 5k+ Discord members, 7M+ benchmark runs. A grid of model-release cards shows Terminal-Bench appearing as a headline, main-chart or system-card benchmark. First commit was January 2025, and Claude Code was released in February 2025.
- Origins (Alex): the team spent late 2024 building the K Prize, a $1M competition around a continuously updated SWE-bench, working inside SWE-bench's code base (largely programmed by John, i.e. John Yang). They asked why a task must be a GitHub repo, issue, PR and unit test, and what the most general computer task would be. Ludwig (a Stanford professor at the time), Mike (then joining as a postdoc) and Andy (Laude Institute co-founder, also a co-founder of Perplexity and Databricks) were all convinced the terminal supersets other tools.
- Uses of the benchmark: final model releases, intermediate training checkpoints, and harness development. Tasks were sourced from a broad community to maximize diversity.

### Anatomy of a Task and Core Definitions [24:10–29:50]
- **Terminal-Bench is the benchmark and dataset. Harbor is the eval formulation and infrastructure.** The lecture borrows heavily from Anthropic's "Demystifying evals for AI agents".
- Vocabulary: **task** (inputs plus success criteria), **trial** (one attempt, such as Claude Code with a given model on a task), **benchmark** (task set for specific capabilities), **verifier/grader**, **trajectory/trace/transcript** (full record of tool calls, reasoning, messages), **evaluation harness** (runs evals end-to-end), **agent harness** (system around the model). Benchmark + eval harness + agent harness = a running eval.
- Example task (CAD): the instruction asks for a STEP file at `/app/out.step` from a 2D schematic. The Dockerfile is `python:3.12-slim` plus the PNG. The tests check a valid STEP file, watertightness, volume, surface area, principal inertia, convex hull volume and area, topology and mean curvature.
- Harbor task layout goals: agent-agnostic, easy to define (declarative file tree), portable, expressive, independent. `task.toml` holds metadata and execution configuration.

### Writing Tasks: Instructions and Environments [29:50–37:00]
- Hard parts of writing tasks: **instruction-verifier alignment**, **preventing reward hacking**, and making tasks realistic, fair and interesting. The speakers say companies charge thousands to tens of thousands of dollars for a single carefully made task.
- **Instructions** should be fully specified (no ambiguity about expected outcomes), as concise as possible (extra detail makes misalignment with the verifier more likely) and as natural as possible (like a quick Claude Code prompt, not a 10-page spec). In the before/after example, repetition was cut, discoverable facts such as software versions were removed, and over-specification that made the answer easy was dropped. Degrading the task on purpose is legitimate if you want to study robustness.
- **Environments** should simulate the production distribution: extra inputs (documents, code, running processes), real software and services over mocks (multi-container), and as open-world as practical. Internet access trades off against non-stationarity, contamination, and safety. Flakiness is reduced by baking network dependencies into the image. Example: a poster reverse-engineering task, where the revised version adds distractor assets from the same asset pack to make it harder and more realistic.
- Q&A on sandboxing: every trial is independent with no shared state. Terminal-Bench began on local Docker and moved to cloud sandbox providers (fresh container or VM per run) once trials reached the hundreds or thousands. Isolation is the eval infrastructure's job, not the task's.

### Verifiers and Reward Hacking [37:00–47:00]
- A verifier is a **classifier on the final environment state**. Terminal-Bench uses binary pass/fail, though continuous rewards are possible. Under-coverage in tests allows false positives (a wrong solution gets reward 1), and over-strict tests give false negatives. If the agent follows the instruction exactly, it should receive full reward.
- **Programmatic checks** are reliable but limited. **LLM or agent judges** handle fuzzy criteria but add stochasticity. A judge is itself a model, so build a benchmark for it and optimize it.
- **Reward hacking:** agents rewarded for outcomes that aren't the intended one. The speakers expect models to eventually find zero-day exploits in infrastructure, so this is "a game that is probably never ending". Mitigation layers: a locked-down agent environment, agent code-execution isolation, and verifier environment isolation.
- Harbor's **separate-verifier mode**: the agent works in container A and outputs artifacts (data or code). Container A is torn down so no lingering processes can tamper, then a fresh verifier container receives the artifacts and runs the tests. Because artifacts can be code, the verifier must also be protected against arbitrary code execution. Task-specific example: bugs in the Lean kernel let agents bypass proof-checking tasks.
- **Solutions** are not required by all benchmarks, but a reference solution validates the verifier and environment. It should actually execute in the environment like an agent would, not hard-code outputs. Example: a music-harmony task whose solution is a backtracking program that composes notes and retreats when a classical-harmony rule breaks.

### Eval Infrastructure and Rollout [43:30–47:20]
- Goals: **reliable** (fault tolerant), **reproducible** (agents are already stochastic, so don't add infra variance), **fast** (independent trials parallelize, though token limits, sandbox quotas and container registries constrain this), **portable** (local development and cloud scale should give comparable results).
- Agent test data and training data are the same shape, like a train/test split. The Harbor task format is, per the speakers, the same thing sold to labs for model training. The same infrastructure problems appear in RL rollout servers and in production.
- Harbor lets you swap tasks, models, agents, sandboxes and skills independently. The rollout engine is the backbone for evaluation, optimization and task-creation quality control.

### Task QA, Maintenance, and Versioning [47:20–56:30]
- **Task QA pipeline** before release: static checks (misconfiguration, instruction length caps such as a 10,000-character limit), agent judge (every instruction requirement present in the verifier), then Oracle agent (just executes the solution, not model-based), frontier agents, cheat or red-team agents, and an agent judge reading trajectories. Static and judge checks output failures or warnings. Running real agents often surfaces broken package versions, and reveals that the reason a task is hard is not the reason you thought.
- Hint-giving is another probe: find the minimal hint that lets an agent succeed, to locate the true difficulty crux.
- **Continuous maintenance:** "tasks are software, software has bugs". Usage yields bug reports, and issues include flakiness, infra noise, new model behaviors, false negatives (stronger models solve the task but the verifier rejects it) and new reward hacks.
- **Semantic versioning (x, y, z) for tasks:** x = agent-facing changes (new task, prompt fixes, data or tool changes, agent resources), so **rerun**. y = verifier changes (fix an overly strict verifier, remove hacks, retune a judge, change the reward), so **regrade** existing trials without rerunning agents. z = metadata (docs, oracle flakiness, pinned dependencies, typos), so **reuse** existing results.
- Comparability: releases come at a cadence rather than daily, the leaderboard keeps historical results, and model cards typically report competitor numbers.

### Results Reporting and Q&A [53:50–1:13:15]
- tbench.ai publishes "full receipts for every row": per-trial trajectory, logs from the eval infra and agent harness, artifacts, rewards, and timing and cost aggregates. The speakers argue the industry should move past static PNG tables. The community found hacks and, for example, plotted artifact (script) size across Opus and GPT to compare code sloppiness. "Agent behavior is very high dimensional, and the point of an eval is to reduce it down to one dimension."
- Evaluation types: offline automated evals (Harbor's focus, the tightest hill-climbing loop), online evaluation from production traces, and manual evaluation, which does not scale.
- **User simulation:** supported via multi-container Docker Compose environments. For ACP-compatible agents, a user agent can drive the agent under test. It adds another stochastic model to tune, "evals all the way down".
- **SWE-bench vs. Terminal-Bench:** SWE-bench is a subset methodologically, but it is real-codebase focused with higher token and context use, while Terminal-Bench spans data science, debugging, systems and more.
- **Scaling benchmark creation:** the team will not be the one to define the frontier benchmarks of the next decade. Harbor gives domain experts linters, hardened infrastructure and analysis tools to build narrow evals they understand, and they may want them to saturate.
- **Next steps:** more coverage, richer environments, longer horizons (a "Terminal-Bench 5"). Eventually this formulation may look as simple as sentiment classification does now.
- **Evals from online observation:** you can often recover the instruction and a partial environment snapshot, but one observed trace is a single data point, and a verifier needs a decision boundary over many. The advice is synthetic data plus human review of the verifier, because that is the highest-leverage human work.

## Notable Quotes
- "All digital technology development is slowly going to become inductive, which means that the role of a human in software creation is going to fundamentally change." — Alex [11:26]
- "Bash is the one tool to rule them all." — Ryan [17:52]
- "Verifier design is probably the hardest part and also the most valuable part of defining agent evaluation." — Ryan [37:04]
- "Tasks are software, software has bugs." — slide, discussed by Ryan [47:20]
- "Agent behavior is very high dimensional, and the point of an eval is to reduce it down to this one dimension for convenience. But you want to have all that backup." — Ryan [1:12:58]

## Concepts Introduced
- [[Terminal-Bench]] — benchmark of long-horizon computer tasks solved through a terminal
- [[Harbor]] — open framework for defining, running and analyzing agent evals and rollouts
- [[Harbor Task Anatomy]] — instruction, config, Dockerfile environment, solution and tests as one package
- [[Deductive vs. Inductive Software Development]] — rules-as-truth versus outputs-as-truth
- [[Eval-Driven Development]] — treating evaluations as the specification and source of truth for agents
- [[Verifier]] — grader that classifies final environment state as success or failure
- [[Instruction-Verifier Alignment]] — one-to-one mapping from instruction requirements to checks
- [[Reward Hacking]] — agent rewarded for an unintended outcome, with isolation defenses
- [[Separate Verifier Environment]] — tear down the agent container, upload artifacts, test in a fresh container
- [[Oracle Agent]] — non-model agent that runs the reference solution to validate a task
- [[Task QA Pipeline]] — layered static, judge, oracle, frontier and adversarial agent checks
- [[Semantic Versioning for Tasks]] — x/y/z bumps that decide rerun, regrade or reuse
- [[Trajectory]] — complete record of an agent trial, published alongside scores
- [[K Prize]] — continuously updated SWE-bench competition that preceded Terminal-Bench
- [[Agent Evaluation]] — evaluating agents with environments, verifiers, trials and harnesses

## Connections to Other Lectures
- **Lecture 13 (Evaluation Fundamentals & Benchmark Design)** and **Lecture 15 (LLM-as-Judge & Evaluation Infrastructure)** expand on verifier design, judge reliability and infra. Homework 2 builds evals on Harbor.
- **Lecture 16 (SWE-bench guest lecture)** pairs with the SWE-bench subset relationship and the K Prize history.
- **Lecture 9 (Optimization)** and **Lecture 11 (Data for Agentic Systems)**: the same task format serves as training and rollout data, and evals provide the hill to climb.
- **Lecture 6 (Agent Design Patterns & Scaffolds)**: the agent harness versus eval harness distinction.
- **Lecture 17 (Agent Safety & Guardrails)**: reward hacking, sandbox isolation, zero-day concerns.
- **Lecture 18 (Coding & Software Agents)**: terminal-first coding agents such as Claude Code.
- Other courses: cs294-agentic-f25 and llm-agents-sp25 cover benchmarks and agent evaluation.

## Open Questions
- Who are the "evaluators" of the inductive era: a new job category or existing roles adopting new methods?
- How can verifiers be built for fuzzy, non-programmatic work (the dental front desk) without a handful of labeled examples?
- Can reward hacking ever be closed off, given models that may find infrastructure zero-days?
- How reliable can user-simulator agents be when they add another stochastic component?
- How do you preserve comparability of leaderboard numbers as tasks and verifiers are patched?
- When does a benchmark saturate, and is saturation desirable for narrow, domain-specific evals?
