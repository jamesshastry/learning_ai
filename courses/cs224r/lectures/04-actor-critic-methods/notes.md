---
type: Lecture Notes
title: "Actor-Critic Methods"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "04"
video: https://youtube.com/watch?v=oejFZShW9hU
slide_url: https://cs224r.stanford.edu/spring_2025/slides/04_cs224r_actor_critic_2025.pdf
tags: [reinforcement-learning, actor-critic, policy-evaluation, value-function, advantage-function, temporal-difference, n-step-returns, off-policy, replay-buffer]
timestamp: 2025-04-11T00:00:00Z
---

# Actor-Critic Methods

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=oejFZShW9hU)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/04_cs224r_actor_critic_2025.pdf)

## TL;DR
Policy gradients wastefully judge an action by a single noisy sampled reward-to-go. Actor-critic methods fix this by training a second network, the critic $\hat V^\pi_\phi(s)$, via supervised regression (Monte Carlo targets, bootstrapped TD targets, or n-step hybrids). The critic gives an advantage estimate $\hat A^\pi(s,a)\approx r+\gamma \hat V^\pi(s')-\hat V^\pi(s)$ that replaces the reward-to-go in the policy gradient, giving lower-variance, more data-efficient updates. The slides then extend this to off-policy variants (multiple gradient steps with importance weights, and replay buffers as in Soft Actor-Critic). The recording ends at about 1:03:18, before that last part, so it comes from the slides only.

## Key Takeaways
- **Better advantage estimates mean less noisy gradients.** Replacing the single-sample reward-to-go with $Q^\pi(s,a)$, and then subtracting the baseline $V^\pi(s)$, gives the advantage $A^\pi=Q^\pi-V^\pi$. With the true advantage the gradient is still an unbiased estimate of $\nabla_\theta J(\theta)$.
- **Only fit $V^\pi$.** Because $Q^\pi(s,a)=r(s,a)+\mathbb{E}_{s'}[V^\pi(s')]$, one network $V^\pi_\phi$ plus the single observed next state gives $A^\pi\approx r+V^\pi(s')-V^\pi(s)$. This is a one-sample approximation, so it is biased and noisier in stochastic environments.
- **Policy evaluation is supervised learning with a choice of target.** Monte Carlo regresses onto the observed sum of rewards (unbiased, high variance). Bootstrapping regresses onto $r+\hat V(s')$ (low variance, biased by critic error). N-step returns interpolate between the two.
- **Bootstrapping lets information flow across trajectories.** Because the target reuses the critic's own estimate of the next state, value information from other trajectories passing through similar states propagates backward in time (this is TD learning). Monte Carlo only sees the outcome of each individual trajectory.
- **Multiple critic gradient steps are cheap.** Fitting $V$ does not change the policy, so you can take many gradient steps on the same batch without recollecting data, unlike the policy update.
- **The discount factor is a modeling choice.** $\gamma<1$ keeps values bounded and equals a $(1-\gamma)$ chance per step of falling into a zero-reward absorbing "death" state.
- **Off-policy versions trade stability for efficiency** (slides). Taking multiple steps on one batch needs importance weights and a small step size. Replay buffers with fitted Q-functions (Soft Actor-Critic) are far more data efficient but harder to tune and less stable than PPO.

## Detailed Notes

### Recap and Motivation [00:00–04:21]
- Online RL loop: run the current policy to collect a batch, improve the policy, repeat. Policy gradient: $\nabla_\theta J(\theta)\approx \frac1N\sum_i\sum_t \nabla_\theta\log\pi_\theta(a_{i,t}|s_{i,t})\big(\sum_{t'=t}^T r(s_{i,t'},a_{i,t'})-b\big)$, with reward-to-go and a baseline (the average reward). Intuition: do more of the above-average stuff, less of the below-average stuff.
- The algorithm is fully on-policy: only one gradient step per batch. Importance weights $\pi_{\theta'}/\pi_\theta$ give an off-policy estimate but are "not a silver bullet": they are only reliable when the policies are very similar, otherwise the ratio explodes or vanishes.
- Today's plan: (1) improve policy gradients, (2) how to estimate the value of a policy (policy evaluation), (3) off-policy actor-critic. Actor-critic is the basis for PPO, used for training LLMs and simulated humanoids. The goals are to learn how to estimate how good a state/action is for a policy, and to use those estimates to build a better RL algorithm.

### Value, Q, and Advantage Functions [04:21–15:42]
- **Value function** $V^\pi(s_t)=\sum_{t'=t}^T\mathbb{E}_{\pi}[r(s_{t'},a_{t'})\mid s_t]$: average sum of future rewards over many rollouts of $\pi$ from $s_t$.
- **Q-function** $Q^\pi(s_t,a_t)$: same, but the first action $a_t$ is fixed (it may not be what $\pi$ would pick) and $\pi$ is followed afterward.
- Relation: $V^\pi(s)=\mathbb{E}_{a\sim\pi(\cdot|s)}[Q^\pi(s,a)]$. **Advantage** $A^\pi(s,a)=Q^\pi(s,a)-V^\pi(s)$ measures how much better $a$ is than following the policy at $s$.
- *Drums example:* reward 1 if you can play the music in a month, with actions {sit on beach, watch TV, practice}, and a policy that always sits on the beach. $V^\pi=0$, $Q^\pi=0$ for beach/TV, $Q^\pi\approx$ (probability of success) for practicing, so the advantage is positive only for practicing. In chess, $V$ is roughly the win probability for a given player and board state.
- Q&A: the expectation acts as a normalization (an average over samples). $V$ comes from $Q$ by sampling the action from $\pi$ instead of conditioning on it.

### Why Policy Gradients Are Inefficient [15:49–22:52]
- Two examples from lecture 03: a walker that steps forward then falls backward gets the forward step pushed down, because the reward-to-go is negative. A jacket-folding policy with a sparse reward gets nothing from partial progress such as flattening it. Policy gradients "don't make efficient use of data" because they cannot tell which actions were individually good.
- The reward-to-go term is a single-sample estimate of $Q^\pi(s_{i,t},a_{i,t})$. Using the true $Q^\pi$ (expected reward-to-go) would increase the likelihood of high-Q actions and decrease it for low-Q ones, so a good step forward could be credited.
- For the baseline, the natural choice is $V^\pi(s)=\mathbb{E}_a[Q^\pi(s,a)]$. The gradient weight becomes the advantage:
$$\nabla_\theta J(\theta)\approx\frac1N\sum_{i,t}\nabla_\theta\log\pi_\theta(a_{i,t}|s_{i,t})\,A^\pi(s_{i,t},a_{i,t})$$
- In the drums example, practicing gets a high advantage, so its probability goes up.

### Unbiasedness and the New Loop [22:52–26:57]
- Q&A: this still optimizes the same objective $J(\theta)$. With the true $A^\pi$ the gradient is unbiased (the proof is skipped). "We will see things that are biased later today."
- $V$ as a baseline conceptually averages over infinitely many samples, while the original policy gradient used one trajectory.
- New loop: (1) run the policy, (2) fit a model of expected return ($V^\pi$, $Q^\pi$ or $A^\pi$), (3) use that estimate to improve the policy. This is the extra "fit" step that distinguishes actor-critic from vanilla policy gradients.

### Getting the Advantage from $V^\pi$ Alone [26:57–34:00]
- Direct supervision for $A^\pi$ is hard, and fitting both $Q$ and $V$ means two objects. Instead use
$$Q^\pi(s_t,a_t)=r(s_t,a_t)+\mathbb{E}_{s_{t+1}\sim p}[V^\pi(s_{t+1})]\approx r(s_t,a_t)+V^\pi(s_{t+1})$$
$$A^\pi(s_t,a_t)\approx r(s_t,a_t)+V^\pi(s_{t+1})-V^\pi(s_t)$$
- The approximation uses the single next state seen in the rollout (which must come from the same trajectory). It is good if dynamics are near-deterministic and worse if stochastic. Later the lecture shows how many gradient steps over lots of data reduce the damage.
- Choosing $V$ over $Q$ or $A$ is mainly simplicity. Ways to estimate $Q$ directly come next week.
- The $\pi$ superscript matters: the value is for a particular policy, even though many papers drop it. $V^\pi_\phi$ is a neural network mapping a state to a scalar.

### Monte Carlo Value Estimation [34:00–41:11]
- Original policy gradient: one sample per state. Multiple samples from the same state would require resetting the world (sometimes possible in simulators, rare in practice).
- Instead, pool trajectories. States that recur across trajectories let the network amortize the sampled returns. Build a supervised dataset $\{(s_{i,t},\,y_{i,t}=\sum_{t'=t}^T r(s_{i,t'},a_{i,t'}))\}$ with $N\cdot T$ points, and minimize
$$\mathcal{L}(\phi)=\tfrac12\sum_{i,t}\big\|\hat V^\pi_\phi(s_{i,t})-y_{i,t}\big\|^2$$
- Data must be recollected whenever the policy changes (the "simplest and dumbest" approach), but many gradient steps on one batch are fine because fitting $V$ does not change the policy. A model of the world's dynamics is a different (model-based) approach, covered in a few weeks.

### Bootstrapped / TD Estimates [41:11–52:00]
- Ideal target: $r(s_t,a_t)+V^\pi(s_{t+1})$. Use the current estimate: $y_{i,t}=r(s_{i,t},a_{i,t})+\hat V^\pi_\phi(s_{i,t+1})$. This is "bootstrapping" off your own estimate, also called temporal difference learning. The same regression loss is used, but labels change every gradient update, so they are usually recomputed each step (less often for huge networks).
- Q&A: the input is only $s$ because future rewards depend only on the current state, not on history. Initialization should not produce absurd values (e.g. -1000). One can warm-start with Monte Carlo. "Propagating information backward in time" is not the same thing as backpropagating gradients.
- *Worked example:* two trajectories end in rewards -1 and +1, with zero reward before the end. For a shared early state ("blue") both methods predict 0. For states after the trajectories diverge, Monte Carlo assigns -1 on one trajectory and +1 on the other. Bootstrapping can propagate the averaged estimate through the shared state and aggregate information across trajectories, which the lecturer called arguably more accurate.
- Trade-off: Monte Carlo is unbiased with high variance. Bootstrapping has much lower variance but is biased, because the critic always has some error.

### N-Step Returns [52:00–56:19]
$$y_{i,t}=\sum_{t'=t}^{t+n-1}\gamma^{t'-t} r(s_{i,t'},a_{i,t'})+\gamma^{n}\hat V^\pi_\phi(s_{i,t+n})$$
- $n=1$ is the TD target and $n=T$ is Monte Carlo. Values $1<n<T$ often work best. Larger $n$ takes more directly observed reward, so less bias than 1-step, with variance growing as $n$ grows. This is especially useful with tiny timesteps (e.g. 10 ms), where one step reveals very little.
- You could add several targets to the dataset, but in practice you pick one version. High-variance labels hurt learning and so do poor value estimates.

### Discount Factors [56:19–1:00:25]
- With infinite or very long horizons the sum of rewards can blow up. A discount $\gamma\in(0,1)$ (e.g. 0.9, 0.99) is added: target $r+\gamma\hat V(s')$ (with $\gamma^n$ for n-step).
- Interpretation: it changes the MDP. With probability $1-\gamma$ the agent enters a zero-reward absorbing "death state"; the remaining transitions are scaled by $\gamma$.
- Q&A: gamma and n are interconnected through the environment's stochasticity and timestep, but n mostly governs how much variance you accept as you look ahead.

### The Full Actor-Critic Algorithm [1:00:25–1:03:18]
1. Sample a batch $\{(s_{t,i},a_{t,i})\}$ from $\pi_\theta$.
2. Fit $\hat V^{\pi_\theta}_\phi$ with the (n-step) targets and several gradient steps.
3. Evaluate $\hat A^{\pi_\theta}(s_{t,i},a_{t,i})=r(s_{t,i},a_{t,i})+\gamma\hat V_\phi(s_{t+1,i})-\hat V_\phi(s_{t,i})$.
4. Estimate $\nabla_\theta J(\theta)\approx\sum_{i,t}\nabla_\theta\log\pi_\theta(a_{t,i}|s_{t,i})\hat A^{\pi_\theta}(s_{t,i},a_{t,i})$.
5. Update $\theta\leftarrow\theta+\alpha\nabla_\theta J(\theta)$ and repeat.
- Two networks: the **actor** (policy) and the **critic** (value function, "criticizing how good a state and policy is"). Bootstrapped estimates let the forward-step-then-fall data teach that the step was advantageous.
- Review: policy gradients observe what is good, actor-critic learns to estimate it. Value estimation ("policy evaluation") uses summed rewards, the reward plus the next value, or a hybrid.

### Off-Policy Actor-Critic (slides only; not in the recording) [slides, final section]
- **Version 1, multiple gradient steps:** reuse a batch for several steps with importance weights $\frac{\pi_{\theta'}(a|s)}{\pi_\theta(a|s)}$ in the gradient. Advantages are computed under the old policy and become outdated as $\theta'$ drifts, so too many steps hurt. This motivates constraining the step size (the PPO/TRPO idea, later lectures).
- **Version 2, replay buffers:** keep all past transitions and train on minibatches. Slides flag that a naive version is "broken": the value function must be fixed (it must evaluate the current policy using off-policy data, so fit a Q-function) and the policy update must be fixed (sample actions from the current policy rather than from the buffer, with no stale importance weights). Practical algorithm: Soft Actor-Critic (Haarnoja, Zhou, Abbeel, Levine, 2018). The reparameterization trick can improve gradients for Gaussian policies.
- Trade-off: replay-buffer methods (e.g. SAC) can be far more data efficient but are harder to tune and less stable than PPO. Next week: Q-learning, and practical implementation of online RL.

## Notable Quotes
- "Policy gradients don't always make an efficient use of data that we've collected. And if we can try to figure out what actions are advantageous versus not advantageous, we might be able to make better use of that data." [17:14]
- "Better estimates of this advantage function will lead to less noisy gradients." [22:52]
- "Monte Carlo is going to have high variance but it is completely unbiased whereas the bootstrapped estimate has much lower variance but it actually can be incorrect." [52:07]
- "It is actually in some ways very important to have a pi there because it is estimating a value for a particular policy, not for any policy." [33:12]
- "This is called an actor-critic algorithm because one of the networks is the actor, one of the networks is the value function, which can also be called a critic." [1:01:53]

## Concepts Introduced
- [[Actor-Critic]] — policy (actor) plus learned value function (critic) used to form the policy gradient
- [[Policy Evaluation]] — estimating how good a state or action is under a fixed policy
- [[Value Function]] — expected future reward from a state under the policy
- [[Q-Function]] — expected future reward after taking a given action, then following the policy
- [[Advantage Function]] — $Q^\pi-V^\pi$, how much better an action is than the policy's average
- [[Baseline Subtraction]] — using $V^\pi(s)$ as the baseline turns reward-to-go into the advantage
- [[Monte Carlo Policy Evaluation]] — regress the critic onto observed sums of future rewards
- [[Temporal Difference Learning]] — one-step bootstrapped regression onto $r+\gamma V(s')$
- [[Bootstrapped Value Targets]] — supervising with the model's own estimate of the next state's value
- [[N-Step Return]] — n observed rewards then a bootstrapped value, interpolating TD and MC
- [[Bias-Variance Tradeoff]] — MC is unbiased but noisy, TD is low variance but biased
- [[Discount Factor]] — gamma weights early rewards more, equal to a death-state probability $1-\gamma$
- [[Off-Policy Actor-Critic]] — actor-critic reusing old data through importance weights or replay buffers
- [[Importance Sampling Ratio]] — $\pi_{\theta'}/\pi_\theta$ correction, reliable only for similar policies
- [[Replay Buffer]] — store of all past transitions used for off-policy minibatch updates
- [[Soft Actor-Critic]] — practical off-policy actor-critic example

## Connections to Other Lectures
- **Lecture 03 (Policy Gradients):** this lecture directly fixes its weaknesses (noisy reward-to-go, wasted data) and reuses its importance-weight discussion.
- **Lecture 05 (Off-Policy Actor Critic):** completes the replay-buffer version previewed in the final slides.
- **Lecture 06 (Q-Learning):** next week, directly fitting $Q$ instead of $V$.
- **Lecture 01 (MDPs):** definitions of $V$, $Q$ and the discount factor.
- **Lecture 11 (Model-Based RL):** the alternative of learning dynamics to predict future states.
- **cs4756 (Cornell Robot Learning):** overlapping coverage of policy gradients and actor-critic.
- **cme295 lecture 04 / cs336 lectures 15-16:** PPO for LLMs relies on this critic and advantage machinery. GRPO later removes the critic.

## Open Questions
- How badly does the one-sample next-state approximation bias the advantage in highly stochastic environments, and how much do repeated gradient steps help?
- How should $n$ and $\gamma$ be chosen jointly for a given timestep size and horizon?
- Can a critic initialized with a Monte Carlo phase stabilize early training, as the lecturer suggested only in principle?
- How can the off-policy version keep a value function valid for the current policy while training on old data (previewed here, addressed in lecture 05)?
