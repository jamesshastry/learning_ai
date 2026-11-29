---
type: Lecture Notes
title: "Reinforcement Learning with LLMs"
course: CME295 Transformers & Large Language Models
university: Stanford
lecture_id: "04"
video: https://youtube.com/watch?v=3Vaj0Oka_t4
tags: [reinforcement-learning, policy-gradients, ppo, grpo, rlhf, rlvr, kl-divergence, on-policy-distillation]
timestamp: 2026-11-29T00:00:00Z
---

# Reinforcement Learning with LLMs

**Course:** Transformers & Large Language Models
**Video:** [YouTube](https://youtube.com/watch?v=3Vaj0Oka_t4)

## TL;DR
This is the math-heavy companion to Lecture 03. It derives the RL objectives behind preference tuning and reasoning training. Afshine Amidi maps RL onto LLMs (the agent is the LLM, actions are tokens or whole completions, and the policy is pi_theta), derives the policy gradient with the log-derivative trick on the blackboard, and introduces the importance sampling ratio so one batch of expensive rollouts can be reused across many updates. He then names three problems with vanilla policy gradients: high-variance gradients, no token-level credit assignment, and no constraint on drift from the SFT model. PPO addresses them with a learned value function (token-level advantages), ratio clipping and a KL penalty to a reference policy. GRPO drops the value function and uses group-normalized completion-level advantages, which brings its own problems: a length bias from 1/|o_i| normalization, std-normalization bias and symmetric clipping. DAPO and Dr. GRPO fix these. Shervine Amidi closes with on-policy distillation. The student generates, and a teacher scores every token through reverse KL. This gives dense, on-policy, unhackable supervision. Self-distillation (the model with the answer in its context acts as its own teacher) and multi-teacher distillation (one domain expert per domain) remove the teacher bottlenecks.

## Key Takeaways
- **The policy gradient is E[R(tau) * grad log pi_theta(tau)].** It is derived with the log-derivative trick (grad pi = pi * grad log pi). It raises the probability of positive-reward actions and lowers negative ones, and you apply it with gradient *ascent* (theta <- theta + alpha * grad J).
- **Rollouts are expensive, evaluation is cheap.** Generation is sequential, one token at a time. Scoring a known completion is a single parallel teacher-forced pass. The importance sampling ratio rho = pi_theta / pi_old lets you generate a batch once and run several updates on it.
- **Vanilla policy gradients have three flaws.** (1) Rewards with no baseline give high-variance gradients. (2) Completion-level rewards cannot assign credit to individual tokens. (3) Nothing stops the policy drifting from a good SFT model or reward-hacking an imperfect reward model.
- **PPO = advantages + proximity.** A jointly trained value function V(x, y_<t) estimates the expected final reward from a partial completion. Advantages (roughly V_t - V_{t-1}, done properly with GAE) give a baseline and token-level credit. Clipping rho to [1-eps, 1+eps] and a KL penalty to pi_ref limit how far the policy moves. Three policies are in play: pi_theta (being trained), pi_old (generated the batch) and pi_ref (the fixed SFT base).
- **GRPO removes the value model.** It samples G completions per prompt and sets A_i = (r_i - mean(r)) / std(r). It keeps clipping and the KL term, and with verifiable rewards it needs no reward model either. The cost: no token-level credit assignment.
- **GRPO's 1/|o_i| normalization causes length inflation.** Negative-advantage tokens in long responses are penalized less, so once accuracy plateaus the model drifts toward *longer wrong answers*. DAPO normalizes by total tokens across the group. Dr. GRPO drops the term (and the std division). Asymmetric clip bounds give low-probability tokens room to grow.
- **On-policy distillation gives dense, on-policy supervision.** The student samples, and the teacher scores each token under reverse KL (KL(S||T), which is mode-seeking). It is compute-efficient, works well under low LoRA rank, and has no reward model to hack. Self-distillation (the same model, with the answer in its prompt) and multi-teacher distillation (per-domain experts) address the need for a strong teacher.

## Detailed Notes

### Recap, Disclaimers and Notation Conventions [00:05–06:34]
- Training pipeline recap from Lecture 03: **pretraining** (trillions of tokens, data mixtures, cross-entropy next-token loss, plus mid-training and long-context training), then **SFT** (cross-entropy on output tokens only, to make the model useful), then **preference tuning** and **reasoning**. The last two use RL, and their losses were deliberately left for this lecture.
- Remediation when the math feels heavy: focus on *why* each piece is needed, review any unfamiliar symbols, and interpret formulas from first principles.
- Notation pitfalls across papers:
  - Papers often write the probability ratio as `r`, which clashes with reward. This course writes it as **rho**.
  - Several policies exist (current, old, reference), and papers mix up their notation. Watch the subscripts on every pi.
  - Papers often name an objective to *maximize* `L`. In the PPO paper, L is an objective, not a loss.

### RL Refresher and the Mapping to LLMs [06:35–14:55]
- Classic RL: an **agent** in a **state** chooses an **action** via a **policy** pi_theta, receives a **reward**, and moves to a new state. The goal is to maximize the cumulative reward.
- LLM mapping at the token level: the agent is the LLM, the state is the input so far, the action is the next token, and the policy is the output distribution pi_theta.
- Token-level rewards are hard to define, so in practice the setup is at the **completion level**: state = prompt x, action = full response y, and pi_theta(y|x) = probability of the whole response. The probability of a full response is tiny, so implementations use log-probabilities for numerical stability.
- There are two reward regimes:
  - **No absolute ground truth** (tone, helpfulness). A reward model is trained on pairwise human preferences with the **Bradley-Terry** formulation. This is **RLHF**. The reward model is trained once and then frozen, so no human is in the loop for each generation.
  - **Verifiable answers** (a known math solution, code passing test cases). The check is deterministic. This is **RLVR**, mostly used for reasoning.
- Loop: prompt → LLM samples a completion → the frozen reward model or verifier scores (prompt, completion) → update the LLM to increase expected reward. For reasoning, only the final answer is checked.

### Deriving the Policy Gradient [14:57–25:00]
- Objective: `J(theta) = E_{tau ~ pi_theta}[R(tau)] = integral R(tau) pi_theta(tau) d tau`. In LLM terms, the expectation is over prompts x ~ D, then responses y ~ pi_theta(.|x).
- Gradient refresher: the direction and magnitude of steepest increase, i.e. the vector of partial derivatives over x in R^n.
- Derivation (blackboard):
  - R is frozen, and only pi_theta depends on theta, so (under regularity assumptions) `grad J = integral R(tau) grad pi_theta(tau) d tau`.
  - **Log-derivative trick:** `grad log f = grad f / f`, so `grad pi_theta = pi_theta * grad log pi_theta`.
  - Result: **`grad J = E_{tau ~ pi_theta}[ R(tau) * grad log pi_theta(tau) ]`**.
- Interpretation: positive reward pushes the action's probability up, and negative reward pushes it down.
- Update: sample y ~ pi_theta(.|x), compute r(x, y), compute g = r * grad log pi_theta(y|x), then **theta <- theta + alpha * g** (gradient ascent, because we maximize).
- Unlike pretraining and SFT, this is **on-policy**: responses must be freshly generated by the current model, not taken from a fixed dataset.

### Importance Sampling: Reusing Expensive Rollouts [25:00–33:01]
- Generation is autoregressive (token in, token out, repeat) and cannot be parallelized, so rollouts dominate the cost.
- Rewrite the objective under a fixed sampling policy:
  `E_{tau ~ pi_theta}[R] = integral R * (pi_theta/pi_fixed) * pi_fixed d tau = E_{tau ~ pi_fixed}[ R(tau) * pi_theta(tau)/pi_fixed(tau) ]`.
- The **importance sampling ratio** rho = pi_theta / pi_fixed reweights rewards so that updates on old samples remain mathematically valid.
- A common question: "we still compute pi_theta(tau)". The answer is that *evaluating* a known completion is a single parallel forward pass (masked self-attention in a decoder-only model, teacher-forced), which is cheap. *Generating* it is sequential and expensive. Generate once with the fixed policy, then reuse those completions across several training steps.

### Three Challenges of Vanilla Policy Gradients [33:05–40:26]
1. **High-variance gradients (no baseline).** Example: a good answer gets reward 101 and a bad one gets 100. Both trigger large "increase probability" updates, differing only slightly. Training eventually converges, but noisily. Subtracting an expected reward for the state (e.g. 100.5, giving +0.5 and -0.5) gives much lower-variance gradients on toy examples.
2. **No token-level credit assignment.** Example: Teddy is in a sealed box that is moved to the kitchen. The model answers "Teddy climbs out of the box → walks to the kitchen → answer: kitchen". The answer is right but the reasoning is wrong, and a completion-level reward reinforces every token, including the wrong steps.
3. **No constraint on policy drift.** The post-SFT policy is already good, and drifting risks regressing on previously learned tasks. Rewards are also imperfect proxies, which invites **reward hacking**. Analogy: a lecturer optimizing applause intensity might spend two hours telling unrelated jokes.

### PPO: Advantages and the Value Function [40:27–51:00]
- **Proximal Policy Optimization** maximizes **advantages** instead of raw rewards, while staying **proximal** (the first P) to the previous policy.
- Advantage asks how much better a response is than what we would expect for this prompt. Worked example: "Teddy is in a box. Where is Teddy?" → "in the box", with completion reward +1. The expected final reward after each prefix might be 0.6 → 0.7 → 0.95 ("box") → 1. The naive advantage of "box" is V(with box) - V(without box) = 0.95 - 0.7 = **+0.25**.
- **Value function** `V(x, y_<t) = E_{y_>=t ~ pi_theta}[ r(x, y) ]` is the expected final reward if you continue sampling from the current policy from this partial completion. It is defined per token. It is trained to predict the final reward from (prompt, partial completion), and it must be **trained jointly with the policy** because its target depends on that policy. It typically shares a backbone, with the total loss = policy objective + value loss.
- The reward model is trained *beforehand*, while the value model is trained *during* RL.
- "Advantage = V_t - V_{t-1}" is only a simplification, because a token can also set up future tokens to succeed. Analogy: teaching a friend a concept helps them ace this exam, but also sets them up for later exams, a career, maybe becoming a billionaire. Only part of that later success belongs to your teaching. **Generalized Advantage Estimation (GAE)** links future values back to each token (mentioned as out of scope).

### PPO: Clipping, the KL Penalty and the Three Policies [51:04–01:07:15]
- Reusing a batch means optimizing **E[rho_t * A_t]** with rho_t = pi_theta / pi_old, which again risks large deviations.
- **Clipping intuition** (plot of J against rho):
  - If A > 0, J grows linearly with rho, so the gradient always pushes probability up without limit. Clipping at 1+eps creates a **zero-gradient region**: once the policy has moved far enough, there is no further incentive.
  - If A < 0, the mirror image applies, with a floor at 1-eps. This is the `min(rho*A, clip(rho, 1-eps, 1+eps)*A)` form on the slide.
- **KL divergence:** `KL(p||q) = sum_x p(x) log(p(x)/q(x))` (an integral in the continuous case). It assumes p is the true distribution. The penalty term is beta * KL(pi_theta || pi_ref).
- **Three policies:** pi_ref is the fixed base/SFT model. pi_old generated the current batch and is refreshed each round (generate batch → it becomes pi_old → several updates → regenerate). pi_theta is the policy being updated. Clipping constrains pi_theta against pi_old (an iteration-level constraint), and KL constrains it against pi_ref (an absolute constraint). Many methods use both. The full KL sums over the vocabulary and is expensive, so implementations use estimators.
- **Link to DPO (Lecture 03):** `L_DPO = -E[log sigma(r_w - r_l)]` with implicit reward r = beta * log(pi_theta/pi_ref). The sigmoid saturates, so with a **large beta** a small deviation from pi_ref already pushes the argument into the saturated region near 1, leaving little incentive to deviate further. A small beta needs a much bigger gap. It is the **same beta** as the KL-penalty coefficient: higher beta keeps the policy closer to the reference.
- PPO recap: the value-function advantage handles noisy gradients and token-level credit, and clipping plus KL handle drift. The big cost is **training and hosting a value model** alongside the policy.

### GRPO: Group-Relative Advantages Without a Value Function [01:07:16–01:18:20]
- **Group Relative Policy Optimization:** for each prompt, sample **G completions** at positive temperature, score each one, and standardize: **A_i = (r_i - mean(r_1..r_G)) / std(r_1..r_G)**. The group mean acts as the baseline, so no value function is needed.
- It keeps clipping (against pi_old) and adds the KL term to pi_ref **directly in the objective**. PPO commonly folds the KL penalty into the reward/advantage instead, and it varies from paper to paper.
- Models in play:

  | Model | PPO | GRPO |
  |---|---|---|
  | Policy | trained | trained |
  | Value model | trained jointly | none |
  | Reward model | frozen (pretrained) | frozen, optional (verifiers for math/code) |
  | Reference model | frozen | frozen |

- Formula anatomy: both share the ratio rho and the clipping. The difference is the advantage. GRPO writes A_{i,t}, so it *can* be token-level, but in practice it is completion-level (a function of i only), because token-level would need per-token labels. PPO's advantage is token-level, via the value function and GAE.

### GRPO Pitfalls and Fixes: Length Bias, DAPO, Dr. GRPO [01:18:26–01:25:14]
- In the GRPO math/reasoning experiments, accuracy rises and then plateaus while **average response length keeps increasing**.
- Cause: the per-response **1/|o_i|** factor. A token's contribution is scaled up in short outputs and down in long ones. Positive-advantage short answers get a big push up, but **negative-advantage long answers get only a slight push down**. Among bad answers, the model therefore prefers long ones, so length grows once correctness stops improving.
- Fixes:
  - **DAPO** gives every token equal weight by normalizing by the total token count across all outputs in the group.
  - **Dr. GRPO** ("GRPO done right") removes the length normalization.
  - **Removing the std division**: per-prompt reward std varies with problem difficulty, which introduces a bias.
  - **Asymmetric clipping (different eps_low / eps_high)**: with a symmetric eps (e.g. 0.2), a token with probability 0.001 can barely grow, which discourages exploration and diversity. A higher upper bound fixes this.
- GRPO recap: gradients are less noisy (group baseline), and drift is handled by clipping and KL. But there is **no token-level credit assignment**.

### Why Credit Assignment Still Matters [01:25:20–01:29:00]
- Shervine takes over. With outcome-only verifiable rewards, every token in a completion gets the same advantage, whether the intermediate step was right or wrong (e.g. "Teddy climbs out" is still rewarded when the final answer is "kitchen").
- Averaged over many samples, the model can still learn the right behavior, but the per-step signal is noisy and learning is slow and long-horizon.
- **Process supervision** (step-level labels, as in the paper the GRPO formula comes from) needs dedicated labeling. Ambiguity recurses within a step ("is the error that Teddy *walks*, or that he goes *to the kitchen*?") down to the token level, and a per-token reward model would be hard to train. It also means maintaining yet another model, which is exactly what moving away from PPO was meant to avoid.
- Desiderata: (1) stay **on-policy**, (2) get **token-level** signal, ideally via next-token prediction, (3) train **no additional model**. Instead, borrow a strong existing model. This points to distillation.

### On-Policy Distillation and Reverse KL [01:29:00–01:39:15]
- KL refresher: it is asymmetric. Read **KL(P||Q)** as "in a world governed by P, how bad is it to approximate with Q?" Classic distillation uses KL(T||S) (the teacher's world).
- On-policy means the student's world, so the loss is the **reverse KL, KL(S||T) = sum_i s_i log(s_i / t_i)**:
  - t_i > 0 but s_i ≈ 0: a small contribution. Reverse KL is *forgiving* of the student missing teacher mass.
  - t_i ≈ 0 but s_i > 0: a huge penalty.
  - Combined with a student that has fewer degrees of freedom than the teacher, this makes it **mode-seeking**: the student learns the teacher's peaks. Shervine notes the original paper used a mix of both directions, so reverse KL is not obviously the better choice.
- Procedure: the student generates a completion, then the teacher is run **teacher-forced** on prompt + student tokens and judges at each position how plausible the student's token is. Teddy example: "Teddy" is fine, but "climbs" is a low-probability token for the teacher and gets penalized. "walks" is *not* penalized, because once "climbs" is in context the teacher treats Teddy as able to move. The signal is conditional on the student's own prefix.
- Benefits: **dense** (token-level) and **on-policy** supervision (unlike SFT). It gives more performance per unit of compute. In the Thinking Machines blog's LoRA-rank ablations, SFT followed by on-policy distillation largely closes the gap that low-rank SFT leaves, so it is friendly to tight parameter budgets. There is **no reward model to hack**: driving the loss to 0 just means matching the teacher.
- Limitations: (1) you need a teacher, and a frontier model may have nobody better to learn from. (2) The teacher's distribution is not ground truth like GRPO's verifiable labels, and it may be imperfect or miss parts of the target domain.

### Self-Distillation and Multi-Teacher On-Policy Distillation [01:39:16–01:43:18]
- **Self-distillation:** the teacher's input is assembled freely and teacher-forced, so you can put privileged information in its prompt, such as the full answer and its derivation, then ask it to answer again. This gives a well-informed token distribution from the **same model**, with no separate teacher.
- When to use on-policy distillation: frontier labs might use GRPO-style RL with hard labels for the "pro" tier and OPD for faster "flash" models. GLM-5 (Lecture 03) used it to avoid forgetting previously learned knowledge by distilling from its own earlier checkpoints.
- **Multi-teacher on-policy distillation:** train per-domain experts with verifiable-reward RL, then distill the student against the expert for each domain. A single RL run across all objectives tends to cause forgetting and parameter interference across objectives, and the multi-teacher approach was shown to be more efficient.

## Notable Quotes
- "Please don't be intimidated by the big formulas." — Afshine [00:59]
- "Evaluating the policy is different with generating a rollout... This is expensive. This is cheap." — Afshine [30:12]
- "If I were to only optimize for that... maybe I would just spend an hour or two hours making jokes that are not related to the class. I would still receive claps." — Afshine, on reward hacking [38:30]
- "If you were to read the PPO paper, please be careful. L is not a loss. It is an objective function." — Afshine [01:06:26]
- "Since there is no reward model, there is nothing to hack." — Shervine [01:38:01]

## Concepts Introduced
- [[Policy Gradients]] — grad J = E[R * grad log pi_theta], applied by gradient ascent
- [[Importance Sampling Ratio]] — rho = pi_theta/pi_old, which lets one batch of rollouts serve many updates
- [[Reward Hacking]] — the policy exploits an imperfect reward proxy instead of the true goal
- [[Token-Level Credit Assignment]] — attributing outcome reward to the individual tokens and steps responsible
- [[PPO]] — clipped, advantage-based policy optimization with a jointly trained value model
- [[Value Function]] — expected final reward from a partial completion under the current policy
- [[Advantage Function]] — how much better than the baseline an action or response is
- [[Clipped Surrogate Objective]] — min(rho*A, clip(rho, 1±eps)*A), which zeroes the gradient once the policy moves far enough
- [[KL Divergence]] — asymmetric distribution distance, used as a penalty against pi_ref
- [[Group Relative Policy Optimization]] — group-standardized completion-level advantages, no value model
- [[DAPO]] — GRPO variant with token-sum normalization and asymmetric clipping
- [[DrGRPO]] — GRPO done right: drops the length and std normalization
- [[On-Policy Distillation]] — the teacher scores student-generated tokens via reverse KL
- [[Reverse KL Divergence]] — KL(S||T), a mode-seeking loss that is forgiving of missed teacher mass
- [[Self-Distillation]] — the same model, given the answer in context, acts as its own teacher

## Connections to Other Lectures
- **Lecture 03 (LLM Training):** gives the formal loss behind the preference-tuning (RLHF), reasoning and OPD stages introduced there. Connects the Bradley-Terry reward model and DPO's beta to the KL coefficient. GLM-5 reappears as an OPD case study.
- **Lecture 02 (LLMs):** temperature > 0 sampling is what makes GRPO's G completions diverse.
- **Lecture 01 (Transformers):** masked self-attention with teacher forcing is why scoring a completion is cheap while generating one is expensive.
- **Lecture 05 (LLM Systems):** rollout cost and inference optimizations (KV caching, speculative decoding) are the bottleneck that importance sampling works around.
- **Lecture 07 (LLM Evaluation):** reward models and LLM judges share the same proxy and hacking risks.
- **cs336:** the alignment/RL lectures cover the same PPO → GRPO progression from an implementation angle.

## Open Questions
- How much does GAE's token-level credit matter in practice for LLMs, compared with GRPO's completion-level advantages plus scale?
- Is reverse KL actually preferable to forward or mixed KL for on-policy distillation? The original paper mixed both.
- How well does self-distillation with an answer in context generalize when the "answer" is a noisy or partial solution?
- Can token-level credit assignment be had cheaply (e.g. via teacher log-probs) while still optimizing a verifiable outcome reward, combining GRPO and OPD?
- What determines the right G (group size) and the eps_low / eps_high asymmetry for exploration-heavy reasoning tasks?
