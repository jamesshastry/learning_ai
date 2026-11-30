---
type: Lecture Notes
title: "Optimization"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "09"
video: https://youtube.com/watch?v=e_m99aR7_3Q
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture09.pdf
tags: [optimization, prompt-optimization, dspy, gepa, fine-tuning, reinforcement-learning, grpo, on-policy-distillation, self-improving-agents, ai-agents]
timestamp: 2026-10-21T00:00:00Z
---

# Optimization

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=e_m99aR7_3Q)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture09.pdf)

## TL;DR
The lecture covers automatic optimization of AI systems, which means specifying intent through data and evals instead of hand-writing every instruction. The instructor sets out the preconditions (data, a system, a metric) and argues that context optimization is for "last mile" adaptation. He then surveys context optimization (few-shot bootstrapping, OPRO, MIPROv2, TextGrad, GEPA) and weight optimization (SFT on teacher rollouts, PPO, GRPO, on-policy distillation). He closes with agents as optimizers (Darwin Gödel Machine, Meta-Harness, Auto Research) and a rubric for choosing between context and weight optimization.

## Key Takeaways
- **Optimization needs all three pillars.** You need data (rollouts, demonstrations, feedback), a system (LM, workflow, or agent), and a metric (pass rate, exact match, LLM judge, cost/latency). Without a way to measure the effect of a change, you can't optimize.
- **Evals can carry intent that prompts can't.** A simple prompt like "extract the date and time" leaves out hidden requirements such as ISO-parseable dates and handling several events. Optimization against an eval learns those requirements. Context optimization is for "last mile" adaptation, and it matters less as fiddling with exact wording.
- **Few-shot optimization is bootstrap, then search.** Run the program on training inputs, keep traces that score well on the metric (rejection sampling) and discard the rest. Then search over which subsets go in the prompt. Bootstrapped reasoning beat human-written chain of thought and gold-label-only demos in the DSPy results.
- **Reflective optimization has an LLM read what happened and rewrite the prompt.** OPRO shows past prompts with their scores. MIPROv2 grounds instruction proposals in the program, the data, and successful traces, then runs Bayesian search. GEPA keeps a Pareto frontier of candidates and mutates or merges them, and it is still widely used for context optimization.
- **Weight optimization has three main modes.** SFT on teacher rollouts is simple and scales with data. RL (PPO, then the cheaper GRPO) needs a verifiable reward. On-policy distillation samples from the student and scores each token with the teacher's log-probs. In the Qwen3 case study it reached 74% on AIME, against 67% for RL and 55% for off-policy distillation, in fewer GPU hours.
- **Agents are decent optimizers of anything that runs on software.** The Darwin Gödel Machine, Meta-Harness, and Karpathy's Auto Research all follow a loop of propose a change, run it, keep it if the metric improves, and log it. This makes the metric or eval the most important thing to control.
- **Choose by constraints.** Prompt optimization is more sample-efficient (GEPA beats GRPO per rollout), works on API-only models, and reruns quickly. Weight optimization is data hungry but keeps scaling, helps small models that ignore instructions, and avoids context bloat. BetterTogether shows prompt, then weights, then prompt again can be best.

## Detailed Notes

### Opening Poll: Which Prompt Is Best? [00:05–04:22]
- Instructor motivation: he worked most closely on the optimization side of DSPy (the DSPy lecture was a few weeks earlier). He also tells a side story: Codex reverse-engineered the Keynote file format to convert his old slides to the course template.
- **Poll** (PaLM 2-L-IT, math problems): (A) "Let's think step by step" scored 71.8%, (B) "Take a deep breath and work on this problem step-by-step" 80.2%, (C) "Let's combine our numerical command and clear thinking to quickly and accurately decipher the answer" 74.5%. The class split roughly in thirds. B is correct.
- The point is that you can't know a priori which prompt wins. You set up evals and measure. "Optimization enables us to specify intent through data and evals."
- Outline: conditions (5 min), context optimization (25), weight optimization (25), optimization with agents (10), which strategy to use (10).

### Conditions for Optimization [04:31–10:15]
- **Three pillars** (recalled from the frameworks lecture): data (training data, rollouts, demonstrations, human feedback), system/model (LM, compound AI system or workflow, agentic system), and evaluation plus metric (pass rate, exact match, LLM judge, cost/latency). You need all three.
- **Is context optimization still necessary?** Maybe we no longer need to fiddle with wording, and models do improve with scale. But labs make models good at general tasks, and your system still needs **last-mile adaptation**. You can specify everything by hand, or you can set up an eval ("if I score 100% here, the system understands my intent") and optimize against it. He prefers the term *context optimization* over *prompt optimization*, because the latter suggests word-fiddling.
- **When to optimize:** you have domain data and evals. Examples and feedback can express requirements that are hard to write down. The system has many components that are hard to tune by hand. Worked example from earlier in the course: email-to-calendar extraction, where unstated intent included ISO-compliant dates and multi-event handling.
- **Benefits:** reliability (optimize for consistency), domain adaptation, lower cost and latency (a smaller model matches a larger one, or distillation), learning from experience, and adaptability. If a new model ships (the example jumps from GPT 5.4 to a hypothetical 6.1 or 7), a good eval lets you re-optimize.

### Few-Shot Optimization: Ordering and Bootstrapping [10:27–21:50]
- **Few-shot prompting** (from "Language Models are Few-Shot Learners"): a task description plus a few examples, with no weight updates.
- **"Fantastically Ordered Prompts and Where to Find Them" (Lu et al., 2022):** models are very sensitive to few-shot ordering. On sentiment classification, the method permutes example orderings and runs each over a *probing set*, ignoring that set's ground-truth labels.
  - **Global entropy:** over the probing set, how spread out are the predicted labels? Low entropy means the model collapsed to always saying one label (the example shows 0,0,0,0). High entropy is a healthy spread.
  - **Local entropy:** per example, how uniform the label log-probs are, averaged. The intuition is that you want the model to be "considering the options." In results, global entropy was the better selector.
  - On GPT-3 sizes from 2.7B to 175B, picking by global entropy approached the oracle ordering (best on the dev set) and gave lifts of around 8% over random order on some datasets. The instructor doubts ordering matters as much with today's models.
- **Bootstrap reasoning:** chain-of-thought is important, but labeled few-shot data usually has no rationale.
  - **STaR (Zelikman et al., 2022):** rejection-sample rationales. Generate rationale and answer. If the answer is correct, keep the trace. If wrong, redo it with a hint (the correct answer). Then fine-tune on the traces.
  - **DSPy bootstrap random search (Khattab et al., 2023):** the same idea with no fine-tuning. Run inputs through the program, score with the metric, keep good traces, discard bad ones, then randomly sample subsets of kept traces as the few-shot set and score each on the dev set. Q&A example: with 30 kept traces and a hyperparameter of 6 in context, sample 6, evaluate, repeat.
  - In the DSPy paper tables, bootstrapped chain-of-thought beat plain few-shot labels and human-written chain-of-thought. It can also bootstrap labels alone ("vanilla").

### Reflective Optimization: OPRO and MIPROv2 [21:50–38:02]
- **Reflective optimization** means running the program, reflecting on what went well, and revising the system.
- **OPRO / "Large Language Models as Optimizers" (Yang et al., 2024, Google DeepMind):** a meta-prompt lists previously tried instructions with their scores, in ascending score order ("Let's figure it out" 61, "Let's solve the problem" 63, and so on). It asks for a new, different text with the highest possible score. This is where "Take a deep breath" came from.
  - On PaLM 2 evals: chain-of-thought "Let's think step by step" 71.8%. When PaLM optimized itself it found "Take a deep breath..." (80.2%). When GPT-4 was the optimizer it found the "numerical command" prompt (74.5%).
  - Q&A, non-determinism: the standard answer is to run multiple trials and account for variance.
  - Q&A, why it helps: back then, self-written prompts may sit closer to the training distribution. Today optimization is mostly about last-mile specification, for example learning from a failure that the output must use ISO 8601.
- **MIPROv2 (Opsahl-Ong et al., 2024)** is a paper the instructor worked on. It has three stages, walked through on an Iris-species classifier written as a DSPy program (one LM call, exact-match metric):
  1. **Bootstrap demonstrations:** run training examples several times, keep traces that score well, discard the rest.
  2. **Grounded instruction proposal:** feed a proposer LM four things. (a) *Program-aware grounding*, which is the code and a description of the task. (b) *Data-aware grounding*, which is a summary of training data (not the dev set, "that would be cheating"). (c) Successful bootstrapped traces. (d) Prompting tips such as persona, "be creative," a high-stakes scenario, and "be concise." He says the tips have aged less well. Proposed instructions included one about saving a critically endangered species.
  3. **Bayesian search over (instruction, demo set) pairs:** keep beliefs over each candidate, initialized uniform. Sample a combination with a tree-structured Parzen estimator (as in Optuna). Run it on a minibatch, update beliefs, and repeat for `num_batches` iterations, with a full evaluation every few iterations to guard against minibatch noise. Return the single best pair.
  - Q&A: the final output is one configuration, not a distribution. The problem is formally a multi-armed bandit. It still works on newer models and is still reported in papers. Reasoning traces are not monitored by default, but you could add an LLM judge for faithfulness to the metric. Reward hacking is possible, but better models follow instructions better.

### Feedback Gradients and GEPA [38:03–51:25]
- **TextGrad (Yuksekgonul et al., 2024):** treat the program as a chain of calls. Compute a loss from an eval, have the LLM reflect on how each output could improve, and "backpropagate" that textual feedback stage by stage to revise earlier prompts. The PyTorch vocabulary is only an analogy: there are no real derivatives or embeddings.
- **GEPA, Genetic Pareto prompt evolution (Agrawal et al., 2026):**
  1. Start with a default prompt P0 in a candidate pool and evaluate it on every dev-set task.
  2. Keep, per task, the best candidate. Filter to the **Pareto frontier**. For example, if P2 solves everything P1 solves and more, P2 dominates P1. A prompt that is the only solver of some task stays.
  3. Sample a parent from the frontier and apply one of two operators. **Reflective prompt mutation:** run the parent on a minibatch, collect metric feedback, and have an LLM propose a better prompt after looking at the actual outputs. **System-aware merge:** for multi-module programs, combine the best module prompts from two frontier candidates (for instance "extract email" from P2 and "pick emoji" from P3).
  4. Evaluate on a minibatch. If it improved, evaluate on all tasks and add it to the pool. Otherwise discard it. Loop until the budget runs out.
  - **PAPILLON example (Siyan et al., 2025):** a privacy-preserving pipeline. A local model rewrites a private query, a remote API model reasons over it, and the local model then merges the result with the original query for a personalized answer. GEPA optimizes the local prompts. Over the iterations the prompt tree gains PII-identification guidance (about +8% on the privacy metric), structured output rules, and rationale requirements.
  - **Results:** GEPA, especially with system-aware merging, scored highest across the benchmarks, ahead of baselines such as MIPROv2 and OptoPrime.
  - Q&A: the pool size is limited by the number of tasks, because of the frontier requirement. The question of mixing in fresh MIPRO-style seed instructions to escape local optima is left open.
- **Summary:** few-shot bootstrap-and-search and reflect-then-revise are the two strategies that still matter. GEPA is "still very frequently used today."

### Weight Optimization I: Supervised Fine-Tuning [51:26–58:15]
- Recall from lecture 2: cross-entropy loss is the negative log-probability of the correct token. Instruction fine-tuning applies it to the response tokens.
- **SFT for agents:** roll out a teacher on agentic tasks and keep successful trajectories (sometimes unfiltered). Fine-tune the student on prompt-to-full-trajectory pairs. Emphasize diversity of tasks and environments.
- **OpenThoughts-Agent (Raoof et al., 2026):** the example task is a terminal command to find files ending in `.example.com`, excluding a subdirectory, and capture stdout and stderr. The teacher writes the command and verifies the output. The pipeline sources tasks from papers and Hugging Face, mixes datasets, filters them, **selects a teacher** (not always the strongest, because a much stronger teacher can be too far from a small student), generates rollouts, and filters them (length filters, or verifier correctness). Accuracy rises with dataset size across benchmarks. The agent-data lectures (11–12) go deeper.
- **FireAct (Chen et al., 2023):** run chain-of-thought, ReAct, and Reflexion-style patterns with GPT-4 as teacher, keep the correct trajectories, reformat them, and fine-tune Llama-2. The model then picks a reasoning strategy implicitly. Llama-2-13B fine-tuned this way scored 34% against 31% for prompted GPT-3.5 with ReAct. Fine-tuning GPT-3.5 did better still.
- Q&A: SFT on teacher outputs is "hard distillation," as opposed to on-policy distillation.

### Weight Optimization II: RL, PPO, and GRPO [58:16–1:09:35]
- **RL for agents:** roll out the student and reward task success. Vary environments and task complexity. **Verifiability is key**: unit tests for code, exact match against an expected output file, or an LLM judge if needed.
- **PPO:** the policy generates an output. A reward model (or the environment) gives one scalar for the whole output. A reference model contributes a per-token KL penalty so the policy doesn't drift. A value model gives a per-token value. **Generalized Advantage Estimation** (from a John Schulman paper) turns these into per-token advantages that raise or lower token probabilities. Costs: four models in memory, two models trained every step (policy and value, each with optimizer state), and expensive per-token steps.
- **GRPO** (from the DeepSeekMath paper, "buried on page 10"): sample a *group* of outputs per prompt, score each, and compute the advantage as the **z-score of rewards within the group** (subtract the mean, divide by the standard deviation). There is no value model, so only the policy and reference stay in memory, and the reward may be a plain function. Only the KL term is per-token.
  - Worked example: a dozen attempts at a coding task, with reward equal to the fraction of 10 unit tests passed. A rollout passing 7 of 10 when the group average is 4 gets a positive advantage.
  - **Update rule, read piece by piece:** average over the group and over tokens of min(ratio × advantage, clipped ratio × advantage), minus a KL penalty to the reference model. The ratio is the new-policy probability of the token divided by the old-policy probability (1.0 means unchanged). Clipping keeps one great trace from over-updating the model.
- **DeepSeek-R1:** RL on a base model gave R1-Zero (reasoning from nothing). Samples from it cold-start an SFT stage, then RL again, iterated to get R1. GRPO matched or beat PPO on math in their comparison while being simpler and cheaper. In practice people SFT first and then RL.
- Q&A, SFT versus RL: SFT bootstraps basic ability. RL then builds on diverse, complex environments and is on-policy. Frontier models need RL because there is no stronger teacher to imitate. If SFT works better for your setting, just use SFT.

### Weight Optimization III: On-Policy Distillation [1:09:36–1:15:40]
- **Motivation (Thinking Machines blog):** learning chess by watching Magnus Carlsen and Hikaru is off-policy, because you see moves from positions you'll never reach. Playing your own games with a coach rating each move is on-policy and dense.
- **Comparison:** SFT samples from the teacher (off-policy) with dense per-token signal. RL samples from the student (on-policy) but the reward is sparse, one score for the whole output. **On-policy distillation** samples from the student and uses a dense per-token signal from the teacher's log-probs, which requires a white-box (open-weight) teacher.
- **Loss:** the reverse KL divergence, E over student samples of (student logprob − teacher logprob) per token.
- **Examples:**
  - Arithmetic: a student that drops parentheses is penalized at the exact token where it went wrong, whereas RL would just give 0.
  - Ice-cubes-in-a-hot-pan trick question: the student is penalized token by token for ignoring that the ice melts, because the teacher knows the point of the problem.
- **Qwen3 recipe:** the large models (235B with 22B active, and 32B) get SFT on long chain-of-thought, reasoning RL, and more. All smaller models are trained by on-policy distillation from them. In the cited experiment on AIME: **off-policy distillation (SFT) 55%, RL 67%, on-policy distillation 74%**, using fewer GPU hours.
- Q&A: given enough compute, SFT and on-policy distillation might converge, though he doesn't know of a theory for it.

### Optimization with Agents [1:15:43–1:18:50]
- **Darwin Gödel Machine (Zhang et al., 2026):** keep an archive of agent versions (repo commits). Select a parent to self-modify, with probability proportional to its benchmark score and inversely proportional to its number of children, which pushes exploration. Evaluate the child and add it to the tree. The agent discovered harness features on its own: context compaction on limit, more granular file viewing, and better patch generation history. Ablations: both *self-improvement* (the parent edits itself, not a separate meta-agent) and *open-ended exploration* (returning to old parents) were critical.
- **Meta-Harness:** a meta-agent sees all prior experience (code, scores, traces) and decides what harness code to edit next. It beats other evolution strategies and scores highest on Terminal-Bench among compared harnesses (the guest lecture the next Monday is on Terminal-Bench).
- **Auto Research (popularized by Andrej Karpathy):** an agent in a repo reads context, proposes and commits a change, runs an experiment, accepts it if the metric improves, otherwise reverts, and logs the finding. The demo ran on the nanoGPT/nanochat speedrun (batch size, warm-down schedule, eventually even the random seed).
- **Takeaway:** agents are relatively capable optimizers if given an environment to log results, ideate, and execute. The metric or eval becomes the most critical part to control.

### Which Strategy to Use [1:18:55–1:19:58]
- **BetterTogether (Soylu et al., 2024):** alternating prompt optimization, weight optimization, then prompt optimization again can beat either alone.
- **GEPA vs. GRPO:** plotted against the number of rollouts, GEPA improves far faster, so prompt optimization is much more sample-efficient.
- **OpenThoughts-Agent:** weight optimization is data hungry but keeps improving with thousands and thousands of examples.
- **Prefer context optimization when:** the model is API-only (some strong models offer no fine-tuning), you must re-optimize often (daily), or environment interactions are expensive.
- **Prefer weight optimization when:** context optimization fails (small models can have minimal instruction following), you have a capable teacher and want a cheaper model (distill), or the context keeps growing with accumulated optimizations.
- Course logistics: guest lecture on Terminal-Bench next Monday, Homework 2 releases then, Homework 1 due the following Friday.

## Notable Quotes
- "Optimization enables us to specify intent through data and evals, which allow us to improve our system." [03:12]
- "Sometimes proper evals convey your intent better than you could actually have written." [08:36]
- "Maybe this paper was pretty prescient, because it just comes back with agents. Just throw everything at them and see what it does." [24:04]
- "In one instance, you're just watching the best of the best do what they do... On the other instance, you're trying things and learning from the trials." [1:10:43]
- "Agents themselves are relatively capable optimizers... the metric and evals become the most critical part to control." [1:18:36]

## Concepts Introduced
- [[Context Optimization]] — improving a system's prompts, instructions, and demonstrations against data and evals, for last-mile adaptation
- [[Bootstrap Few-Shot]] — run the program, keep traces that pass the metric, and search subsets as few-shot demos (DSPy, STaR-style rejection sampling)
- [[STaR]] — rejection-sample rationales, with a correct-answer hint on failures, then fine-tune on them
- [[OPRO (Optimization by PROmpting)]] — an LLM proposes new instructions after seeing past instructions and their scores
- [[MIPROv2]] — bootstrap demos, propose grounded instructions, and run Bayesian search over their combinations
- [[TextGrad]] — LLM-written textual feedback backpropagated through a chain of calls to revise prompts
- [[GEPA]] — genetic Pareto prompt evolution via reflective mutation and system-aware merge
- [[Agent Supervised Fine-Tuning]] — fine-tune a student on a teacher's agentic trajectories (OpenThoughts-Agent, FireAct)
- [[PPO]] — policy, reference, value, and reward models with per-token advantages via GAE
- [[Group Relative Policy Optimization]] — value-free RL using group z-score advantages, clipping, and KL to a reference
- [[On-Policy Distillation]] — sample from the student, score each token with the teacher's log-probs (reverse KL)
- [[Darwin Gödel Machine]] — an archive-based, self-modifying coding agent that explores past versions
- [[Meta Harness]] — a meta-agent that edits harness code while seeing all prior experience
- [[Auto Research]] — a propose, run, keep-or-revert loop that agents run over a repo
- [[BetterTogether]] — alternating prompt and weight optimization

## Connections to Other Lectures
- **Lecture 02 (LLMs for Builders):** cross-entropy and instruction fine-tuning, which underlie SFT here.
- **Lecture 05 (Frameworks & Orchestration):** DSPy and the three pillars of data, system, and metric.
- **Lecture 06 (Agent Design Patterns):** chain-of-thought, ReAct, and Reflexion patterns that FireAct distills.
- **Lecture 08 (Multi-Agent Systems):** the "Summary" slide at the end of the deck repeats the multi-agent summary slide (SAS vs. MAS and so on), likely a leftover from the template.
- **Lectures 10, 11, 12:** Terminal-Bench (Meta-Harness is evaluated on it) and the agent-data lectures that go deeper on OpenThoughts-Agent.
- **Lectures 13 and 15:** evals and LLM judges matter more because optimization amplifies whatever the metric rewards.
- **Other courses:** cme295 covers RLHF/GRPO and distillation, and the agent courses (cs294-agentic-f25, llm-agents-sp25) cover self-improving agents and DSPy-style programming.

## Open Questions
- How do you keep optimization from reward hacking the eval, especially when agents (Auto Research, DGM) are the optimizers?
- Does MIPRO-style seed-instruction generation help GEPA escape local optima from its single starting prompt?
- Can GEPA keep a more diverse population, given the pool is capped by the number of dev tasks?
- How much does an optimized prompt transfer when the underlying model is swapped?
- Do SFT and on-policy distillation converge to the same model given enough compute?
- When is a hybrid pipeline (BetterTogether) worth the extra complexity?
