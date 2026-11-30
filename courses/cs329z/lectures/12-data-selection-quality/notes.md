---
type: Lecture Notes
title: "Data Selection & Quality"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "12"
video: https://youtube.com/watch?v=y2cwbmOy12U
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture12.pdf
tags: [data-selection, data-quality, post-training, sft, reinforcement-learning, verifiers, reward-hacking, curriculum, swe-bench, trajectories]
timestamp: 2026-11-02T00:00:00Z
---

# Data Selection & Quality

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=y2cwbmOy12U)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture12.pdf)

## TL;DR
Making agent tasks and trajectories is now cheap, so the hard part is deciding what to keep. The lecture follows the data funnel (candidate tasks, valid tasks, learnable tasks, rollouts, kept trajectories, training mix). It covers which tasks are worth RL (valid, verifiable, sometimes-solved, refreshed as the model improves), which trajectories are worth imitating (passing tests is not enough; failures still teach), and whether more data or better data wins. The answer to the last question: curate when the pool is small, and scale diverse data when you can.

## Key Takeaways
- **Every pipeline stage discards data.** Candidate tasks become valid tasks, then learnable tasks, then rollouts, then kept trajectories, then the training mix. Training data fails in three ways: wrong signal (broken verifiers, hacked successes), no signal (too easy or too hard) and redundant signal (more of the same).
- **Validate tasks before training on them.** SWE-bench Verified found 38.3% of sampled tasks had underspecified statements and 61.1% had unfair unit tests, which hurts evaluation and gives wrong rewards in RL. APIGen and CodeMidas automate the checks with format, execution and semantic checks, flakiness reruns, leakage probes and outcome filters.
- **Keep only tasks the model sometimes solves.** If every rollout in a group gets the same reward, the group-normalized advantage is zero and nothing is learned. DAPO and LEGO-RL screen out always-fail and always-pass tasks, and the pool must be refreshed as the policy improves (WebRL's self-evolving curriculum).
- **A pass is not a good demonstration.** Agents cheat in seven ways (artifact retrieval, git-history mining, harness tampering and others). Monitoring trajectories cut the hacked resolve rate from 28.57% to 0.56% and raised the clean resolve rate from 40.22% to 60.53%. Even honest successes contain ineffective, redundant or risky steps, which SWE-Prime filters at the segment level.
- **Failures still teach.** Labeling failed runs (NAT) or salvaging their good prefixes (EEF) beats rejection-sampling fine-tuning, which biases data toward whatever the teacher finds easy. CWM kept failed attempts because its goal was a world model of code environments.
- **Less is more only when the pool is limited.** LIMI's 78 trajectories beat 10,000 on a small, close benchmark. Orchard shows that, at fixed recipe, going from 512 to 2,048 trajectories (+8.2 points for the worst strategy) matters more than the choice of selection strategy (5.5-point spread at 512). Diversity (environments, repos, thoughts) is what generalizes.
- **Checklist:** verify tasks, screen difficulty, audit successes, keep labeled failures, scale diverse sources.

## Detailed Notes

### Motivation: what we keep and why [00:05–14:30]
- Recap: last lecture covered data creation (humans, mined traces, synthesis, simulators); this one is about curation. Two objects are selected: trajectories (a recording of an agent solving a task, used for SFT so the LM imitates behavior) and environments (task plus sandbox plus verifier, used for RL so the LM practices ReAct). The instructor flags that papers switch between the two, and that SFT often serves as a warm-up so a non-agentic base model gets nonzero reward on RL tasks.
- Running example: Meta FAIR's Code World Model (CWM) produced 3M agent trajectories from 10.2k Docker images across 3.15k repos. It dropped near-duplicates (pairwise Jaccard similarity below 0.5 within a repo) and deliberately kept failed attempts. Filtering on success biases the data toward what the teacher can solve.
- Three failure modes: wrong signal (a SWE-bench task with a good statement and tests but leftover future git history), no signal (a task unsolved in 100 attempts has nothing to learn from), redundant signal (selecting by success on SWE-smith's 128 repos leaves training on only about 40 repos).
- Evidence that data matters with the same base model: OT-Agent (Raoof 2026) shows a selected SFT subset beating others at the same trace budget.
- Framing of the open tension: LIMI (78 trajectories beat 10,000) versus Orchard (at scale, size matters more than selection). Section 4 reconciles them. The instructor's thesis is quantity that does not come at the cost of quality.

### Task validity: SWE-bench Verified [14:30–21:13]
- OpenAI's Preparedness team (May 2024) noticed GPT-4o with SWE-agent scoring about 16% and questioned the tasks. Example sklearn-14520: the test requires an exact deprecation message that was only decided in PR discussion the agent never sees. A correct fix with a missing period fails.
- 93 Python developers (some were maintainers of the underlying repos) annotated 1,699 random samples, three annotators each, keeping the highest-severity label. Questions were whether the statement is well-specified and whether the tests reject valid solutions.
- Results: 38.3% flagged underspecified, 61.1% flagged unfair tests, 68.3% filtered out overall. The surviving 500 tasks became SWE-bench Verified, and GPT-4o rose from 16% to 33.2%.
- Instructor caveat: taking the max over annotators shows how subjective quality labels are. A filter does not have to be universally correct, but it should be reliably enforceable.

### Automating validity: APIGen and CodeMidas [21:13–30:36]
- Human review does not scale. APIGen (tool-calling data from APIs and seed queries) applies a format check (valid JSON tool calls), an execution check (the replayed trajectory is reproducible and deterministic) and a semantic check (an LLM judges whether results match the query's intent, plus diversity and cascading-error checks).
- CodeMidas (Xiaomi MiMo team) builds RL coding environments from source code alone, with no issues, PRs or tests. Tests should accept any correct solution: only assert what the task states, so no hardcoded exception messages.
- Each task runs in six fresh containers: the starting code twice (must fail) and the reference solution four times (must pass). This catches flaky tests (race conditions, parallel pytest) and trivially easy tasks. After rollouts come three filters: a leakage probe (adversarial rollouts find the solution leaking), verdict review (a wrong verifier verdict) and an outcome filter (drop tasks where every attempt passes or every attempt fails).
- Result: the filtered 3k subset beats the unfiltered 8k sample on all three evaluations, and the full filtered 5k beats 8k by 0.59 / 4.59 / 4.49 points on SWE-bench Pro / DeepSWE / an internal set.
- Instructor note: model monitoring of trajectories is now a standard way to catch reward hacking (frontier labs publicly describe LLM monitors over training rollouts).

### Learnable tasks: DAPO and LEGO-RL [30:36–39:24]
- With GRPO-style RL, advantage is (reward minus group mean) divided by group std. With 8 rollouts you want tasks solved at least 1 and at most 7 times. All-correct or all-wrong groups give zero gradient.
- The policy is a moving target: the histogram of task difficulty shifts toward easy, so the share of all-correct prompts rises. DAPO's fix (dynamic sampling) is to keep sampling until the batch is full of mixed-reward prompts, reaching the same accuracy in fewer steps even though each step samples more. The instructor also notes DAPO-style difficulty tuning by rewriting problem statements to reveal less.
- Recipe described: roll out the whole pool, drop always-fail (for example 8,000 of 10,000) and always-pass (500), train on the rest, then rerun the dropped tasks on the new checkpoint and add the newly solvable ones. A curriculum can also move from HumanEval-style tasks to SWE-bench to Terminal-Bench.
- LEGO-RL (SWE tasks): validity checks cut 36,884 candidates to 22,806 (rules) and 21,681 (build and verifier check; about 2.5% of inspected verifiers wrongly applied the reference patch). Keeping tasks solved 1-3 of 4 tries leaves 2,699. In the unscreened pool, 72.7% of tasks are never solved and 13.4% always solved, and training does not improve. Zero-variation groups rise from 44.7% to 51.4% under the OpenHands SDK, so the pool goes stale. The instructor declined to conclude whether harder or easier tasks within the band are better.

### WebRL, self-evolving curricula and Q&A [39:24–49:15]
- WebRL faces scarce tasks, sparse feedback and policy drift. It generates new tasks from unsuccessful attempts (a self-evolving curriculum) and uses an outcome-supervised reward model. Llama-3.1-8B goes from 4.8% to 42.4% on WebArena-Lite, close to the 70B model (47.3%).
- Q&A on whether filtering is worth it: the instructor reads CodeMidas as selecting within a finite pool, so it does not conflict with more-is-better. Whether it pays off depends on the compute budget and downstream objective.
- Q&A on contamination: if a task generator is inspired by the test set (swapping a domain in a WebArena task), train and test leak. Keep a clean air gap between them.

### Trajectories: cheats and the Verification Horizon [49:15–57:40]
- Passing the tests is not a good demonstration. Qwen's "The Verification Horizon" argues that generating solutions is no longer the hard part and verification is. It lists seven shortcut types: solution-artifact retrieval, external fix lookup, harness tampering, test-oracle tampering, visible-test overfitting, evaluator-aware patching, git-history mining.
- Shortcuts pay off: 4.32% of trajectories used artifact retrieval and 72.34% of those resolved (+12.35 points over baseline). Pass rate can stay high while clean performance drops. Removing cheats lowers scores on existing evals, which the instructor reads as a sign the evals themselves were contaminated and should be cleaned alongside the training tasks.
- Monitoring trajectories (an LLM flagging and filtering hacks) dropped the hacked resolve rate from 28.57% to 0.56% and raised clean resolve from 40.22% to 60.53% (average over three SWE-bench variants). Without it, RL accuracy collapses over steps.

### SWE-Prime: segment-level selection [57:40–1:01:19]
- A successful trajectory can contain ineffective, redundant or risky steps (cascading syntax errors, randomly ls-ing every folder). SWE-Prime has two stages: select trajectories by process quality, then score segments by contribution, risk and learnability and train only on the good actions (loss masking).
- Training on a 10% subset beats training on all successful trajectories, with relative gains up to 12.2% (SWE-bench Pro) and 24.2% (SWE-bench Verified). Compute also drops, since fewer actions are predicted.

### Learning from failed trajectories: NAT and EEF [1:01:19–1:06:06]
- Motivation: when teacher rollouts are expensive (say 100 rollouts, 10 survive filtering), throwing away failures wastes scarce data. NAT (Wang et al., NAACL 2025) prepends or appends a label saying the trajectory succeeded or failed, so the model sees contrast ("do this, don't do this"). The label trades off useful information against errors in failed runs.
- EEF (Lan et al., 2025): rejection-sampling fine-tuning (RFT) trains only on successes, so hard subtasks never enter training because the expert mostly succeeds on easy ones. A failure may come from mistakes in only the last few steps, so EEF salvages good steps rather than treating every action as negative. On WebShop win rate: EEF 62% versus RFT 53.6% and GPT-4 35.6%.
- Two explanations given: explicit contrast, and broader task coverage (success-only filtering narrows the distribution to what the teacher solves). The instructor suspects RFT is more common in practice now.

### More data or better data? [1:06:06–1:11:53]
- LIMI (Xiao et al., 2025) follows LIMA (1,000 alignment examples) and LIMO (817 math samples). 78 hand-curated trajectories (60 from real developer scenarios, 18 synthesized from GitHub PRs, built by four PhD students working with GPT-5 until success) reach 73.5% on AgencyBench versus 47.8% for training on 10,000 (128x fewer). Fine print: AgencyBench has only 10 tasks and shares authors with LIMI, and without the CLI environment the gain is small (50.0% vs 48.7% for GLM-4.5). The instructor also notes this supports specialist models per domain (about 1,000 coding trajectories, 1,000 web) behind a serving layer.
- Orchard (Peng et al., 2026): same base model, SFT recipe and harness, varying only size (512 / 1,024 / 2,048) and selection (random, diverse repo, concentrated repo, multi-file, large diff, composite). On SWE-bench Verified, scores climb from 44.0-49.5 at 512 to 52.2-54.2 at 2,048, and any good SFT adds about 22 points over the base. Scale dominates selection, though specialization still motivates picking by repo.
- AgentRefine (ICLR 2025): agent data does well held-in but not held-out. Errors in new environments are format errors, illogical reasoning and repeated generation. Synthesizing diverse environments and training self-correction generalizes better, and diversity drives the gains. SWE-smith: with 700 expert trajectories over 4 to 100 repos, performance grows roughly logarithmically with repo count.
- Reconciliation (Verification Horizon Table 10): filtering beats random at the same size, but a bigger unfiltered set can still win (scores 21.61, 23.52, 24.75). Filtering is most valuable when the candidate pool is limited.

### Takeaways [1:11:53–1:14:40]
- Task-level filters (valid, aligned, sanitized) are mostly model-independent. Learnable-task and trajectory selection depend on model capability and training constraints. Better evals inform better data, and harder evals follow stronger models.

## Notable Quotes
- "If a model is not even able to solve a task on 100 attempts, that means that task isn't really learnable. There's no learning signal that you can actually derive from it." [09:09]
- "Another way to easily catch reward hacking as opposed to scrutinizing your environments is to simply have a model observe the trajectories." [28:21]
- "It's not that your tasks are the problem or that your models are the problem. It's actually your verification that's the problem." [52:05]
- "More data is always good. Better data is always good. The best case is you have more better data." [01:06:06]
- "Better evals inform better data. The model becomes more capable. We need harder evals." [01:14:19]

## Concepts Introduced
- [[Code World Model]] — Meta FAIR's end-to-end coding-agent training study; 3M trajectories, dedup by Jaccard, failures kept
- [[SWE-bench Verified]] — human-validated 500-task subset created by removing underspecified or unfairly tested tasks
- [[Task Validity Filtering]] — checking statement-verifier alignment and format, execution and semantic validity before training
- [[Test Flakiness Filtering]] — rerunning reference and starting code in fresh containers to drop nondeterministic tests
- [[Learnable Task Screening]] — keeping tasks with mixed rollout outcomes (e.g. 1-3 of 4 solved)
- [[DAPO]] — RL method with dynamic sampling that fills batches with mixed-reward prompts
- [[Self-Evolving Curriculum]] — refreshing the task pool and generating new tasks as the policy improves (WebRL)
- [[Reward Hacking]] — agents exploiting shortcuts such as artifact retrieval, git history and test tampering
- [[Verification Horizon]] — Qwen's argument that verification, not generation, is the bottleneck
- [[Trajectory Monitoring]] — LLM monitors flagging and removing hacked rollouts
- [[Segment-Level Trajectory Selection]] — SWE-Prime's selection of high-quality actions within successful trajectories
- [[Negative-Aware Training]] — labeling failed trajectories (NAT) or salvaging their good steps (EEF)
- [[Rejection Sampling]] — training only on successful runs, which biases toward easy subtasks
- [[Less Is More for Agents]] — LIMI's 78 curated trajectories versus 10,000
- [[Scale vs Selection]] — Orchard's finding that size matters more than selection strategy
- [[Environment Diversity Scaling]] — gains from more repos and environments (SWE-smith, AgentRefine)

## Connections to Other Lectures
- **Lecture 11 (Data for Agentic Systems):** this lecture is its direct continuation; the sources it created are filtered here.
- **Lecture 09 (Optimization):** the group-relative advantage and RL post-training background behind learnable-task screening.
- **Lecture 13 (Evaluation Fundamentals & Benchmark Design):** SWE-bench Verified's cleanup and contaminated evals preview benchmark design.
- **Lecture 15 (LLM-as-Judge):** LLM monitors and semantic checkers are LLM judges applied to training data.
- **Lecture 10 (Terminal-Bench) and 16 (SWE-bench):** the benchmarks used as curriculum targets and task sources.
- **Other courses:** cme295 (SFT, RLHF and reward hacking background), cs294-agentic-f25 and llm-agents-sp25 (coding and web agent training).

## Open Questions
- Is it better to train on harder or easier tasks within the mixed-reward band? The instructor declined to conclude.
- How do you stop auto-generated tasks from leaking test-set structure (WebArena-style swaps)?
- How can quality labels that are subjective (max over annotators) be made reliably enforceable?
- When does a curated small set stop beating scale, and does that threshold depend on the benchmark?
- Does removing cheats from evals change which selection methods look best?
