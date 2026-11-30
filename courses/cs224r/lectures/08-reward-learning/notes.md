---
type: Lecture Notes
title: "Reward Learning"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "08"
video: https://youtube.com/watch?v=PDIxDhA9Z6Y
slide_url: https://cs224r.stanford.edu/spring_2025/slides/08_cs224r_reward_learning_2025.pdf
tags: [reinforcement-learning, reward-learning, offline-rl, conservative-q-learning, goal-classifiers, preference-learning, rlhf, rlaif, gan]
timestamp: 2025-04-25T00:00:00Z
---

# Reward Learning

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=PDIxDhA9Z6Y)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/08_cs224r_reward_learning_2025.pdf)

## TL;DR
The lecture first finishes offline RL by completing the IQL discussion and introducing Conservative Q-Learning (CQL), which adds a penalty that pushes down Q-values on out-of-distribution actions while pushing up Q-values on dataset actions. It then turns to a question every earlier lecture took for granted: where do rewards come from? Outside games, rewards are hard to write down, and imitation learning ignores outcomes. Two families of reward learning are covered. (1) Goal classifiers turn examples of success into a reward, but a fixed classifier gets exploited by the policy. The fix is to keep adding policy-visited states as negatives, which is exactly a GAN. (2) Preference-based reward learning fits a reward model from pairwise human comparisons with a Bradley-Terry-style sigmoid objective. This is the basis of RLHF for language models, and RLAIF replaces the human with an AI judge. The message of the lecture is that rewards cannot be taken for granted.

## Key Takeaways
- **IQL's asymmetric loss belongs on V, not Q.** Regressing V toward the upper expectile of Q values approximates a policy better than the behavior policy. Doing the same for Q would regress toward lucky next states, which optimizes for luck the agent cannot control, so Q keeps a plain L2 loss.
- **CQL penalizes Q-values instead of constraining the policy.** It adds $\alpha\,\mathbb{E}_{a\sim\mu}[Q]$ (push down) minus $\alpha\,\mathbb{E}_{a\sim D}[Q]$ (push up on data) to the critic loss. With a max-entropy regularizer on $\mu$, the first term becomes a log-sum-exp over actions, so $\mu$ never has to be built. The result lower-bounds the policy value in expectation on dataset states, and $\alpha$ sets how pessimistic the critic is.
- **Task specification is the hard part.** Real tasks (pouring water, dialogue, driving) have no natural scalar reward. Proxies such as click-through rate are lossy, and imitation ignores outcomes and may be infeasible to demonstrate.
- **A fixed goal classifier is a reward that can be hacked.** The policy seeks states the classifier was never trained on and wrongly rates as good. This is the same out-of-distribution exploitation problem as in offline RL.
- **Adding visited states as negatives, with 50/50 balancing, stabilizes it.** Mislabeled true positives are tolerable because balanced training keeps the output for true successes above 0.5. This is a GAN with the classifier as discriminator and the policy as generator. In the robotics example, 50 demos gave 26% success with direct imitation and 62% with RL against a learned classifier.
- **Preferences are easier to give than scores.** Fit $r_\theta$ so that $\sigma(r_\theta(\tau_w)-r_\theta(\tau_l))$ is the probability the winner is preferred, and maximize its log-likelihood. For LLMs the K trajectories share a prompt and the human ranks them, which yields $\binom{K}{2}$ pairs.
- **RLHF and RLAIF are the same recipe at scale.** Pretrain, SFT, then gather preferences, train a reward model and run RL (commonly PPO). RLAIF swaps the human for a model asked, for example, which response is less harmful, on the premise that critique is easier than generation.

## Detailed Notes

### Recap: Offline RL and why IQL's loss is asymmetric only for V [00:00–07:23]
Offline RL learns a policy from a fixed dataset collected by an unknown behavior policy $\pi_\beta$, so the learner faces distribution shift. Querying the Q-function on actions sampled from the learned policy that the data never covers causes overestimation (a randomly initialized Q is higher somewhere off-support, and the policy chases it). IQL avoids the problem by never querying beyond dataset actions. It learns V and Q using only dataset $(s,a,s')$.

Plain TD updates on the data would give $V^{\pi_\beta}$ and $Q^{\pi_\beta}$, which cannot improve much on the behavior policy. IQL therefore fits V with an asymmetric (expectile) loss, so V leans toward the larger Q values (the better actions) instead of the average:
$$\hat V \leftarrow \arg\min_V \mathbb{E}_{(s,a)\sim D}\big[\ell_\lambda^2(V(s)-\hat Q(s,a))\big],\qquad \hat Q \leftarrow \arg\min_Q \mathbb{E}_{(s,a,s')\sim D}\big[(Q(s,a)-(r+\gamma \hat V(s')))^2\big]$$
The new point this lecture makes is why Q uses a symmetric L2 loss. There are two sources of randomness: which action is taken (which should be exploited) and which next state results (which cannot be controlled). Using an asymmetric loss on the Q target would regress toward lucky next-state values (the worked example has $Q(s,a_3)=-5$ while the sampled next state has value about 0). That optimizes for a "more lucky" policy, not a better one. Q is still needed because it is what ranks actions for advantage-weighted regression.

### Conservative Q-Learning: pessimism off-support [07:23–18:24]
Second offline approach: keep querying the policy's actions, but discourage overestimation by pushing down Q-values on out-of-distribution actions, so the critic is conservative outside the data and accurate inside it.

Version 1 adds a push-down term with a distribution $\mu(a|s)$ chosen adversarially to have high Q (the policy will seek out high-Q actions):
$$\hat Q^\pi=\arg\min_Q\max_\mu\ \mathbb{E}_{(s,a,s')\sim D}\big[(Q(s,a)-(r+\gamma\mathbb{E}_{a'\sim\pi}[Q(s',a')]))^2\big]+\alpha\,\mathbb{E}_{s\sim D,a\sim\mu}[Q(s,a)]$$
For large enough $\alpha$, $\hat Q^\pi\le Q^\pi$ everywhere (a lower bound), but this is too pessimistic because it also pushes down on in-data actions where there is plenty of data. Version 2 cancels that by adding $-\alpha\,\mathbb{E}_{(s,a)\sim D}[Q(s,a)]$ (push up on dataset actions). The pointwise bound is lost, but we still get $\mathbb{E}_{\pi(a|s)}[\hat Q^\pi]\le\mathbb{E}_{\pi(a|s)}[Q^\pi]$ for all $s\in D$. This is **Conservative Q-learning (CQL)**; the derivation is left to the CQL paper, and $\alpha=0$ does not work.

Student questions clarified several points. $\alpha$ controls pessimism, so use a smaller one if you expect good generalization off-support. $\mu$ is not the executed policy, only a device that seeks large Q-values. Unlike behavior cloning, CQL uses reward information and can do considerably better. Full algorithm: (1) update $\hat Q^\pi$ with $\mathcal{L}_{CQL}$ on $D$; (2) update $\pi$ (argmax for discrete actions, a gradient step $\theta\leftarrow\theta+\eta\nabla_\theta\mathbb{E}_{s\sim D,a\sim\pi_\theta}[\hat Q^\pi]$ for continuous actions); repeat.

### Removing mu: the log-sum-exp form and an application [18:24–24:46]
Maximizing over $\mu$ alone would collapse onto the single largest-Q action. Adding an entropy regularizer $R(\mu)$ keeps $\mu$ broad, and the optimum has a closed form, $\mu(a|s)\propto\exp(Q(s,a))$. The push-down term then becomes
$$\mathbb{E}_{s\sim D,a\sim\mu}[Q(s,a)]=\log\sum_a\exp(Q(s,a))$$
so the final objective is $\mathcal{L}_{critic}+\alpha\,\mathbb{E}_{s\sim D}[\log\sum_a\exp Q(s,a)]-\alpha\,\mathbb{E}_{(s,a)\sim D}[Q(s,a)]$, with no explicit $\mu$ (continuous actions need sampling to approximate the sum). **You implement CQL in homework 3.**

Application: LinkedIn's notification policy (Prabhakar et al. '22). They applied CQL terms to a DQN objective, trained offline and ran an online A/B test against the existing system and double DQN. Reported results were higher click-through rate, fewer total notifications and a slight increase in weekly active users. Why be conservative at all? Because outside the data support you cannot collect more data, so extrapolated Q-values are unreliable. Summary of offline RL: online data is expensive, overestimation from the $\pi_\beta$/$\pi_\theta$ shift is the key challenge, and offline RL can beat (filtered) imitation by stitching together good behavior.

### Where do rewards come from? [24:47–28:13]
Games give a score for free. Real-world tasks do not. For a pitcher-to-cup pouring task you would have to represent where the water is, whether it spilled and whether it reached the cup. A chatbot never receives "reward 10", and driving mixes road rules with comfort. Proxies (a human giving 1 for success, click-through rate) are common but have real downsides. Imitation learning needs no reward, but it mimics actions without reasoning about outcomes, the expert may have different degrees of freedom, and demonstrations may be impossible to provide. Reward learning asks what the expert or human is actually trying to achieve, much as small children infer the objective and help. The lecture covers two routes, example goals and human preferences.

### Goal classifiers and their failure mode [28:13–32:58]
Idea: provide examples of success (states in goal set $G$) and failure, train a binary classifier with labels $\mathbb{1}(s_i\in G)$, then run RL with its output as reward (pencil case behind a notebook is the example). Students point out the reward is sparse. The sharper problem is that the policy can visit states unlike the training examples, where the classifier is inaccurate and often optimistic, so RL finds states "the classifier wasn't trained on" and exploits its weaknesses. The lecturer links this to offline RL and CQL, where optimizing against an imperfect learned function also exploits its errors.

### Adversarial goal classifiers: the fix and its subtleties [32:58–41:17]
Algorithm: (1) collect initial positives $D^+$ and negatives $D^-$; (2) train the classifier on both, balanced 50/50; (3) roll out $\pi$; (4) update $\pi$ with the classifier reward; (5) add visited states to the negatives, $D^-\leftarrow D^-\cup\{s_t\}$; repeat. Being conservative (labeling everything visited as failure) means the classifier tightens around whatever the policy exploits.

Concerns raised and answered in the discussion:
- **Overfitting to a few positives**: regularize the classifier (even standard regularizers encourage smoothness).
- **Negatives swamping the data**: rebalance to 50/50, or the classifier predicts negative everywhere.
- **False negatives** (the policy reaches real successes that get labeled negative): if half the batch is true positives and, say, 40% of the other half is mislabeled, the classifier still outputs $p>0.5$ for true successes provided some true negatives remain. It is exactly 0.5 only if the negatives are all mislabeled.
- The probability can be used directly as a soft reward. No extra labels are assumed after the initial set, though labeling a few online states can help stabilize training.
- This is a GAN: the classifier is the discriminator and the policy is the generator.

### Robotics example, GANs and recap [41:17–45:04]
Sharma, Ahmed, Ahmad and Finn ('23, Self-Improving Robots): 50 demonstrations, final states used as success examples, replay buffer initialized with the demos. Direct imitation gets **26%** success. RL against the learned classifier gets **62%**. Regularizing the classifier was important. GAN aside: train a classifier to separate real from generated data, then train the generator to fool it. At convergence the generator matches $p(x)$. Examples shown are VQ-GAN images and Phenaki video (an astronaut on Mars). The same idea extends beyond goals: using all demo states as positives and all policy states as negatives learns a full reward over state distributions. Pros: practical framework for task specification. Cons: adversarial training can be unstable (GAN regularization tricks transfer), and examples of desired behavior or outcomes are required.

### Learning rewards from preferences [45:04–53:58]
Instead of demos or goals (or in addition), ask humans to judge rollouts. "How good is this trajectory?" is hard to answer, while "which trajectory is better?" is easy (shown with 2D paths to a star). Given winner $\tau_w\succ\tau_l$ (full or partial rollouts), we want $\sum_{(s,a)\in\tau_w}r_\theta(s,a)>\sum_{(s,a)\in\tau_l}r_\theta(s,a)$, with $r_\theta$ a neural network mapping a state-action to a scalar. Define the preference probability with a sigmoid and maximize log-likelihood:
$$P(\tau_a\succ\tau_b)=\sigma\big(r_\theta(\tau_a)-r_\theta(\tau_b)\big),\qquad \max_\theta\ \mathbb{E}_{\tau_w,\tau_l}\big[\log\sigma(r_\theta(\tau_w)-r_\theta(\tau_l))\big]$$
Humans are classifying which trajectory is better, so the reward should be discriminative too. A student noted the objective ignores how much better one trajectory is. The answer was that with many pairwise labels or rankings, the transitive structure forces larger reward gaps for more distant pairs, and ranking whole batches makes this more explicit.

### Complete algorithm, RLHF pipeline and examples [53:58–01:02:22]
(1) Sample batches of $k$ trajectories and have humans rank them. For LLMs all $k$ share the same prompt, since comparing across different starting points is ill-posed (a shorter path may just have an easier start). (2) Compute $r_\theta(\tau_1),\dots,r_\theta(\tau_k)$. (3) For all $\binom{k}{2}$ pairs, compute the gradient of the log-sigmoid loss. (4) Update $\theta$. This can run on a fixed dataset or inside the online RL loop (roll out, rank, update reward, update policy, repeat).

Examples: Christiano et al. '17 learned a simulated backflip with about **900** preference queries in the loop of RL. Sadigh et al. '17 learned how to weight driving factors such as lane keeping, speed and collision avoidance. For LLMs the pipeline is (1) large-scale next-token pretraining on mixed-quality data, (2) supervised fine-tuning on higher-quality (prompt, response) pairs (essentially imitation), (3) RLHF: 3a gather preference data (or reuse existing datasets), 3b train a reward model $r(x,y)$, 3c run RL to maximize it, commonly PPO. The state $x$ is often the whole history, with the next response treated as the action, which is a cruder but simpler formulation than a fully sequential one. Details follow in next week's guest lecture.

### RLAIF, summary and unsupervised RL [01:02:22–01:05:49]
RLAIF asks a strong model "which response is less harmful?" (Constitutional AI, Bai et al. '22). The key insight is that critique is easier than generation. Summary: rewards cannot be taken for granted. Goal and demo methods are practical but adversarial training is finicky and they need examples. Preferences are easy to give, deployed at scale, but may need supervision in the loop (more human time). The thought exercise asks what other feedback could work (for example, verbal feedback such as "helpful but kind of mean"). Final aside: unsupervised RL, where agents propose their own goals. One example is asymmetric self-play between a goal-setter and a goal-reacher (Sukhbaatar et al. '18).

## Notable Quotes
- "The RL algorithm will seek out states that the classifier thinks are good, and it might simply find states that the classifier wasn't trained on." [00:30:48]
- "Critique is often easier than generation." [01:03:15]
- "These relative preferences are often easier to provide than evaluating absolute performance of a trajectory." [00:46:22]
- "If we use an asymmetric loss [on Q], we'd be optimizing for not a better policy, but a more lucky policy." [00:05:57]
- "Rewards cannot be taken for granted." [01:03:46]

## Concepts Introduced
- [[Conservative Q-Learning]] — offline RL critic with a penalty pushing down Q on OOD actions and up on data actions
- [[Implicit Q-Learning]] — offline RL method that learns V with an expectile loss and avoids querying off-support actions
- [[Expectile Regression]] — asymmetric L2 loss that estimates an upper expectile of a target
- [[Offline Reinforcement Learning]] — learning a policy from a fixed dataset without online collection
- [[Overestimation Bias]] — inflated Q-values from querying OOD actions
- [[Reward Learning]] — inferring a reward function from human supervision instead of hand-specifying it
- [[Success Classifier Reward]] — binary goal classifier whose output is used as the RL reward
- [[Adversarial Reward Classifier]] — classifier retrained with policy-visited states as negatives to avoid exploitation
- [[Generative Adversarial Network]] — discriminator/generator game, which the adversarial classifier mirrors
- [[Preference-Based Reward Learning]] — learning a reward from pairwise trajectory comparisons
- [[Bradley-Terry / Elo Rating]] — sigmoid of reward difference as preference probability
- [[Reward Model]] — learned model $r(x,y)$ scoring responses
- [[RLHF]] — pretrain, SFT, reward model, RL pipeline
- [[RLAIF]] — preference labels from an AI judge instead of humans
- [[Unsupervised Reinforcement Learning]] — agents propose their own goals, e.g. asymmetric self-play

## Connections to Other Lectures
- **CS224R 07 (Offline RL):** direct continuation. IQL's expectile loss is revisited and CQL is the second offline method. CQL is part of HW3.
- **CS224R 02 (Imitation Learning):** imitation needs no reward but ignores outcomes. Reward learning infers the intent behind demos, and SFT is the imitation step of RLHF.
- **CS224R 05/06 (Off-policy actor-critic, Q-learning):** the CQL critic update modifies the standard Bellman critic loss. DQN with CQL terms was used in the LinkedIn study.
- **CS224R 09 (Preference Optimization, guest Archit Sharma):** next lecture takes the preference reward model and RLHF to DPO and beyond.
- **CS224R 10 (RL for reasoning):** replaces learned reward models with verifiable rewards, avoiding the exploitation problem seen here.
- **CS224R 12/14 (Goal-conditioned RL, Exploration):** goal classifiers and self-play goal setting connect to goal-conditioned RL and curiosity.
- **cs4756 (Cornell Robot Learning):** overlaps on inverse RL, adversarial imitation (GAIL) and reward learning from preferences.
- **cme295 lecture 04 and cs336 lectures 15-16:** the RLHF reward model, the PPO stage and reward hacking of learned rewards.

## Open Questions
- How can the adversarial classifier stay stable without extra human labels as the policy visits more mislabeled true positives? When does the $p>0.5$ argument break down?
- The pairwise objective ignores preference strength. When do rankings and transitivity recover it, and when are explicit scalar or magnitude labels needed?
- How should $\alpha$ in CQL be chosen without online evaluation, and how much generalization off-support does pessimism sacrifice?
- Reward models learned in the loop of RL can themselves be exploited. How much online human or AI labeling is needed to keep them accurate?
- What forms of supervision beyond goals, demos and preferences (verbal feedback, corrections) can be turned into a reward?
