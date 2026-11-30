---
type: Lecture Notes
title: "Imitation Learning"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "02"
video: https://youtube.com/watch?v=WxRDyObrm_M
slide_url: https://cs224r.stanford.edu/spring_2025/slides/02_cs224r_imitation_2025.pdf
tags: [imitation-learning, behavior-cloning, dagger, compounding-error, generative-policies, diffusion-policy, multimodality, robotics]
timestamp: 2025-04-04T00:00:00Z
---

# Imitation Learning

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=WxRDyObrm_M)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/02_cs224r_imitation_2025.pdf)

## TL;DR
Imitation learning gets a good policy without a reward function by mimicking expert demonstrations. The lecture builds it in three steps. Version 0 is supervised L2 regression onto expert actions. It fails whenever the demonstrations are multimodal, because regression predicts the mean, an action that may have almost no probability under the data. Version 1 (behavior cloning with an expressive generative policy) fixes this by maximizing the log-likelihood of expert actions under a mixture of Gaussians, a discretized autoregressive model or a diffusion model. The central point is that the expressivity of the output distribution is separate from the size of the network. Even a perfect offline fit still suffers from compounding errors (covariate shift), because the learned policy visits states the expert never did. DAgger and human-gated DAgger address this by collecting expert corrections on the learner's own state distribution.

## Key Takeaways
- **Imitation learning is supervised learning with a twist.** Given demonstrations $\mathcal{D}=\{(s_1,a_1,\dots,s_T)\}$ from an unknown $\pi_{expert}$, you fit $\pi_\theta$ to match them. The goal is to meet expert performance, not exceed it. Doing better than the expert is where RL comes in. It needs no reward function and, in its basic form, no new data from the policy.
- **L2 regression predicts the mean, and the mean can be a terrible action.** If some drivers go straight (steering 0) and others merge left (steering about -2), the regression policy outputs something in between. That action straddles the lanes and is also low-probability under the data. This happens "all the time" in practice, especially when many people collect the data.
- **Make the network output the parameters of an expressive distribution.** A categorical distribution over discrete actions is maximally expressive. A single Gaussian is not, and learning its variance only widens it. Better options are a mixture of Gaussians, discretization plus autoregressive prediction, and diffusion. All are trained with the same objective, $\min_\theta -\mathbb{E}_{(s,a)\sim\mathcal{D}}[\log \pi_\theta(a\mid s)]$.
- **Network expressivity is not distribution expressivity.** A huge network trained with L2 loss still outputs one point (the mean). What matters is which family of distributions the outputs can parameterize, not how complex the function from $s$ to those parameters is.
- **Expressive policies matter most for multi-demonstrator data.** On a simulated transport task, a Gaussian mixture model falls off sharply when moving from single-human to multi-human data, while diffusion degrades only mildly. On a real shirt-hanging task with multi-human data, an L1 (deterministic) policy loses close to 50% of the success rate compared with diffusion.
- **Compounding errors come from covariate shift.** The policy's own actions determine its next states, so $p_{expert}(s)\neq p_{\pi}(s)$. A small mistake lands in an under-represented region, where the next mistake is likelier and bigger. This is why imitation learning differs from standard supervised learning, where inputs are independent of predictions.
- **Fix it with interventions on the learner's state distribution.** DAgger rolls out $\pi_\theta$, queries the expert for $a^*$ at visited states, aggregates the data and retrains. Human-gated DAgger lets the expert take control when the policy errs and supplies a partial demonstration. This is much more practical, but mistakes can be hard to catch quickly.

## Detailed Notes

### Recap and Problem Setup [00:00–04:10]
- Recap from Lecture 01: states $s_t$ (full description of the world), observations $o_t$ (partial view), actions $a_t$, trajectories $\tau$, reward $r(s,a)$, and policy $\pi_\theta(a_t\mid s_t)$ or $\pi_\theta(a_t\mid o_{t-m:t})$. Policies can be represented by generative models, which this lecture takes up.
- Plan: (1) imitation basics, (2) learning expressive policy distributions (the topic of homework 1), (3) learning from online interventions, (4) time permitting, how to collect demonstrations.
- Learning goals: how to represent distributions with neural networks, why expressive distributions matter, what compounding errors are and how to address them.
- Problem: demonstrations are trajectories collected by an expert. Example: sensor readings plus steering and acceleration commands from human drivers. We do not know the expert's policy, so the data are samples from some unknown $\pi_{expert}$. Goal: learn $\pi_\theta$ that performs at the expert's level by mimicking.
- The expert only needs to be "something good", not optimal. In messy real-world settings the optimal policy is out of reach.

### Version 0: L2 Regression and Why It Fails [04:10–14:35]
- Version 0 is supervised regression for a deterministic policy: $\min_\theta \frac{1}{|\mathcal{D}|}\sum_{(s,a)\in\mathcal{D}} \lVert a-\hat a\rVert^2$ with $\hat a=\pi_\theta(s)$. Then deploy. Training is ordinary minibatch SGD with a forward pass, a loss and backprop.
- The failure case is multimodal behavior. At the same kind of state, some drivers go straight and others merge left to reach a faster lane. Per-mode action distributions are peaked at steering 0 and steering about -2. The pooled dataset has two peaks, with more mass on "straight".
- L2 regression fits the conditional mean, which lies between the peaks. That action has very low probability under the data, so it is bad practically (straddling lane lines) and mathematically.
- Why not just sample or look up what the data did? That resembles nearest neighbors, which is viable in some settings. But at deployment the agent meets states that are not in the dataset, so it needs a learned model that generalizes.
- Multimodality is common: demonstrators have different preferences and strategies you cannot observe. With a single consistent demonstrator a deterministic or unimodal policy is fine. With multiple demonstrators you need to model the multimodality.

### Learning Distributions with Neural Networks [14:35–21:10]
- General recipe: the network outputs the parameters of a distribution over actions, conditioned on the state. If the distribution class is expressive, the output distribution is too. In some states it can be strongly multimodal, in others unimodal.
- **Discrete actions** (for example Mario: up, down, press A, press B): output a categorical distribution, a classification problem. This is maximally expressive, since any distribution over the options can be represented.
- **Continuous actions**: the natural choice is a Gaussian $(\mu,\sigma)$. Outputting only $\mu$ is exactly L2 regression. Outputting $\sigma$ as well only widens the Gaussian to cover both modes, so it is not very expressive.
- Q&A: if the policy models the distribution perfectly and has a good state representation, it is fine. After it commits to merging left, the state (velocity, heading) changes and the conditional action distribution shifts toward continuing left. Outperforming the expert is not the goal of this lecture. It needs RL or curated data.

### Generative Models for Policies [21:10–47:10]
- Image diffusion models learn $p(\text{image}\mid\text{text})$ and autoregressive language models learn $p(\text{next word}\mid\text{words so far})$. The underlying techniques are general, so here they learn $p(a\mid s)$.
- **Mixture of Gaussians.** The network outputs $(\mu_k,\sigma_k,w_k)$ for $K$ components. This is strictly more expressive than one Gaussian, but $K$ is a hyperparameter chosen ahead of time.
- **Discretize + autoregressive** (the driving example has steering angle $a_{t,1}$ and acceleration $a_{t,2}$):
  - Bin each action dimension and output a probability per bin, a staircase approximation. Finer bins give more expressivity but more outputs.
  - Model dimension by dimension: $\pi(a_t\mid s)=\prod_d p(a_{t,d}\mid s,a_{t,1:d-1})$. Sample $\hat a_{t,1}$, feed it back to predict $p(a_{t,2}\mid \hat a_{t,1})$, and so on. This mirrors a language model, typically a transformer, with action dimensions in place of words. In the example, merging left leads to higher acceleration.
  - Why bother: bars can take any height, so the model can be more expressive than a mixture of Gaussians, up to bin width. A joint over, say, 10 dimensions with 100 bins each would be intractable. Autoregression gives the full joint one dimension at a time.
  - The dimension ordering is hand-chosen or a hyperparameter. For a robot arm a natural choice is the kinematic chain from base to end effector. In principle the ordering does not change expressive power.
  - Training: bin the sampled action and apply cross-entropy per dimension, a classification problem. Teacher-forcing is used (the dataset's earlier dimensions are fed as input). At test time the model's own samples are fed back.
  - Caveat: cross-entropy ignores that adjacent bins are closer than distant ones. In practice this is learned quickly but may need more data. Too-fine bins give little signal, and label smoothing around the true bin can help. Gradients still flow because only the labels are discrete. The outputs (bar heights) are continuous.
- **Diffusion.** Start from noise and iteratively denoise into a clean action. This is very appealing for high-dimensional continuous actions. Both autoregressive and diffusion models are iterative, over dimensions in one case and over denoising steps in the other.
- **Common objective:** $\min_\theta -\mathbb{E}_{(s,a)\sim\mathcal{D}}[\log\pi_\theta(a\mid s)]$, which maximizes the probability of demo actions under the policy. For a GMM, write the density and differentiate with respect to the network-predicted means, variances and weights. For autoregressive models, it is the sum of cross-entropy terms.
- **Bigger network with L2 loss?** It would still output only a mean, perhaps very accurately. There are two separate sources of expressive power: the function from $s$ to distribution parameters, and the family of distributions those parameters can describe. "Neural network expressivity is distinct from distribution expressivity."

### Empirical Evidence and Real Systems [47:10–51:30]
- Diffusion Policy (Columbia) simulated transport task, success rate by dataset type: diffusion beats a GMM, and the gap is larger for multi-human data. Diffusion also degrades somewhat with more diverse demonstrators.
- Real shirt-hanging task (ALOHA Unleashed), large multi-human dataset: the task is much harder than the simulated one. Replacing diffusion with an L1 loss cuts success by nearly 50%.
- Big robot models build on this: Physical Intelligence $\pi_0$, NVIDIA GR00T N1 and Figure Helix use diffusion, while OpenVLA uses discretize plus autoregressive prediction. For driving, Waymo EMMA and Wayve LINGO-2 use discretized actions with autoregressive prediction.
- In Q&A the instructor noted these systems also involve more than the lecture's recipe: data curation, architecture, using simulation data for humanoids, running at high frequency, and co-training objectives.

### Summary, Offline vs Online [51:30–55:10]
- One consistent demonstrator means a unimodal policy is enough. Multimodal data from multiple demonstrators needs an expressive generative model.
- The algorithm is fully **offline**, using only an existing dataset, while **online** means using new data from the learned policy. Online data can be expensive and unsafe, for example in medical settings where an untrained policy should not act.
- Pros: no data from the policy and no reward function (hard to write down for something like driving). Cons: may need a lot of data for reliable performance.

### Compounding Errors and Covariate Shift [55:10–58:25]
- In supervised learning the inputs are independent of the model's predictions. In imitation, predicted actions affect the next state.
- Roll out from a demonstrated start. A small mistake puts the policy slightly off the demonstration. That region is under-represented in the data, so the next mistake is more likely and larger, and the policy drifts. These are **compounding errors**.
- Formally the state distributions differ, $p_{expert}(s)\neq p_{\pi}(s)$. This is **covariate shift**, a kind of distribution shift.
- Fitting the distribution well reduces mistakes (learning only the mean makes things worse), but even a good fit does not remove drift.

### Fixing It: DAgger [58:25–01:03:30]
- Option 1: collect a huge amount of data and hope. Not terrible if you can afford it.
- Option 2: collect **corrective data**, showing the policy how to recover from the states it actually visits. This widens the dataset's state distribution to include states the learner is likely to reach.
- **DAgger (dataset aggregation):** (1) roll out $\pi_\theta$ to get $s'_1,\hat a_1,\dots,s'_T$; (2) query the expert for $a^*\sim\pi_{expert}(\cdot\mid s')$ at the visited states; (3) aggregate $\mathcal{D}\leftarrow\mathcal{D}\cup\{(s',a^*)\}$; (4) update $\min_\theta \mathcal{L}(\pi_\theta,\mathcal{D})$, then repeat to catch new failure modes.
- Training options: warm-start and fine-tune on the aggregated set, or retrain from scratch if worried about bias.
- Pro: data-efficient way to learn from an expert. Con: it is hard to label actions for states the policy visited, because a person must say what the steering command should have been after the fact. It is sometimes not feasible at all.
- Caution (Q&A): if corrections cover only a narrow slice, such as Stanford's campus while the base data span the US, the policy can overfit. Collect corrections in diverse scenarios.

### Human-Gated DAgger and Demonstration Collection [01:03:30–01:06:56]
- **Human-gated DAgger (HG-DAgger):** start rolling out $\pi_\theta$; the expert intervenes at time $t$ when it makes a mistake; the expert provides a partial demonstration $(s'_t,a^*_t,\dots,s'_T)$; aggregate $\{(s'_i,a^*_i)\}_{i\ge t}$ and update.
- Pro: a much more practical interface. Con: catching mistakes quickly can be hard, since a sudden unpredictable action may leave no time to react. Safety drivers in autonomous driving work this way, and there have been failures where they could not prevent a major mistake. The slides pose the question of whether interventions could be detected automatically.
- In all cases policy performance is upper-bounded by the expert.
- The recording ends before the final section. The slides cover how to collect demonstrations. People already record driving and text messaging. In robotics the options are kinesthetic teaching (easy but the human is visible), remote controllers (variable ease, latency) and puppeteering (easy but needs double hardware). The embodiment gap makes direct imitation of human or animal video hard, though it may guide exploration (SFV, Peng et al. 2018).
- Slide summary: BC has no framework for improving on its own through practice, and many successful methods combine imitation learning and RL. Next lecture begins RL algorithms.

## Notable Quotes
- "Neural network expressivity is often distinct from distribution expressivity." [46:37]
- "In the driving example, even if you make the network like really, really large, it's still going to output just the mean." [45:48]
- "It turns out that this action actually happens all the time." [13:37]
- "The states visited by the expert are different than the states visited by the learned policy. This is referred to as covariate shift." [57:40]
- "This name has a terrible algorithm because it's not very descriptive, but it's called dataset aggregation or DAGGER because you're aggregating data." [01:02:12]

## Concepts Introduced
- [[Imitation Learning]] — learning a policy by mimicking expert demonstrations instead of optimizing a reward
- [[Behavior Cloning]] — fully offline supervised fitting of $\pi_\theta$ to demonstration state-action pairs
- [[Mean Collapse under L2 Regression]] — regression onto multimodal actions outputs the mean, a low-probability action
- [[Multimodal Action Distribution]] — several distinct expert behaviors for the same state, common with multiple demonstrators
- [[Distribution Expressivity]] — the range of action distributions a policy's output family can represent, distinct from network capacity
- [[Mixture of Gaussians Policy]] — network outputs means, variances and weights of K Gaussian components
- [[Discretized Autoregressive Policy]] — binned actions predicted one dimension at a time, trained with cross-entropy
- [[Diffusion Policy]] — iteratively denoises noise into an action; strong for continuous, high-dimensional actions
- [[Behavior Cloning Log-Likelihood Objective]] — $\min_\theta -\mathbb{E}[\log\pi_\theta(a\mid s)]$ for generative policies
- [[Offline vs Online Algorithms]] — whether learning uses only a fixed dataset or fresh data from the learned policy
- [[Compounding Error]] — small mistakes push the policy off-distribution, where larger mistakes follow
- [[Covariate Shift]] — expert and learner visit different state distributions
- [[DAgger]] — roll out, query expert labels on visited states, aggregate and retrain
- [[Human-Gated DAgger]] — expert takes control on mistakes and supplies partial demonstrations
- [[Embodiment Gap]] — differences in appearance and physical capability between demonstrator and robot
- [[Vision-Language-Action Model]] — large robot foundation models trained with imitation, using expressive action heads

## Connections to Other Lectures
- **Lecture 01 (Course Intro + MDPs):** supplies the notation (states, observations, policies, trajectories). Imitation is the first way to solve the decision-making problem set up there.
- **Lecture 03 (Policy Gradients):** starts RL proper. It is the first method that can improve on its own experience and exceed demonstrators, which BC cannot do.
- **Lecture 07 (Offline RL):** the offline-versus-online distinction introduced here becomes central. BC is the simplest offline method, and offline RL adds reward information to improve on the data.
- **Lecture 08 (Reward Learning):** inferring rewards from demonstrations is the alternative to cloning actions directly.
- **Lecture 15 (Hierarchical RL and IL), Lecture 17 (guest Ashish Kumar):** revisit imitation and its combination with RL for robots.
- **Lecture 09 and 10 (RL for LLMs):** supervised fine-tuning on demonstrations is behavior cloning, and the autoregressive policy here is the same model family as an LLM.
- **cs4756 (Cornell Robot Learning):** heavily overlapping treatment of behavior cloning, DAgger and covariate shift.
- **cme295 lecture 04 and cs336 lectures 15-16:** SFT as imitation, followed by RL to go beyond it.

## Open Questions
- Can the system detect automatically when an intervention is needed, rather than relying on a human to catch mistakes in time?
- How should imitation be combined with RL so a policy can improve beyond the demonstrator through practice?
- How fine should discretization be, and can loss functions respect the ordering of bins?
- How can robots use human and animal video despite the embodiment gap?
- How do you balance diversity of demonstrators (more data) against multimodality that hurts even expressive models?
