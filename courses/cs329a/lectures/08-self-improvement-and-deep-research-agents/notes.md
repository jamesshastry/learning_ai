---
type: Lecture Notes
title: "Self-Improvement and Deep Research Agents"
course: CS 329A Self-Improving AI Agents
university: Stanford
lecture_id: "08"
video: https://youtube.com/watch?v=Uni9dqyuuDM
tags: [search, code-generation, alphacode, repeated-sampling, reward-model, deep-research, search-o1, agentic-rag]
timestamp: 2025-10-17T00:00:00Z
---

# Self-Improvement and Deep Research Agents

**Course:** CS 329A Self-Improving AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=Uni9dqyuuDM)

## TL;DR
The lecture is about improving models by **search**: the solution is usually somewhere in the model's output space, and the job is to curate it out. It covers two kinds of search. The first is massive sampling plus filtering, clustering, and learned scoring for competitive programming (AlphaCode, then AlphaCode 2). The second is agentic search for deep research (Search-o1), where a reasoning model issues queries mid-chain and condenses the retrieved documents before continuing. The common lesson is that generating candidates is the easy part. Selecting among them, and keeping the context clean, is where the gains and the bottlenecks are.

## Key Takeaways
- **Search over the output space:** test-time compute assumes a correct solution exists among the samples. Systems differ in how they generate diverse candidates and how they pick one to submit.
- **Selection is a bottleneck:** AlphaCode's 10@k (10 submissions) topped out near 30% solve rate, while pass@k with unlimited attempts exceeded 40%. Filtering and clustering recover only part of the gap.
- **Better system beats more samples:** AlphaCode 2 matched AlphaCode's 1M-sample solve rate with about 100 samples. At 1M samples it reached 43% against AlphaCode's 25%. The gains came from a stronger base model (Gemini Pro), several fine-tuned variants for diversity, and a learned scoring model.
- **Learned scorer over heuristic clustering:** AlphaCode used a heuristic (behavioral clustering on generated test inputs). AlphaCode 2 added a reward model that scores correctness in [0, 1] and picks the best sample per cluster.
- **RAG is not enough for multi-step reasoning:** a single retrieval up front cannot serve a chain whose later steps need different facts. Search-o1 lets the model query on demand, wherever its reasoning shows a knowledge gap.
- **Reason over documents before inserting them:** dumping 10 to 20 raw documents into a reasoning chain hurts. Search-o1's Reason-in-Documents module extracts only the relevant content, so accuracy rises as more documents are retrieved.
- **Models are overconfident:** token log-probabilities are poor calibrators of correctness. Uncertainty words in the chain ("perhaps", "alternatively", "wait") are a more usable signal of knowledge gaps.

## Detailed Notes

### Framing: Two Kinds of Search [00:00–01:11]
- Two patterns: (1) code models that sample heavily and then search over the samples, and (2) deep-research-style agentic search, which is homework 3. Homework 2 (HumanEval) is the simpler version of the first pattern.
- Core view: solutions lie in the model's search space, and the question is how to curate the answer out of it.

### AlphaCode: Problem and Pipeline [01:11–09:17]
- **Task.** Competitive programming: a problem description plus example inputs and outputs that act as a contract. This is harder than autocomplete or HumanEval-style function completion. Descriptions and solutions are longer, and the model must first work out the right approach from the description.
- **Headline.** About four years before the lecture, AlphaCode ranked in the top 54% of contest participants across 10 contests. This was the first demonstration that AI could solve such problems end to end.
- **Stages (all pre-LLM, custom models):**
  1. Pretrain on about 700 GB of GitHub code with a next-token (masked LM on the encoder) objective. Fine-tune on CodeContests (competitive programming problems and solutions).
  2. Fine-tuning uses a regularized loss called GOLD that weights tokens by likelihood, which raises precision on meaningful patterns. The lecture also mentions value conditioning and prediction. The first model is encoder-decoder, and AlphaCode 2 moves to decoder-only.
  3. **Large-scale sampling:** 1 million diverse programs per problem, half Python and half C++. Problem tags and ratings in the prompt are randomized and the temperature is high.
  4. **Filter** to programs that pass the example tests in the problem statement.
  5. **Cluster** the survivors into semantically equivalent groups. A separate model trained to predict test inputs from a problem description generates new inputs, and programs that behave identically on them are grouped even if their syntax differs.
  6. **Submit** a small number of candidates to Codeforces, since 1M cannot be submitted. Holdout evaluation uses CodeContests.

### AlphaCode: Results and Scaling [09:17–22:36]
- Live evaluation: 10 contests with about 5,000 participants each. With 10 submissions per problem the average rank was 54.3%, competitive with about 28% of recent competitors.
- Variance across contest IDs has two hypotheses from the Q&A: problems differ in how in-distribution they are, and the selection stage can be the bottleneck, since near-correct programs get chosen over correct ones.
- **Metrics.** pass@k counts a problem as solved if any of k samples is correct (coverage, measuring the generator). 10@k allows only 10 submissions out of k samples, so it also measures the filtering and selection process.
- **Findings.** Larger models do better (9B, 41B, and 41B with clustering, on validation and test) and 10@1K rises to 10@1M. Clustering helps consistently because it spends the 10 submissions on diverse candidates. Solve rate grows log-linearly with sampling budget even after selection, and the larger model has a steeper slope. The log-linear form was covered earlier in the course (large language monkeys line of work).
- **Selection gap.** With unlimited attempts the solve rate exceeds 40%. With 10 submissions it is about 30%.
- Q&A: scaling samples keeps helping only if diversity keeps growing. Ten times more samples with no added diversity would not help. A weak base model also hits a capability ceiling.
- **Takeaways and limits.** Sampling plus filtering and clustering gives high coverage. Search of the training data showed the model was generalizing and not copying. Weaknesses: the training loss is a poor proxy for solve rate (many programs solve the problem), the model did poorly on dynamic programming and constructive algorithms, 1M samples is impractical, and single-shot generation fails on hard problems that need multiple steps.

### AlphaCode 2: What Changed [24:41–31:27]
- **Base model.** Skip pretraining and fine-tune Gemini Pro (fine-tuned, not just prompted).
- **Diversity.** A family of fine-tuned models, produced by splitting CodeContests v2 by tags and difficulty and varying hyperparameters. Sampling is split across them, C++ only, with randomized temperature and metadata.
- **Scoring model.** A second Gemini Pro fine-tune, trained on a smaller, manually curated, higher-quality dataset, estimates correctness between 0 and 1. It is a learned reward model replacing a purely heuristic selection step. The dataset differs from CodeContests v2 to avoid contamination while still matching the problem distribution.
- **Pipeline.** Execute samples on test inputs, drop non-compiling or wrong ones (about 95% of samples), leaving about 50K. Cluster and keep the top 10 largest clusters, then score each sample and submit the best per cluster.
- **Results.** 100 samples matched AlphaCode at 1M samples. At 1M samples the solve rate was 43% vs 25%, nearly 2x. Overall it scored around the 85th percentile of human contestants, and with its top two solutions it outperformed 99.5% in the quoted comparison (AlphaCode: 46%).
- **Lesson.** Gains came from a better base model, diverse generators, and a learned scorer, not from scaling sample counts. Remaining issues: cost, specificity to code, and wasted compute on samples that fail to compile.
- Q&A on the 95% waste: refinement from feedback would cut sample counts but raises latency and needs a source of feedback. RL (lecture 6) could raise the base solve rate. Everyday thinking models use dozens of samples, and heavy research products use hundreds or thousands. The system is multi-agent-like, with a family of generators and a family of scorers.

### Discussion: Task Complexity and Embedding Reasoning [39:44–46:30]
- **By difficulty:** easy problems should need fewer samples because coverage arrives quickly, so a difficulty classifier can set the budget. Hard problems need more diversity of approach and likely multi-step refinement.
- **Putting reasoning into the model:** add algorithm hints or chain-of-thought to training data, or use STaR-style rationalization (generate a solution and then a reasoning that reaches it). Decompose hard problems into sub-problems with hints.
- **Open problem:** if step one is right but step two fails, you need backtracking, hence tree search over steps. Out-of-distribution patterns may need a human in the loop (the AI-scientist style of lecture 7).

### Deep Research: Why Retrieval Alone Fails [46:32–50:40]
- Search-o1 builds deep research agents on large reasoning models. Reasoning models have knowledge cutoffs, so fresh facts must be looked up.
- When they lack knowledge, their long chains fill with uncertainty words (on GPQA: "perhaps", "alternatively", "wait"). Unfixed gaps propagate through the whole chain.
- **Plain RAG** retrieves once at the start. A weather question needs one search, but a complex multi-part problem needs different information at different reasoning steps. RAG beats direct reasoning, but multi-step reasoning still suffers.

### Agentic RAG and Search-o1 [50:40–59:18]
- **Worked example:** a chemistry question asking for the carbon count of "product three" after a chain of reactions. Vanilla reasoning guesses an unfamiliar structure and errors cascade. Naive retrieval of about 10 documents buries the model, which answered 14 carbons where 10 was correct. Search-o1 searches for the formula, refines it into a structure, and integrates it cleanly.
- **Agentic RAG:** the model emits special tokens around a search query when it detects uncertainty. The retrieval tool runs, and the returned documents are inserted straight into the reasoning chain, possibly several times in one session.
- **Reason-in-Documents:** an extra step inside the retrieval tool. The model analyzes each retrieved document against the current query and its prior reasoning, extracts the relevant chunk, and appends only that. The analogy is taking notes on references instead of collecting them all. It assumes a state or memory buffer for the query and previous reasoning.
- Q&A: how does the model know what to search for? In real applications, identify key entities the LLM's weights should not be trusted for. A prompt-only variant (summarize, then continue) is encouraged for homework 3, and it depends on how well the model reasons over long context (cf. the recent Agentic Context Engineering paper).

### Search-o1 Results [59:18–01:08:20]
- On GPQA (physics, chemistry, biology) with pass@1, direct reasoning and RAG do not improve as the document count grows, while Search-o1 does, because it condenses each document. This is described as parallel refinement (fetching more) versus iterative refinement.
- Compared against human experts on the diagonal (physicists on physics and so on), Search-o1 is competitive or better in physics, competitive in biology, and behind in chemistry. It is competitive with experts, not outperforming them. Chemistry hypotheses from the Q&A: tokenization of formulas, or weak training data.
- On multi-hop QA (HotpotQA, 2Wiki, MuSiQue, Bamboogle), RAG and Agentic RAG saturate, and Search-o1 gets the bold best numbers in many columns.
- Uncertainty words per chain fall substantially, and the model can re-search when uncertainty persists after retrieval.
- **Search-R1** (not covered) differs in that it teaches the search behavior with an RL loop, while Search-o1 is prompting-based.

### Calibration Q&A [01:08:58–01:12:15]
- Aggregated token log-probabilities (average or geometric mean, not the raw sum) show overconfidence: a model that is 50% correct may express about 80% confidence. Models resist correction.
- Efforts exist to estimate confidence in a second pass or train for calibration with RL or RLHF. Which lab does what is unknown. Knowing what a model knows is an active research area and a good project topic.

## Notable Quotes
- "We kind of know that the solutions lie in the search space of the models, but how do you curate the answer out of the search space of what the model outputs." [00:56]
- "You are bottlenecked by how you filter and cluster in some ways when you have to choose which set of solutions will pass the test." [19:10]
- "As humans, you don't want to just go and curate all the possible references, you also want to take notes on those references." [56:50]
- "The models tend to be overconfident... if it's 50% correct, it will still be 80% very confident." [01:10:26]

## Concepts Introduced
- [[AlphaCode]] — DeepMind's competitive-programming system built on massive sampling, filtering, and clustering
- [[AlphaCode 2]] — Gemini Pro based successor with a model family and a learned scoring model
- [[Large-Scale Sampling]] — generating up to a million diverse candidates per problem to maximize coverage
- [[Pass@k]] — fraction of problems solved when any of k samples is correct
- [[n@k Metric]] — solve rate when only n of k samples may be submitted, which measures selection
- [[Solution Clustering]] — grouping programs by behavior on generated test inputs to choose diverse candidates
- [[Reward Model]] — AlphaCode 2's scoring model estimating correctness in [0, 1]
- [[Test-Time Compute]] — spending more inference-time samples or search to raise accuracy
- [[Large Reasoning Models]] — long-chain reasoning models used as the base for deep research agents
- [[Knowledge Gap Uncertainty Markers]] — words like "perhaps" and "wait" that flag missing knowledge in a chain
- [[Agentic RAG]] — model-triggered retrieval inserted mid-reasoning through special tokens
- [[Search-o1]] — agentic search framework for reasoning models, with Reason-in-Documents
- [[Reason-in-Documents]] — extracting relevant content from retrieved documents before appending to the chain
- [[Deep Research Agent]] — agent that iteratively searches and synthesizes information for complex queries
- [[Confidence Calibration and Abstention]] — model confidence vs correctness; overconfidence in token probabilities

## Connections to Other Lectures
- **Lecture 2 (Test-Time Compute Scaling):** pass@k, coverage, and log-linear scaling with samples are the foundation for the AlphaCode results.
- **Lecture 3 (Robust Verification):** AlphaCode 2's scoring model is a learned verifier, and the selection gap echoes verification limits.
- **Lecture 4 (Learning from Feedback with Tools and Code):** execution feedback filters samples, and feedback-based refinement is the proposed alternative to more samples.
- **Lecture 5 (Planning and Multi-Step Reasoning):** tree search with backtracking is the suggested fix for multi-step failures.
- **Lecture 6 (Train-Time Scaling and Scaling RL):** RL could raise the base solve rate and cut sampling, and Search-R1 trains search behavior with RL.
- **Lecture 7 (Open-Ended Evolution):** human-in-the-loop for out-of-distribution patterns.
- **Other courses:** cme295 lecture 6 (AI Agents) covers RAG, retrieval and reranking, and tool calling, which agentic RAG builds on. Compare cs294-agentic-f25 and llm-agents-sp25 for agent and code-generation material.

## Open Questions
- If the log-linear trend holds, could scaling samples 10x or more solve important single problems, and does diversity keep increasing with samples?
- How do we collect useful feedback to refine candidates in place of sampling a million?
- How can sampling budgets adapt to task difficulty, and how should multi-step problems be backtracked when an early step is right but a later one fails?
- How does a model know which keywords it does not know, so that it searches for the right things?
- Does a prompt-only summarize-then-continue variant match Reason-in-Documents, given long-context limits?
- Are retrieval precision and recall the real bottleneck for Search-o1, and why does it trail experts in chemistry?
- How can model confidence be calibrated well enough to trigger search or abstention?
