---
type: Lecture Notes
title: "Offline RL"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "07"
video: https://youtube.com/watch?v=lRDaXnPIzks
slide_url: https://cs224r.stanford.edu/spring_2025/slides/07_cs224r_offline_rl_2025.pdf
tags: [reinforcement-learning, offline-rl, imitation-learning, advantage-weighted-regression, implicit-q-learning, conservative-q-learning, expectile-regression, distribution-shift]
timestamp: 2025-04-23T00:00:00Z
---

# Offline RL

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=lRDaXnPIzks)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/07_cs224r_offline_rl_2025.pdf)

> Note: the video recording ends at 1:07:43, partway through the closing remarks on IDQL. The conservative-methods section (CQL), the summary and the LinkedIn application are covered from the slides only and carry `[slides]` markers instead of timestamps.

## TL;DR
Offline RL learns a policy from a fixed dataset collected by an unknown behavior policy, with no further environment interaction. Naively running an off-policy actor-critic such as SAC on that data fails: the Q-function is arbitrary on out-of-distribution actions, the policy exploits those errors, and Q-values blow up. The lecture covers two fixes. Implicit policy-constraint methods (filtered BC, AWR, AWAC, IQL) only ever supervise on actions in the data. Conservative methods (CQL) penalize large Q-values directly. Both can beat imitation learning because they use reward information and can stitch together good sub-trajectories.

## Key Takeaways
- **Offline RL means a static dataset and no new data.** It is attractive when online collection is risky (driving, medical treatment such as seizure prevention), when logs from people or existing systems are available, and when re-collecting data for every experiment is wasteful. Offline pre-training followed by online fine-tuning is also possible.
- **The core problem is distribution shift that causes Q overestimation.** The objective is an expectation under $\pi_\theta$ but the data comes from $\pi_\beta$. Evaluating $Q(s',a')$ on actions $a'\sim\pi_\theta$ that never appear in the data gives unreliable values, and the policy then seeks out the over-optimistic ones. Mitigating this is "the core goal of offline RL methods".
- **Imitation is implicitly safe but cannot do better than the data.** Supervising only on dataset actions avoids OOD actions, but vanilla imitation averages over good and bad behavior and cannot outperform the demonstrators. Offline RL uses rewards to improve on the data and to stitch good segments (the $s_1\to s_3$ and $s_7\to s_9$ example).
- **Filtered BC is the baseline to beat.** Keep only trajectories whose return exceeds a threshold (for example the top 30%) and run standard behavior cloning. It is crude, and it cannot stitch because it discards entire bad trajectories.
- **Advantage-weighted regression (AWR) is weighted imitation.** The policy maximizes $\log\pi_\theta(a|s)\exp(A(s,a))$ on dataset actions. This approximates a KL-constrained policy improvement. Advantages are estimated for $\pi_\beta$, so the improvement over the data is limited.
- **IQL gets a better-than-behavior value function without querying OOD actions.** It fits $V$ with an asymmetric expectile loss ($\lambda<0.5$ in the lecture's convention) so that it approximates the value of a policy better than $\pi_\beta$ while staying inside the data support. It then fits $Q$ with MSE against $V(s')$ and extracts the policy with AWR. Actor and critic training are decoupled.
- **CQL is the alternative: be pessimistic.** It adds $\alpha\,\mathbb{E}_{a\sim\mu}[Q]$ to push down large Q-values and subtracts $\alpha\,\mathbb{E}_{(s,a)\sim D}[Q]$ to push up values on data actions. The result lower-bounds the value of the policy in expectation. It has a single main hyperparameter, $\alpha$.

## Detailed Notes

### Recap: Online Methods and Three Ways to Fit Values [00:00–07:39]
- Policy gradients collect data from the current policy and raise the likelihood of above-average actions. Actor-critic adds a learned value function to judge actions (PPO, SAC).
- The recap of value-fitting targets matters for today:
  1. **Monte Carlo:** regress $V^\pi(s)$ to the sum of future rewards, $\sum_{t'\ge t} r_{t'}$.
  2. **Bootstrapped TD:** regress to $r + \hat V_\phi(s')$. Both of these are on-policy: data must come from the policy being evaluated.
  3. **Off-policy Q-function:** the target is $r(s,a)+\gamma\,\mathbb{E}_{a'\sim\pi_\theta}[\hat Q(s',a')]$. Here $(s,a,s')$ come from the dataset but $a'$ comes from the policy being evaluated.
- Because the label bootstraps off the Q-function's own estimate, it is only accurate if the Q-function was trained on actions resembling those it is queried on. The off-policy method therefore needs good action coverage.
- Q-learning differs by replacing the sampled $a'$ with a max, $r+\gamma\max_{a'}\hat Q(s',a')$, which targets the Q-function of the optimal policy.
- Plan: why offline RL, implicit policy-constraint methods, then conservative methods. Goals: the key challenge, two approaches and why they work, and how offline RL can improve on imitation.

### Why Offline RL? [07:39–13:54]
- Online RL loops over collect, update, repeat. Offline RL is handed a dataset up front and trains on it.
- **When it helps:** (a) existing datasets from people or deployed systems, where deploying a bad policy to collect data is unsafe (driving data, a medical seizure-prevention project); (b) reusing data across experiments, since for a robot learning to grasp, every algorithm iteration would otherwise need fresh rollouts; online data is generally more expensive than reusable offline data.
- Offline-then-online blends are natural, for example train on driving logs, then improve with a safety driver.
- Q&A: offline RL is similar to off-policy RL where you don't know the data distribution, but it is not strictly a special case. Pure offline RL forbids collecting more data. Algorithmically it borrows heavily from off-policy techniques.

### Formal Setup and Distribution Shift [13:54–19:29]
- The dataset consists of $(s,a,s',r)$ with $s\sim p_{\pi_\beta}$, $a\sim\pi_\beta(\cdot|s)$, $s'\sim p(\cdot|s,a)$, $r=r(s,a)$. $\pi_\beta$ is the unknown **behavior policy**; if the data came from several people or policies it is a mixture, and there is no loss of generality in treating it as one policy.
- Objective: $\max_\theta\ \mathbb{E}_{\tau\sim p_{\theta}(\tau)}\big[\sum_t r(s_t,a_t)\big]$. This is an expectation under $\pi_\theta$ while samples come from $\pi_\beta$, hence distribution shift. Dynamics are shared, so the shift comes only from the policy.
- Q&A: the learned and behavior distributions are almost never identical. We usually want to improve on the data, producing a narrower distribution, and even with a very good behavior policy the learned policy drifts.
- Data sources: human demonstrations, hand-designed controllers, previous RL runs, mixtures.

### Why Off-Policy Actor-Critic Fails Offline [19:29–26:33]
- Natural idea: run SAC on the static dataset. Discussion: the Q target evaluates $\hat Q(s',a')$ for $a'\sim\pi_\theta$, which may not be in the data.
- Worked example with a car: dataset actions $A_1,A_2,A_3$ are in-distribution; $A_4$ (an adventure), $A_5$ (U-turn on a highway) and $A_6$ (reverse) never appear. A randomly initialized Q-function is arbitrary on those, with some values high and some low.
- The policy update ($\max_\pi \mathbb{E}_{a\sim\pi}Q(s,a)$) seeks out actions where $Q$ is spuriously high. The Q-targets then bootstrap off those values, so after the update Q-values become substantially overestimated, and the error is never corrected because no data contradicts it.
- Equivalent view: the learned policy deviates too much from $\pi_\beta$.
- Q&A: discrete actions help only if the data covers all actions in all states, which is rare. "Just mask OOD actions" is hard because from samples alone you cannot tell which actions are OOD for a given state (a nearby state may have taken it).
- Two guiding ideas for offline RL: stay close to $\pi_\beta$, and avoid querying OOD actions.

### Why Not Just Imitate? Rewards and Stitching [26:33–30:00]
- Imitation avoids OOD actions implicitly but cannot beat the data and averages over good and bad behavior.
- Offline RL can use reward labels to prefer good behavior and to **stitch**: given a trajectory with good outcome over $s_1\to s_3$ and another good over $s_7\to s_9$, a good method can learn a path $s_1\to s_9$. Vanilla imitation would average the action distributions at overlapping states.

### Filtered Behavior Cloning [30:00–34:00]
1. Rank trajectories by return $r(\tau)=\sum_{(s_t,a_t)\in\tau}r(s_t,a_t)$.
2. Keep $\tilde D=\{\tau: r(\tau)>\eta\}$, with $\eta$ for example the 70th percentile.
3. Maximize $\sum_{(s,a)\in\tilde D}\log\pi_\theta(a|s)$.
- A primitive use of rewards that cannot stitch, because bad trajectories are dropped whole. It is nonetheless a good first thing to try and a benchmark any offline RL method should beat. Many strong offline methods keep an imitation component.

### Advantage-Weighted Regression (AWR) [34:00–52:06]
- Weight each transition by how good its action is, measured by the advantage:
$$\theta \leftarrow \arg\max_\theta\ \mathbb{E}_{(s,a)\sim D}\big[\log\pi_\theta(a|s)\,\exp\big(\tfrac{1}{\alpha}A(s,a)\big)\big]$$
- $\alpha$ is a temperature that keeps the exponential from exploding. In the stitching example the good action at the branching state has positive advantage and the bad one negative, so the policy is steered to the good outcome.
- Derivation (not shown, offered after class): this objective approximates $\pi_{new}=\arg\max_\pi \mathbb{E}_{a\sim\pi}Q(s,a)$ s.t. $D_{KL}(\pi\|\pi_\beta)<\epsilon$ (see REPS, psi-learning on the slides). Staying near $\pi_\beta$ is sensible because far from it there is no information on how to improve.
- Compared with actor-critic: the weight is exp(advantage) rather than the advantage, and the actions come from the dataset (in SAC they come from the policy). Roughly, online objectives behave like a reverse KL and offline ones like a forward KL.
- **Estimating $A$ for $\pi_\beta$, version 1 (AWR):** fit $V^{\pi_\beta}$ with Monte Carlo regression, $\min_\phi \mathbb{E}\big[(V_\phi(s)-\sum_{t'\ge t}r_{t'})^2\big]$, then use $A=\sum_{t'\ge t}r_{t'}-V(s)$. The one-step form $r+V(s')-V(s)$ is also valid, and GAE could be used. MC is simple (supervised regression for $V$, then weighted supervised learning for $\pi$), and variance matters less with a large offline dataset.
- **Class exercise:** if the underlying policy is deterministic, return equals $V$, all advantages are zero, the weights are 1, and AWR collapses to vanilla imitation. You cannot improve without action variability. More diverse actions in the data help offline RL.
- Worked numbers: from one state the three actions yield returns 10, 1 and -5, so $V=3$ (mean) and advantages are 7, -2 and -8.
- Advantages are only evaluated on dataset actions, so there is no OOD query.
- Pros: very simple, no OOD actions, stable. Cons: MC noise, and the advantage is for $\pi_\beta$, so improvement over the data is limited.

### AWAC and Expectile Regression [52:06–1:03:09]
- To use TD without OOD queries, sample $a'$ from the dataset rather than from $\pi_\theta$. Fitting $Q$ by $\min \mathbb{E}_{(s,a,s',a')\sim D}[(Q(s,a)-(r+\gamma Q(s',a')))^2]$ and weighting by $Q-V$ gives **advantage-weighted actor-critic (AWAC)**. It still estimates $Q^{\pi_\beta}$, not the value of the learned policy.
- The TD target $r+\gamma Q(s',a')$ is a sample of $V(s')$. For a given state the data has a distribution of outcomes, and an L2 loss recovers the mean, which is $V^{\pi_\beta}$. We want something closer to the value of the best policy supported by the data, for example a higher percentile.
- **Expectile regression** (Kostrikov, Nair, Levine, IQL, ICLR 2022) uses an asymmetric loss:
$$\ell_2^{\lambda}(x)=\begin{cases}(1-\lambda)x^2 & x<0\\ \lambda x^2 & \text{otherwise}\end{cases}$$
  $\lambda=0.5$ recovers L2 and the mean. Other values give higher or lower expectiles. Errors in one direction are penalized less, so the fit lands above the mean (the lecture's example: outcomes with mean 3 might give an optimum near 6).

### Implicit Q-Learning (IQL) [1:03:09–1:07:43]
1. Fit $V$ with the expectile loss: $V\leftarrow\arg\min\ \mathbb{E}_{(s,a)\sim D}\big[\ell_2^{\lambda}(V(s)-\hat Q(s,a))\big]$ using small $\lambda$ (the slide says $\lambda<0.5$; the speaker mentions values like 0.2).
2. Fit $Q$ with ordinary MSE: $\min_Q \mathbb{E}\big[(Q(s,a)-(r+\gamma V(s')))^2\big]$.
3. Extract the policy with AWR: $\max_\pi \mathbb{E}_{D}\big[\log\pi(a|s)\exp\big(\tfrac{1}{\alpha}(Q(s,a)-V(s))\big)\big]$.
- Policy improvement is implicit: no policy is ever evaluated on, or queried for, OOD actions. The policy is trained only on data actions, and actor and critic training are decoupled, so it is computationally fast. You implement IQL in homework 3.
- Q&A: $V$ is deliberately overestimated relative to $V^{\pi_\beta}$, because it targets a policy better than $\pi_\beta$. $\lambda$ stays fixed offline, since you always want to be a fixed amount better than the behavior policy. If online data is added, moving $\lambda$ toward 0.5 may make sense. Fitting $Q$ (not just MC returns) gives a lower-variance bootstrapped target.
- Recommendations: for pure offline use, filtered BC is a good first approach and IQL probably works better with broader data. For offline pre-training plus online fine-tuning, IQL is a strong choice. **IDQL** (Hansen-Estruch et al., 2023) uses a diffusion policy class and a somewhat different update.

### Conservative Q-Learning [slides]
- Alternative: instead of constraining the policy, discourage overestimation directly, without modeling $\pi_\beta$. Add a penalty that pushes down large Q-values:
$$\hat Q^\pi=\arg\min_Q\max_\mu\ \mathbb{E}_{D}\big[(Q-(r+\gamma\mathbb{E}_\pi Q(s',a')))^2\big]+\alpha\,\mathbb{E}_{s\sim D,a\sim\mu}[Q(s,a)]$$
  For large enough $\alpha$ this gives $\hat Q^\pi\le Q^\pi$.
- Pushing down everywhere is too pessimistic, so subtract $\alpha\,\mathbb{E}_{(s,a)\sim D}[Q(s,a)]$ to push up values on data actions. The pointwise bound is lost, but $\mathbb{E}_{\pi(a|s)}[\hat Q^\pi]\le\mathbb{E}_{\pi(a|s)}[Q^\pi]$ still holds for all $s\in D$.
- **Algorithm:** (1) update $\hat Q$ with $\mathcal L_{CQL}$ on $D$; (2) update the policy: for discrete actions the greedy argmax, for continuous actions the gradient $\nabla_\theta \mathbb{E}_{s\sim D,a\sim\pi_\theta}[\hat Q(s,a)]$.
- Computing it: add a max-entropy regularizer $R(\mu)$, so the optimal $\mu(a|s)\propto\exp Q(s,a)$ and $\mathbb{E}_{a\sim\mu}[Q]=\log\sum_a\exp Q(s,a)$. There is no need to construct $\mu$ directly. Slides credit Sergey Levine. Implemented in homework 3, and described on the slides as having just one hyperparameter.

### Summary and Application [slides]
- Online data is expensive and reusing offline data is good. The key challenge is Q overestimation from the $\pi_\beta$ vs $\pi_\theta$ shift. Approaches: filtered or weighted imitation, implicitly constraining to $\pi_\beta$ by supervising only on data actions, and conservative Q penalties. Stitching is how offline RL improves on imitation.
- Application: a LinkedIn notification-sending policy optimized with offline RL (Prabhakar et al., 2022), trading off weekly active users, click-through rate and notification volume.
- Next lecture (Friday): reward learning, i.e. "How do we get rewards?"

## Notable Quotes
- "Arguably some of the best offline RL methods are actually doing something that's not all that different from this in that they do have an imitation learning component to them." [32:34]
- "This is really the core goal behind offline RL methods." [26:38] (on mitigating overestimation)
- "It's very nice to have an algorithm where you're doing kind of supervised learning to fit the value function, and then you're doing weighted supervised learning to fit the policy." [45:22]
- "You're kind of purposefully overestimating V pi beta." [1:04:07]

## Concepts Introduced
- [[Offline Reinforcement Learning]] — learning a policy from a fixed dataset with no further environment interaction
- [[Behavior Policy]] — the unknown (possibly mixture) policy $\pi_\beta$ that generated the dataset
- [[Distribution Shift]] — mismatch between the data-collecting policy and the learned policy, the root offline RL challenge
- [[Out-of-Distribution Actions]] — actions absent from the data where the Q-function is unreliable
- [[Offline Q-Value Overestimation]] — the policy exploiting spurious high Q-values on OOD actions, which are never corrected
- [[Trajectory Stitching]] — combining good segments of different trajectories into a better policy than any single one
- [[Filtered Behavior Cloning]] — imitating only the top-return trajectories; the baseline offline method
- [[Advantage-Weighted Regression]] — imitation weighted by exponentiated advantage; approximates a KL-constrained update
- [[Advantage-Weighted Actor-Critic]] — AWR with a TD-fit Q using dataset next-actions
- [[Expectile Regression]] — asymmetric squared loss that estimates an expectile instead of the mean
- [[Implicit Q-Learning]] — expectile-fit V, MSE-fit Q, AWR policy extraction, with no OOD queries
- [[Conservative Q-Learning]] — Q-learning with a penalty that pushes down large Q-values and up data Q-values
- [[Offline Pretraining with Online Fine-Tuning]] — initializing from offline data, then improving with online collection

## Connections to Other Lectures
- **Lecture 02 (Imitation Learning):** filtered BC and AWR are imitation objectives. Offline RL is positioned as imitation plus reward information and stitching.
- **Lectures 04-05 (Actor-Critic, Off-Policy Actor-Critic):** this lecture starts from the SAC-style update and shows why it breaks without fresh data. The AWR weight is a close cousin of the actor-critic advantage.
- **Lecture 06 and T1 (Q-Learning):** the max target needs coverage. CQL modifies the Q-learning objective, and IQL replaces the max with an expectile.
- **Lecture 08 (Reward Learning):** next, since offline datasets need reward labels.
- **Lectures 16-17 (robots):** offline data reuse and offline-to-online fine-tuning matter for real-robot learning.
- **cs4756:** overlaps on imitation and distribution shift. **cme295 lecture 04:** LLM preference tuning often trains on a static preference dataset, a similar offline setting with KL constraints to a reference policy.

## Open Questions
- How can you tell which actions are OOD for a given state from samples alone, especially in continuous action spaces?
- How should the expectile $\lambda$ (or CQL's $\alpha$) be chosen without online evaluation?
- How much improvement over $\pi_\beta$ is possible when advantages are estimated for the behavior policy?
- Why do online objectives behave like reverse KL while offline ones behave like forward KL? The lecture promised but did not give the full derivation.
- How does stitching work when trajectories do not share exact states and rely on network generalization?
