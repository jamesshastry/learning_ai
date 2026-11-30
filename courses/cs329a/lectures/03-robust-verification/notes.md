---
type: Lecture Notes
title: "Robust Verification"
course: CS 329A Self-Improving AI Agents
university: Stanford
lecture_id: "03"
video: https://youtube.com/watch?v=p7TdPUcPoik
tags: [verification, reward-models, process-supervision, test-time-scaling, weak-supervision, math-reasoning, ensembling, distillation]
timestamp: 2025-09-29T00:00:00Z
---

# Robust Verification

**Course:** CS 329A Self-Improving AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=p7TdPUcPoik)

## TL;DR
Lecture 2 showed that repeated sampling raises coverage but picking the right sample is the bottleneck (the generation-verification gap). This lecture walks through four papers that trace how verification research has progressed: OpenAI's outcome-level verifiers on GSM8K (2021), step-level process reward models with PRM800K (Let's Verify Step by Step), automatic step labels from Monte Carlo rollouts (Math-Shepherd), and Weaver, which ensembles many imperfect verifiers with weak supervision and distills the result into a tiny model.

## Key Takeaways
- **A trained verifier beats fine-tuning alone once data is large enough.** On GSM8K, best-of-100 reranked by a verifier overtakes plain SFT as verifier training data grows, and it leaves the generator general instead of specializing it to one task.
- **Verifiers need not scale past a point.** In the 2021 paper, accuracy peaks around 400 samples per problem and then falls as the verifier struggles to separate near-identical candidates; they shipped with 100.
- **Process beats outcome supervision.** Step-level rewards (product of per-step probabilities) cut false positives where a wrong derivation reaches the right answer, are more label-efficient, and generalize better under distribution shift. Newer systems combine PRM and ORM.
- **Step labels can be automated.** Math-Shepherd scores a step by the fraction of rollouts from it that reach the correct final answer, with no human annotation, and then uses the PRM both for reranking and as a PPO reward.
- **Many weak verifiers beat one.** Weaver filters, normalizes, and weights an ensemble of reward models and LLM judges using weak supervision from about 1% labeled data, lifting an 8B generator to roughly 70B-class accuracy.
- **Verification cost can be distilled away.** A roughly 400M-parameter student retains about 97% of the ensemble's accuracy with over 99% less test-time compute.
- **Open directions:** optimal generator/verifier size ratios, verifiers that incentivize self-correction or use tools, and verification beyond math (e.g. unit tests for code).

## Detailed Notes

### Motivation and the GSM8K Verifier Setup [00:00–07:07]
- Framing: LLMs often "know" the answer (high coverage under repeated sampling), but we need a way to select the correct one or guide generation. Four papers show how the approach to verification changed over the years.
- **Training Verifiers to Solve Math Word Problems** (OpenAI, 2021). Motivation: LLMs hallucinate and present wrong solutions confidently. It also introduced the **GSM8K** benchmark: about 8,500 grade-school math problems, diverse and high quality, requiring multi-step reasoning, with natural-language solutions. It is still useful for evaluating small models and as a template for project evals.
- Verifier training: for each question the generator samples 100 solutions; labels (correct/incorrect) come from matching the final answer against the human-written ground truth, which is created once offline.
- At test time: sample many answers, score each with the verifier, return the highest-scoring one.

### Verifier Architecture and Training Recipe [07:07–11:00]
- The verifier is a language model with a small scalar head that makes a binary prediction at every token. Question tokens are masked out of the loss.
- Two losses were used jointly: the binary correctness loss and the ordinary next-token language-modeling loss on the solution tokens; the paper reports that having both helped.
- Recipe: fine-tune the generator for 2 epochs on part of the data, sample 100 completions per question, label them, train the verifier for 1 epoch. The instructor notes the initial SFT step is debatable today since models already follow instructions and understand math.
- Ablation: sentence-level labels versus token-level labels (the latter noisy, since every token is pushed toward a correct final answer). The solution score is read at the final token. Visualizations show verifier scores per token turning green toward a correct end, or red where a mistake appears.

### Results and Scaling Behavior of the 2021 Verifier [11:00–21:15]
- Against an SFT-only baseline, for both 6B and 175B (GPT-3) generators, verification with 100 samples wins as the verifier training set grows. For small sets (under about 1,000 for 175B) verification does not help much.
- **Generator vs. verifier size:** a larger generator with a smaller verifier did better than the reverse. Plausible because generation is harder than verification, but the Pareto-optimal size ratio is posed as an open research question, especially with strong open reward models and the Hugging Face reward-model leaderboard available.
- **Samples per problem:** gains rise up to about 400 completions, then decline at 800, because the verifier's precision degrades when many candidates are close together. By contrast, majority voting (lecture 2) stalled at roughly 50 samples or fewer.
- Q&A highlights: with enough data, fine-tuning and verification probably converge, but a verifier keeps the base model general; test-time scaling of the verifier itself is coming later in the lecture.

### Let's Verify Step by Step: ORM vs. PRM [21:15–31:43]
- Motivation: an early wrong step derails the whole solution, so a final-answer reward is a coarse signal.
- **Outcome reward model (ORM):** one label per full solution. **Process reward model (PRM):** a label per step; the solution score is the product of per-step correctness probabilities. This is **process supervision**, which gives finer credit assignment.
- Key advantage: far fewer false positives, i.e. solutions with wrong reasoning but a lucky correct answer. It also yields interpretable, human-endorsed reasoning.
- **PRM800K:** about 800K human step-level labels (positive, negative, neutral). To make annotation efficient they preferentially showed annotators "convincing wrong" samples (final answer correct or plausible but a bad intermediate step), about 2.6x more data-efficient than random selection, and updated the PRM iteratively (active learning). Worked example: a fraction problem where steps 1-5 are correct and the last step wrongly gives x = 7 instead of 14.
- Both models start from fine-tuned GPT-4. ORM score is read at the final token; PRM uses the product over steps.
- Results: PRM > ORM > majority voting as N grows (majority voting plateaus near 100 samples). PRM finds correct solutions even on problems with under 5% correct samples. PRM is more label-efficient (100 labeled solutions per problem for an ORM is comparable to roughly 1 for a PRM), and tolerates more distribution shift than majority voting, which in turn generalized better than the ORM.

### Discussion: PRM Failure Modes [31:43–37:47]
- Newer systems typically combine PRM and ORM, and the PRM acceptance threshold becomes an extra hyperparameter.
- Label-cost comparison is subtle: an ORM needs K labels per problem and a PRM needs K times the number of steps, which is hard to control.
- Reward hacking concern (generator skips steps and jumps to "x = 14"): the generator is not trained against the PRM here, human annotators penalize skipped reasoning, and the PRM sees the question and prior steps. The risk becomes real if the generator is fine-tuned against the PRM, so chain-of-thought quality must be checked.
- Majority voting (self-consistency) simply takes the most frequent final answer with no reward model.

### Math-Shepherd: Step Labels Without Humans [37:47–47:48]
- Motivation: PRMs beat ORMs but human step labels are expensive. Two contributions: automatic annotation, and using the reward model inside generator optimization via RL.
- **Step quality = potential to reach a correct final answer.** From a given step, sample N continuations. **Hard estimate:** label 1 if any continuation is correct. **Soft estimate:** the fraction of continuations that are correct (e.g. N=3 gives hard 1, soft 2/3).
- Drawbacks raised by students: hard problems give no signal when no rollout succeeds, unusual but valid approaches get a low score with small N, and wrong steps inside a lucky correct trajectory are still labeled correct.
- Soft was slightly better as N grew, but around N=4 results were similar, and they used hard because it is easier to measure.
- Test time: sample M candidates, score with the PRM, pick the best. Training time: PPO on Mistral 7B against the PRM gives much higher accuracy than RL against an ORM; stacking verification on top of the RL-trained model helps further, then plateaus.
- Compared with self-consistency, an ORM, and the PRM800K verifier on GSM8K and the harder MATH500 (Llama 7B/34B and DeepSeek 67B generators), Math-Shepherd was best, with a larger gap on MATH. This is a self-improvement loop: model-generated labels train the PRM, which improves the generator and selection.

### Discussion: Self-Correction, Tools, and Compute Control [47:48–51:40]
- PRMs could favor self-correction through rubrics, calculators, or SymPy-style tool use in the scoring step, bringing agentic and test-time-scaling methods into verification.
- The ORM/PRM comparison is hard to equalize on compute; an ORM and PRM should be trained on the same data for a fair comparison. The RL-vs-verification experiment used 256 samples at test time.

### Weaver: Shrinking the Generation-Verification Gap with Weak Verifiers [51:40–01:00:07]
- Stanford paper (NeurIPS 2025). Instead of training one new verifier, it uses inference compute on an **ensemble of verifiers**. "Weak" means no verifier is perfect, not that they are chosen to be poor.
- Verifier types: ORMs, PRMs, and **LLM judges** (prompted, possibly with rubrics and tools).
- Ensembling the top-1 vs. top-5 vs. top-10 ranked verifiers helps but not monotonically; learning weights (naive weights or logistic regression) with labels gives a big boost.
- **Weaver = score, weight, select.** (1) Score outputs and normalize to a common scale, then filter out low-quality verifiers (an important step). (2) Use weak supervision, motivated by Snorkel (Alex Ratner et al.), to estimate each verifier's accuracy from a very small labeled set. (3) Combine and select.
- Setup: N queries, K solutions each, M verifiers, giving N x K x M scores. Goal: estimate P(sample j correct | all verifier labels). Key assumption: verifiers capture independent aspects of correctness; if all agreed there would be nothing to learn. Gains over a naive ensemble are largest on hard sets such as GPQA Diamond, MATH, and MMLU Pro.

### Weaver Results, Scaling Axes, and Distillation [01:00:07–01:08:11]
- Ways to scale verification compute: more samples (10 to 100 or 1,000), larger generators and verifiers, more verifiers in the pool.
- Baselines: Pass@k oracle selector (upper bound), supervised Weaver (many labels), unsupervised Weaver (1% of labels), naive ensemble with filtering. All beat majority voting and **multi-agent verification (MAV)**, which just prompts LLMs to score along rubric aspects and does little better than, or worse than, majority voting.
- Hard-task accuracy rises from slightly over 40% to over 70%, matching o3-mini. With a Llama 3.1 8B Instruct generator and verifiers of 8B and below, average accuracy is about 70%, comparable to majority voting at the 70B class; at 70B, Weaver reaches 86.2% average, comparable to o3-mini. These are end-to-end accuracies, not coverage.
- **Distillation:** running a whole pool per sample is expensive. Train Weaver once, then distill into a roughly 400M-parameter model that captures about 97% of the accuracy with over 99% less test-time compute. Checkpoints for both are open source. The distilled model is much more efficient, and the original Weaver is more FLOP-efficient than naive ensembles and majority voting at high accuracy.
- Recap: verification improves outcomes at both training and inference; PRMs look more effective than ORMs but should probably be combined; more verifier training data helps and can feed RL; Weaver applies test-time scaling by adding verifiers rather than sampling one verifier repeatedly.

### Closing Q&A [01:08:11–01:12:51]
- Beyond math: some benchmarks include coding; a later lecture covers CodeMonkeys, where the model generates unit tests that act as the verifier.
- Reasoning models still benefit from sampling, but repeated sampling is used inherently to generate positive trajectories for training. The hope is a model that is strong at pass@1, with a caveat that over-sharpened distributions lose creativity and diversity.
- Whether generator and verifier should share an architecture or family is an open question; the instructor suspects models prefer their own generations, and no study of same-family versus different-family is known.

## Notable Quotes
- "Verification seems to work better especially as the training set size for the verifier increases." [11:48]
- "The beauty of a verifier is that you are not fine tuning your base language model... that base model, the generator model, remains general." [20:52]
- "With process supervision... it's less likely that we get into that mode where the steps are wrong but the final answer is correct." [25:36]
- "No verifier is perfect... these are the best verifiers that are out there but we are using an ensemble of them to create a single much more capable verifier." [52:42]

## Concepts Introduced
- [[Verifier]] — a model that scores a candidate solution's probability of being correct, used to select among samples
- [[Generation-Verification Gap]] — the gap between a model's ability to produce a correct answer and to identify it among samples
- [[GSM8K]] — about 8,500 grade-school multi-step math word problems from the OpenAI verifier paper
- [[Outcome Reward Model]] — a reward model scoring the whole solution by final-answer correctness
- [[Process Reward Model]] — a reward model scoring each reasoning step, aggregated as a product of step probabilities
- [[Process Supervision]] — step-level labeling for finer credit assignment and fewer lucky-answer false positives
- [[PRM800K]] — open dataset of about 800K human step-level labels, collected with active learning
- [[Math-Shepherd]] — automatically labels steps via rollouts and uses the PRM for reranking and PPO reward
- [[Monte Carlo Step Annotation]] — hard and soft estimates of a step's chance of reaching a correct answer
- [[Self-Consistency]] — majority voting over final answers, the no-reward-model baseline
- [[Weaver]] — weak-supervision ensemble of verifiers with score, filter, weight, select steps
- [[Weak Supervision]] — estimating the accuracy of noisy signals from little labeled data, as in Snorkel
- [[LLM-as-Judge]] — prompting an LLM, possibly with rubrics or tools, to grade an answer
- [[Distilled Verifier]] — a roughly 400M-parameter student reproducing a verifier ensemble at a fraction of the cost
- [[Pass@k]] — used here as the oracle-selector upper bound for verification

## Connections to Other Lectures
- **Lecture 02 (Test-Time Compute Scaling):** introduced repeated sampling, coverage, majority voting, and the generation-verification gap that this lecture tries to close.
- **Lecture 04 (Learning from Feedback with Tools and Code):** unit tests and tools as verifiers (CodeMonkeys is previewed).
- **Lecture 05 (Planning and Multi-Step Reasoning):** step-level scoring links to search over reasoning steps.
- **Lecture 06 (Train-Time Scaling and Scaling RL):** PRMs and verifiers as RL reward signals, as in Math-Shepherd's PPO.
- **Lecture 08 (Self-Improvement and Deep Research Agents):** model-generated labels as a self-improvement loop.
- Other courses: cme295 and cs336 cover reward models and RLHF; llm-agents-f24 and cs294-agentic-f25 cover verification in agent settings.

## Open Questions
- What is the Pareto-optimal ratio of generator to verifier size now that generators are much stronger?
- How can PRMs reward self-correction rather than only step-by-step correctness?
- Can step labels be made reliable on hard problems where no rollout succeeds?
- How should ORM and PRM signals be combined, and how should the PRM threshold be set?
- Does it matter whether the generator and verifier share a model family?
- How well do these methods transfer from math to coding and open-ended tasks?
