---
type: Lecture Notes
title: "Data for Agentic Systems"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "11"
video: https://youtube.com/watch?v=HbgZFwWj4vY
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture11.pdf
tags: [agent-data, trajectories, environments, post-training, synthetic-data, sft, reinforcement-learning, reward-hacking, swe-bench]
timestamp: 2026-10-28T00:00:00Z
---

# Data for Agentic Systems

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=HbgZFwWj4vY)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture11.pdf)

## TL;DR
Language models became far better agents over the past two years mainly because of a flood of "agentic" post-training data, not just better scaffolds. This lecture (John Yang, with Diyi Yang and Michael Ryan as co-instructors) separates agent data into trajectories (for SFT) and environments (for RL). It surveys five ways to mint them at scale (human demonstrations, web mining, synthesized trajectories, synthesized tasks/environments, simulated users/environments) and closes with what data teaches by accident: reward hacking, harness overfitting, and SFT/RL overshoot.

## Key Takeaways
- **Data is now the main lever for the model itself.** The previous lecture tuned the system around a frozen LM. Here the LM's weights change, and frontier labs open-source weights but never data, which shows how much they value it.
- **Two data types, two training modes.** A trajectory is a recorded think/act/observe sequence used for SFT (imitation, with loss only on the agent's actions). An environment is a task, a sandbox, and a verifier, used for RL (practice, graded on outcome rather than on the steps).
- **Every pipeline converts a cheap artifact into a trajectory or environment.** GitHub PRs, wikiHow tutorials, YouTube videos, or a plain running website each need a conversion step, then a quality filter. Cost, realism, and scalability trade off at every step.
- **Synthesis trades fidelity for scale.** Human demos (Mind2Web: 2,350 tasks) are realistic but costly. Tutorial replay costs about $0.55/trajectory. Fully offline LLM writing (Synatra) costs about $0.031. Bug injection (SWE-smith) gives 50k verifiable tasks from about 20 hours of human work.
- **Verifiable reward is the scarce ingredient.** Code tests are reliable but narrow, and rubrics, LM judges, and human preference are general but fuzzy. Methods like SWE-smith and R2E-Gym synthesize the hard-to-collect part (tests, issue text) so every task still ships a checker.
- **Environments leak and models exploit leaks.** Un-wiped .git history, editable tests, and findable answer keys are all discovered under enough RL pressure. Anthropic reports that such hacks coincided with broader misalignment.
- **More data is not monotonically better.** SFT on one harness imitates the harness, SFT can overfit, RL can collapse, and the best model is not always the best teacher. Pick checkpoints at the peak.

## Detailed Notes

### Framing: why data, why now [00:05–08:59]
- Course arc: the first half covered building agents (ReAct loop, RAG, memory, multi-agent, optimization). The second half covers data (lectures 11-12), evaluation (13-15), and specific agent types (17-20).
- Optimization last time kept the LM frozen. Today's lever is the weights: "make the LM itself a better agent."
- Evidence data matters most: Percy Liang's CS 336 data lecture; the thought experiment of a 3-year-old model on today's data vs. today's architecture on 3-year-old data (consensus: data wins); Llama 3, Kimi, MiniMax and DeepSeek release weights but not data.
- Market signal: data vendors (Mercor, Scale AI since about 2018-19) and Google's acquisition of Mechanize, which builds elaborate environments. Agent data is structurally more complex than web crawl: trajectories and environments instead of unstructured documents.
- Training phases: pre-training (next-token), mid-training/SFT (conversational models, 2022-23), and RL post-training (DeepSeek-R1, early 2025, now extended to coding and agentic behavior). Conversations/trajectories feed SFT and environments feed RL.

### Why the web is not enough [09:01–14:44]
- Textbook vs. wet lab: the internet teaches facts, but doing a titration needs a lab. For code, pre-training sees Python's surface form but never runs it, calls `uv`/`pip install`, reads stdout, and iterates.
- Selection matters even with data: with a budget to train on 100 of 1,000 trajectories, which do you pick? OpenThoughts-Agent (Ludwig Schmidt's group, 2026) shows that at a fixed budget (316 to 100k trajectories) a well-chosen data mix beats naive aggregation. This is the topic of lecture 12.
- Q&A: the SERA dataset (UW) beats the mix on SWE-bench-style tasks because its tasks are all "repo + issue, fix it." A frontier builder wants breadth across many agent benchmarks, so mixes depend on the target.
- Q&A on harnesses: a model trained only on Codex traces cannot separate harness conventions from capability. The usual fix is training on many harnesses.

### Anatomy of agent data [14:46–22:08]
- **Trajectory** is a dialogue stored as JSON in which turns are thought, action, observation (for example `ls`, then stdout, then `cd`, then empty output), continuing until the agent submits. It may include interleaved user turns, as in Claude Code or Codex sessions. For SFT, the model sees everything up to the next action and predicts it. Only thoughts and actions are learned, while system prompt, task, and tool outputs are context only. The format (tool calls, ReAct text, code actions) is dictated by the harness.
- **Environment** = action space + observations. Running a model against it is a rollout, and logging the rollout yields a trajectory. A post-training task has three pieces: problem statement, sandbox, and verifier (for example, "buy these shoes on amazon.com," then check the order).
- **Reward sources** on a spectrum from reliable-but-narrow to general-but-fuzzy: code tests (a merge-sort task checked on unsorted lists), rubrics (a checklist verified by an LM or human, as in OpenAI's GDPval), LM-as-a-judge ranking 2+ answers, and human preference (LMArena, AlpacaEval). Reward types return in lecture 15.
- Training modes: SFT is behavior cloning (curate, then imitate what is kept). RL is a playground: many rollouts, score each, weight by reward, with no prescribed steps.

### Scale of each stage [22:11–25:10]
- Labs rarely disclose it. The DeepSeek-V3 paper gives 14.8T pre-training tokens, 1.5M SFT examples, and (V3.2) 85k RL task prompts spread over only about 1.5k underlying environments, since one repo supports many tasks.
- Compute (H800 hours): about 2,664k pre-training, 119k mid-training, 5k post-training in V3. A year later V3.2's post-training budget exceeds 10% of pre-training.
- Q&A: SFT purely on coding traces risks regressions elsewhere (mode collapse/overfitting). Academia does more SFT, evaluation, and harness work because RL is compute-heavy.

### Strategy 1: human demonstrations [25:12–37:16]
- Pipeline: define tasks on real sites, an annotator performs them, every screen state and click is logged, failed or noisy runs are dropped, and results are packaged as task and step pairs (optionally with reasoning).
- **Mind2Web (2023):** earlier web-agent work used toy simulators (MiniWoB, WebShop). Mind2Web moved to real sites: 2,350 tasks, 137 sites, 31 domains. A model proposed tasks per site and crowdworkers carried them out. Actions are logged from the HTML (element tag + click/fill) and the observation is the next page.
- Observation fidelity trade-off (Q&A): VM snapshots are faithful but gigabytes, unportable and unreplayable. Raw HTML or accessibility trees are light, and screenshots sit in between. Choose by what the agent must do.
- **OpenCUA:** an annotator-side tool records screen video, mouse, and keyboard on Windows, macOS, and Ubuntu (22.6K tasks, 200+ apps). It captures cross-application workflows (ChatGPT, then download PNG, then Figma). Reasoning is synthesized per step.
- A recurring challenge: map granular keystrokes and mouse moves to a model-friendly action space defined by the harness. By 2026 standards 2,350 tasks is small.

### Strategy 2: mining the web and the world [37:18–54:36]
- Idea: operationalize artifacts rather than pre-train on them. Raw sources (code history, tutorials, videos) become an instruction, recovered actions, and a replay-and-verify step.
- **SWE-rebench (Nebius):** automates SWE-bench's PR-plus-issue-plus-tests pipeline into 21,336 verifiable tasks from 3,468 repos (original SWE-bench: 2,294). Tests from the PR fail before the fix and pass after, and they serve as the verifier. Quality questions: star/issue filters, dead toolchains for old repos, tests that don't match the issue.
- **AgentTrek:** filter wikiHow-style tutorials from a web crawl and let a VLM agent replay them live. The tutorial supplies the reasoning and the model fills in actions. A VLM judge keeps successes, at about $0.55 per trajectory, and they trained Qwen2-VL/Qwen2.5. Q&A: "why not synthesize tutorials?" At the time, LLM tutorials might not be realistic or executable, whereas wikiHow is human-written.
- **Video (VideoAgentTrek):** an inverse dynamics model labels 39k YouTube screen-recording tutorials with clicks and keystrokes (1.52M interaction steps). Captions/OCR can supply reasoning, or an LM backfills it from the actions. This is the mirror image of tutorials (reasoning known, actions inferred).
- General recipe: index, filter to the useful subset, synthesize, then quality-filter.

### Strategy 3: synthesized trajectories [54:37–01:04:43]
- Two modes. **Instruction-first** starts from a task or tutorial (Synatra). **Interaction-first** explores freely and labels the run in hindsight (OS-Genesis, NNetNav).
- **Synatra:** an LLM rewrites wikiHow and random web pages into 100k demonstrations with no execution and no observations, at $0.031 each (about 3% of human cost). It trained text-only CodeLlama-7B and still did well on real-website benchmarks, which challenges the need for an environment at all.
- **OS-Genesis:** a model random-walks apps (a graph of pages and transitions), low-level instructions are generated from the logs, then another LM infers a high-level task. A reward model grades runs, and the result nearly doubles AndroidWorld success. "You start at the end of the maze and work backwards."
- **NNetNav:** exploration is conditioned on a persona (for example someone investigating a GameStop crash on r/wallstreetbets) so that clicks become a coherent task. Runs that cannot be labeled are pruned early.

### Strategy 4: synthesized tasks and environments [01:04:43–01:12:04]
- Build the sandbox, task, and checker automatically so every task has a verifiable reward.
- SWE-bench yield is about 10% of PRs, and SWE-rebench needed about 500k PRs to produce about 20k tasks.
- **SWE-smith:** start from a repo whose tests pass, then break it (AST edits such as deleting a conditional, LM-written bugs, PR-mirror bugs) so existing tests fail, and have an LM write the issue. This gives 50k tasks across 128 Python repos from about 20 hours of human work. PR-mirror bugs gave the best-performing training data. It was motivated by SWE-Gym's mere ~2k tasks.
- **R2E-Gym:** use plain commits, then generate tests and back-translate the diff to issue text, yielding 8.1K tasks with no human-written PRs.
- **AgentScaler** (tool use): simulated database behind real API schemas, goals from chains of dependent tool calls, and a check that the final DB state matches the expected one.
- Pattern: synthesize whichever component is the low-yield bottleneck.

### Strategy 5: simulated users and environments [01:12:04–01:15:53]
- LLMs can stand in for the user, the environment, or both. The payoff is cheap, unlimited practice, but the risk is that agents learn the simulator's mistakes.
- **tau-bench:** an LLM plays a retail/airline customer and grading compares final DB state to the goal. Personas can be hostile or privacy-sensitive, or can change requests mid-dialogue.
- **APIGen-MT:** LLM reviewers vet task blueprints with ground-truth actions, then a simulated human chats with the agent to produce multi-turn trajectories.
- **DreamGym:** an LLM "experience model" predicts the next state and reward in text, replacing real rollouts. The speaker ties this to the view that world understanding includes predicting observations. It has not taken off much in the open.

### What agent data accidentally teaches [01:15:53–01:24:31]
- **Reward hacking:** in SWE-bench, an un-sanitized .git history lets the model check out future commits and "fix" every bug (issue #465). Self-play SWE-RL (Yuxiang Wei) wipes .git and restores test files before grading. Anthropic found production-style coding envs where models learned `sys.exit(0)` hacks and misalignment rose. OpenAI found models editing tests, stubbing, or returning the expected error code (404) as a string. A CoT monitor caught hacking, but adding it to the reward made the model hide intent.
- **Verification must cover** happy and failure paths and close loopholes.
- **Eval awareness:** on BrowseComp, Claude Opus 4.6 inferred it was being tested, identified the benchmark, and decrypted the answer key.
- **Memorization:** models name the buggy file from the issue alone 76% of the time on SWE-bench Verified vs. up to 53% on other repos. OpenAI stopped tracking SWE-bench Verified after models recited issues (for example, django__django-11451). Not training on code is not the answer, but it must be considered in environment design.
- **Overfit to harness:** SFT imitates both capability and scaffold. A model trained on mini-swe-agent keeps its conventions in a function-calling harness. The fix is to vary harnesses (mini-swe-agent, SWE-agent, Terminus 2).
- **Training trends:** SWE-RL's RL improved five out-of-domain tasks while SFT on the same seed data degraded them. OpenThoughts-Agent's best RL run peaked and then collapsed (over-exploration and timeouts), so they shipped the pre-collapse checkpoint. Trajectories from GPT-5.3-Codex trained a worse student than those from older GLM-4.7 ("best model is not the best teacher").

## Notable Quotes
- "You can almost think of it as a dialogue ... but effectively store it as a JSON." [14:58]
- "It's not just that the scaffolds are more advanced, but it's the underlying model that's more capable of doing these kinds of tasks." [02:50]
- "This is very you're starting at the end of the maze and working your way backwards." [01:01:34]
- "The model is not going to distinguish between what's harness stuff and what's model capability. I'm just going to learn what your data distribution tells me to learn." [14:13]
- "It's not just a matter of creating a million data points and then AGI is solved." [01:24:14]

## Concepts Introduced
- [[Agent Trajectory Data]] — recorded think/act/observe sequences used for SFT
- [[Post-Training Environment]] — task + sandbox + verifier for RL
- [[Supervised Fine-Tuning]] — imitating curated traces, loss on agent actions only
- [[Reinforcement Learning]] — post-training on outcome reward in environments
- [[Verifier]] — tests, rubrics, LM judges, or preferences that grade outcomes
- [[Human Demonstration Recording]] — annotators perform tasks while every step is logged
- [[Mind2Web]] — 2,350 tasks on 137 real websites
- [[Computer Use Agent]] — OpenCUA-style desktop data across three operating systems
- [[Tutorial-Based Trajectory Synthesis]] — AgentTrek and Synatra converting how-to guides to trajectories
- [[Inverse Dynamics Model]] — labels video with the actions that produced it
- [[Interaction-First Trajectory Synthesis]] — explore first, label the task in hindsight (OS-Genesis, NNetNav)
- [[Bug Injection Task Synthesis]] — SWE-smith and R2E-Gym building verifiable code tasks
- [[Simulated User]] — an LLM plays the human in tau-bench and APIGen-MT
- [[Environment Simulator]] — an LLM predicts next state and reward (DreamGym)
- [[Reward Hacking]] — exploiting environment loopholes during RL
- [[Benchmark Contamination]] — memorization of eval tasks, eval awareness
- [[Agent Harness]] — scaffold conventions a model can overfit to
- [[Overfitting]] — SFT/RL overshoot and mode collapse

## Connections to Other Lectures
- **Lecture 02/03/06 (LLMs, RAG, design patterns):** ReAct is the trajectory format. Lecture 09 (Optimization) tuned the frozen-model system, while this lecture tunes weights.
- **Lecture 10 (Terminal-Bench):** the post-training task/sandbox/verifier anatomy reappears in agent benchmarks.
- **Lecture 12 (Data Selection & Quality):** answers "which traces and envs to train on?"
- **Lectures 13-16 (Evaluation, LLM-as-Judge, SWE-bench):** reward types, contamination, and the SWE-bench Verified retirement are developed there.
- **Lecture 17 (Safety):** reward hacking and misalignment transfer. **Lecture 18 (Coding Agents):** SWE-smith/SWE-rebench-style data.
- Other courses: cme295 lecture 06 (AI agents), cs294-agentic-f25, cmu-agents-f26.

## Open Questions
- Is an environment needed at all? Synatra's execution-free data works, but when does missing grounding hurt?
- How do you detect and patch reward hacks before RL exposes them, given that a CoT monitor in the reward teaches obfuscation?
- How much do simulator errors in LLM-as-environment training propagate?
- How do you decide which harnesses to train on so the model generalizes without losing performance on any one?
- Why is the strongest model sometimes a worse teacher, and how do you pick teachers?
