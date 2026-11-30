---
type: Lecture Notes
title: "Policy Gradients"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "03"
video: https://youtube.com/watch?v=KCAOXd4IO9o
slide_url: https://cs224r.stanford.edu/spring_2025/slides/03_cs224r_policy_gradients_2025.pdf
tags: [reinforcement-learning, policy-gradients, reinforce, variance-reduction, baselines, importance-sampling, on-policy, off-policy]
timestamp: 2025-04-09T00:00:00Z
---

# Policy Gradients

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=KCAOXd4IO9o)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/03_cs224r_policy_gradients_2025.pdf)

## TL;DR
This lecture introduces the first online RL algorithm of the course. The goal is to maximize $J(\theta)=\mathbb{E}_{\tau\sim p_\theta}[R(\tau)]$. The objective cannot be differentiated through the sampling process, so the lecture uses the log-derivative trick to turn $\nabla_\theta J$ into an expectation of $\nabla_\theta \log \pi_\theta(a_t|s_t)$ weighted by reward. The result is the vanilla policy gradient (REINFORCE), which is "imitation learning on your own data, weighted by reward." Worked examples (a walking humanoid, a jacket-folding robot) show that the raw estimator is noisy and sensitive to reward scale. Two fixes follow. Causality (use only future rewards) and a baseline (subtract the average reward, which is unbiased) both reduce variance. Finally, the lecture shows that the algorithm is strictly on-policy, and uses importance sampling to take several gradient steps on one batch. KL constraints are deferred.

## Key Takeaways
- **The log-derivative trick makes the RL objective differentiable in expectation.** Using $\nabla p = p\,\nabla\log p$, we get $\nabla_\theta J=\mathbb{E}_{\tau\sim p_\theta}[\nabla_\theta\log p_\theta(\tau)\,R(\tau)]$. The unknown initial-state and dynamics terms drop out because they do not depend on $\theta$. What remains is a sum of $\nabla_\theta\log\pi_\theta(a_t|s_t)$ terms, which backprop can compute.
- **The policy gradient is a reward-weighted imitation gradient.** It raises the likelihood of actions in high-reward trajectories and lowers it in low- or negative-reward ones. It differs from imitation learning in two ways: the data comes from the policy's own rollouts, and the reward says how good that data is. Informally, "do more of the good stuff, less of the bad stuff."
- **The raw estimator is high-variance.** With only a handful of samples the gradient can point the wrong way (the humanoid example encourages falling forward). It also depends on the scale and sign of the reward. If all rewards are positive, everything is reinforced. If all are negative, nothing is.
- **Causality gives reward-to-go.** An action at time $t$ cannot affect rewards at earlier steps, so each $\nabla\log\pi(a_t|s_t)$ is weighted only by $\sum_{t'\ge t} r(s_{t'},a_{t'})$. This lowers variance without bias.
- **Subtracting a baseline $b$ (e.g. average reward) is unbiased.** In expectation $\mathbb{E}[\nabla\log p_\theta(\tau)\,b]=b\nabla\int p_\theta=0$. It centers the weights so above-average trajectories are pushed up and below-average ones are pushed down. Average reward is good but not the optimal baseline.
- **Policy gradients are on-policy.** After each gradient step the data is stale, which is wasteful. Importance sampling with ratio $\pi_\theta/\pi_{\theta_{old}}$ allows several steps per batch, but it works best when the new and old policies are close, which motivates KL constraints (next lectures).
- **Practical regime:** the algorithm works best with large batches and dense rewards. With sparse rewards and no successful sample in the batch, the gradient is exactly zero.

## Detailed Notes

### Recap and Online RL Outline [00:00–04:36]
- Recap of notation: states $s_t$, actions $a_t$, trajectories $\tau=(s_1,a_1,\dots,s_T,a_T)$, reward $r(s,a)$ and policy $\pi_\theta(a|s)$. The goal is to maximize the expected sum of rewards, with $p_\theta(\tau)=p(s_1)\prod_t \pi_\theta(a_t|s_t)\,p(s_{t+1}|s_t,a_t)$.
- Imitation learning (last lecture) minimizes $-\mathbb{E}_{(s,a)\sim\mathcal{D}}[\log\pi_\theta(a|s)]$. It is simple and scalable but cannot outperform the demonstrator or improve from practice.
- Definitions: **offline** uses only an existing dataset, **online** collects new data from the learned policy.
- Online RL loop: initialize the policy (randomly, with imitation learning, or with heuristics), run it to collect a batch, improve it using the batch, and repeat. A 2D navigation example shows early iterations with mostly bad reward, then a policy that sometimes succeeds, then one that does.
- Today's plan: (1) on-policy policy gradient (derivation, algorithm, causality and baselines), (2) off-policy policy gradients (importance sampling, KL constraints). Policy gradients are the basis for PPO and are part of the default project.

### Deriving the Policy Gradient [04:37–18:37]
- You cannot judge a policy by looking at its weights. You run it and average observed returns: $J(\theta)\approx\frac1N\sum_i R(\tau_i)$.
- Collecting data is easy. The challenge is improving the policy. $J(\theta)$ depends on $\theta$ only through the distribution of sampled trajectories, and we cannot differentiate through sampling or through unknown dynamics.
- Write the expectation as an integral: $J(\theta)=\int p_\theta(\tau)R(\tau)\,d\tau$. Moving the gradient inside gives $\int\nabla_\theta p_\theta(\tau)R(\tau)\,d\tau$, which we still cannot evaluate.
- The convenient identity: $p_\theta(\tau)\nabla_\theta\log p_\theta(\tau)=\nabla_\theta p_\theta(\tau)$ (derivative of $\log$ plus the chain rule). Substituting gives
$$\nabla_\theta J(\theta)=\mathbb{E}_{\tau\sim p_\theta(\tau)}\big[\nabla_\theta\log p_\theta(\tau)\,R(\tau)\big].$$
- A student asks why this is better: $\theta$ now appears inside the expectation, so we can differentiate with respect to $\theta$ and estimate the expectation from many samples. We still do not differentiate through the sampling.
- Expand the log: $\log p_\theta(\tau)=\log p(s_1)+\sum_t[\log\pi_\theta(a_t|s_t)+\log p(s_{t+1}|s_t,a_t)]$. The initial-state and dynamics terms have zero gradient with respect to $\theta$, leaving
$$\nabla_\theta J(\theta)=\mathbb{E}_{\tau\sim p_\theta}\Big[\Big(\sum_t\nabla_\theta\log\pi_\theta(a_t|s_t)\Big)\Big(\sum_t r(s_t,a_t)\Big)\Big].$$
- This is the **vanilla policy gradient**. It needs no knowledge of the dynamics, only a backward pass through the log of the network's output.

### The REINFORCE Algorithm and Its Meaning [18:38–26:57]
- **REINFORCE** loop: (1) sample $N$ trajectories from $\pi_\theta$, (2) estimate $\nabla_\theta J\approx\frac1N\sum_i\big(\sum_t\nabla_\theta\log\pi_\theta(a^i_t|s^i_t)\big)\big(\sum_t r(s^i_t,a^i_t)\big)$, (3) step $\theta\leftarrow\theta+\alpha\nabla_\theta J$, (4) repeat with fresh data. Larger $N$ gives a better estimate, and infinite $N$ would be exact.
- Implementation per sample: forward pass the state, take the probability of the taken action under the policy's output (e.g. categorical), take the log, and backprop. Autodiff does this, with no hand-derived gradients.
- Meaning: the $\nabla\log\pi$ term is exactly the gradient of the imitation (maximum-likelihood) objective. REINFORCE is the imitation gradient weighted by trajectory reward, applied to the policy's own rollouts. Positive reward gives imitation. Negative reward pushes away from those actions.
- Differences from imitation learning: it uses its own data, and it uses a reward signal rather than blindly assuming the data is good. It can in principle be applied with 0/1 sparse rewards, but may do poorly (see later).
- Q&A highlights: the initial state is a property of the environment (a pinball machine, or the user's first question in language modeling). Starting from imitation learning and then switching to RL is sensible, especially without dense rewards. Reward-weighting imitation data is possible. Reward learning comes in a later lecture.
- Visual intuition: raise the probability mass of a high-reward trajectory and lower the mass of a low-reward one. It is a formalization of trial and error.

### Example 1: Humanoid Walking and High Variance [26:58–31:10]
- Reward is forward velocity (can be negative). Five sampled trajectories: falls backwards (negative), falls forwards (positive sum), stands still (about zero), one small step forward then falls backwards (negative), one large step backwards then a small step forward (negative).
- The gradient gives negative weight to actions in 1, 4 and 5, positive to 2, and about zero to 3. The policy is encouraged to fall forward and discouraged from stepping at all, which is the opposite of what we want.
- Moral: with few samples the gradient is noisy and high-variance. A different batch (e.g. one containing a true walking trajectory) gives a very different gradient.
- Why multiple trajectories per iteration: the policy is stochastic (different strategies are sampled) and the environment may be stochastic too.

### Causality: Reward-to-Go [31:11–41:39]
- Observation: the current estimator weights every action by rewards from the entire trajectory, including rewards before the action. Policy behavior at time $t$ does not affect rewards at $t'<t$.
- Fix: move the reward sum inside the time sum and start it at $t$:
$$\nabla_\theta J\approx\frac1N\sum_i\sum_t\nabla_\theta\log\pi_\theta(a^i_t|s^i_t)\Big(\sum_{t'=t}^{T}r(s^i_{t'},a^i_{t'})\Big).$$
- In the example, the large backward step now gets lower likelihood, while the later small forward step gets a positive weight. The instructor concedes that a rigorous derivation is harder to write out. The justification is causality (independence from past states).
- A student notes that this still cannot credit a forward step followed by a backward one, because the forward step may have caused the fall. Learning how actions influence the future from experience is a central RL problem, so future rewards cannot be dropped.
- Fixed-horizon subtlety: if the horizon is fixed at $T$ and the policy cannot see the time remaining, the state is not truly Markov. The remaining time steps should be included in the state.
- Example 2: a better policy samples falls forward, stumbles forward, steadily walks and runs forward. All rewards are positive, so all four are reinforced, and the policy is still encouraged to stumble some of the time. The running trajectory is reinforced most, so it converges, just slowly because of variance. The estimator is also sensitive to reward scale: if everything were negative there would be no positive gradient.
- Open to later lectures: smarter ways to estimate credit (next lecture).

### Baselines [41:40–52:35]
- Replace $R(\tau)$ with $R(\tau)-b$, e.g. $b=$ average reward: $\nabla_\theta J=\mathbb{E}[\nabla_\theta\log p_\theta(\tau)(R(\tau)-b)]$. Better-than-average trajectories are raised, worse-than-average ones are lowered.
- Why it is allowed (unbiasedness):
$$\mathbb{E}[\nabla\log p_\theta(\tau)\,b]=\int p_\theta\nabla\log p_\theta\,b\,d\tau=b\,\nabla\!\int p_\theta(\tau)\,d\tau=b\,\nabla 1=0.$$
- A baseline would be useless if we could compute the expectation exactly. It helps because we estimate it from samples, where it reduces variance without changing the expected gradient.
- $b$ must not depend on the action. It is one constant per batch, computed from the current batch and recomputed each iteration as the policy improves.
- Variance can be written analytically and the optimal baseline found by setting its derivative to zero. It is close to average reward with extra weighting terms, but average reward is a good practical choice.
- Example 3 (jacket folding, reward 1 neat / 0.5 wrinkled / 0 unfolded): with a baseline, the one successful trajectory is reinforced and the three failures get an identical negative gradient. This gives no differentiation between "only folded sleeves" and "did not touch it," and discourages useful partial progress. A denser reward would help, and Friday's methods will credit partial progress better.
- Takeaway: it works best with dense rewards and big batches. If the batch contains only failures with 0/1 reward, the gradient is zero. Baselines can be combined with reward-to-go, but the baseline then needs more care since the number of summed terms varies.

### Implementation via a Surrogate Objective [52:36–54:11]
- Computing $N\times T$ separate backward passes is inefficient. Instead, define a **surrogate objective** (e.g. $\tilde J=\frac1N\sum_i\sum_t\log\pi_\theta(a^i_t|s^i_t)\,\hat Q^i_t$ with the weights treated as constants) whose gradient equals the policy gradient. Then do one forward and one backward pass with autodiff.
- In code this looks like a weighted cross-entropy loss for discrete actions or a weighted squared error for a Gaussian policy. Expressive policies such as diffusion could also be used. (The slides note a typo: the reward sum belongs inside the time sum.)
- Summary: log-gradient trick, weight by future rewards, subtract a baseline. The gradient remains noisy. This is the first RL algorithm and formalizes trial and error.

### On-Policy Limitation and Importance Sampling [55:01–1:01:50]
- The algorithm samples from $\pi_\theta$, then changes $\theta$, so after every gradient step the data must be recollected. Neural nets usually need thousands of steps, so this is wasteful. This property is called **on-policy** (only data from the current policy). **Off-policy** can reuse data from earlier policies. The goal here is only "a little off-policy": several gradient steps per batch.
- **Importance sampling**: to estimate $\mathbb{E}_{x\sim p}[f(x)]$ using samples from a proposal $q$,
$$\mathbb{E}_{x\sim p}[f(x)]=\int q(x)\frac{p(x)}{q(x)}f(x)\,dx=\mathbb{E}_{x\sim q}\Big[\frac{p(x)}{q(x)}f(x)\Big].$$
  The one requirement is that $q$ has non-zero support wherever $p$ does. It works best when $p$ and $q$ are close. Here $q$ is the old policy and $p$ the updated policy.
- Applied to trajectories, the ratio is $\frac{p_{\theta'}(\tau)}{p_\theta(\tau)}=\prod_t\frac{\pi_{\theta'}(a_t|s_t)}{\pi_\theta(a_t|s_t)}$ (initial-state and dynamics terms cancel). Over a long horizon this product explodes or collapses to zero.
- Practical fix: use per-time-step expectations over state-action marginals and approximate the state-distribution ratio as 1. The instructor says this is incorrect but the best that can be done. The common final form weights each term by $\frac{\pi_{\theta'}(a_t|s_t)}{\pi_\theta(a_t|s_t)}$ and allows multiple updates per batch.
- The open question is "what if the policy changes a lot before we resample?" The answer is a KL constraint on the policy. It was not covered for lack of time.

## Notable Quotes
- "You can think of this as the imitation gradient, but weighted by the sum of rewards seen in the data." [22:28]
- "In even more brief terms, you can think of this as trying to do more of the good stuff and less of the bad stuff that you observed." [26:26]
- "A big part of reinforcement learning is thinking about what influence does actions have on the future and you need to learn that from experience." [35:12]
- "This is the kind of example of how the gradient that we're getting is noisy, high variance." [30:00]
- "It's a way to reduce the variance of your estimate of this expectation, and it's an unbiased way to do that." [46:56]

## Concepts Introduced
- [[Policy Gradients]] — gradient of expected return via sampled trajectories and $\nabla\log\pi$
- [[REINFORCE]] — the vanilla policy gradient algorithm: sample, weight by reward, step
- [[Log-Derivative Trick]] — $\nabla p=p\nabla\log p$, turns the gradient of an integral into an expectation
- [[Reward-to-Go]] — weight each action only by future rewards (causality)
- [[Baseline Subtraction]] — subtract a constant (average reward) from returns without bias
- [[Policy Gradient Variance]] — why the estimator is noisy and sensitive to reward scale and batch size
- [[Surrogate Objective for Policy Gradients]] — loss whose autodiff gradient equals the policy gradient
- [[On-Policy vs Off-Policy]] — whether the gradient needs data from the current policy
- [[Importance Sampling Ratio]] — $\pi_{\theta'}/\pi_\theta$ reweighting to reuse old samples
- [[Online Reinforcement Learning]] — collect data with the current policy and improve in a loop
- [[Imitation Learning]] — maximum-likelihood imitation, the unweighted special case
- [[Sparse Reward]] — 0/1 rewards give zero gradient without a successful sample

## Connections to Other Lectures
- **CS224R 02 (Imitation Learning):** the $\nabla\log\pi$ term is the behavior-cloning gradient, and policy gradient reweights it by reward on on-policy data.
- **CS224R 04 (Actor-Critic):** replaces the Monte Carlo reward sum with a learned value function for a better baseline and credit assignment (explicitly the next lecture, building to PPO).
- **CS224R 05 (Off-Policy Actor-Critic):** extends the importance-sampling idea to reuse more data.
- **CS224R 08 (Reward Learning):** referenced for learning rewards when a reward function is hard to specify.
- **CME295 04 (RL with LLMs):** re-derives the same log-derivative gradient, importance ratio and baseline for LLM policies (PPO, GRPO).
- **CS4756 (Cornell Robot Learning):** covers the same policy-gradient derivation.
- **CS336 15-16:** RLHF and RLVR use these estimators at LLM scale.

## Open Questions
- Rigorous derivation of why reward-to-go is unbiased (the instructor noted it is hard to write out).
- How to get credit for partially good trajectories (e.g. folded sleeves) without a dense hand-designed reward?
- What is the optimal baseline, and how much does it improve on average reward?
- How close must $\pi_{\theta'}$ be to $\pi_\theta$ for the importance-sampled gradient to be reliable, and how do KL constraints enforce that?
- How should a policy with a fixed horizon be given time-remaining information to stay Markov?
