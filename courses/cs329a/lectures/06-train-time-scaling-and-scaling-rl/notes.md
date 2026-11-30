---
type: Lecture Notes
title: "Train-Time Scaling and Scaling RL"
course: CS 329A Self-Improving AI Agents
university: Stanford
lecture_id: "06"
video: https://youtube.com/watch?v=yVnmHSAy3ck
tags: [train-time-scaling, reinforcement-learning, star, grpo, dapo, deepseek-math, verifiable-rewards, reasoning, self-improvement]
timestamp: 2025-10-10T00:00:00Z
---

# Train-Time Scaling and Scaling RL

**Course:** CS 329A Self-Improving AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=yVnmHSAy3ck)

## TL;DR
Earlier lectures covered test-time scaling, tool/code feedback, and verification. This lecture closes the loop: sample from the model, filter the outputs with a verifier, and train on the survivors. The instructor walks through three papers that show how far this goes. STaR bootstraps reasoning from a handful of rationales and adds "rationalization" (give the answer as a hint) for problems the model fails. DeepSeekMath primes a code model with curated math web data and introduces GRPO, which drops the critic by using a group-normalized reward as the advantage. DAPO lists the engineering fixes (asymmetric clipping, dynamic sampling, token-level loss, soft overlong punishment) that took Qwen2.5-32B from about 30 to 50 on AIME. The recurring caveats are that these methods need verifiable signal and a capable base model, and that they mostly make models more consistent (majority@k) instead of raising pass@k.

## Key Takeaways
- **Train-time compute can substitute for parameters.** GPT-3.5 (175B) scores about 5% on AIME, while a 7B DeepSeekMath model reaches 51.7% on the MATH benchmark (60% with extra tricks) and a 32B Qwen model reaches 50% on AIME with DAPO. The mechanism is letting the model learn from its own filtered outputs.
- **The core loop is sample, verify, filter, fine-tune, repeat.** The instructor says that if you remember only this loop you have the basics of train-time scaling. It is test-time scaling's output filtering fed back into the weights. It works best where outputs are verifiable (math, code), which is why win-rate gains over GPT-4o exceed 50% on programming and data analysis but are small on personal writing and editing.
- **STaR's rationalization recovers signal from failures.** When the model gets a problem wrong, hint it with the correct answer, have it write a rationale, and train on (problem, rationale, answer) without the hint. This extends training to harder problems, but it assumes the base model can already reason when helped and adds no filter on the rationales.
- **GRPO makes RL cheaper by replacing the critic with a group baseline.** Sample many answers per question, then use (reward minus group mean) divided by group standard deviation as the advantage. This removes the critic from PPO's memory footprint and fits reward models that are trained on comparisons anyway.
- **RL needs reward variance.** If every sample in a group is correct or every one is wrong, the normalized advantage is zero and there is no gradient. DAPO's dynamic sampling oversamples and drops such groups. Too-easy and too-hard problems both give nothing to learn from.
- **Scaling RL is mostly implementation detail.** Naive GRPO on Qwen2.5-32B gets about 30 on AIME and suffers entropy collapse and exploding response length. DAPO's ablation adds roughly 36 (overlong filtering), 38 (asymmetric clipping), 41 (soft overlong punishment), 42 (token-level loss), and 50 (dynamic sampling). The loss alone is not a sufficient health signal, so monitor entropy, response length, and the fraction of samples with accuracy 1.
- **These methods sharpen rather than expand capability.** Majority@k improves but pass@k does not, so the model becomes more consistent, not fundamentally smarter. Why, and whether backtracking and self-correction are emergent or already latent, are open questions.

## Detailed Notes

### Motivation: smaller models, higher accuracy [00:00–05:43]
- Three papers: STaR (rationales), DeepSeekMath (GRPO and math priming), DAPO (stabilizing long-chain RL). The grounding benchmark is AIME 2024/2025, used in homework one. MATH is already saturated and contaminated.
- Headline numbers: GPT-3.5 (believed 175B) about 5% on AIME; DeepSeekMath 7B 51.7% (about 60% with additional tricks); DAPO on Qwen-32B about 50%. This contrasts with the lecture-1 story that capability tracks parameter count.
- Three takeaways: (1) learning from your own outputs after clever filtering improves models, hence "self-improving"; (2) compute spent training on self-generated outputs can substitute for parameters, in parallel with earlier work trading data for model size; (3) RL, unlike supervised learning, is very sensitive to implementation details at scale.
- Framing of paradigms: pre-training on the internet; fine-tuning (RLHF/RLAIF on human preference data) for chatbots; test-time scaling (majority voting, inference-time sampling, combining outputs). Train-time scaling takes the filtered test-time outputs and trains on them.

### Why verifiable domains benefit [05:43–15:50]
- OpenAI o1's AIME plot shows pass@1 rising log-linearly with both train-time compute and test-time compute. Both together give a circular generate-and-retrain loop.
- It works because math is verifiable (see the robust-verification lecture), so correct outputs can be selected for training. Reasoning models spend tokens on problem analysis, task decomposition, self-evaluation, backtracking and parallel exploration. Examples shown from early o1 outputs: a bash transpose script (analysis, then decomposition) and a pH calculation where the model switches to the correct formula mid-stream (self-correction).
- Win rate over GPT-4o exceeds 50% in programming, data analysis and math calculation, but is much lower for personal writing and text editing.
- Test-time compute is cheap if you have a good verifier: repeated sampling will eventually hit a correct answer (AlphaCode is deferred to the following lecture). Train-time scaling raises pass@1 so correct output is more likely, but still needs a verification loop and enough successes in the loop.
- Regression on easy problems is not expected unless chains degrade into repetitive "overthinking".

### STaR: Self-Taught Reasoner [15:50–37:30]
- Why rationales are hard to get: little internet data has step-by-step reasoning, manual annotation is expensive, automated generation from solution patterns only works in narrow domains, and few-shot prompting underperforms fine-tuning on larger datasets without rationales.
- Algorithm: start with a small prompt set of (question, rationale, answer). Few-shot prompt the model on a larger training set, keep only rationales whose answers are correct, fine-tune, and repeat. For failures, add a hint (the correct answer) and ask for a rationale; keep those too, but train without the hint shown. Fine-tuning restarts from the base model each outer iteration, and the inner-loop steps grow with each iteration (slow start, constant learning rate, small warm-up).
- The setup assumes a benchmark with ground-truth answers but no rationales, a base model strong enough to bootstrap from few-shot examples, and that hinted rationalization yields valid reasoning. Rationalized chains are not filtered, so wrong reasoning that reaches the right answer can leak in. Follow-ups apply process reward models.
- Experiments use GPT-J (6B) on GSM8K (about 9K grade-school math problems), CommonsenseQA (multiple choice) and synthetic multi-digit addition.
- Results: on CommonsenseQA, STaR with rationalization reaches 72.5% using about 86% of the data, comparable to far larger direct fine-tuning; humans judged the rationales reasonable. On GSM8K, rationalization gave little over direct fine-tuning on chain-of-thought-style data, since the problems were already within the model's range. It plateaus after several iterations and is "not really true RL".
- Variants: V-STaR adds a verifier trained alongside the generator; Quiet-STaR moves reasoning into latent space instead of English.
- Audience discussion: STaR is bounded by the base model's reasoning ability, rationalization difficulty varies by answer, and distilling from a frontier model is a valid alternative that this lecture does not cover.

### DeepSeekMath: priming the base model [41:00–43:50]
- On MATH, accuracy had tracked model size until DeepSeekMath 7B jumped ahead by getting RL right.
- Minerva (on PaLM) trained on arXiv; DeepSeekMath found arXiv papers add little. They started from DeepSeek-Coder, a code-pretrained model, and mined Common Crawl for math pages (the OpenWebMath-style approach), getting wider math coverage and many more tokens.
- Code-then-math helped (better reasoning and tool use); arXiv training did not. Curation mattered. This is the "improve the base model in the domain before RL" step.

### GRPO: critic-free RL [43:50–52:56]
- PPO keeps an old policy, a new policy, a critic and a reward model, which becomes a memory problem at scale. GRPO removes the critic (the instructor counts three model copies left).
- For each question, sample a group of answers, score each with a reward model, and normalize: advantage = (reward - mean) / std. This is a comparative signal, which suits reward models trained on comparisons, and it saves memory.
- On math, 46.8 to 51.7, reportedly the first open 7B model above 50% without a critic.
- Unified view: methods differ in data source and gradient coefficient. STaR and online rejection fine-tuning give reward 1 or 0 for correctness; GRPO gets a graded reward and a group-baseline advantage.
- Discussion: with all-correct or all-wrong groups the normalization gives nothing to learn from; a KL term keeps the policy near the reference to limit regression; LoRA-style updates may avoid touching all weights. The paper's finding: majority@k improved while pass@k did not, so the model became more consistent, not fundamentally smarter.

### DAPO: scaling RL on a 32B model [53:06–1:00:30]
- Naive GRPO on Qwen2.5-32B gets about 30 on AIME, with entropy collapse, overconfidence, instability and exploding response length. DeepSeek-R1 reported 47. DAPO documents the missing tricks.
- **Asymmetric clipping (Clip-Higher):** symmetric PPO clipping stifles low-probability tokens and collapses exploration. A higher upper clip allows bigger increases, giving better accuracy and a stable entropy (entropy as a proxy for exploration).
- **Dynamic sampling:** oversample beyond the group size (the example uses 64), filter out groups that are all correct or all wrong, and keep groups with signal so the effective batch size stays useful.
- **Token-level loss:** sample-level loss weights a long garbage answer the same as a short good one; token-level loss gives a better handle on entropy and mean response length.
- **Overlong filtering and soft overlong punishment:** truncated chains add noise; a gradual length penalty stabilizes training. The alternative is growing context length during RL.
- Ablation on AIME (Qwen-32B): GRPO 30, overlong filtering 36, asymmetric clipping 38, soft overlong punishment 41, token-level loss 42, dynamic sampling 50, beating DeepSeek-R1-distilled Qwen-32B.
- Diagnostics: watch response length, entropy (not too low, not too high), and the share of samples with accuracy 1. If improvement stalls, the reward model may be saturated.

### Comparing the methods and open problems [1:00:30–1:12:31]
- SFT versus RL: with a strong reward signal RL can hill-climb from fewer examples but takes much work; SFT on plentiful high-quality data is faster but does not boost reasoning traces in the same way.
- When to use which: STaR with about a hundred reasoning examples and no RL infrastructure; GRPO with a good base model, primed with instruction data, and limited GPUs; DAPO-style controls when chains are long (harder problems, AIME/IMO-level).
- All three improve majority@k, answer formatting and multi-step coherence. None yet clearly improves pass@k or out-of-domain generalization.
- Reward models can be hacked when the model is strong and give no signal when weak. Verifiable domains (math, code with execution feedback as in RLEF, unit tests) make it easy; open questions are how many domains have good signal and whether ensembles of verifiers (as in Weaver) can fill gaps.
- Open problems: why pass@k does not rise; whether backtracking and self-correction are real emergent behaviors or statistically amplified existing ones; learning from failures (usually filtered out); better data, noise-robust RL, and combining STaR-style rationalization with DAPO techniques.
- Q&A: the instructor says RL's share of compute went from roughly 1% to maybe 5% of pre-training, and Grok 4 claimed about 50% RL without a matching jump, which she attributes to reward bottlenecks (not published for other labs). A final comment framed RL gains as better exploration of what the model already knows.

## Notable Quotes
- "If you take nothing away from this entire lecture, but you just remember this loop, then you kind of have learned the basics of what train time scaling does." [05:34]
- "The model actually became more consistent, not fundamentally smarter, was what they showed." [52:56]
- "Your advantage should not be 0... you essentially want to keep only those groups that have some signal." [56:14]
- "The loss function by itself was not a reasonable enough proxy when you're learning in RL. You have to look at the response length, you have to look at the entropy." [1:00:29]
- "Learning from negative examples has not been nailed. Learning from positive examples has been, like if you have any non-zero reward, then you have an ability to close the RL loop." [23:42]

## Concepts Introduced
- [[Train-Time Scaling]] — improving a model by training on its own filtered outputs, trading compute for parameters
- [[Self-Taught Reasoner]] — STaR: bootstrap reasoning by fine-tuning on self-generated rationales that reach correct answers
- [[Rationalization]] — hinting the model with the correct answer so it can write a rationale for a failed problem
- [[Group Relative Policy Optimization]] — critic-free RL using group-normalized rewards as the advantage
- [[DAPO]] — open RL recipe that stabilizes long-chain-of-thought training on a 32B model
- [[Clip-Higher]] — asymmetric PPO clipping that allows bigger probability increases and preserves entropy
- [[Dynamic Sampling]] — oversample and drop groups with all-correct or all-wrong rewards to keep gradient signal
- [[Token-Level Loss]] — averaging policy-gradient loss over tokens so long answers do not get sample-level weight
- [[Soft Overlong Punishment]] — graded length penalty for truncated reasoning chains
- [[Entropy Collapse]] — policy entropy falling too fast, killing exploration
- [[Math-Specialized Pretraining from Code Models]] — DeepSeekMath's recipe of curated Common Crawl math data on a code model
- [[Reinforcement Learning with Verifiable Rewards]] — RL where correctness can be checked programmatically
- [[Pass@k]] — probability that at least one of k samples is correct, contrasted with majority@k
- [[PPO]] — baseline RL algorithm with policy, critic and reward model copies
- [[Majority Voting]] — majority@k, the metric that train-time scaling improves
- [[Test-Time Compute]] — inference-time sampling and verification; train-time scaling feeds its filtered outputs back into the weights

## Connections to Other Lectures
- Lecture 02 (Test-Time Compute Scaling) and 03 (Robust Verification): train-time scaling reuses their sampling and verification and feeds the filtered output back into training.
- Lecture 04 (Learning from Feedback with Tools and Code): execution feedback (RLEF) and unit tests are the verifiable rewards RL relies on.
- Lecture 05 (Planning and Multi-Step Reasoning) and the next lecture (07, open-ended evolution): the same self-improvement loop with richer environments.
- Lecture 08 (Self-Improvement and Deep Research Agents): extends the loop to agentic tasks.
- cs329z / cme295 (post-training and RLHF/PPO background): GRPO and DAPO modify the PPO setup covered there.

## Open Questions
- Why do these methods raise majority@k but not pass@k, and what would raise the latter (breakthrough or scaling in some dimension)?
- Are backtracking and self-correction emergent behaviors or latent ones becoming more prevalent?
- How can RL learn from failed attempts instead of filtering them out?
- Which verification signals are good enough outside math and code, and can ensembles of verifiers close the gap?
- How can rationale quality be evaluated without relying on final-answer correctness (process reward models)?
- How should compute be split between train-time and test-time scaling?
