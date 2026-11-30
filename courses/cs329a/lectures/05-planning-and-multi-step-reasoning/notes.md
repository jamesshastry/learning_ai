---
type: Lecture Notes
title: "Planning and Multi-Step Reasoning"
course: CS 329A Self-Improving AI Agents
university: Stanford
lecture_id: "05"
video: https://youtube.com/watch?v=Ml_fp9XkB8Y
tags: [planning, multi-step-reasoning, monte-carlo-tree-search, lats, parallel-reasoning, sprint, swirl, process-reward, tool-use, test-time-compute]
timestamp: 2025-10-06T00:00:00Z
---

# Planning and Multi-Step Reasoning

**Course:** CS 329A Self-Improving AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=Ml_fp9XkB8Y)

## TL;DR
The lecture walks through three papers on getting models to plan and reason over many steps. **LATS** (Language Agent Tree Search, ICML 2024) brings Monte Carlo Tree Search into LLM agents. It scores states with an LLM judge plus self-consistency, picks nodes with UCT, backpropagates trajectory returns, and adds a self-reflection step. It converts test-time compute into better answers on HotpotQA and WebShop, at a large and unanalyzed cost. **SPRINT** (NeurIPS 2025) fine-tunes a reasoning model to emit independent plans that execute in parallel, which cuts sequential tokens without losing accuracy. **SWiRL** (COLM 2025) uses offline synthetic multi-step trajectories, a prompted LLM judge for step-level rewards, and RL that never executes tools during training. Its gains transfer across tasks and tools.

## Key Takeaways
- **Search over trajectories beats a single sampled plan.** Models are weak at producing diverse solutions and optimizing across many steps. LATS samples several candidate actions per state, executes them in the environment, scores the resulting states, and expands the promising ones. This turns extra inference compute into accuracy.
- **UCT is what balances exploration and exploitation.** Selecting purely by value would miss nodes that look weak now but pay off later. UCT adds a bonus for nodes that are visited rarely relative to their parent. The instructor noted it is borrowed directly from the MCTS literature and has no optimality proof.
- **LATS scores outcomes of actions, not reasoning traces.** This differs from Math-Shepherd-style verifiers that rate reasoning steps. LATS evaluates the state reached after an action is executed, combines an LLM-judge score with a self-consistency score, and adds a reflection on why the trajectory succeeded or failed.
- **Long chains of thought hide parallelism.** Many steps of a reasoning trace are independent: alternative approaches, subtasks, checks. SPRINT teaches the model to emit several plans at once and run their executions concurrently, then merge the results back into context.
- **Parallelism can help accuracy, not just latency.** SPRINT was built to cut sequential tokens. It also gained about 3.5 points of accuracy over the R1-distilled 7B baseline and generalized out of domain to countdown and GPQA Diamond, even though it was trained only on math.
- **Offline tool execution makes multi-step RL practical.** SWiRL runs tool calls only when building the dataset. During RL the model proposes the next action given a recorded prefix, and a judge scores that action. This avoids slow, flaky tools in the training loop.
- **Process-filtered data beat outcome-filtered data for RL.** Training only on trajectories with correct final answers teaches the model things it already knows. Keeping steps the judge approved, regardless of final correctness, helped more. For SFT the opposite held: data needed both process and outcome filtering.

## Detailed Notes

### Motivation: Reasoning, Acting, and Searching [00:00–03:35]
- Target tasks need reasoning (budget, plan), acting (browse, search, read a travel blog), and searching (use the gathered information to refine the plan or consider other destinations). The running example is trip planning.
- The challenge LATS addresses: go from "the LLM generates one plan and executes it" to diversification and exploration of different plans. The instructor says models are still weak at this today.
- The paper imports older ideas from RL and multi-step planning, chiefly Monte Carlo Tree Search, and lets the model fold environment feedback back into later search.

### LATS: Intuition and Positioning [03:35–08:15]
- Example prompt: "plan a trip to Hawaii." The model samples several actions (ask friends who went, read subreddits). Each gets a score, and the highest-scoring action is expanded (for example, ask friend A and friend B). Actions can be executed in parallel.
- **Contrast with Math-Shepherd** (covered earlier in the course): there a verifier scored reasoning trajectories to guide test-time search. In LATS the score comes from the outcomes of actions the agent takes in the environment.
- **Contrast with ReAct:** LATS adds memory, reflection, and explicit planning on top of the act-and-observe loop.
- Intuition: chain of thought decomposes reasoning into steps, tree expansion adds search over alternative actions, and ReAct-style feedback from actions is incorporated into later search.
- Six stages: **selection, expansion, evaluation, simulation, backpropagation, reflection.**

### LATS: The Six Stages on a Maze Example [08:15–13:11]
- Prompt: navigate a maze to an exit. Initial observation: a dimly lit room with a left door and a right door.
- **Selection:** pick a node to expand using UCT (detailed below).
- **Expansion:** sample actions from the node. Here three: open the left door, open the right door, inspect the room for clues. Each is executed and its observation is appended to context (for example, "dark corridor with paintings").
- **Evaluation:** the new state's value is the sum of two scores. First, an **LLM-as-judge** score from 0 to 1 for how promising the state is. Second, a **self-consistency** score: sample many actions (say 50), cluster them by type, and score each by sampling frequency. If action A was chosen 75% of the time, state A gets a high self-consistency score.
- **Simulation:** from the best state, roll out until success, failure, or the expansion budget runs out. A greedy rollout picks one action each time (approach the staircase, then the exit door is clearly marked).
- **Backpropagation:** the trajectory's outcome is pushed back up to update the values of the states along the path.

### Value Function, UCT, and Backpropagation Math [13:11–17:14]
- **UCT** = exploitation term (the state's value) plus a hyperparameter times an exploration term built from the parent's visit count and the node's own visit count. A node visited rarely relative to its parent gets a larger bonus. A node already visited many times sees its bonus shrink.
- Student question on why the term uses a log: the instructor said there is theoretical intuition from the MCTS literature but no proof that it is optimal. It is simply considered a good way to balance the two.
- **Backprop update:** new value = (old value × (visits − 1) + return) / visits. It is a running average of returns over visits.
- **Reflection:** after backprop the model writes a short analysis of why the trajectory failed or succeeded and keeps it in context. The paper found this helps quality noticeably.

### LATS Results, Limitations, and Discussion [17:14–23:27]
- **HotpotQA:** each question needs retrieval from at least two Wikipedia pages, so it is multi-step by design. Accuracy rises significantly as the number of sampled trajectories grows, and reflection adds a further boost. The paper offers a way to convert test-time compute into better multi-step solutions.
- **WebShop:** a shopping task ("a small portable folding desk that is already fully assembled, with this color and finish and price range"). With no fine-tuning, only test-time search, LATS gets close to human-expert performance.
- **Strengths:** unifies reasoning, acting, and planning. It is modular, test-time only, and portable.
- **Weaknesses the instructor raised:** cost (every expansion and backprop adds calls, and the paper did not analyze cost-benefit), and **irreversible actions** such as paying for a service. These break the assumption that you can explore many branches freely.
- Discussion: UCT is one choice from the multi-armed bandit literature and the paper did not compare alternatives. The main contribution is a platform that others can plug better optimizers into. For repeated actions, counts at a parent node are incremented, and the structure is assumed to be a tree rather than a general graph.

### SPRINT: Motivation and Training Data Construction [23:27–31:53]
- Observation: frontier reasoning models (o1, Gemini Thinking, Gemini 2.5 Pro) think longer on harder problems, and longer thinking tracks accuracy. During DeepSeek-R1 training, AIME accuracy and average response length both rise.
- Yet many long-trace steps are independent: trying alternative approaches, decomposing into subtasks, verifying earlier steps. They need not be generated sequentially.
- **Framework:** a post-training/fine-tuning method that has the model act as a **planner** emitting a set of plans and **executors** that run in parallel, with planning and execution interleaved over rounds.
- **Data pipeline using LLMs to build LLM training data:**
  - DeepSeek-R1 generates reasoning traces for questions.
  - GPT-4o splits each trace into steps and labels which text is planning and which is execution (some plans have several execution pieces).
  - GPT-4o infers dependencies between steps to build a **DAG** (steps 2 and 4 are independent, both depend on step 1).
  - Steps are packed into stages that can run together (step 1, then 2 and 3 in parallel, and so on).
  - The R1 trace is reformatted with plan/execution tags and the model is fine-tuned on it with plain SFT.

### SPRINT: Inference, Training Recipe, and Results [31:53–40:47]
- **Why it matters:** inference cost and latency of long reasoning are a burden. Sequentially the flow is plan 1, execute 1, plan 2, execute 2. After SPRINT the model emits plans 1 and 2 first, and the system executes them at the same time (possibly with tools such as a calculator or Python), then returns to the planning step.
- It is still next-token prediction. Tags tell the runtime where to branch. The instructor stressed the model can still revise earlier plans because all results are condensed back into one context.
- **Recipe:** 6K thinking trajectories on a math dataset, keep those with higher parallelization, run SFT on the R1-distilled Qwen 7B.
- **Results:** a roughly 3.5 point accuracy gain over the R1-distill 7B baseline, with far fewer sequential tokens than a 32B model. The goal was fewer sequential tokens, but the structured style also helped accuracy.
- **Out-of-domain generalization:** trained on math only, it improved on countdown and GPQA Diamond, with more parallelism and higher accuracy.
- Student question on parallel branches that are each correct but combine wrongly: all content ends up in context and the model must synthesize a final answer and resolve contradictions. The instructor argued these plans are steps of one problem, not competing approaches to it.

### SPRINT: Analysis, Stragglers, and Inference Mechanics [40:47–50:23]
- Harder problems need more iterative planning and execution. Early rounds show more parallelism and exploration. Later rounds converge to fewer plans and dive deep into one.
- **Load balancing:** stragglers are possible (step 4 may take much longer than step 2), but wall-clock is bounded by the slowest step rather than the sum. If an execution is trivial, it is merged into its plan to form larger parallel chunks. The instructor said she was not sure a systematic analysis existed.
- **Savings are task dependent.** Sequential tokens drop roughly 40% on math at comparable accuracy. For problems with short thinking there is little to parallelize and the method can be worse than the baseline. It shines on hard problems with long thinking. It is also compared against a rejection fine-tuning (RFT) baseline.
- Aside: the Sonnet 4.5 system card reportedly prompts the model to use tools at least 100 times, which shows we are moving well beyond 8–10K tokens per problem.
- Inference detail: generation is still sequential across rounds. The model emits plan 1 and plan 2, each execution starts as soon as its plan is emitted, results are put back in context, then the next set of plans comes. Training data mirrors this layout.
- Future directions: RL or GRPO instead of SFT, tool-use overlap, and actually realizing wall-clock speedups in the implementation.

### SWiRL: Motivation and Design Goals [50:23–54:34]
- Real tasks need several rounds of reasoning plus tool use (multi-hop QA with a search engine, math, software engineering, data analysis). Errors compound across steps.
- Running real tools during training is hard: they fail, are slow, and have bugs. Most RLHF/RLAIF/execution-feedback setups reward only the final answer on single-step tasks.
- Goals: know when to call a tool and write correct queries, keep accuracy across steps, recover from errors, know when to stop and answer, avoid tools during training, and generalize to new tools and tasks.

### SWiRL: Data Generation, Filtering, and RL [54:34–1:04:18]
- **Synthetic multi-step data:** prompt the model one step at a time with the tool list. At each step it may reason, call a tool, or give a final answer. Show it the environment response, then prompt again with the original prompt, previous actions, and results. Trajectories run one to a few (about 5) steps.
- **Step labels:** a prompted LLM judge (not trained) sees the prior context and the current action (reasoning plus tool call) and returns a reward. This is done offline and in parallel.
- **Filtering options:** process filtering (keep trajectories where the judge approves every step), outcome filtering (keep final-answer-correct trajectories regardless of step labels), both, or random.
- **RL with no tool execution:** example "Who is older, X or Y?" The model proposes searching for person 1's age, gets a judge reward, sees the recorded result, proposes the second search, and finally the answer. During RL the model is shown the recorded prefix and proposes the next action. The action is scored but never executed, since tool results are already in the dataset.
- **Judge question:** how can the judge score an action without seeing tool output? Answer: it scores the quality of the query or action itself, which is process feedback. A good search query is recognizable before seeing results.
- **Objective:** maximize the expected reward of a single action conditioned on all prior states and actions, for each step 1 to K.
- **Inference:** the model is iteratively prompted with the question, tool description (for example, a calculator via tags), and history. It emits a tool-call tag or an answer tag.

### SWiRL: Experiments and Generalization [1:04:18–1:14:46]
- Setup: Gemma 2 27B generates multi-step data. Questions come from HotpotQA and GSM8K. About 50K trajectories.
- **Process vs outcome:** process-only filtering helped RL most. Outcome-only trajectories teach what the model can already solve. Process-filtered ones can include correct reasoning on problems it initially failed.
- **Cross-task and cross-tool transfer:** trained on GSM8K with a calculator, HotpotQA accuracy goes from 65 to 71. Trained on HotpotQA with a search tool, it reaches 73 on HotpotQA and also improves on GSM8K with Python. The model learns how to think in steps and invoke tools, not one specific tool.
- **Scaling:** going from 100 to 10,000 training examples keeps improving a completely different task. The instructor called this the most important graph in the paper.
- **Interpretation:** average per-step process reward rises after RL, both in distribution and out of distribution.
- **RL vs SFT:** multi-step RL beats SFT by a good margin. SFT needs data filtered on both process and outcome, since it is imitation learning and incorrect outcomes hurt. RL gives the model new chances to act and rewards the new action, so it can escape bad prefixes.

## Notable Quotes
- "Models, and this is true still to this day, can be weak in creating a diversity of solutions or acting upon them and planning multiple steps of optimization to reach a solution." [00:41]
- "A lot of times when we want to create data and figure out a certain behavior in the model, we can use the LLMs itself in the fine-tuning data creation process." [27:30]
- "We have an out-of-domain generalization as well... we have not trained on those data sets, but the model generalizes." [38:22]
- "The model doesn't need to know the age of this person to know this question was good or bad." [01:02:41]
- "The model is learning how to think in steps and learn how to invoke a tool." [01:09:33]

## Concepts Introduced
- [[Language Agent Tree Search]] — LATS: MCTS-style search over LLM agent trajectories with environment feedback and reflection
- [[Monte Carlo Tree Search]] — selection, expansion, simulation, backpropagation over a tree of states
- [[Upper Confidence Bounds for Trees]] — UCT, the selection rule that trades value against visit counts
- [[Trajectory Reflection]] — model-written post-mortem of a trajectory stored in context
- [[LLM-as-Judge]] — prompting an LLM to score states or actions, here from 0 to 1
- [[HotpotQA]] — multi-hop QA benchmark requiring at least two Wikipedia pages
- [[SPRINT]] — fine-tuning that makes reasoning models plan and execute in parallel
- [[Parallel Reasoning]] — emitting independent reasoning steps concurrently to cut sequential tokens
- [[Planner-Executor Architecture]] — a planner proposes steps and executors carry them out
- [[Reasoning Dependency DAG]] — graph of which reasoning steps depend on which
- [[SWiRL]] — Step-Wise Reinforcement Learning for multi-step reasoning and tool use
- [[Step-Level Process Reward]] — judge-assigned reward for each action in a trajectory
- [[Process vs Outcome Data Filtering]] — keep trajectories by step quality versus final-answer correctness
- [[Offline Tool Execution for RL]] — run tools only at data-generation time, never during RL

## Connections to Other Lectures
- **Lecture 02 (Test-Time Compute Scaling):** LATS is a tree-search way to spend test-time compute; SPRINT attacks the latency of that compute.
- **Lecture 03 (Robust Verification):** the LLM-judge and self-consistency scoring in LATS and the SWiRL step judge are verifier-style signals. Math-Shepherd, mentioned in the lecture, is the process-verifier contrast.
- **Lecture 04 (Learning from Feedback with Tools and Code):** SWiRL extends tool-use training to multi-step trajectories with judge feedback instead of live execution.
- **Lecture 06 (Train-Time Scaling and Scaling RL):** SWiRL and the suggested GRPO follow-up for SPRINT lead into scaling RL training.
- **Other courses:** cme295 lecture 06 covers the ReAct loop that LATS builds on; cs234 and cs224r cover the RL and MCTS background.

## Open Questions
- What is the real cost-benefit of LATS-style search, and how can it handle irreversible actions such as payments?
- Would other bandit-style selection rules beat UCT in LATS, and does reflection stay useful at scale?
- Can SPRINT-style parallel planning be trained with RL or GRPO, and do wall-clock speedups materialize given stragglers and tool overhead?
- How does judge quality bound SWiRL, given the judge scores queries without seeing tool outputs?
- Why do process-filtered trajectories help RL while SFT needs process-and-outcome filtering, and does that hold at larger scale?
