---
type: Lecture Notes
title: "Future Research Areas"
course: CS 329A Self-Improving AI Agents
university: Stanford
lecture_id: "20"
video: https://youtube.com/watch?v=AyO6wyu4DEg
tags: [self-improvement, multi-agent-finetuning, meta-verification, self-play, synthetic-data, continual-learning, intelligence-per-watt, local-inference, test-time-scaling]
timestamp: 2025-12-05T00:00:00Z
---

# Future Research Areas

**Course:** CS 329A Self-Improving AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=AyO6wyu4DEg)

## TL;DR
The closing lecture recaps the quarter (test-time and train-time scaling, open-endedness, tool use, retrieval and memory, planning, evaluation, guest talks) and then points at where self-improvement is headed. Aakanksha Chowdhery picks three bottlenecks of the verifier-driven self-improvement loop and one recent paper for each. Multi-agent fine-tuning keeps reasoning chains diverse. DeepSeekMath-V2 adds a meta-verifier so proofs can be checked without reference solutions. Absolute Zero lets one model propose its own coding tasks at the edge of its ability. Azalia Mirhoseini then turns to the cost side with "intelligence per watt", which shows that small local models plus better hardware are absorbing most chat traffic. The lecture closes with open problems: foundations of test-time scaling, continual learning, high-throughput test-time-scaling infrastructure, hybrid local/cloud serving, and energy-aware metrics.

## Key Takeaways
- **Self-improvement stalls without diversity.** A single model fine-tuned on its own rejection-sampled outputs plateaus after a few iterations because its samples are too similar, even at high temperature. Multiple specialized generator and critic agents keep outputs diverse and keep accuracy improving across rounds.
- **Verification is the bottleneck, and verifiers need verifying.** Outcome rewards only check the final answer, and process reward models are hard to build. DeepSeekMath-V2 trains a verifier to find issues in proofs with no reference solution, and a meta-verifier to check that the flagged issues are real and the score follows from them.
- **Task selection should not depend on human experts.** Absolute Zero has a single model propose and solve code-reasoning tasks. The proposer is rewarded for tasks of moderate difficulty, so a curriculum emerges. It matches or beats models trained on tens of thousands of expert examples, with no human-curated prompts.
- **Verifiable-domain self-improvement seems to transfer.** Training on self-generated code tasks improves math, and SWiRL-style synthetic data improved tool calling across tasks. Larger models absorb the data flywheel better. A key open question is how far this reaches into non-verifiable domains.
- **Slow or subjective verification is where RL breaks down.** RL needs hundreds to thousands of reward evaluations, so day-long simulations, wet-lab experiments, and creative writing are hard. The common workaround is a learned reward model that predicts the simulation outcome, with the risk of inaccuracy and reward hacking.
- **Intelligence per watt measures efficiency, not just capability.** Local models (at most 20B active parameters) went from solving a small share of chat queries to 88.7% in two years. The IPW improvement of 5.3x splits into 3.1x from models and 1.7x from hardware, which points to routing more traffic to edge devices.
- **The open frontier is continual learning and test-time-scaling systems.** Models still learn offline through batch data generation and fine-tuning, unlike humans. Test-time scaling (repeated sampling, tool calls, multi-step refinement) also has very different serving needs from single-turn chat.

## Detailed Notes

### Course recap and framing [00:00–06:43]
- The quarter in order: LLM overview, test-time scaling, train-time scaling with verifier-driven RL and search (hill climbing on math and code), open-endedness (AlphaEvolve and similar), tool-use workflows, retrieval and memory, planning and multi-step reasoning, evaluation, then guest lectures on post-training, multimodal agents, robotics and reasoning. Azalia adds that symbolic tool use feeding synthetic data came up as another trend.
- Definition recap: an agent generalizes an LLM by having a goal, interacting with an environment, collecting feedback, and using it to correct its steps. LLMs alone are not yet strong enough to reach full goals, so teams hand-write workflows that orchestrate LLMs, verifiers, LLM judges, tool calls, and parallel search. In some settings, such as coding agents, the workflow is increasingly driven by the model itself.
- Three problems in the self-improvement loop frame the first half. Gains are still confined to narrow domains (math, code), so cross-domain generalization and diverse reasoning chains matter. Verification must be robust, possibly via meta-verification. Training prompts are chosen statically by humans, so the loop needs to select its own data.
- The second half asks what drives efficiency, in other words intelligence per what. Chowdhery notes that the field moves fast enough that these papers may become full lectures next time.

### Paper 1: Multi-agent fine-tuning for diverse reasoning chains [06:43–14:30]
- Background: pre-training is bounded by internet-scale data and instruction tuning needs human preference data. The alternative is synthetic data, meaning iterative fine-tuning on LLM-generated solutions filtered by correctness (rejection sampling, STaR and its variants, optionally with reasoning chains).
- Failure mode: one model generating all the data produces similar solutions, and performance stops improving after a few to tens of iterations. Pre-training data is diverse because humans produced it over a long time. A single LLM is not diverse even at high temperature.
- Method: several generation agents and several critic agents, all fine-tuned from the same base model into specialists. Generation agents give initial answers. In later rounds each one sees a summary of the other agents' answers (a model-written summary or plain concatenation). Critic agents critique the updated set and select the best. This is a multi-round debate, and majority voting comes for free across agents.
- Training data: generators are fine-tuned (SFT) on prompt-response pairs whose outputs match the majority vote. Critics are fine-tuned on trajectories that mix initial-correct answers and answers corrected during debate, so they learn to contrast correct and incorrect solutions. The naive "poor man's" version uses different off-the-shelf models with different prompts.
- Results: plotted against fine-tuning iterations, negative log-likelihood (a performance proxy) keeps improving for two open models, and Llama 3 responds more. Embedding dissimilarity (higher means more diverse) stays high, while single-agent fine-tuning collapses or stops improving. This was tested on math over three open models and also helped on the adjacent GSM8K, so it generalizes beyond the training domain. The numbers are older and modest.

### Paper 2: DeepSeekMath-V2 and meta-verification [14:30–22:43]
- Setting: RL with outcome rewards (final answer matches ground truth) has saturated benchmarks such as AIME. A correct answer can still come from flawed reasoning, and theorem proving needs rigorous step-by-step derivation. LLMs trained on quantitative reasoning produce invalid proofs and, when used as judges, call incorrect proofs valid, so plain LLM-as-a-judge fails.
- Idea: humans identify issues in proofs without reference solutions, and these labels train an LLM verifier. A generator produces proofs, and the verifier lists issues and scores the proof 0, 0.5, or 1. The generator improves from the verifier and the verifier from generator outputs, which closes a loop.
- Meta-verifier: it reviews the verifier's analysis. Do the claimed issues actually exist (to stop fabricated errors)? Does the score follow from them? Experts annotate this evaluation quality. Once seeded, labeling can be automated so humans are not needed at scale. The generator is also given an incentive to maximize verified quality through careful reasoning.
- Training details and results: built on DeepSeek-V3-based models with a GRPO-style RL loop and evaluated on IMO and CNML problems. This is the open-source counterpart to the Gemini result shown by an earlier guest. The proof score climbs over eight iterations at pass@1, and best-of-32 reaches almost 42% on the IMO-ShortList 2024 proof score.
- Generalization recipe: have LLM verifiers find issues without references, add a meta-verification block to cut hallucinated issues, and reward the generator for deliberate reasoning. The limitation is that it still works best in domains where verification is relatively easy.

### Paper 3: Absolute Zero, models proposing their own tasks [23:09–31:40]
- Motivation: SFT needs human-curated traces and RL with verifiable rewards needs expert-written question-answer pairs (math experts, IMO experts, strong coders). As models surpass humans, finding such experts and tasks becomes the limit. The paper goes to the other extreme: one model both proposes tasks and solves them, with no external prompts.
- Setting: code, with three task types. Deduction: generate a program and an input, and the environment executes it to get the output. Abduction: also program plus input with the environment computing the output (a similar setup). Induction: sample an existing program, generate inputs, and produce a natural-language description of the function. The environment executes everything. The proposer is conditioned on earlier examples drawn from a buffer to encourage diversity.
- Proposer reward: each proposed task goes to the solver. If the success rate is 0, the reward is 0. Otherwise the reward is 1 minus the average success rate. This favors tasks that are neither trivial nor impossible, so the solver sometimes succeeds and sometimes fails. As the model improves, the proposer is pushed to harder tasks. The solver gets a plain accuracy reward, and both roles get a joint update.
- Validity checks: tasks are executed to catch errors, screened for safety, and rerun to confirm deterministic outputs. This stops the proposer from submitting garbage. Triplets (program, input, output) are stored in a task buffer with success and failure counts, which gives an evolving curriculum.
- Results: state-of-the-art on coding benchmarks with zero human-curated prompt data, beating models trained on tens of thousands of expert examples. Program complexity and diversity increase during training. Although training used only self-proposed code tasks, math benchmarks improved too. Larger models gained more. Chowdhery compares the proposer and solver to a mildly adversarial game where each helps the other improve.
- Azalia's comment: this resonates with SWiRL (step-wise RL on synthetic multi-hop retrieval data), where training on one task type transferred to other tool calling and math. Both show synthetic data generated by the model helps beyond the task it was generated for, and larger models absorb the flywheel better.

### Discussion: what generalizes, and what cannot be verified [31:40–40:00]
- Summary of the first half: true generalization needs diverse reasoning chains (how to get them is still open), better verification that does not depend on human experts, and data selection that breaks the human-curation barrier.
- Research question: if we push self-improvement only in verifiable domains with diverse synthetic tasks, how much does it improve non-verifiable ones? The experiment would be very compute-heavy.
- Hard-to-verify domains: scientific discovery, chip design (a simulation may run for days to give one reward), wet-lab chemistry. RL needs hundreds or thousands of steps with near-instant rewards, perhaps minutes up to an hour. Creative writing is subjective, so a modeled reward invites reward hacking if it is slightly off.
- Remedy for slow rewards: collect offline data on expensive simulations or experiments and train a reward model that predicts the outcome, then use it in the RL loop. Its quality depends on data coverage and it can be inaccurate.
- Chowdhery's kernel-optimization example (KernelBench from Stanford): compiler execution gives correctness and some metrics, but reading performance profiles of composed kernels is harder. A class project tackles this by decomposing the problem into sub-parts and giving the model reference solutions from a knowledge base. When capability is lacking, decompose the task to what models can do now.

### Intelligence per watt: why local inference matters [40:00–51:50]
- Azalia presents joint work with collaborators including John Hennessy. Today is a "mainframe era": large models run in the cloud, while demand for compute explodes (the transcript mentions Google Cloud serving growth of several hundred to over a thousand times, roughly 10x year-over-year for NVIDIA, and an estimated 250 GW of data centers needed). Google's tokens processed per month rose from 160 trillion (Feb of the previous year) to a far larger figure in October. The transcript's unit for that last number is garbled.
- Workload analysis from a large ChatGPT dataset: about 77% of requests are practical guidance, information seeking, or writing, which do not need frontier models. Queries get more complex over time, but most stay at the simple end.
- Hardware trend: local accelerator memory is up about 126x since 2012, and laptops reach around 100 GB, enough for very large quantized models.
- Metric: intelligence per watt (IPW) is average task accuracy divided by average power draw. Accuracy is the share of single-turn chat and reasoning queries a model answers correctly. "Local" means models with at most 20B active parameters.
- Study scope: more than 20 local models (Qwen, GPT-OSS, Gemma 3 and others), enterprise and local accelerators, 1 million queries from ChatGPT plus reasoning sets (Natural Reasoning, MMLU-Pro, SuperGPQA), and metrics for accuracy, energy, latency, and compute. The data is being open-sourced.
- Findings: local-model accuracy on these queries improved 3.1x since 2023, and they now handle 88.7% of queries. An Apple M4 Max delivers about 1.5x lower IPW than a B200, because chip designers focused on cloud-scale LLM workloads. IPW overall improved about 5.3x in two years, comprising 3.1x from models and 1.7x from hardware. The implication is that more traffic can run on laptops and phones.

### Open research directions [51:50–59:00]
- Foundations of test-time scaling and the synthetic-data flywheel. Why do correct answers appear when we sample repeatedly, and what are the best ways to distill successful trajectories back into the model? Today this is done through RL and offline fine-tuning.
- Continual learning. Humans keep improving as they work, but models mostly generate experience, then fine-tune later in an asynchronous batch. The goal is new practices that learn from successes and failures more naturally.
- Infrastructure for high-throughput, low-latency test-time scaling. Repeated sampling, iterative refinement, and tool calling differ from single-turn chat, so there is room for systems and inference optimization (Azalia's lab work such as Hydragen and Tokasaurus). Pre-training was touched on less in the course than post-training and test-time scaling.
- From IPW: hybrid serving engines that route smoothly between local and cloud by query complexity, model architectures and kernels for energy-efficient local inference, and energy-aware target metrics. Azalia expects energy to become the most valuable resource.

### Q&A: continual learning, memory, environments [59:00–1:05:25]
- Memory versus weights: continual learning may relate to long-term memory, but the deeper capability is learning a new skill, or learning how to learn (for example, learning from videos instead of many demonstrations). Updating a database is easier for knowledge. Teaching a model to reason over new domains, or transferring robot skills across embodiments, needs weight updates, since a side memory does not do it.
- In-context alternatives: with unlimited perfect context, continual learning could be solved by putting all experience in context, but reasoning over millions of tokens degrades. Cartridges (from the course) bring information into the KV cache without fine-tuning, which is another route to long-term memory.
- Absolute Zero and environments: the paper is not about agents self-creating environments. Environments matter as proxies for real-world tasks. Games are a finite space that is easy to simulate in code, while real-world tasks are harder to represent.

## Notable Quotes
- "The task selection problem on which these models run their self-improvement loop should not get bottlenecked on human data." [30:43]
- "Can you learn a new skill? Can you learn how to learn is an important capability that we basically don't have right now." [01:00:19]
- "The intelligence per watt is the average task accuracy divided by the average power draw to solve this task by the model." [46:29]
- "Anything that we teach now starts to be history by the next time the class rolls around." [01:06:13]

## Concepts Introduced
- [[Multi-Agent Fine-Tuning]] — Fine-tuning specialized generator and critic agents from one base model through debate, to keep self-improvement data diverse
- [[Reasoning Chain Diversity]] — Varied reasoning traces, which the self-improvement loop needs to avoid plateauing
- [[Rejection Sampling]] — Filter model-generated solutions by correctness and fine-tune only on the good ones
- [[Meta-Verification]] — A second check that reviews a verifier's claimed issues and scores, to cut hallucinated errors
- [[Self-Verification]] — A generator-verifier loop that checks proofs without reference solutions, as in DeepSeekMath-V2
- [[Process Reward Model]] — Step-level reward, noted as hard to build compared with outcome rewards
- [[Absolute Zero]] — One model proposes and solves its own code tasks via deduction, abduction, and induction
- [[Learnability Reward]] — Proposer reward of 1 minus average solver success rate, zero if the solver never succeeds
- [[Task Buffer Curriculum]] — Stored validated tasks with success statistics that give an evolving curriculum
- [[Synthetic Data Flywheel]] — Model-generated data feeding further training, with transfer across tasks
- [[Non-Verifiable Domains]] — Settings such as chip design, wet labs, and creative writing where rewards are slow or subjective
- [[Intelligence per Watt]] — Average task accuracy divided by average power draw
- [[Local Inference]] — Running models of at most 20B active parameters on edge hardware instead of the cloud
- [[Hybrid Local-Cloud Serving]] — Routing queries between edge and cloud models by complexity
- [[Continual Learning]] — Learning on the go from success and failure, rather than offline batch fine-tuning

## Connections to Other Lectures
- Lecture 02 (Test-Time Compute Scaling) and Lecture 06 (Train-Time Scaling and Scaling RL): the verifier-driven loop, rejection sampling, and STaR that this lecture tries to extend.
- Lecture 03 (Robust Verification): outcome versus process rewards and LLM-as-a-judge limits, which DeepSeekMath-V2's meta-verifier addresses.
- Lecture 07 (Open-Ended Evolution) and Lecture 08 (Deep Research Agents): open-endedness and self-proposed tasks.
- Lecture 14 (Memory): the memory-versus-weights question in the Q&A. Lecture 17 (Agentic Evaluations): benchmarks and long-horizon tasks.
- Lecture 19 (Danny Driess, robotics): the embodiment-transfer example for why weights must be updated.
- Other courses: cme295 (rejection sampling, test-time scaling, RL with verifiable rewards), cs329z, and llm-agents-f24 and llm-agents-sp25 (agentic workflows and self-improvement).

## Open Questions
- How far does self-improvement in verifiable domains transfer to non-verifiable ones such as creative writing or science?
- How can reasoning-chain diversity be produced and measured without training several models?
- Can meta-verification work outside theorem proving and code, where verification is harder?
- What is the best way to distill successful test-time-scaling trajectories back into the model?
- How can models learn continually without offline fine-tuning or heavy reliance on external memory?
- How should hybrid serving decide when a query needs the cloud, and how reliable is a learned reward model standing in for a slow simulation?
