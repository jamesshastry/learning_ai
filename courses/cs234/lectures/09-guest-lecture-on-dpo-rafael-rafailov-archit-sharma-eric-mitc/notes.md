---
type: Lecture Notes
title: "Guest Lecture on DPO: Rafael Rafailov, Archit Sharma, Eric Mitchell"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "09"
video: https://youtube.com/watch?v=Q7rl8ovBWwQ
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture9post.pdf
tags: [reinforcement-learning, rlhf, dpo, preference-optimization, bradley-terry, kl-regularization, reward-hacking, llm-alignment]
timestamp: 2024-04-29T00:00:00Z
---

# Guest Lecture on DPO: Rafael Rafailov, Archit Sharma, Eric Mitchell

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=Q7rl8ovBWwQ)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture9post.pdf)
**DPO slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/dpo_slides.pdf)

## TL;DR
Emma Brunskill opens with a quick poll on Bradley-Terry reward learning and a five-minute recap of how RLHF turns a pretrained language model into ChatGPT: supervised fine-tuning, a reward model fit to pairwise preferences, then PPO with a KL penalty toward the reference model. The three guests (Eric Mitchell, Archit Sharma, Rafael Rafailov) then present Direct Preference Optimization. The KL-regularized RLHF objective has a closed-form optimal policy, $\pi^*\propto\pi_{ref}\exp(r/\beta)$. Inverting it expresses any reward as $\beta\log(\pi^*/\pi_{ref})$ plus a prompt-only term. Substituting that into the Bradley-Terry loss makes the intractable partition function cancel, which leaves a simple classification loss directly on the policy. The talk covers results (a better reward-KL frontier than PPO, wide adoption in open models), the DPO-vs-PPO debate, and an open problem: DPO is also prone to reward hacking and length exploitation. A long Q&A covers exploration, non-transitive preferences, Nash-style methods, weight averaging, and combining SFT with preference tuning.

## Key Takeaways
- **RLHF is three stages, and the policy stage is the painful one.** Stage 0 is pretraining. Stage 1 is SFT on human demonstrations, which becomes the reference policy. Stage 2 fits a reward model with Bradley-Terry maximum likelihood. Stage 3 runs PPO against that reward with a KL penalty. The last stage has many moving pieces and was hard to make work.
- **Preferences beat absolute scores.** Humans are poorly calibrated on absolute ratings (two annotators can give the same ranking but very different numbers), and ranking is cognitively easier. Preferences give more annotation signal per unit of human effort.
- **The KL penalty exists because the reward model is only valid near its training distribution.** It was trained on samples from the reference model, so drifting far from it gives bogus reward scores.
- **DPO turns a reward loss into a policy loss.** The closed-form optimum lets us write $r(x,y)=\beta\log\frac{\pi^*(y|x)}{\pi_{ref}(y|x)}+\beta\log Z(x)$. In the Bradley-Terry difference $r(x,y_w)-r(x,y_l)$, $Z(x)$ cancels because it depends only on the prompt. No sampling, no separate reward network, no RL loop.
- **DPO's implicit reward is as good as an explicit one.** On RewardBench, DPO-trained models rank at or near the top as reward models. In the controlled sentiment task, DPO traced a better reward-KL frontier than PPO.
- **DPO still reward-hacks.** It drifts to longer outputs under any regularization level. Its quality-vs-KL curves are hump-shaped rather than monotone, which suggests direct alignment methods may over-optimize as much as or more than PPO. PPO is a weaker optimizer, so that may act as implicit regularization.
- **Exploration moved to data collection.** DPO trains on a fixed preference set and never samples. The guests argue the exploration that matters is in choosing which responses humans compare, which motivates iterative or online preference collection.

## Detailed Notes

### Logistics and Poll [00:00–05:03]
- Brunskill: the midterm is Wednesday in class (one-sided sheet of notes), and material through this lecture is eligible. Homework 3 implements both RLHF and DPO for MDPs with MuJoCo-style rollouts.
- Poll (Bradley-Terry): the model gives the probability of choosing one option over another, reward can be learned from preference tuples, and adding a constant leaves preferences unchanged because the exponentials cancel in the ratio. Multiplying by a constant is not safe: a negative scale flips the ordering. The claim that the reward model is updated after every PPO rollout is false.

### RLHF Recap for Language Models [05:03–13:00]
- Pairwise preferences sit between demonstrations (cheap, less informative) and dense per-step labels (DAgger-like, expensive). The Bradley-Terry model $P(b_i\succ b_j)=\frac{\exp r(b_i)}{\exp r(b_i)+\exp r(b_j)}$ is fit by cross-entropy, as in lecture 08.
- For an LLM the context is the prompt and the "action" is a whole response. Rankings over several responses can also be used. The earthquake-in-San-Francisco example shows three candidate summaries that annotators rank.
- Check reward model quality on held-out human judgments first. Validation accuracy improves with model size and data, and reward models can be as large as 7B parameters (a figure from Stiennon et al.). A rich reward model needs a lot of preference data, though less than LLM pretraining.
- RLHF with PPO needs a reference policy (from behavior cloning or SFT) and a divergence penalty. The reward optimized is $\hat r(x,y)=r_\phi(x,y)-\beta\log\frac{\pi^{RL}_\theta(y|x)}{\pi^{PT}(y|x)}$, whose expectation is a KL term (Stiennon et al., Christiano et al.). InstructGPT scaled this to about 30k tasks. Brunskill frames this as multi-task or meta-RL: one model must handle any task a user asks for.
- **Best-of-n** is a baseline with no RL: sample $n$ responses and keep the one the reward model scores highest. A 2023 Stanford comparison (Dubois et al.) found it works well, though usually a bit below PPO. This is useful when you can train a reward model but cannot retrain the policy.
- Pointer to Koyejo's CS329H (Machine Learning from Human Preferences) for the social-choice side.

### Guest Background: Why RL on LMs and the Three-Stage Pipeline [13:00–26:05]
- Brunskill introduces the three guests and notes DPO was a NeurIPS outstanding paper runner-up. Eric Mitchell sets up background (Archit later refers to what "Eric covered").
- RL on language models predates ChatGPT, but it began working well once a strong pretrained model could be fine-tuned rather than trained from scratch.
- The pipeline: pretrain, collect human demonstrations (e.g. "explain the moon landing to a six year old") and run SFT, which becomes the reference policy and also guards against over-optimizing a proxy reward. Then sample responses from the SFT model, collect ranking annotations, and learn a reward model mapping prompt, history and response to a scalar. Then fine-tune the SFT model for high reward.
- Binary preferences over two responses are typical. More responses per prompt plateau quickly, so more prompts with fewer responses each is usually better.
- The reward model is a binary classifier whose logit is $r(x,y_w)-r(x,y_l)$:
$$\mathcal{L}_R(\phi)=-\mathbb{E}_{(x,y_w,y_l)}\big[\log\sigma\big(r_\phi(x,y_w)-r_\phi(x,y_l)\big)\big].$$
- Policy stage objective: $\max_\theta\ \mathbb{E}_{x,\,y\sim\pi_\theta}[r_\phi(x,y)]-\beta\,\mathrm{KL}\big(\pi_\theta\,\|\,\pi_{ref}\big)$. Without the penalty, the policy drifts out of distribution and exploits reward model errors.
- Q&A: in the canonical version the reference model is fixed (later work uses moving references) and both responses come from it. Diversity of preference data matters for coverage. A larger reward model helps generalize, but a preference set about pets says nothing about quantum field theory.

### The DPO Derivation [26:05–33:20]
- Archit Sharma presents the math: can we use the language model's own probabilities over completions as the reward representation, so that the policy and reward model are one object?
- Starting from $\max_\pi\ \mathbb{E}_{y\sim\pi}[r(x,y)]-\beta\,\mathrm{KL}(\pi\|\pi_{ref})$, which holds for any reward, the optimum is known in closed form (Boltzmann-like):
$$\pi^*(y|x)=\frac{1}{Z(x)}\,\pi_{ref}(y|x)\exp\!\Big(\tfrac{1}{\beta}r(x,y)\Big),\qquad Z(x)=\sum_y\pi_{ref}(y|x)\exp\!\Big(\tfrac{1}{\beta}r(x,y)\Big).$$
  The reference distribution is reweighted by exponentiated reward. $Z(x)$ sums over every possible response, so it is intractable and the formula is not directly usable. $\beta$ is the temperature trading reward against KL.
- Rearranging expresses reward through the policy:
$$r(x,y)=\beta\log\frac{\pi^*(y|x)}{\pi_{ref}(y|x)}+\beta\log Z(x).$$
  Intuition: if the optimal policy puts more mass on a response than the reference, its reward is higher, and vice versa.
- Substitute into the Bradley-Terry loss. $\log Z(x)$ depends only on the prompt, so it cancels in the reward difference (the shift-invariance noted in the poll, now put to use):
$$\mathcal{L}_{DPO}(\pi_\theta;\pi_{ref})=-\mathbb{E}_{(x,y_w,y_l)}\Big[\log\sigma\Big(\beta\log\tfrac{\pi_\theta(y_w|x)}{\pi_{ref}(y_w|x)}-\beta\log\tfrac{\pi_\theta(y_l|x)}{\pi_{ref}(y_l|x)}\Big)\Big].$$
- Minimizing it raises the log-probability of the preferred response relative to the reference and lowers that of the dispreferred one. Slide summary: a loss on rewards, plus a transformation between rewards and policies, equals a loss on policies.

### Results: Reward-KL Frontier and Adoption [33:20–41:35]
- Controlled sentiment task (Rafael Rafailov): generate positive IMDB reviews from GPT-2-XL. A pretrained sentiment classifier is the gold reward, so true reward is observable. Synthetic preferences come from ranking base-model samples with it. Both PPO and DPO are then trained.
- The key plot is reward versus KL to the reference. A method Pareto-dominates another if it gets more reward at the same KL. DPO sits on the best frontier. The speaker spent months tuning PPO baselines; the main fix was sampling more answers per prompt, which cuts variance.
- Methodological point: many RLHF papers report only win rates, which hide where on the reward-KL trade-off a method sits, so one PPO point can look better just by using more KL.
- Choosing KL in practice: no universal number. People check other benchmarks (e.g. MMLU) and err toward lower KL.
- Adoption: nine of the top ten open-model leaderboard entries at the time were trained with DPO. Mistral used DPO exclusively as its RLHF algorithm, and Llama 3 used it mixed with other methods. A speaker also notes DPO can be derived as inverse Q-learning in max-entropy RL ("your language model is secretly a Q function").
- Caveat for the homework: DPO under the classical reward formulation does not work well for control, which needs preferences under regret rather than reward.

### DPO vs PPO: Implicit Reward and Optimizer Strength [41:35–50:34]
- The debate splits into two questions: (1) is the implicit reward as good as an explicit reward model, and (2) does PPO, as a weaker optimizer, give a regularization benefit?
- Under perfect optimization, running PPO on the DPO implicit reward returns the DPO policy. In practice the optimization is imperfect.
- (1) RewardBench (Lambert et al.): DPO models are the top four on chat, and on reasoning the top proprietary model is first but the next five are DPO models. So DPO's implicit reward gives up no capability.
- (2) Length bias: humans slightly prefer longer answers, but DPO blows length far out of distribution under every regularization level, and large DPO runs became verbose and "can't stop talking" (Park et al.).
- Reward over-optimization (Gao et al., OpenAI scaling laws): proxy reward keeps rising while gold reward stalls or falls as KL grows. The reward hacking worry from AI safety (the paperclip story) is the same effect. A speaker argues it is a finite-data issue: errors outside the data distribution skew both positive and negative, and optimization finds the positive ones.
- New (then ongoing) result: DPO and variants (IPO and others) show hump-shaped GPT-4 win rate vs KL, though theory predicts monotone improvement. The claim is that DPO may hack even more because it gives the exact analytical optimum, whereas PPO must be pushed hard to reach reward tails. The speaker also notes reward-model quality does not track downstream policy quality: high-KL checkpoints can have low loss and high accuracy yet poor policies.
- Next steps listed: robust DPO optimization, online fine-tuning with preference elicitation, other modalities (VLMs, text-to-image diffusion with a Stable Diffusion 3 mention, video, speech, proteins, robot safety), multi-turn interaction, agents and tool use. Slides also cite Contrastive Preference Learning for control.

### Q&A: Why Over-Optimization Happens and Other Objectives [50:34–1:04:30]
- Is reward hacking caused by the ratio form? No: hinge or squared objectives also hack. Analogy: seeing running speeds 7, 8, 9 and 10 preferred in order, the model extrapolates that 11 is better though it never saw 11, just as it extrapolates "longer is better".
- All responses to a prompt may be poor: this is like the exploration problem in RL. Other feedback forms such as thumbs up/down can help. A guest speaker adds that DPO never samples during training, so the exploration that matters is in the data the preferences are gathered over.
- Multi-step rewards: DPO can be viewed as token-level soft Q-learning, so with sequence-level preference it performs some credit assignment on intermediate tokens without explicit bootstrapping.
- Non-transitive preferences (rock-paper-scissors): reward maximization assumes a total order. Nash-style methods (direct Nash optimization, Nash learning from human feedback) optimize expected win rate against a comparison or adversary policy. Rock-paper-scissors only has the uniform stochastic Nash equilibrium, and pluralistic preferences can be unsatisfiable.
- What stops DPO from taking large steps? $\beta$ and the saturating sigmoid, plus learning rate. A higher $\beta$ needs smaller log-ratio gaps to satisfy the loss.

### Q&A: Robustness, SFT Coupling, and Multi-Objective [1:04:30–1:18:30]
- Ensembles are costly, but weight-averaging reward models (the WARM paper) improves robustness, and weight-averaging DPO models seems to as well, echoing Polyak-averaged target Q-networks in DQN. The speaker plans to test about 400 checkpoints.
- A guest speaker suggests the KL penalty is a crude proxy: ideally be conservative only where reward uncertainty is high and allow large changes where even lower reward percentiles stay high.
- Overfitting: DPO can run multiple epochs on small preference sets and keep improving on win rate, though the evaluation metric matters. Evaluation is by win rate (satisficing), not average reward, which is another train-eval gap.
- Merge SFT and preference tuning? SFT is needed first so the model follows instructions and generates sensible response pairs. Combined single-stage methods exist but the speakers are skeptical. With only offline data you are stuck with whatever exploration the data had, so iterative sampling plus fresh preferences helps.
- Win-rate objectives: if Bradley-Terry holds, maximizing reward equals maximizing win probability. OpenAI-style normalization (subtract the human completion's reward so it is zero) acts as a baseline and sharply reduces variance without changing the optimal policy. MoDPO handles multi-objective trade-offs by conditioning on a weighting.

## Notable Quotes
- "Like if I start computing every sentence and try to measure the probability and then multiply it by an exponential reward, that's just basically not tractable." [29:11]
- "Maximizing reward and maximizing probability of win rate are actually like identical" (if Bradley-Terry holds). [1:16:05]
- "The important exploration is actually the exploration we do when we gather the data that we're getting preferences over." [55:37]
- "The quality of the reward function is not necessarily connected to the performance of the downstream policy." [59:27]
- "DPO gives you the exactly optimal analytical function. So in a sense, it's sort of almost hacks in an absolute way." [48:54]

## Concepts Introduced
- [[DPO]] — optimizes a classification loss directly on policy log-ratios, without a separate reward model or RL loop
- [[RLHF]] — SFT, reward model from preferences, then policy optimization with a KL penalty
- [[Reward Model]] — network scoring prompt-response pairs, trained by Bradley-Terry maximum likelihood
- [[Bradley-Terry / Elo Rating]] — links reward differences to the probability a response is preferred
- [[Supervised Fine-Tuning]] — instruction tuning on demonstrations, giving the reference policy
- [[KL Divergence]] — penalty keeping the policy near the reference model
- [[PPO]] — RL optimizer used in classical RLHF, which has many moving parts
- [[Closed-Form KL-Regularized Optimal Policy]] — $\pi^*\propto\pi_{ref}e^{r/\beta}$, the key identity behind DPO
- [[Partition Function]] — intractable normalizer $Z(x)$ that cancels in the DPO loss
- [[DPO Implicit Reward]] — $\beta\log(\pi_\theta/\pi_{ref})$ read as a reward model
- [[Reward-KL Frontier]] — plot of achieved reward against KL used to compare optimizers
- [[Reward Model Over-Optimization]] — proxy reward rises while true reward falls
- [[Reward Hacking]] — exploiting reward errors outside the preference data
- [[Length Bias in Preference Optimization]] — DPO drifts to very long outputs
- [[Best-of-N Sampling]] — pick the reward model's favorite of $n$ samples, no RL
- [[Nash Learning from Human Feedback]] — optimize win rate against a comparator without a scalar reward
- [[Weight Averaging of Models]] — averaging checkpoints or reward models to improve robustness

## Connections to Other Lectures
- **CS234 08 (Offline RL 1):** supplies Bradley-Terry, the reward model, and PPO-based RLHF that DPO simplifies. Homework 3 implements both.
- **CS234 07 (Policy Search 3) and 05-06:** PPO, KL constraints and importance ratios are the baseline machinery DPO removes. The best-of-n and variance points echo baselines.
- **CS234 10 (Offline RL 3):** DPO trains offline on a fixed preference set, so out-of-distribution extrapolation errors mirror offline RL issues. CS234 11-13 (exploration): the guests frame data-collection exploration as the real bottleneck.
- **CS234 04 (Q-learning):** the weight-averaging idea parallels Polyak-averaged target networks, and DPO is linked to soft Q-learning.
- **cs224r 08-09:** reward learning and preference optimization/DPO cover the same derivation. cs224r 07 offline RL is related.
- **cme295 lecture 04 and cs336:** RLHF with LLMs, SFT and preference tuning pipelines.

## Open Questions
- How should direct alignment methods be regularized so they do not over-optimize (hump-shaped win rate vs KL)? Is PPO's weaker optimization a real benefit?
- Is a uniform KL penalty the right constraint, or should conservatism scale with reward uncertainty?
- How do we handle non-transitive or pluralistic preferences when a scalar reward cannot represent them?
- Can preference tuning be done offline and in a single stage without losing the exploration that online sampling provided?
- Does DPO extend to control and multi-turn settings, where preferences may need a regret-based model?
