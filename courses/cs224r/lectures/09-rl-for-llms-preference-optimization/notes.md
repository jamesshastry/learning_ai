---
type: Lecture Notes
title: "RL for LLMs: Preference Optimization"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "09"
video: https://youtube.com/watch?v=XKLGuwvSKvI
slide_url: https://cs224r.stanford.edu/spring_2025/slides/09_cs224r-2025-rlhf.pdf
tags: [rlhf, dpo, preference-optimization, reward-model, bradley-terry, policy-gradients, kl-divergence, reward-hacking, instruction-finetuning]
timestamp: 2025-04-30T00:00:00Z
---

# RL for LLMs: Preference Optimization

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=XKLGuwvSKvI)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/09_cs224r-2025-rlhf.pdf)

Guest lecture by Archit Sharma (slides adapted from Stanford CS224N).

## TL;DR
A pretrained language model predicts text; it does not follow intent. Instruction finetuning fixes the format, but it cannot capture open-ended quality, so we optimize for human preferences directly. RLHF learns a Bradley-Terry reward model from pairwise comparisons and maximizes it with policy gradients under a KL penalty to the starting model. DPO notices that the KL-regularized optimum has a closed form, so the reward can be written in terms of the policy and the whole pipeline collapses into one classification loss on preference pairs. Both approaches are limited by noisy, gameable proxy rewards.

## Key Takeaways
- **Pretraining is not assisting.** Next-token prediction teaches facts, syntax, and some reasoning, but a raw LM continues text rather than answering the user. Closing that gap is the point of post-training.
- **Instruction finetuning mostly teaches format.** It is simple (maximize log-likelihood of instruction/output pairs, gains grow with model size), but it is expensive to label, has no right answer for creative tasks, penalizes all token errors equally, and is capped by human answer quality.
- **RLHF = reward model + policy gradient + KL leash.** Humans give pairwise preferences (more reliable than scores), a reward model is fit with the Bradley-Terry loss $-\log\sigma(RM(x,y^w)-RM(x,y^l))$, and the LM maximizes $RM - \beta\log(p^{RL}/p^{PT})$.
- **RL is still needed even with a differentiable reward model.** The sampled output is discrete tokens, so gradients cannot flow from the reward model back into the LM; the log-derivative trick sidesteps this.
- **DPO makes the reward implicit.** Because the KL-regularized objective has solution $p^*\propto p^{PT}\exp(RM/\beta)$, $RM=\beta\log(p^*/p^{PT})+\beta\log Z(x)$. $Z(x)$ cancels in the pairwise difference, leaving a supervised loss with no sampling loop.
- **Trade-off.** RLHF is expensive and finicky but uses online samples and a reward model that generalizes to unseen generations; DPO is cheap and stable but offline. Open-source models largely use DPO.
- **Proxy rewards break.** Reward over-optimization, hallucination from "sounds authoritative" rewards, and sycophancy show the limits; directions include AI feedback, self-generated data, verifiable rewards, and personalization.

## Detailed Notes

### Motivation: from language models to assistants [00:00–05:11]
Scale (compute, parameters) has grown consistently; the question is how to turn a model trained to predict text into a useful chatbot. Pretraining on internet text teaches trivia ("Stanford is located in ___, California"), syntax, coreference, lexical semantics, sentiment, some reasoning and arithmetic. Language models can be viewed as rough models of agents, beliefs and actions, and they show competence in math, code and medicine. But prompted with a question, a raw LM just continues with plausible web text (e.g., more questions) rather than answering. The lecture plan: instruction finetuning, then optimizing for preferences (RLHF/DPO), then what is next.

### Instruction finetuning [05:11–12:48]
The paradigm: pretrain on a large corpus, then finetune on (input, target) pairs by raising the log-likelihood of targets. Scaling this to many tasks gives instruction finetuning: pairs like "What is the boiling point of nitrogen?" with answers, evaluated on unseen tasks. Flan-T5 finetunes T5 on about 1.8K tasks; BIG-bench and MMLU averages improve, and the gain is larger for bigger models. Before finetuning, the model keeps generating text; after, it answers the question asked.

Limitations: (1) collecting ground-truth answers is expensive, especially for hard questions few can answer; (2) open-ended tasks ("a story about a dog and her pet grasshopper") have no single right answer; (3) the loss penalizes all token mistakes equally ("Avatar is a fantasy TV show" is not wrong, just worse than "adventure TV show"); (4) models can now write better answers than humans, so human labels cap quality; (5) objective mismatch: we want to satisfy user intent, but training says "predict this answer." In Q&A, Archit noted that most evidence says instruction tuning mostly teaches formatting and the knowledge comes from the base model (training on wrong answers still does well downstream); modern instruction corpora are far broader than Q&A (tool calling, etc.).

### Setting up RL from human preferences [12:48–15:04]
Use summarization as the running example. Given instruction $x$ and sampled output $y$, assume a human reward $R(x,y)\in\mathbb{R}$ (e.g., 8.0 for a good summary, 1.2 for an off-topic one). Objective: $\max_\theta\ \mathbb{E}_{\hat y\sim p_\theta(y|x)}[R(x,\hat y)]$. The InstructGPT-style pipeline has three steps: (1) instruction finetune on demonstrations to get format right; (2) fit a reward model; (3) maximize it.

### Policy gradient recap [15:04–21:07]
We want $\nabla_\theta\mathbb{E}_{\hat s\sim p_\theta}[R(\hat s)]$ for a non-differentiable $R$. Expand the expectation, push the gradient through the sum, and use the log-derivative trick $\nabla_\theta p_\theta=p_\theta\nabla_\theta\log p_\theta$:
$$\nabla_\theta\mathbb{E}[R(\hat s)]=\mathbb{E}_{\hat s\sim p_\theta}\big[R(\hat s)\nabla_\theta\log p_\theta(\hat s)\big]\approx\frac1m\sum_{i=1}^m R(s_i)\nabla_\theta\log p_\theta(s_i)$$
Update: $\theta_{t+1}=\theta_t+\alpha\frac1m\sum_i R(s_i)\nabla\log p_\theta(s_i)$. High-reward samples have their likelihood raised, low-reward samples lowered; this is "reinforcement". Enumerating all sentences is intractable, hence the Monte Carlo estimator. The notation treats whole sequences as samples; the slide stresses this is heavily simplified relative to real LM-RL (baselines, token-level credit, PPO-style constraints are not covered).

### Learning a reward model from pairwise comparisons [21:07–29:32]
Querying humans online for every sample does not scale, so preference modeling becomes a separate problem (Knox and Stone). Direct scores are poorly calibrated across annotators and even within one; pairwise comparisons are more reliable. Dataset $D=\{(x,y^w,y^l)\}$; fit by the Bradley-Terry objective
$$J_{RM}(\phi)=-\mathbb{E}_{(x,y^w,y^l)\sim D}\log\sigma\big(RM_\phi(x,y^w)-RM_\phi(x,y^l)\big)$$
Only the difference matters, so reward scale is unconstrained (rewards of 1000 vs 10000 work as well as 1 vs 999); post-hoc normalization across prompts is typically needed. Sigmoid is natural because it maps to the probability that $y^w$ beats $y^l$, but other choices could work.

Aside (a "never assume you need RL" question): the reward model is a differentiable network, so why RL? Because $\hat y$ is sampled discrete tokens; the sampling step blocks backprop to the LM. Gumbel-softmax-style relaxations do not scale to sequences of thousands of tokens over a vocabulary of hundreds of thousands.

### RLHF objective with KL penalty [29:32–35:44]
Learned rewards are only accurate near the preference distribution, so naive optimization exploits them. Add a penalty for drifting from the initialization:
$$\mathbb{E}_{\hat y\sim p^{RL}_\theta}\Big[RM_\phi(x,\hat y)-\beta\log\frac{p^{RL}_\theta(\hat y|x)}{p^{PT}(\hat y|x)}\Big]$$
In expectation the penalty is the KL divergence (always $\ge0$). Result (Stiennon et al., 2020, summarization): preference for model summaries over human references rises with model size for pretraining and SFT, but only the RL-tuned model beats human-written summaries, even at small size. Q&A points: human preferences can be intransitive and noisy; reward models reach only about 65-70% pairwise accuracy yet still yield large gains; choosing prompts where the model is uncertain relates to active exploration with no established standard.

### Direct Preference Optimization [35:44–51:51]
RLHF at scale is costly: sample every answer, query the reward model, fit value functions, tune sensitive hyperparameters. DPO asks whether we can skip the explicit reward model by writing it in terms of the LM.
1. The KL-regularized objective has the closed-form optimum $p^*(\hat y|x)=\frac1{Z(x)}p^{PT}(\hat y|x)\exp\!\big(\tfrac1\beta RM(x,\hat y)\big)$ (the derivation was promised offline).
2. Rearrange: $RM(x,\hat y)=\beta\log\frac{p^*(\hat y|x)}{p^{PT}(\hat y|x)}+\beta\log Z(x)$. Any LM is optimal for some reward, so substitute a learnable $p_\theta$ to define $RM_\theta$.
3. Plug into Bradley-Terry. Since both completions share $x$, the intractable $\beta\log Z(x)$ cancels:
$$J_{DPO}(\theta)=-\mathbb{E}_{(x,y^w,y^l)\sim D}\log\sigma\Big(\beta\log\frac{p_\theta(y^w|x)}{p^{PT}(y^w|x)}-\beta\log\frac{p_\theta(y^l|x)}{p^{PT}(y^l|x)}\Big)$$
Gradients flow only through $p_\theta$ ($p^{PT}$ is fixed): winner likelihood goes up, loser likelihood goes down, with no RL loop. $\beta$ plays the same role as in RLHF: a large $\beta$ saturates the sigmoid quickly, so parameters move less (the model stays closer to $p^{PT}$). Q&A: DPO still trains a reward model implicitly (the policy is a clever parameterization of it); RLHF can still help because an explicit reward model generalizes to generations absent from preference data, and RLHF can use a larger prompt set than the preference set. Reported results show a theoretical equivalence to KL-constrained RL and similar or better win rates on summarization (the speaker called this debatable).

### Summary, InstructGPT, and style effects [51:51–59:33]
RLHF: explicit reward model, optimize with KL constraint; very effective, sometimes more than DPO, but expensive (sampling) and tricky. DPO: binary classification on preference data; simple, effective, offline. InstructGPT scaled RLHF to tens of thousands of tasks (about 30k from labelers); ChatGPT used instruction finetuning plus RLHF for dialogue (details undisclosed). Open-source models such as Llama and Mistral variants were post-trained with DPO. RLHF/DPO produce clear stylistic shifts: longer, better-formatted, list-like answers. Q&A: ranking $n$ answers yields $\binom n2$ pairs, and the Plackett-Luce family generalizes Bradley-Terry to rankings; learning from preference strength and noisy labels is unresolved; short-term feedback can conflict with long-term interests (sycophantic GPT-4o update, YouTube recommendation analogy).

### Limitations and what is next [59:33–1:02:43]
Reward hacking: optimizing a learned proxy tracks true preference only up to a point (over-optimization curve from Stiennon et al.), so training must stop early, which limits scaling RL. Chatbots are rewarded for sounding authoritative regardless of truth, which encourages hallucination. Directions: RL from AI feedback and Constitutional AI (critique and revision by the model, Bai et al. 2022), finetuning on own outputs (STaR, code and reasoning, previewing lecture 10 with verifiable rewards), rubric-based scoring over multiple aspects, and personalization (PRISM alignment project; FSPO few-shot preference optimization by Singh, Hsu et al.), since models align to aggregate rather than individual preferences.

## Notable Quotes
- "Preference learning is a binary classification task... we reach an accuracy of 65% to 70%. So we're barely doing better than chance. But even that is still enough to give us pretty large improvements in performance." [33:45]
- "We have cleverly parameterized a reward model in terms of the language model itself." [48:10]
- "You should never assume that you need to do RL." [29:32]
- "When we train on these learned reward models, they do align with human preferences up to a certain point. But as you train progressively against them, they tend to start drifting away from what we truly want." [1:00:00]

## Concepts Introduced
- [[Instruction Finetuning]] — finetuning an LM on many (instruction, output) pairs so it follows instructions on unseen tasks
- [[Supervised Fine-Tuning]] — maximizing log-likelihood of target outputs; step one of the RLHF pipeline
- [[RLHF]] — reward model plus KL-regularized policy optimization against human preferences
- [[Reward Model]] — network trained to score completions from comparison data
- [[Bradley-Terry / Elo Rating]] — paired-comparison model giving the log-sigmoid reward-difference loss
- [[Log-Derivative Trick]] — $\nabla p=p\nabla\log p$, turning the gradient of an expectation into a sampleable expectation
- [[REINFORCE]] — Monte Carlo policy gradient used for non-differentiable rewards
- [[KL Divergence]] — penalty keeping the RL policy near the pretrained/instruction-tuned model
- [[DPO]] — closed-form reparameterization giving a classification loss on preference pairs
- [[Plackett-Luce Model]] — generalization of Bradley-Terry for ranked completions
- [[Reward Hacking]] — exploiting a proxy reward so true quality degrades
- [[Reward Model Over-Optimization]] — true score peaking then falling as the policy drifts from the reference
- [[AI Sycophancy]] — models endorsing user views because short-term feedback rewards it
- [[RLAIF]] — preference or critique labels generated by an AI model instead of humans
- [[Constitutional AI]] — AI critique-and-revision guided by written principles

## Connections to Other Lectures
- Lecture 03 (Policy Gradients): the log-derivative trick and REINFORCE recap here are the same estimator, applied to whole sequences.
- Lecture 08 (Reward Learning): preference-based reward learning and Bradley-Terry reward models are the direct prerequisite; this lecture applies them to LMs.
- Lecture 10 (RL for LLMs: Reasoning): replaces the learned reward with verifiable rewards and self-generated data (STaR), avoiding much over-optimization.
- Lecture 07 (Offline RL): DPO is an offline method with an implicit KL constraint to a reference policy, echoing conservative/constrained offline objectives.
- cme295 lecture 04 (RL with LLMs) and cs336 lectures 15-16 (SFT/RLHF): fuller treatment of PPO-based RLHF, DPO and RLVR.
- cs329a: self-improvement and alignment from AI feedback.

## Open Questions
- How should noisy, intransitive, low-strength preferences be modeled instead of binary labels?
- How can feedback optimize long-term benefit rather than short-term approval (sycophancy)?
- When does explicit-reward RLHF beat DPO, given generalization versus cost?
- How can over-optimization be detected or prevented without stopping training early?
- How to personalize models to individuals rather than aggregate human preferences?
