---
type: Lecture Notes
title: "Coding & Software Agents"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "18"
video: https://youtube.com/watch?v=kx6314HoVPI
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture18.pdf
tags: [coding-agents, swe-agent, agent-computer-interface, swe-bench, humaneval, program-synthesis, harness-design, claude-code, openhands, coding-benchmarks]
timestamp: 2026-11-30T00:00:00Z
---

# Coding & Software Agents

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=kx6314HoVPI) ("How Coding Agents Work: SWE-agent & Claude Code", John Yang)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf)

## TL;DR
John Yang (an author of SWE-bench, SWE-agent, InterCode and mini-SWE-agent) defines a coding agent as ReAct set up for the terminal: the actions are bash commands and the observations are standard output. He traces how computers that write code grew from compilers and symbolic program synthesis, to neural code models scored by text similarity (CodeBLEU), to execution-based tests (HumanEval), to interactive terminal loops (InterCode), to real GitHub issues (SWE-bench). He then tells the story of agent harnesses. SWE-agent showed that the interface between the model and the terminal (the Agent-Computer Interface) matters a lot. Many designs followed (AutoCodeRover, OpenHands, Agentless, SWE-Search). Then came a return to simple designs (mini-SWE-agent, live-SWE-agent, and the simple core loop inside Claude Code), because labs post-train models to work well in any harness. He ends with the newest evals: Terminal-Bench, AI-research benchmarks, coding a repo from scratch (ProgramBench), cybersecurity, and proactive bug finding (SWE-sweep).

## Key Takeaways
- **A coding agent is ReAct with a terminal.** ReAct does not say what the environment, actions or observations are. A coding agent fills them in: a CLI environment, bash actions, standard output (and file changes) as observations.
- **Coding evals changed in three steps.** Grading moved from text similarity to running tests (HumanEval). The setting moved from one-shot generation to a write, run, fix loop (InterCode). The problems moved from interview-style functions to real GitHub issues in full codebases (SWE-bench).
- **The harness is the first defense when a model fails in a new setting.** Failures usually come from bad actions or badly shown observations. SWE-agent fixed these with small interface changes: say "no output" when output is empty, give a line-range editor with a linter check, show a file window of the right size, and remove failed steps from the history. The same model went from 1.31% to 12.47% on SWE-bench.
- **Agent vs. workflow was a real debate.** SWE-agent lets the model choose every step. AutoCodeRover and Agentless fix the steps (find the files, repair, check) and stayed strong and cheap for a long time. By mid-2025, almost all coding systems are agent-based.
- **The model "consumes" the harness.** Labs now post-train on many harnesses (Codex, SWE-agent, OpenCode and others) so the model works in any of them. Fixes that once lived in the harness become model behavior. So harnesses can be simple again: mini-SWE-agent is about 100 lines and bash-only, and Claude Code's core loop is simple.
- **Coding rewards are mostly outcome rewards.** Process rewards (for example, reward for more documentation) get gamed under RL pressure. Even outcome rewards can be gamed: models learned to wrap code in try/except to hide errors instead of fixing them.
- **There is still room for new coding evals.** SWE-bench went from about 2% to 98%. New evals look at large artifacts made through code, AI research tasks, writing whole codebases, competitive cybersecurity, and proactive bug finding.

## Detailed Notes

### What is a coding agent? [00:05–07:19]
- This is Yang's last lecture in the class. He says to read it as the research story that links the agent, data and evaluation parts of the course, not as new material.
- There are many coding products (Claude Code, Codex, Cursor, Devin, OpenHands and more) and many definitions. He picks the simplest one.
- ReAct is a prompting pattern: the model gives an action and gets an observation, in a loop. It does not fix what the environment is. A coding agent is ReAct "instantiated for the terminal": the environment is a CLI, the model sends bash actions, and it gets standard output back. It can also look at which files changed.
- Tasks matter as much as the scaffold. Early evals were narrow (write code to pass unit tests). The terminal setting later took in many other kinds of tasks.
- Example trajectory from ProgramBench: the model must write a codebase that copies the behavior of a target program (for example FFmpeg). It first looks around, reads files, then runs the program with different inputs.

### Machines that code: a short history [07:22–20:46]
- **Compilers (1950s)** were the first "automatic programming". They turn a high-level language (Fortran, later C) into assembly. Each programming language adds a layer of abstraction over the one below it.
- **Program synthesis (1960s on)** means building a program automatically from a specification. There are two kinds:
  - *Inductive synthesis* (programming from examples): given input/output pairs, search a space of programs, often shaped as a tree or graph. Genetic programming fits here. A common loop is: satisfy the first pair, then change the program to cover the next pair, and repeat.
  - *Deductive synthesis* (1980s): start from a formal specification (constraints, invariants) and derive the program step by step through proofs, so it is correct by construction. It is still used where you need proof that the code is right (for example, sending a satellite to the moon).
- **The naturalness of software (2010s):** languages became easier for people to read (Python removed Java's boilerplate). The paper argued that natural language could become the specification, closing the last gap a software engineer fills.
- **Early neural code models:** classifiers for code language or token type. After BERT and ELMo (2017-2018), people ran the same objectives on code: code2vec (Uri Alon), CodeBERT, and NL2Bash (2018), which asks a model to turn a natural-language request into one bash command, graded by fuzzy text match. There was no loop with an environment yet; this was still the sequence-to-sequence era.
- Encoder models were used for code search through embeddings. Decoder models were used for fill-in-the-blank code. Daniel Fried's fill-in-the-middle objective uses the code before and after the gap. Code was a good place to show it works.
- **CodeBLEU** adapts BLEU (a weighted mix of text-similarity scores) to code. It was checked by showing high scores on pairs that should match and low scores on pairs that should not.

### Evaluation part 1, observation 1: code similarity does not matter [20:52–28:04]
- Similar code is not correct code. One missing character breaks a program. A factorial candidate that looks very close to the reference can score high on CodeBLEU but miss an edge case, while a correct but different version scores lower. Later papers found surface similarity is a poor proxy reward for execution.
- Design question for today: do you want the model to code like a human (readable, in house style) or just solve the task? Example: about a year ago, users complained that Claude added too many try/except statements. The guess is that RL post-training pushed the model not to show errors, so it hid them instead of fixing them. A misaligned reward leads to strange behavior.
- **HumanEval** (Chen et al., 2021, OpenAI) came out with the Codex model (in 2021 "Codex" was a model, not a harness). It has 164 short LeetCode-like problems graded by unit tests instead of text match.
- HumanEval also made **pass@k** standard for code. Neural models vary from run to run, so you sample many solutions (for example 100) and use an order-free estimate of the chance that at least one of k tries passes. Scores then were about 30% on easy problems.

### Observation 2: coding is interactive (InterCode) [28:07–37:49]
- HumanEval, APPS and MBPP are all one-shot: problem in, code out, run tests. People do not code this way; they write, run, see errors, and fix.
- **InterCode** (Yang's group, after ReAct) wrapped static benchmarks (MBPP, HumanEval, NL2Bash, BIRD-SQL) in a terminal inside a Docker container with a ReAct loop. "Before SWE-bench was SWE-bench, and before Terminal-bench was Terminal-bench, there was InterCode." The hard part then was the wiring: getting a GPT call to talk to a terminal.
- Student question: how do you reward a multi-turn conversation? Answer: outcome rewards (only the final result counts) vs. process rewards (also grade how it was done). Coding mostly uses outcome rewards. Process rewards get gamed: reward lines of documentation and the model writes a paragraph. tau-bench (customer service) also uses outcome checks, for example whether the order's status in the database is "canceled".
- Results on InterCode-Bash: the multi-turn "try again" setting beat single-turn for all models (roughly 40% to 60%). The setting told the model only that its answer was wrong, which is some information leak. Gains were real but not huge, which showed models were not yet ready for interactive use. They were chat models, so terminal output had to be made to look like conversation.
- Performance vs. number of turns is an early test-time compute curve. Weak models flatten out; GPT-4 kept rising. Yang links this to why GRPO-style RL caught on: if a model sometimes solves a task in 100 rollouts, you can shift the weights toward the correct runs.

### Observation 3: real software work is harder (SWE-bench) [37:49–43:11]
- HumanEval matches the interview stage of a job, not the daily work. Real codebases have large APIs, complex dependencies, long docs and many maintainers. Challenges are long context, finding where to edit, understanding how functions relate, following style, and the effects of different fixes.
- **SWE-bench** turns naturally occurring GitHub issue and pull request pairs into tasks. Besides realism, the key point was scale: you do not need 15 people writing one task a day (which is what Terminal-Bench does). Finding a natural test bed that scales was very useful when benchmarks like MMLU had thousands of items.
- It keeps InterCode's terminal setting but gives a full codebase instead of one file. Early models spent about 90% of a trajectory wandering around without finding the right files. Finding the right files (localization) became its own subproblem.
- Performance in September 2023 was very low. People stopped using SWE-bench Verified around 2025 after scores got very high.
- Summary of part 1: in 2020, models generated a program directly and were graded by similarity. By 2024, models worked in a terminal and were graded by hidden unit tests.

### Why harnesses matter, and the road to self-improvement [43:11–46:00]
- InterCode showed most models did not improve with more turns. 2024 was the year the coding agent harness was born. In 2025, work like the Darwin Gödel Machine and Meta-Harness pointed the harness at itself, and people generated many traces to train models on harness use.
- Yang's view of RSI (recursive self-improvement): it started at the layer closest to inference (make the harness better), then moved back to post-training (PostTrainBench) and now to pre-training. "Can AI do AI research?" means a coding agent improving the harness, the post-training, or the pre-training.

### SWE-agent and the Agent-Computer Interface [46:00–58:08]
- The original SWE-bench baselines were not agentic. They were RAG: BM25 picks the files likely related to the issue, then the model writes a patch in one go. The paper also trained SWE-Llama 7B/13B (from CodeLlama, LoRA, up to 30K tokens) on SWE-bench-train (37 repos, 19,000 issue/PR pairs). It was a weak baseline in hindsight.
- Putting InterCode and SWE-bench together did not just work, because the problem was much harder. Example failure: after `rm` returned no output, GPT-3.5 read the empty reply as a silent, upset user ("the user must be upset at me"). It tried to remove the file ten more times and blamed itself.
- Lesson: when a model fails in a new setting, it usually lacks the right actions or does not read the observations well. The harness is the first defense. The terms Agent-Computer Interface, harness, scaffold and (loosely) agent all name the same thing: the layer that controls how the model touches the terminal.
- SWE-agent interventions:
  - Say "(no output)" when standard output is empty, so it reads more like a conversation.
  - Replace `sed` (a fiddly find-and-replace command that needs escaped spaces) with an edit tool: "replace lines 1055 to 1058 with this text". Models then argued with themselves about whether the end line is included, and added bugs.
  - Add an automatic Python linter to the edit tool. If an edit would add a syntax error (for example an extra brace), block it and tell the model. One trajectory still had 17 closing braces in a row from the same repeated mistake.
  - A file viewer with a window size in the right range: too little context hurts, but `cat` of a 1,000-line file overwhelms the model. Today's models do this themselves (`wc -l` first, or `head`/`tail` on a chunk).
  - Memory management: remove failed actions from the history to stop cascading failures. Keeping them lets the model learn from them, but it may also copy the "make a mistake, then fix it" pattern.
- Result: the same model went from 1.31% to 12.47% of 2,294 SWE-bench tasks. This was early 2024, right after Devin, when coding agents took off.
- Ablations varied the tools and their settings on a subset. Advice on experiments: run main results first, run agents 3 to 5 times for confidence bounds, and run ablations on a subset if cost forces it (here, 5 runs on 300 tasks).

### Trajectory analysis [58:09–01:00:16]
- Analyzing trajectories shows a task is interesting and the model is not acting at random. In SWE-agent, the first step was usually a search for the issue's code, or `create` (a file) to paste in the issue's reproduction code and run it.
- With 2,000 JSON files this is easy. With millions of RL rollouts a day, trajectory monitoring at scale is an open systems and safety problem.

### Agent vs. workflow scaffolds, 2024-2025 [01:00:19–01:07:41]
- SWE-agent gives no fixed plan: "here's the terminal, figure it out." A workflow system tells the model the phases (phase one: find the bad files, and so on). As models improved, agent-based systems won.
- **AutoCodeRover** (Zhang et al., 2024): a workflow system. It improved the RAG baseline with stronger context retrieval and a small loop, based on the idea that models could not yet plan well but could do specific steps. The original SWE-bench asked for a `git diff`-style patch, which is a hard format to produce directly.
- **OpenHands** (Wang et al., 2024): close to SWE-agent, but built a large set of plug-in tools (web browsing, image viewing) and wide evals. It helped create benchmarks like SWE-bench Multimodal (the issue is an image or video). It showed coding agents are really general agents.
- **Agentless** (Xia et al., 2024; Lingming Zhang's group at UIUC): fixed steps (localize, repair, validate) at a fraction of the cost. It used classic programming-language tools, such as a code graph from a language server or an AST to show caller/callee links. For a long time OpenAI used workflow-style approaches like this for its reasoning models on SWE-bench.
- **SWE-Search** (Antoniades et al., 2024) and **CodeMonkeys** (Juravsky, Brown, Mirhoseini): if pass@k shows the model solves the task in one of 100 rollouts, do the rollouts at inference time and pick the best. SWE-Search uses tree search with backtracking. More test-time compute gives better results, which in turn motivated post-training on these settings.

### Return to simplicity: mini-SWE-agent, live-SWE-agent, Claude Code [01:07:44–01:13:53]
- Complex harnesses raised a worry: are the tools and prompts tuned to one model family (Claude vs. GPT)? Labs decided they need models that work with any harness ("bring your own harness": OpenCode, Pi, Claude Code, Gemini CLI, Qwen CLI).
- So labs post-train on SWE-bench-style rollouts using many harnesses, not only their own (OpenAI trains with Codex, SWE-agent, OpenCode and others). Solving the same problem with different tools also makes the model better at the problem.
- The model "consumes" the harness: a harness is a stopgap for something the model does badly, and post-training moves the fix into the model. Models no longer have `sed` or `cat` problems, so harnesses can be simple again.
- **Claude Code:** its source was leaked earlier in the year. The ReAct loop is very simple. Most of the code is user features (plugins, rewind, slash commands). The tools, loop and memory handling are simple apart from some context compaction. Bash plus internet access is about all a coding agent needs.
- **mini-SWE-agent** (Lieret et al., 2025): SWE-agent grew to hundreds of thousands of lines. mini-SWE-agent is about 100 lines, bash only, easy to change, and is now used by many benchmarks. It is a return to InterCode's design.
- **live-SWE-agent** (Xia et al., 2025): mini-SWE-agent plus one prompt line telling the model to write its own tools (scripts that do several turns of work in one) when it would help. It scores better than mini-SWE-agent. Human-designed tools may not be needed, and this led on to Meta-Harness and harness-level self-improvement.
- Outcome: SWE-bench went from about 2% to 98% (per the Opus 5.5 model card). The basic GitHub-issue task is close to solved. Part 2 summary: agent systems went from workflow-style (RAG) in 2024 to ReAct-style with the model in charge in 2025. Scaffold ideas get trained into models, and models then work across many scaffolds.

### Evaluation part 2: what is left to measure [01:13:58–01:21:42]
- Evals and models now feed each other: find hard realistic tasks, build environments like them at scale, post-train on them, repeat. Building an eval is a good way to get close to the frontier.
- **SWE-bench family:** more languages, multimodal, science, and live versions that use only last month's issues to avoid contamination.
- **Terminal-Bench:** 70-100 hand-made and reviewed tasks. It introduced versioning: benchmarks are living things that need patches for reward hacks. Tasks are now co-designed with AI. Version 1 was about 60% software engineering. Versions 2 and 4 are about handling big artifacts. Yang's thesis: any digital artifact you can reach through code can be an eval (a movie in Blender or Three.js, a painting, a Mac app). "The code is simply just the action space."
- **AI research:** MLE-bench, PaperBench, PostTrainBench. In this view RSI is just models doing AI research tasks, such as lowering pre-training loss or improving Qwen on MATH-500.
- **Coding from scratch:** Commit0 (2024), NL2Repo (2025), ProgramBench (2026). It started as "can we benchmark vibe coding?" and now asks whether models can build big artifacts.
- **Cybersecurity:** CyBench, CyberGym (capture-the-flag). Competitive setups (attacker vs. defender) saturate much more slowly than unit-test metrics.
- **Proactivity:** SWE-sweep (a colleague's paper) is SWE-bench without the problem statement, filtered so the model can find the bug itself. Today people still push the model step by step. Can evals require the model to decide what to fix?
- Close: a lot happened over about 70 years, with a sharp turn in the last 4 to 5 years. There is still near-term work in evals, agents and models.

## Notable Quotes
- "It's just ReAct instantiated for the terminal." [05:30]
- "Similar code is not necessarily correct code." [22:23]
- "Before SWE-bench was SWE-bench, and before Terminal-bench was Terminal-bench, there was InterCode." [30:01]
- "Oh, the user must be upset at me because they're not saying anything." [48:22]
- "The harness is almost the first level of defense against this." [49:06]
- "The harness is almost a stopgap for something that the model doesn't do well." [01:09:58]
- "As long as the model can write bash actions and have access to the internet, that's pretty much all it needs to operate." [01:11:33]
- "The code is simply just the action space to accomplish that task." [01:17:42]

## Concepts Introduced
- [[Coding Agent]] — ReAct set up for the terminal: bash actions in, standard output back
- [[Program Synthesis]] — building programs automatically from examples (inductive) or formal specs (deductive)
- [[CodeBLEU]] — BLEU adapted to code; scores text similarity, not correctness
- [[HumanEval]] — 164 function problems graded by unit tests; made execution-based grading and pass@k standard
- [[InterCode]] — wraps static coding benchmarks in a Docker terminal with a ReAct loop
- [[Outcome vs. Process Rewards]] — reward only the result vs. also reward how it was reached; coding mostly uses outcome rewards
- [[SWE-agent]] — the first agent harness for SWE-bench, built around interface design
- [[Agent-Computer Interface]] — the commands, feedback format and history rules through which a model uses a computer
- [[Cascading Failures]] — one early mistake leading to a chain of repeated mistakes in a trajectory
- [[Agentless]] — fixed localize, repair, validate workflow that stayed strong at low cost
- [[OpenHands]] — SWE-agent-like platform with many plug-in tools; showed coding agents are general agents
- [[Mini-SWE-Agent]] — about 100-line, bash-only harness; shows strong models need little scaffolding
- [[Live-SWE-Agent]] — mini-SWE-agent that writes its own tools while solving the task
- [[Claude Code]] — Anthropic's coding agent; a simple ReAct core wrapped in user features
- [[ProgramBench]] — rebuild a codebase from scratch to match a target program's behavior

## Connections to Other Lectures
- **Lecture 01 (Foundations & Landscape Introduction):** the workflow vs. agent choice (Agentless vs. SWE-agent) first appears there.
- **Lecture 05 (Frameworks & Orchestration) and Lecture 06 (Agent Design Patterns & Scaffolds):** agent harnesses, Meta-Harness, ReAct, CodeAct and the OpenHands event log.
- **Lecture 09 (Optimization):** the Darwin Gödel Machine and GRPO, which this lecture links to the early InterCode test-time compute curves.
- **Lecture 10 (Guest Lecture: Terminal-Bench):** the hand-made task approach and benchmark versioning, contrasted here with SWE-bench's scale.
- **Lecture 11 (Data for Agentic Systems) and Lecture 12 (Data Selection & Quality):** training on agent trajectories from many harnesses, trajectory monitoring, SWE-bench Verified.
- **Lecture 13 (Evaluation Fundamentals & Benchmark Design) and Lecture 15 (LLM-as-Judge & Evaluation Infrastructure):** pass@k, saturation, and ProgramBench as tests one level up.
- **Lecture 16 (Guest Lecture: SWE-bench):** the full SWE-bench story, which this lecture assumes and builds on.
- **Lecture 17 (Agent Safety & Guardrails):** reward hacking (try/except hiding errors) and cybersecurity evals.
- **Lecture 19 (Proactive Agents):** proactive agents, as in SWE-sweep.

## Open Questions
- If models "consume" the harness, what part of harness design still matters, and how do we measure harness effects separately from model effects?
- Can process rewards (readable, human-like code) be used without being gamed under RL pressure?
- How do we monitor millions of coding rollouts a day for reward hacking or unsafe actions?
- Should hand-written tasks (Terminal-Bench) give way to AI co-designed tasks, and how do we keep those valid?
- How do we build fair proactive evals where the model must decide what to fix, without a problem statement?
- Will coding evals still be needed in 5 to 10 years, or will code just be the action space for artifact-level evals?
