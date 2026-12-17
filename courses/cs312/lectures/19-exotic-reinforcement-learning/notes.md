---
type: Lecture Notes
title: "Exotic: Reinforcement Learning (Deep Policy Gradients)"
course: "CS 312 Deep Learning Alchemy"
university: Stanford
lecture_id: "19"
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_12.pdf
tags: [reinforcement-learning, policy-gradients, variance-reduction, off-policy, exploration, reward-hacking, rlhf]
timestamp: 2026-12-01T00:00:00Z
---

# Exotic: Reinforcement Learning (Deep Policy Gradients)

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_12.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
This lecture starts the "exotic" unit. The model now makes its own data by sampling actions, and it gets a reward instead of a loss. Training still uses gradient descent, but the behavior is very different. The policy gradient handles a reward that we cannot differentiate, but sampling brings three problems. Gradients have high variance, the sampler may not match the learner, and the sampler may stop exploring. The lecture treats each problem in turn, with baselines and GAE, then importance sampling, clipping, and score centering, then curiosity and diversity. It ends with reward hacking. A proxy or learned reward may not match what we want, and the slides say there are not many good fixes yet.

## Key Takeaways
- **RL differs from supervised learning in two main ways.** Inputs depend on the current policy and its past actions. The objective also appears only through interaction with a reward function, so there is no ground truth output to match.
- **The log-gradient trick gives a gradient for a reward we cannot differentiate.** The result is $\nabla_\theta \mathbb{E}_{x\sim\pi}[f(x)] = \mathbb{E}_{x\sim\pi}[f(x)\nabla_\theta \log \pi(x)]$. In plain terms, we raise the log likelihood of trajectories with high reward. For each action, the weight is the reward that comes after it.
- **Variance reduction trades bias for variance, or it changes the reward itself.** Baselines and value functions add no bias when training is on-policy. Bootstrapping and GAE add bias but cut variance more. Discounting and reward shaping change the objective directly.
- **A sampler that differs from the learner breaks the plain gradient.** Importance sampling fixes the expectation, but rare samples get huge weights. Clipping and score centering accept some bias to keep variance down. In the plot on slide 56, score centering beats importance sampling when the sampler uses heavy quantization.
- **A baseline is not free once training goes off-policy.** Adding a constant changes the expected gradient. The sign of that constant decides whether the policy clones the sampler or drifts away from it. Score centering restores baseline invariance, but the gradient stays biased.
- **RL tends to collapse onto one mode, so exploration needs an explicit push.** Count bonuses and entropy bonuses are the simple forms. Curiosity and DIAYN define smarter targets through extra prediction tasks. The slides still call pre-training the more effective method in practice, because forward KL rewards broad coverage.
- **Reward hacking looks close to unavoidable.** Proxy rewards, learned reward models, coding errors, and vague goals all make the train reward differ from the test reward. KL regularization acts much like early stopping. Adversarial rewards cannot be hacked in principle, but their training dynamics are much worse.

## Detailed Notes

### Framing and Outline [slides 1–10]
- This is the exotic unit, and the topic is reinforcement learning. Thursday is the last class, with an RL quiz and no finals.
- The course so far covered pre-training as supervised learning. An environment such as the internet produces data such as documents, and the data updates a model such as a transformer. In RL the policy also acts on the environment. A simulator then produces a state and a reward, such as a position, from the model's own sampled actions.
- Two differences drive everything else. The model samples its own data, and it receives a reward instead of a loss.
- **Difference 1, gradient variance.** Ilyas et al. 2018 measure the average pairwise cosine similarity of ten gradient estimates for TRPO and PPO on the MuJoCo Humanoid task. At iterations 150, 300, and 450 the similarity stays near zero at the standard sample size of 2K state-action pairs. Tight estimates would need far more samples than people use in practice. A second, noisy set of continuous control curves from Haarnoja et al. 2018 carries the label "arbitrary" on the slide.
- **Difference 2, sampler versus learner.** Precision, minibatches, and systems can make the two policies differ (Yao et al. 2025; Thinky 2025). In the GSM8K plots, a BF16 rollout trains fine with every method shown. An FP8 or INT8 rollout makes some methods collapse to zero, while TIS stays near 0.5. The other plot shows mean reward collapsing near step 318 without importance weighting, with a matching KL spike. A true on-policy run, or an off-policy correction, keeps training smooth.
- **Difference 3, exploit versus explore.** Cui et al. 2025 plot validation accuracy rising from about 21% to about 38% while training entropy falls from about 0.58 to near zero. The slide marks 95% of the improvement and 95% of the entropy consumption by roughly 750 steps. The rest of the run adds only about 5% of each. A two-mode diagram makes the same point, because reverse KL fits the tall mode and misses the smaller one, while forward KL spreads mass over both.
- **Difference 4, proxy reward.** Pan et al. 2022 show the proxy reward rising with parameter count past a marked point while the true reward falls. Gao et al. 2022 show proxy scores that keep rising with KL distance from the initial policy, while gold scores peak and then decline.
- The outline has three parts: the policy gradient, sampling (variance, off-policy, exploration), and reward hacking.

### Basics: Bandits and the MDP [slides 11–16]
- **Supervised learning.** The environment samples an input $x_t$ with an output $y_t$. The agent $\pi_\theta$ predicts $\hat{y}_t \sim \pi_\theta(x_t)$, for example next-token probabilities, and it receives a reward $R(y_t,\hat{y}_t)$ such as cross-entropy. The goal is to stay close to the ground truth.
- **Contextual bandits.** The environment samples $x_t$ with no ground truth output. The agent samples an action and receives $R(x_t,\hat{y}_t)$, so the goal is simply to make predictions with high reward.
- **Reinforcement learning** adds dependence across time. The input follows $x_t \sim P(x_{t-1}, y_{t-1})$, so earlier inputs and outputs shape what comes next. The goal is to sample whole trajectories with high reward.
- In Markov Decision Process notation, the agent picks an action from the current state, $a_i \sim \pi_\theta(s_i)$. The action then sets the reward and the next state, $s_i, r_{i-1} \sim P(s_{i-1}, a_{i-1})$. The objective is $\max \mathbb{E}[\sum r_i \mid \pi_\theta]$.
- The summary of the differences: inputs depend on sampling under the current policy and prior actions, and the objective is revealed through interaction with the reward function.

### The Policy Gradient [slides 17–26]
- The course has one tool for improving $\mathbb{E}[\sum r_i \mid \pi_\theta]$, and that tool is gradient descent. The slides note that the policy gradient is not the only RL algorithm, but it is the main one they consider. The hard part is that the reward $f$ may not be differentiable at all.
- **Derivation.** $\nabla_\theta \mathbb{E}_{x\sim\pi}[f(x)] = \sum_x (\nabla_\theta \pi(x)) f(x) = \sum_x \frac{\nabla_\theta \pi(x)}{\pi(x)} \pi(x) f(x) = \sum_x \nabla_\theta \log \pi(x)\, \pi(x) f(x) = \mathbb{E}_{x\sim\pi}[f(x)\nabla_\theta \log \pi(x)]$. The middle step is the log-gradient trick.
- The intuition is short. Increase the log likelihood of trajectories with the highest value of $f$.
- **For RL,** replace $x$ with a trajectory $\tau_t = (s_0, a_0, r_0, s_1, \ldots, r_t)$. The gradient of the trajectory log probability depends only on the actions, $\nabla_\theta \log \pi_\theta(\tau_t) = \sum_{t'=0}^{t} \nabla_\theta \log \pi_\theta(a_{t'} \mid s_{t'})$, because the environment terms do not involve $\theta$.
- Summing over all timesteps and writing the remaining reward as $G_t = \sum_{t'=t}^{T-1} r_{t'}$ gives $\mathbb{E}[\sum_{t=0}^{T-1} \nabla_\theta \log \pi_\theta(a_t \mid s_t)\, G_t]$. For each action, we calculate its influence over future reward.
- Sampling then causes three issues. The gradient has high variance, because actions are sampled, the state space is large, and rewards may be nonsmooth or sparse. The sampler policy may not equal the learner policy. The sampler may also collapse and give uninformative gradients. These motivate variance reduction, off-policy methods, and exploration.

### Variance Reduction [slides 27–42]
- There are three routes. We can cut variance with no bias (baselines, value functions), cut variance by adding bias (GAE, bootstrapping), or change the objective (discounting, reward shaping).
- **Baselines.** If we subtract a constant that does not depend on the action, the gradient does not change in expectation, but only on-policy. The lemma is $\mathbb{E}_{x\sim\pi}[\nabla_\theta \log \pi(x)] = 0$. Its proof runs through the log-gradient trick to $\sum_x \nabla_\theta \pi(x) = \nabla_\theta 1 = 0$. So $\mathbb{E}[f(x)\nabla_\theta \log \pi(x)] = \mathbb{E}[(f(x)-C)\nabla_\theta \log \pi(x)]$, because a constant does not change relative preferences.
- A near optimal choice is $C = \mathbb{E}_{x\sim\pi}[f(x)]$. We then raise the log probability in proportion to how much the function beat expectations. In RL, $\mathbb{E}[G_t]$ is the value $V(s_t)$ of the state, and $G_t - \mathbb{E}[G_t]$ is the advantage $A_t(a_t \mid s_t)$ of the action. The question becomes how to estimate that advantage.
- **REINFORCE Leave-One-Out (RLOO)** is the simplest algorithm. Roll out the same input $K$ times, then use the average of the other $K-1$ trajectories as the baseline for each one. The slide draws this with four trajectories.
- **Value functions.** Monte Carlo baselines may still vary too much, so we can learn a function that predicts the value of a state. The objective is $L_\phi = (\sum_{t'=t}^{T-1} r_{t'} - V_\phi(s_t))^2$, and $V_\phi(s_t)$ serves directly as the baseline. It can be a head on the same model, which lets the two share features, or a separate model with simpler training dynamics.
- Value training is unstable and needs different algorithms. Phasic Policy Gradient (Cobbe et al. 2020) alternates instead of training jointly. A policy phase collects rollouts and runs policy and value epochs, and an auxiliary phase then optimizes a joint loss on a buffer. In the slide's plot, PPG ends near 0.76 mean normalized performance while PPO ends near 0.58.
- **Bootstrapping** replaces future rewards with an estimate. Instead of $G_t = r_t + G_{t+1}$, we use $G_t = r_t + V_\phi(s_{t+1})$, so the advantage becomes $A_t = r_t + V_\phi(s_{t+1}) - V_\phi(s_t)$.
- **GAE** applies bootstrapping at any horizon, then mixes all of them. Horizon 1 is the one-step form above. Horizon 2, $A_t^{(2)} = r_t + r_{t+1} + V_\phi(s_{t+2}) - V_\phi(s_t)$, has lower bias and higher variance. The mixture is $A_t^{(\mathrm{GAE})} = (1-\lambda)[A_t^{(1)} + \lambda A_t^{(2)} + \lambda^2 A_t^{(3)} + \ldots]$, where $\lambda = 0$ means one-step and $\lambda = 1$ means pure Monte Carlo.
- **Discounting** changes the reward structure instead. With $G_t = r_t + \gamma r_{t+1} + \gamma^2 r_{t+2} + \ldots$, far away rewards matter less, because later rewards are fundamentally higher variance.
- **Reward shaping** uses domain-specific terms to improve the reward landscape. The class recipe on the slide gives a robot a proxy reward of 1.25 times forward velocity, plus 5 for every step it stays up, minus small costs for large torques and contact forces. The true reward is forward velocity alone. A robot that stands still for a full episode earns about 5,000 in proxy return and makes zero forward progress, which already hints at the last section.

### Off-Policy RL [slides 43–57]
- The policy we sample may not be the policy we update. This happens with several gradient updates per sample, with stale sampler weights in asynchronous RL, and with different precision on the two sides.
- Write the learner as $\pi_\theta$ and the generator as $\pi_{\mathrm{gen}}$. The on-policy REINFORCE gradient is $\mathbb{E}_{\tau\sim\pi}[\nabla_\theta \log \pi_\theta(\tau) A(\tau)]$. The naive off-policy version only swaps the sampling distribution to $\pi_{\mathrm{gen}}$, and the two are not equal in expectation. We can remove the bias, or we can embrace the off-policy samples.
- **Importance sampling** multiplies by $s_\tau = \pi_\theta(\tau)/\pi_{\mathrm{gen}}(\tau)$. This preserves the expectation, but it likely raises variance, because samples with low coverage under $\pi_{\mathrm{gen}}$ get huge weights.
- **Clipped importance sampling** adds bias back on purpose, with $s_\tau = \mathrm{clip}(\pi_\theta(\tau)/\pi_{\mathrm{gen}}(\tau), [1-\epsilon, 1+\epsilon])$. In its simplest form it clips the gradient when $s_\tau$ is too high, and the lower bound is optional. Minimax introduced it as CISPO in 2025, and the slide calls it reasonably good for language model RL.
- **PPO** (Schulman et al. 2017) uses the same clipped ratio inside a minimum with the unclipped term. The gradient is zero when the clipped term is selected. The aim is a conservative upper bound on advantage, so the policy does not stray far from the model. The idea comes from staying in a trust region near the policy (Schulman et al. 2015).
- The slides call the many variants of clipping quite unsatisfying. Papers tune the upper bound from 0.2 to 0.26 (Yu et al. 2025; Mistral 2025), and one excerpt describes adjusting $\epsilon_{\mathrm{high}}$ between 0.26 and 0.28 during a run to keep group entropy stable. MAI 2026 instead clips dynamically to control entropy, using an integral controller $k \leftarrow \mathrm{clip}(k + \delta \cdot \mathrm{sign}(H^* - \hat{H}(\pi_\theta)), 0, k_{\max})$. Zheng et al. 2025 normalize importance weights by length, $s_i(\theta) = (\pi_\theta(y_i \mid x)/\pi_{\theta_{\mathrm{old}}}(y_i \mid x))^{1/|y_i|}$.
- **Embracing the bias** starts with a simple question about baselines. Off-policy, $\mathbb{E}_{x\sim\pi_{\mathrm{gen}}}[f(x)\nabla_\theta \log \pi(x)] \ne \mathbb{E}_{x\sim\pi_{\mathrm{gen}}}[(f(x)-C)\nabla_\theta \log \pi(x)]$. The gap is $\mathbb{E}_{x\sim\pi_{\mathrm{gen}}}[C\nabla_\theta \log \pi(x)]$, which is not guaranteed to be zero unless $\pi_{\mathrm{gen}} = \pi$. So the baseline changes the expected gradient, unlike in on-policy RL.
- The slide links that extra term to the cross-entropy $H(\pi_{\mathrm{gen}} \| \pi)$. Depending on the sign of $C$, it clones the sampler or drifts away from it (Arnal et al. 2025; Marek and Ryabinin 2026).
- **Score centering** restores baseline invariance by centering the score $s_x = \nabla_\theta \log \pi(x)$. The centered score is $\tilde{s}_x = s_x - \bar{s}$, where $\bar{s}$ is the expected score under $\pi_{\mathrm{gen}}$. Unlike importance sampling, this gradient is still biased. In covariance form the update becomes $\mathrm{Cov}_q(R, s)$, so the only difference from the on-policy update is the sampling distribution.
- The results plot trains Qwen3-30B-A3B-Base on INTELLECT-2 math data while the sampler's quantization gets stronger. With mild quantization (FP8 weights and activations, FP8 KV), the naive policy gradient trains stably for 800 steps and matches the corrections near 60% training accuracy. With FP4 KV it collapses to zero early, while score centering reaches about 53%. In the hardest panel (INT8 with INT4 KV), score centering reaches about 30%, truncated importance sampling about 13%, and the other methods stay near zero.
- The section summary is a trade-off. Importance sampling is unbiased but high variance, and clipping and score centering add bias in different ways to cut variance.

### Exploration [slides 58–71]
- RL traditionally collapses onto a mode, because it minimizes reverse KL. The long-standing belief is that agents should explore instead of only exploiting. The question is whether an algorithm can reward exploration through curiosity, diversity, or similar terms.
- **The simplest curiosity** shapes the reward toward states that have not been visited, $r'_t = r_t + \beta/\sqrt{N_t(s_t, a_t)}$, where $N_t$ counts how often that action was taken in that state. This is optimism in the face of uncertainty, and Upper Confidence Bound and Monte Carlo Tree Search both use it.
- **The noisy TV problem** (Schmidhuber 1991; Burda 2018) shows that unvisited states are the wrong metric. Sitting in front of a noisy TV gives high state entropy and teaches nothing. In the Unity maze plot, both curiosity methods stay near zero extrinsic reward with the TV on, while they reach roughly 0.8 to 0.95 without it.
- **Intrinsic motivation** redefines curiosity as states that are hard to predict but learnable (Schmidhuber 1991). Estimating learnability is itself hard, since we must know that the noisy TV is not learnable. Pathak et al. 2017 define curiosity through a model that cannot predict the features of the next state. Their diagram pairs a forward model for $\hat{\phi}(s_{t+1})$ with an inverse model that predicts the action from state features, and the prediction error becomes the intrinsic reward.
- That method learns useful behavior even when the extrinsic reward is extremely sparse. In the A3C plots, the baseline with no curiosity scores about 0.7 with dense reward and near zero with sparse or very sparse reward. Pixel-space curiosity works in the first two settings but fails in the third. ICM with A3C reaches about 1.0 in the first two and about 0.65 in the very sparse one.
- **The simplest diversity** is an entropy bonus, $r_t \rightarrow r_t + \alpha H(\pi)$. The slide calls this a naive form of exploration, equivalent to controlling the temperature of the policy.
- **Diversity Is All You Need** learns a diverse set of skills instead. A skill should dictate the visited states, states matter more than actions because actions only matter when they affect the environment, and the skill set should stay diverse. For skills $Z$, actions $A$, and states $S$, the targets are high $H(Z)$, high $H(A \mid S, Z)$, and low $H(Z \mid S)$. A fixed high-entropy skill prior, an entropy bonus, and a learned discriminator supply those three terms.
- Even without extrinsic reward, DIAYN learns policies that might be useful later. The figure shows distinct skills in 2D navigation, skills that overlap at the start and separate to become discriminable, and reward diversity that grows during training on Inverted Pendulum and Mountain Car.
- **Pre-training as exploration** is the practical verdict. Pre-training minimizes forward KL and rewards diverse coverage, so it beats the algorithmic bonuses in practice. The slide pairs the forward and reverse KL diagram with a "20M — Pass@1" plot where Pass@k rises with total compute, but it does not label the branches, so these notes do not guess what each branch means.
- The section summary: naive methods can reward curiosity and diversity, and smarter forms define them through auxiliary prediction tasks. There is an unlimited set of such principles.

### Reward Hacking [slides 72–85]
- The slide lists three bottlenecks for optimizing $J(\theta) = \mathbb{E}[\sum r_i \mid \pi_\theta]$. Gradient descent can fail, which better sampling plus classical optimization and architecture handle. Training instances $s_0$ can be limited, which classical generalization handles. Access to the reward function can also be limited, through scarce verification signals or a train reward that differs from the test reward.
- Verification can cost real time and money. Checking whether a drug cures a disease is one example, and checking whether a human likes an LLM response is another. We then have $r_t$ evaluated for only $N$ initial states.
- **Learned reward functions** fit $R_\phi(\tau)$ to the true $R(\tau)$ with $\min_\phi \mathbb{E}_\tau[(R_\phi(\tau) - R(\tau))^2]$. Language models popularized this as RLHF. The diagram has three steps: supervised fine-tuning on human demonstrations, a reward model trained on human preferences between answers, and policy optimization with PPO against that reward model.
- A learned reward may not equal the true one. So the limited evaluation case reduces to the reward misspecification case.
- **Deliberate proxy rewards** (Ilyas et al. 2018) reuse the robot recipe from the reward shaping slide. The figure compares true and surrogate objective landscapes for PPO on Humanoid-v2, with few (2,000) and many ($10^6$) state-action pairs. They align well at step 0. By step 300, raising the surrogate leads to lower true reward.
- **Trained reward models** (Singhal et al. 2024) can reward length instead of quality. Their scatter shows reward rising with output length. The example answer grows from 59 tokens after SFT to 243 tokens after RLHF, with similar content and more detail.
- **Implementation errors** get a boat game screenshot, a CUDA kernel optimization loop, and a judge that receives the correct answer 176 while the model answers "Same as above". The slides give no captions for the first two images. **Inability to define what we want** gets a single image of a huge paperclip in space, also without a caption.
- **Scaling laws for reward hacking** (Gao et al. 2022) come from a synthetic setup. A gold reward model plays the role of ground truth and generates synthetic comparisons, and a proxy reward model trains on them. Proxy sizes run from 3M to 3B. Dashed proxy scores keep climbing as KL distance from the initial policy grows toward 100, while solid gold scores peak and fall. Small reward models fall furthest, with the 3M gold curve reaching near zero, and the largest ones stay near 1.0.
- **KL regularization** keeps the policy close to the original, which is the natural fix. The plot holds the policy and the reward model at 1.2B and varies the KL penalty over 0.0, 0.01, 0.05, 0.1, and 0.5. The slides say this does not strongly affect gold scores, and the figure caption calls the effect equivalent to early stopping.
- **Adversarial reward functions** look more promising. Generative Adversarial Networks (Goodfellow et al. 2016, as cited on the slide) update the reward function adversarially, with a discriminator that tells real samples from generated ones. This cannot be hacked in principle, but the optimization dynamics are much worse.
- The section summary is blunt. After we resolve every other issue, rewards may still be misspecified. There are not many mitigations at the moment, and people generally view the problem as unavoidable.

### Overall Summary [slide 86]
- Reinforcement learning needs a different gradient, because that gradient involves sampling and rewards. Sampling introduces new challenges around variance, equality of the sampler and the learner, and exploration. Rewards add a further chance for misgeneralization.

## Concepts Introduced
- [[Reinforcement Learning]] — the model samples its own actions and learns from reward instead of a loss.
- [[Markov Decision Process]] — states, actions, and rewards, with the objective of maximizing expected total reward.
- [[Policy Gradients]] — the log-gradient trick turns a sampled reward into a usable gradient.
- [[Baseline Subtraction]] — subtract a constant that does not depend on the action; free only when training is on-policy.
- [[Value Function]] — a learned prediction of $\mathbb{E}[G_t]$ for a state, used as the baseline.
- [[Advantage Function]] — remaining reward minus its expectation, so it marks actions that beat average.
- [[REINFORCE Leave-One-Out]] — roll out one input $K$ times and baseline each trajectory with the other $K-1$.
- [[Generalized Advantage Estimation]] — a $\lambda$-weighted mixture of bootstrapped advantages at every horizon.
- [[Off-Policy Learning]] — the sampler differs from the learner through reuse, stale weights, or precision.
- [[Importance Sampling]] — reweight by $\pi_\theta/\pi_{\mathrm{gen}}$ to fix the expectation at the cost of variance.
- [[PPO]] — clipped ratio inside a minimum, so the policy does not stray far from the model.
- [[Score Centering]] — center the score to restore baseline invariance while accepting bias.
- [[Exploration vs Exploitation]] — reverse KL collapses onto a mode unless exploration gets its own reward.
- [[Intrinsic Motivation]] — curiosity as states that are hard to predict but learnable, not merely unvisited.
- [[Diversity Is All You Need]] — a discriminator makes skills identifiable from the states they visit.
- [[Reward Shaping]] — domain-specific terms that improve the reward landscape and change the objective.
- [[Reward Model]] — a learned $R_\phi$ that stands in for scarce verification, as in RLHF.
- [[Reward Hacking]] — the proxy score climbs while the true reward falls.

## Connections to Other Lectures
- **Lectures 16–18 (Generalization):** slide 73 hands limited training instances to classical generalization. The reward problem is the part those lectures do not cover.
- **Lecture 17 (Compression):** entropy, cross-entropy, and KL divergence return here as mode collapse, cloning and drifting, and KL regularization.
- **Lectures 5–9 (Optimization):** gradient descent stays the optimizer, but sampling and rewards make its variance far worse. Slide 73 also leans on classical optimization and architecture for gradient failures.
- **Lecture 3 (Scaling laws):** Gao et al. 2022 measure reward hacking as a scaling relationship in reward model size and KL distance.
- **Lecture 20 (RL quiz):** Thursday is the last class, and there are no finals.
- Related courses: cs224r on policy gradients, actor-critic methods, and exploration, and cme295 on RLHF and reward hacking in language models.

## Open Questions
- Which off-policy correction should people trust, if clipping bounds need tuning from 0.2 to 0.26 and the variants keep multiplying?
- How stable can value function training get, and should the value head share the policy network or stay separate?
- How do we estimate learnability well enough to know that a noisy TV is not learnable?
- Can an auxiliary prediction task beat pre-training as an exploration method in practice?
- Are there mitigations for reward misspecification beyond early stopping in disguise?
- Can adversarial rewards keep their unhackable property without the much worse training dynamics?
