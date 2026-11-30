---
type: Lecture Notes
title: "Test-Time Compute Scaling"
course: CS 329A Self-Improving AI Agents
university: Stanford
lecture_id: "02"
video: https://youtube.com/watch?v=-Ggc37xLj_Y
tags: [test-time-compute, repeated-sampling, scaling-laws, verification, reward-models, beam-search, archon, inference-time-architecture]
timestamp: 2025-09-26T00:00:00Z
---

# Test-Time Compute Scaling

**Course:** CS 329A Self-Improving AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=-Ggc37xLj_Y)

## TL;DR
The lecture asks how to make a fixed model better at inference time, with no parameter updates. It starts with Large Language Monkeys, which shows that repeated sampling follows a predictable power law in "coverage" (the fraction of problems solved by at least one sample). That is why a weaker open model can beat a frontier model when a verifier picks the winner. It then turns to the generation-verification gap, since majority voting and reward models capture only a fraction of that coverage. Next come the "Scaling LLM test-time compute optimally" paper (parallel versus sequential compute, outcome versus process reward models, PRM-guided beam search, difficulty-dependent allocation) and Archon. Archon treats inference scaling as an architecture-search problem over generators, critics, rankers, fusers and unit-test ops, optimized with Bayesian optimization.

## Key Takeaways
- **Inference compute is a third scaling axis.** Pretraining costs months of GPUs and fine-tuning uses orders of magnitude less data. Inference used to be a single back-and-forth. Now agents can run offline and keep generating tokens to improve answers, with no change to the weights.
- **Repeated sampling has a predictable scaling law.** Coverage grows with the number of samples k as an exponentiated power law with fitted coefficients a and b. It holds from 70M to 70B parameter models and across domains, so you can forecast how many samples a target coverage needs.
- **A long tail of hard problems is what produces the power law.** Per-problem pass@k is 1-(1-p)^k, which is exponential. The aggregate looks like a power law only if the distribution of per-problem pass@1 has a long tail of very hard problems, and the speaker says this holds empirically.
- **Verification is the bottleneck, not generation.** With a perfect verifier (unit tests, formal proofs, output equivalence for CUDA versus PyTorch) coverage translates into accuracy. Without one, majority voting plateaus after about 10-50 samples and reward models leave a large gap to coverage. This is the generation-verification gap.
- **Parallel and sequential test-time compute are complementary.** Parallel sampling picks among n answers. Sequential revision lets the model refine its own answer. Mixing both, guided by an ORM or PRM, generally does better. The best parallel-to-sequential ratio depends on question difficulty.
- **Test-time compute can substitute for pretraining only up to a point.** On easy and medium questions, extra inference tokens beat scaling pretraining for a fixed token budget. On the hardest questions, larger models still win.
- **Inference-time architectures can be searched, and depth helps.** Archon stacks layers of generate, critique, rank and fuse. A Bayesian optimizer finds architectures from open models that beat GPT-4o and Claude 3.5 Sonnet by an average of 14.1% pass@1.

## Detailed Notes

### Framing: Three Stages of LLM Development [00:00–01:08]
- Pretraining takes months and many GPUs on trillions of tokens. Fine-tuning historically uses orders of magnitude less data and compute. Inference is where the model is used.
- Goal of the lecture: methods that make the model better at inference time without changing parameters and without any fine-tuning.

### Large Language Monkeys: Repeated Sampling [01:08–04:41]
- Setup: sample the same problem many times (10, 100, up to 1,000+), then use a verifier to select the correct response. This builds on the infinite monkey theorem discussed in lecture 1.
- Claim: a weaker model such as Llama 70B, which is worse than GPT-4o at a single attempt, can beat larger proprietary models after repeated sampling with correct selection. This is shown across hard math, coding and QA.
- Interpretation: smaller models often already "know" the answers to hard problems. Sampling elicits them, but the model does not surface them on the first try.
- It works on agentic benchmarks too. On SWE-bench, coverage (fraction of problems solved by at least one sample) is plotted against 1 to 1,000 samples. DeepSeek (V3, as the speaker recalls) overtakes Claude 3.5 and o1-preview at 1,000 samples. With unit tests as the selector, this gives a fully automated way to turn an open model into a more capable system.

### A Scaling Law for Inference [04:41–11:20]
- Recall pretraining scaling laws (lecture 1): test loss falls predictably with data, compute and parameters.
- For inference, coverage C versus number of samples k follows an exponentiated power law with curve-fit coefficients a and b. Fitted curves track measured coverage closely for Llama-3 8B/70B, Gemma and Pythia models, from 70M to 70B parameters, even for the 70M model.
- **Why a power law?** For one problem with pass@1 = p, pass@k = 1-(1-p)^k. Across a dataset the aggregate follows a power law. The necessary and sufficient condition the authors derive is that per-problem pass@1 has a long tail of very hard problems (low p). The histogram of problems by pass@1 shows many easy problems solved at pass@1 and a long tail where pass@1 gets lower and lower.
- Implication: you can predict the samples (and so the compute) needed for a given coverage.

### Shifting Compute Budgets and the Need for Verification [11:20–15:30]
- Historically labs spent hundreds of millions to billions on pretraining, less on fine-tuning, and almost nothing per inference call. Now a large inference budget can be spent, and it can run offline while an agent works.
- Repeated sampling needs **automated verification**:
  - Math with formal proofs: proof tools check each step.
  - Coding with unit tests: writing a unit test is often much easier than writing the program.
  - **AI as a compiler** (a project from the speaker's lab): translate PyTorch to low-level CUDA with an LLM and check that outputs match the PyTorch source on arbitrary inputs. On **KernelBench**, coverage rises with samples, with a perfect verifier by construction.
  - Translation between programming languages (Python or C++ to Java) can likewise be checked by equivalence.

### The Generation-Verification Gap [15:30–19:20]
- Without a verifier, selection methods fall far short of coverage. Majority voting (pick the most frequent answer) plateaus after about 10-50 samples while coverage keeps climbing. The gap grows on harder datasets (MATH versus GSM8K).
- Reward-model-based selection (best-of-n by reward score, or combinations) also leaves a large gap. Reward models are LLM-based scorers of response quality (covered next lecture).
- Why majority voting fails: the hardest problems are solved only 1-3 times in 1,000-10,000 samples, so the correct answer is rare and never wins a vote. Even on GSM8K, some hard problems have low correct-answer frequency.
- All 10,000 samples per problem are public on Hugging Face. Shrinking this gap is suggested as a course project.

### Discussion: Directions from Repeated Sampling [19:20–26:45]
- Student takeaways: aggregating many answers helps greatly when a verifier exists, and verifier quality is critical. The speaker adds that unit tests without true code coverage are a failure mode, and manual checking on math found about 7-8% of answers wrong.
- Ideas raised: have the model revise solutions (covered next), use a knowledge graph before RAG, run self-study or search before parallel sampling, use verification that rejects wrong answers (simulation, tools, another model) in domains where finding correct answers is hard, and ensemble thousands of verifiers. Ensembling is costly, and Weaver (ensembling a few verifiers) is promised for Monday.

### Parallel vs. Sequential, ORMs, PRMs and Beam Search [26:45–35:00]
- Paper: "Scaling LLM test-time compute optimally can be more effective than scaling model parameters."
- **Parallel sampling** produces multiple answers per input. **Sequential revision** has the model improve its own answer from different angles until it is confident. Revisions here are induced by prompting, but reasoning models are now trained to do this internally.
- **Selection** can use unit tests, an **outcome reward model (ORM)** that scores the final answer, or a **process reward model (PRM)** that scores each step. A math solution with five steps gets five scores.
- Best-of-N: sample in parallel, take the highest ORM score.
- **PRM-guided beam search:** at each level take a budget of four samples, score them with the PRM, keep the top two, sample from those, and repeat. A threshold can be set for expansion. The PRM is fine-tuned from a language model and scores in about [0,1]. It works better in-domain but generalizes somewhat. Steps are meaningful chunks (a human-annotated step or a sentence), not tokens. Off-the-shelf PRMs exist, or you can train your own.
- Combining parallel samples with sequential revisions (for example two samples each revised, then a PRM or ORM picks the best) generally beats either alone.

### Compute-Optimal Allocation by Difficulty [35:00–42:30]
- Setup: MATH (about 12k train, 500 test), PaLM models. Difficulty is defined by per-problem pass@1 across many samples, giving five bins (5 hardest).
- The authors trained their own PRM and fine-tuned a model to revise. The speaker notes that any instruction-tuned model can revise if prompted.
- Curves compare majority voting, ORM, PRM and an optimized mixture. Open question: how to mix parallel and sequential to hit a target accuracy with minimum generation budget.
- By difficulty: for easy questions, a higher sequential-to-parallel ratio is best. For the hardest bins (4 and 5) the best ratio is unclear.
- **Test-time versus pretraining compute:** on easy and medium questions, extra inference tokens beat scaling pretraining at matched total compute. On the hardest questions, larger pretrained models still do better. The speaker says this matches observations in the lab: small open models become more useful with more test-time compute, but frontier models win on the hardest problems.
- A student asks how tokens are counted, since pretraining is paid once and inference is paid per query. The speaker agrees, and notes the plot uses a ratio of pretraining to inference compute. Test-time scaling stays attractive because few can afford to pretrain a large model.

### Discussion: Mixing and Allocating the "Knob" [42:30–45:45]
- Students suggest that mixing sequential and parallel is generally better and that PRM-based pruning of the tree reuses compute. One intuition for easy problems is that many paths lead to success, so sequential refinement suffices. Hard problems have few viable paths, so many parallel paths are needed.
- Framing: generated tokens are a knob for response quality, so the question is how to allocate it.

### Archon: Inference-Time Architecture Search [45:45–51:00]
- Archon (co-authored by the TA) treats inference scaling as an architecture design problem: maximize accuracy versus cost.
- Inputs: target benchmarks, an inference-call budget, a set of available LLMs, and a set of inference-time techniques. The optimizer is **ITAS** (Inference-Time Architecture Search). The output is an architecture mixing models and techniques.
- Operations: **generation** (n samples), **fusion** (give an LLM the question and k responses and have it synthesize one answer; a sequential update after parallel samples), **critic** (list strengths and weaknesses), **ranker** (prompted to rank responses), **verifier** (returns reasoning with a score), and **unit test generation** and **unit test evaluation** (the LLM judges a candidate against generated tests, without executing code). All are prompt-based, with no task-specific training.

### Archon Results and Search Procedure [51:00–1:03:07]
- Win-rate experiment with repeated samples (1 to 10), single model: random selection is worst, model ranking is better, oracle selection is better still, and fusion beats oracle selection alone. Selecting the top five and then fusing does better than fusing all.
- With ensembles of 1 to 10 different models (best model first, then next best), the same ordering holds.
- Unit-test example: for a bracket-balancing problem, generated tests include odd-length strings returning "no" and closing brackets matching the most recent unmatched opener.
- Found architectures are layered: generators (possibly from different models), then critic, ranker, several fusers, then more critique and fusion layers. Stacking more layers helps: an ensemble with three critique-and-fuse layers plus a final fuser beats the best single model used once, or eight times with one fusion layer, much like adding layers in pretraining.
- Search: a Bayesian optimizer with a constrained space. Layer 1 is always a generator, one technique per layer, a critic precedes a ranker or fuser, and a unit-test generator must be followed by an evaluator. Some good sequences (generate, critique, rank, fuse) were found offline to shrink the space, because every evaluation needs many inference calls. A held-out set is used with accuracy versus number of calls as the metric. The optimizer is more sample-efficient than greedy or random search.
- Archon outputs one final response, so it optimizes pass@1. With only open-source models it matched or exceeded the frontier closed models of the time. Both task-specific and general-purpose Archon variants beat frontier models, with the general version generalizing across tasks. Average pass@1 gain over GPT-4o and Claude 3.5 Sonnet was 14.1% across instruction following, reasoning, math and coding.

## Notable Quotes
- "...it seems like the models and smaller models already know the answers to these hard problems and we are just... by doing this repeated sampling we are kind of eliciting those and surfacing those answers." [02:55]
- "...the sufficient and necessary condition for it is that we have a long tail of hard problems." [09:19]
- "So the generation it turns out we can generate a lot of good responses but the verification is... this gap tells us how much we can actually capture those responses or those correct answers." [17:48]
- "...at the end of the day we want for each accuracy, we want the minimum generation budget to hit that accuracy." [36:41]
- "...just like in deep learning we are adding layers and pre-training and the model gets better. Seems like these careful kind of addition of these inference layers are helping the model become more and more accurate..." [59:20]

## Concepts Introduced
- [[Test-Time Compute]] — spending more inference compute to improve a fixed model without changing weights
- [[Repeated Sampling]] — sampling the same problem many times and selecting with a verifier
- [[Coverage]] — fraction of problems solved by at least one of k samples
- [[Pass@k]] — probability at least one of k samples is correct; 1-(1-p)^k per problem
- [[Coverage Scaling Law]] — exponentiated power law of coverage versus number of samples
- [[Long Tail of Hard Problems]] — the pass@1 distribution condition that yields the power law
- [[Verifier]] — automated checker (unit tests, proofs, output equivalence) that selects correct samples
- [[Generation-Verification Gap]] — difference between coverage and what selection methods actually capture
- [[Self-Consistency]] — majority voting over sampled answers
- [[Process Reward Model]] — scores each solution step, versus an outcome reward model scoring only the final answer
- [[Outcome Reward Model]] — scores a final answer; used for best-of-n selection
- [[Parallel vs Sequential Test-Time Scaling]] — independent samples versus iterative revisions, and how to mix them
- [[PRM-Guided Beam Search]] — keep top-scoring partial solutions per level and expand them
- [[Compute-Optimal Test-Time Scaling]] — allocating inference compute by problem difficulty
- [[Archon]] — framework composing LLM inference-time operations into optimized architectures
- [[Inference-Time Architecture Search]] — ITAS: Bayesian search over layered inference-time architectures
- [[LLM Fusion]] — an LLM synthesizes one answer from k candidate responses
- [[Unit Test Generation and Evaluation]] — LLM writes tests and judges candidates against them without execution

## Connections to Other Lectures
- **Lecture 01 (Course Overview):** pretraining scaling laws and the infinite monkey theorem are recalled here as the foundation.
- **Lecture 03 (Robust Verification):** direct follow-up on the generation-verification gap, reward models, PRMs, and Weaver ensembling of verifiers.
- **Lecture 04 (Learning from Feedback with Tools and Code):** unit tests, execution and tools as verifiers.
- **Lecture 05 (Planning and Multi-Step Reasoning):** search and self-study beyond repeated sampling, as promised in the discussion.
- **Lecture 06 (Train-Time Scaling and Scaling RL):** the other side of the pretraining-versus-inference trade-off; reasoning models trained to revise internally.
- **Other courses:** cme295 covers reasoning models and test-time scaling in LLMs; cs329z and cs294-agentic-f25 touch on verification and agent search.

## Open Questions
- How can the generation-verification gap be shrunk, given that majority voting and reward models plateau well below coverage?
- What is the optimal mix of sequential and parallel compute for the hardest problems, where the best ratio is unclear?
- How should verifiers work in domains without unit tests or formal proofs, such as ones where rejecting wrong answers is easy but confirming right ones is not?
- Can ensembles of many verifiers close the gap at acceptable compute cost?
- Will pretraining remain necessary for the hardest problems no matter how much test-time compute is spent?
- Can the architecture search be made cheaper than running many full inference evaluations?
