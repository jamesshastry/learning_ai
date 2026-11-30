---
type: Lecture Notes
title: "RL for LLMs: Reasoning"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "10"
video: https://youtube.com/watch?v=O2VpNnwB4lM
slide_url: https://cs224r.stanford.edu/spring_2025/slides/10_cs224r-rl_for_reasoning_lecture.pdf
tags: [reinforcement-learning, llm-reasoning, rejection-fine-tuning, process-supervision, credit-assignment, offline-rl, grpo, thinking-models, guest-lecture]
timestamp: 2025-05-02T00:00:00Z
---

# RL for LLMs: Reasoning

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=O2VpNnwB4lM)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/10_cs224r-rl_for_reasoning_lecture.pdf)

Guest lecture by Aviral Kumar. The video ends at about 1:10:23, and the last slides (about 31-41: test-time scaling, open questions) were only partly covered in speech, so those are summarized from the slide text.

## TL;DR
Math reasoning can be posed as a sparse-reward MDP with deterministic dynamics, where the prompt is the initial state, each solution step is an action and a 0/1 answer check is the reward. Imitating human solutions scales slowly, and imitating your own correct samples (rejection fine-tuning) helps about 2x but eventually hurts because it memorizes spurious steps. Per-step advantages, estimated by rolling out from solution prefixes, identify those steps and give about 8x data efficiency offline (DPO-style) and 5-6x sample efficiency online (process advantage verifiers). Thinking models such as DeepSeek-R1 use essentially the same policy-gradient recipes. What changed is that base models can now emit "macro" actions (verify, backtrack, plan) and are given a much larger token budget.

## Key Takeaways
- **Reasoning is a language MDP.** The state is the concatenation of the prompt and the steps so far, an action is a step (a sentence, a block, or a `Step 1:` chunk), and reward is +1 only if the final answer matches ground truth. Dynamics are deterministic (no external environment), so the problem is hard only because of sparse reward and huge variable-length action space.
- **Imitation on human data scales poorly; on-policy correct data is about 2x better.** Test error follows a power law with a tiny exponent in dataset size (roughly $D^{-0.05}$ to $D^{-0.15}$). Rejection fine-tuning (sample, keep correct, SFT) matches SFT using 2x the questions and human solutions.
- **Too much self-imitation backfires.** Scaling the number of retained correct samples per question first lowers and then raises test error. Correct-answer traces contain spurious steps that look harmless on training prompts and derail the model on new prompts, a cousin of causal confusion in imitation learning.
- **Credit assignment fixes it.** Roll out a separate policy from each prefix. The success rate is a Q-value, and the difference of Q-values across consecutive steps is a step advantage. Steps with low advantage are spurious even inside a correct trace, and good steps survive even inside an incorrect trace.
- **Advantages feed offline and online RL.** Advantage filtering (an AWR-like filter) removes the error uptick. Step-level DPO pairs gave about 8x data efficiency over SFT. Online RL with a learned Process Advantage Verifier as dense bonus gave 5-6x sample efficiency and 6-7% absolute gain over 0/1 outcome RL, and it explores better on hard questions.
- **Thinking models are old recipes with a new action space.** DeepSeek-R1 uses GRPO and Kimi 1.5 an APA-style method. The base model can now perform verification, backtracking and planning as higher-level steps, and RL with a long token budget amplifies them. Base models lacking those behaviors do not benefit.

## Detailed Notes

### Why RL for Reasoning [00:00-08:20]
- Scope is restricted to math (AIME-style questions) because the final answer is checkable. Proofs and open-ended answers are acknowledged as unsolved for RL.
- Conventional training is next-token prediction with negative log-likelihood. The slide's bound says the learned $p_\theta$ approaches the ground-truth $p^*$ with error shrinking in the amount of data similar to the target. High-quality internet text is estimated to run out around 2028, and embodied AI has even less data.
- Example of the failure: on an IMO-style inequality, an o1-series solution looks like an expert write-up but analyzes individual terms and asserts its way to a conclusion with no realization of its mistake and no backtracking. RL is meant to fix the logical content, not the style.
- Outline: Part 1 classical methods (imitation, offline RL, online RL) before DeepSeek-R1 (January 2025). Part 2 modern thinking models, which reuse those techniques with some changes.

### The Reasoning MDP [08:20-12:15]
- Initial state $s_0$ is the question. Each action $a_t$ is a solution step. The next state is just concatenation, $s_{t+1} = s_t \Vert a_t$. Termination yields an answer and a reward $r(\hat y, y^*) \in \{0,1\}$.
- This is a sparse-reward MDP with deterministic dynamics. The action space is infinite but discrete (variable-length token strings).
- Student questions: a correct answer reached by suboptimal steps is a real risk (addressed later), and proof-style answers lack a clean verifier.

### Data-Scaling Analysis and Rejection Fine-Tuning [12:15-21:45]
- Methods are compared along three axes of data: (1) SFT on oracle solutions, scaled by number of questions; (2) rejection fine-tuning (RFT), scaled by number of correct on-policy solutions per question; (3) RL, which can also use incorrect solutions.
- RFT loop, for $t = 1..T$:
  1. Sample $y_{1..n} \sim \pi_\theta(\cdot \mid x)$ for each question.
  2. Filter: $\tilde S = \{y_j : r(y_j, y^*) = 1\}$.
  3. SFT / behavior cloning on $\tilde S$.
- It needs no human-written solutions, only a verifier. It is on-policy imitation with filtering.
- Caveats raised in Q&A: it does not directly encourage verbosity (only if longer traces are the successful ones), it is biased toward easy problems (so warm-start with SFT on oracle data first), and a right answer via wrong reasoning gets reinforced.

### Empirical Behavior of SFT vs RFT [21:45-28:00]
- Benchmarks: GSM8K and MATH, models DeepSeek-Math-style (shown as "DeepSeek V2") and Llama 2. These are now saturated but were representative in 2024.
- Test error falls slowly with data. Fitted exponent is small ($D^{-0.05}$ to $D^{-0.15}$), whereas a steep curve would be closer to $D^{-0.5}$. The goal is to push this curve down and left.
- RFT reaches the same test error as SFT with about 2x the questions and human solutions.
- Fixing the questions and scaling retained correct samples per question: error drops, then rises (diminishing and then negative returns). The x-axis is $|\tilde S|$ times a constant (8k or 16k prompts). Practitioners dedupe (e.g., sample $2n$, keep the $n$ most diverse by edit distance).
- Interpretation: fitting self-generated data on a limited set of initial states hurts generalization to new initial states.

### Spurious Steps and the Credit-Assignment Idea [28:00-33:20]
- Spurious steps are incorrect or irrelevant steps that the sampled trace recovers from. Example from GSM8K: a line writes "100 x 2 = 200" and then immediately computes "100 / 2", ending at the right answer anyway.
- The model can learn to recover on training prompts but not on test prompts, where the step derails it. Irrelevant tokens are costly even when not strictly wrong. The paper measured that spurious steps grow with more self-imitation, though the speaker does not claim it is the only cause.
- Analogy to causal confusion in imitation learning: conditioning on a history of past actions yields spurious associations.
- Idea: assign credit to individual steps so spurious ones can be filtered out.

### Rollout-Based Q-Values and Step Advantages [33:20-45:30]
- For a prefix $(x, y_{1:i})$, ask a rollout policy $\tilde\pi$ to complete the solution several times and average the 0/1 reward:
$$Q^{\tilde\pi}(x, y_{1:i-1}; y_i) = \mathbb{E}_{\tilde\pi}\big[r(\hat y, y^*) \mid x, y_{1:i}\big]$$
  This is a Q-function with $\gamma = 1$ and reward only at termination.
- Because dynamics are deterministic, the advantage collapses to a difference of Q-values:
$$A^{\tilde\pi}(s_i, a_i) = Q^{\tilde\pi}(s_{i}, a_i) - Q^{\tilde\pi}(s_{i-1}, a_{i-1})$$
  Slide example: Q values $0.66 \to 0.0 \to 1.0 \to 0.25 \to 0.0$ give advantages $-0.66, +1.0, -0.75, -0.25$.
- Interpretation: rollouts that always succeed mean the prefix is fine; rollouts that always fail mean the prefix is bad; mixed means "sort of OK". Positive advantage means the step helped, negative means it hurt or was spurious.
- The rollout policy should preferably differ from the policy being trained (otherwise it fails the same way), though some NLP work uses the same one. It must balance quality (some success, else there is no signal) and diversity (coverage); this is an exploration-exploitation trade-off, which the paper formalizes.
- In NLP this quantity is called a process reward model (PRM). Verifier is the NLP term for reward model. Methods either fit a Q-like model or estimate it by rollouts (Monte Carlo).
- Steps were sentences in this paper. In general there is no universal convention; follow-ups used `Step N:` markers, markdown headers or prompted formats.

### Using Advantages Offline: Filtering and DPO [45:30-01:01:00]
- **Option 1, advantage filtering** (like AWR but with a hard filter instead of $e^{A}$ weights, which needs more tuning). Keep step $(s_i, a_i)$ if $A$ is high, even from an incorrect trace, and drop low-advantage steps even from correct traces. The loss only trains $a_i$ given prefix $s_i$, not the prefix itself. Result: the test-error uptick disappears and measured spurious steps drop.
- **Option 2, step-level DPO.** For each sampled solution, roll out from shared prefixes. A prefix followed by a successful continuation is the preferred side, and the prefix followed by the failing continuation is the dispreferred side. Loop: sample, roll out and build $\mathcal D_{pref}$, minimize the DPO loss. Unlike filtering, this retains the tokens of the rollouts rather than only using them to score.
- Result (Setlur et al., NeurIPS 2024, "RL on Incorrect Synthetic Data Scales the Efficiency of LLM Math Reasoning by Eight-Fold"): the per-step DPO variant matches SFT test error with about 8x fewer questions on both models (RFT was 2x; advantage-filtered about 2x). Pass@5 is shown on the plot; sampling temperature around 0.6 is typical.
- The agent acts as one continuous policy at deployment. Segmenting into steps only affects how training data is cut up. Policy conditions on full history (non-Markovian in raw tokens, Markovian if the state is the concatenation).

### Online RL: Outcome, GRPO and Process Advantage Verifiers [01:01:00-01:07:30]
- Basic recipe: sample from current $\pi$, reward 0/1 correctness (penalize missing answer or format violations), and update with $\nabla_\theta J = \mathbb{E}[\nabla_\theta \log \pi_\theta(y \mid x)\, r(x,y)]$. PPO or GRPO can replace plain policy gradient. GRPO is PPO with the learned value function replaced by a rollout-based advantage estimate.
- **Process Advantage Verifiers (PAVs)** (Setlur et al., "Rewarding Progress", ICLR 2025): fit a parametric model to advantage predictions under a rollout ("prover") policy and add it as a dense bonus to the outcome reward in RL. The slides note a challenge: once computed from some prover $\tilde\pi$, these values stay fixed during RL. An informal criterion: a good prover is one whose advantages best distinguish good from bad steps across all policies.
- Results on 2B and 9B models: 5-6x sample efficiency and 6-7% absolute accuracy gain over outcome-reward (ORM) RL. PAVs also help find solutions to hard questions (N = 256 independent trials), i.e., they improve exploration.
- Generalization question: training on math alone does not improve GSM8K, but mixing prompts of varied difficulty does, and that is how open thinking models are trained.

### Thinking Models: What Changed [01:07:30-01:10:23]
- Same objectives: DeepSeek-R1 uses GRPO; Kimi 1.5 uses an advantage-induced policy alignment (APA) variant; reward changes are minor.
- Changed action space ("my version", crude): base models can perform verification, backtracking, answer revisiting and planning as higher-level steps. Cold-start or prior capability is necessary, since a model that cannot verify or revise cannot be improved this way. A slide cites Gandhi et al. (Cognitive Behaviors that Enable Self-Improving Reasoners), where a model lacking such behaviors does not improve during RL.
- Token budget raised drastically, and RL training amplifies response length (Kimi 1.5 plot).
- Slides then frame test-time scaling: instead of a bigger model, use a smaller model with longer "thinking" (Snell et al.), pose the objective as maximizing success under a per-problem compute constraint, and list open questions: formulate as an adaptation (meta-RL) problem, dense rewards beyond outcome, and RL being much better than SFT. These were not discussed in the audio.

## Notable Quotes
- "On policy imitation learning ends up hurting generalization if you do too much of it." [00:25:21]
- "A negative or a low advantage means it's a bad step or a kind of a spurious step and you don't want to necessarily learn from it." [00:42:17]
- "In every single problem in RL there is some balance between exploration and exploitation." [00:55:04]
- "Really nothing has changed in terms of the high level techniques... except that the base models have become more interesting in a way that they can sample interesting kinds of steps to train on." [01:10:08]

## Concepts Introduced
- [[Reasoning MDP]] — math solving as a sparse-reward MDP with deterministic concatenation dynamics
- [[Data Scaling Analysis]] — comparing methods by test error versus number of questions, with fitted power-law exponents
- [[Rejection Fine-Tuning]] — sample, keep correct solutions, SFT on them (about 2x over SFT)
- [[Spurious Steps]] — incorrect or irrelevant steps that recover to the right answer but harm generalization
- [[Causal Confusion]] — spurious correlations from conditioning on history in imitation learning
- [[Rollout-Based Q-Value Estimation]] — success rate of a rollout policy from a prefix, used as a Q-function
- [[Step-Level Advantage]] — difference of consecutive prefix Q-values, flags good and spurious steps
- [[Advantage-Filtered Fine-Tuning]] — SFT only on high-advantage steps, an AWR-like hard filter
- [[Step-Level DPO]] — preference pairs from shared prefixes with successful versus failed continuations (about 8x)
- [[Process Advantage Verifier]] — learned step-advantage model used as dense reward in online RL (5-6x)
- [[Process Reward Model]] — NLP term for a per-step reward or Q estimator (also called a verifier)
- [[Reinforcement Learning with Verifiable Rewards]] — online policy-gradient RL with 0/1 answer checking
- [[Group Relative Policy Optimization]] — PPO variant using rollout-based advantages instead of a value network
- [[Macro Actions in Thinking Models]] — verification, backtracking and planning as higher-level steps
- [[Test-Time Compute]] — spending more tokens per problem instead of a larger model

## Connections to Other Lectures
- **CS224R 02 Imitation Learning:** compounding error and causal confusion explain why self-imitation on few prompts overfits; RFT is on-policy filtered BC.
- **CS224R 03-04 Policy Gradients / Actor-Critic:** the online recipe is REINFORCE with 0/1 reward; GRPO replaces the critic with rollout estimates, and the Q-minus-Q advantage is the actor-critic advantage in a deterministic MDP.
- **CS224R 07 Offline RL:** advantage filtering is AWR-style, step-level DPO is offline RL, and the 8x result mirrors "learn from suboptimal data".
- **CS224R 08-09 Reward Learning / Preference Optimization:** PRMs and PAVs are per-step reward models; step-level DPO extends the previous guest lecture's DPO.
- **CS224R 13-14 Meta-RL / Exploration:** the slides frame test-time compute as a meta-RL problem, and PAVs are argued to improve exploration.
- **cme295 lecture 04 (RL with LLMs), cs336 lectures 15-16:** the same PPO/GRPO and RLVR machinery from the LLM-training side. **cs4756:** shares the imitation-vs-RL data-efficiency theme.

## Open Questions
- How should "step" be defined for RL (sentence, block, macro action), and can it be learned rather than hand-segmented?
- How to reward proofs and open-ended answers that lack a deterministic final-answer check?
- Which rollout (prover) policy is best for advantages: the current policy or a different one, and how stale can fixed PAV values get during RL?
- Does a correct answer through flawed reasoning get reinforced, and can outcome-only RL detect it?
- Why does RL training amplify response length, and how should compute be allocated per problem at test time?
- How much capability must the base model have (verification, backtracking) before RL on long budgets pays off?
