---
type: Lecture Notes
title: "Policy Search 1"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "05"
video: https://youtube.com/watch?v=L6OVEmV3NcE
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture5post.pdf
tags: [reinforcement-learning, policy-search, policy-gradients, score-function, reinforce, stochastic-policies, variance-reduction, gradient-free-optimization]
timestamp: 2024-04-15T00:00:00Z
---

# Policy Search 1

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=L6OVEmV3NcE)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture5post.pdf)

## TL;DR
The course moves from value-based methods to **policy search**: directly parameterize a stochastic policy $\pi_\theta(a|s)$ and ascend the gradient of the start-state value $V(\theta)=V(s_0,\theta)$. Two examples (rock-paper-scissors and an aliased gridworld) show why stochastic policies matter. The lecture briefly covers gradient-free optimizers (CMA-ES, hill climbing) and finite-difference policy gradients (AIBO walking). It then derives the likelihood-ratio (score-function) policy gradient $\nabla_\theta V(\theta)=\mathbb{E}_\tau[R(\tau)\sum_t\nabla_\theta\log\pi_\theta(a_t|s_t)]$, in which the dynamics model drops out and the reward need not be differentiable. Using temporal structure (rewards cannot be affected by later actions) replaces $R(\tau)$ with the return-to-go $G_t$. This gives REINFORCE (Monte Carlo policy gradient). The lecture ends by previewing baselines and PPO for the next lecture.

## Key Takeaways
- **Policy search directly optimizes policy parameters.** Instead of learning $Q_w$ and acting greedily or $\epsilon$-greedily, we parameterize $\pi_\theta$ and treat RL as an optimization problem over $\theta$ with objective $V(s_0,\theta)$. Value-based, policy-based and actor-critic methods (both together) form a spectrum. Today covers the policy-based end.
- **Stochastic policies can be strictly better than deterministic ones.** In repeated rock-paper-scissors any deterministic policy is exploitable, and the uniform random policy is the Nash equilibrium. In the aliased gridworld, a value-based method with identical features in two grey states must go the same way in both and can get stuck. A 50/50 stochastic policy reaches the goal quickly. Both examples are non-Markov under the given state representation.
- **Gradient-free search is a strong baseline.** Hill climbing, genetic algorithms, the cross-entropy method and CMA-ES work with non-differentiable policy classes and parallelize easily, but they are usually less sample-efficient because they ignore temporal structure. An exoskeleton personalization result (Zhang et al., Science 2017) used CMA-ES.
- **The score-function trick gives a gradient that needs no dynamics model.** Writing $\nabla_\theta\sum_\tau P(\tau;\theta)R(\tau)=\sum_\tau P(\tau;\theta)R(\tau)\nabla_\theta\log P(\tau;\theta)$ and expanding $\log P$ makes the initial-state and transition terms vanish. Only $\sum_t\nabla_\theta\log\pi_\theta(a_t|s_t)$ remains. Neither Markov dynamics nor differentiable rewards are required.
- **The estimator is unbiased but noisy.** It is a Monte Carlo average over $m$ sampled trajectories, so it inherits high variance. The lecture names two fixes, temporal structure and baselines, and previews a third, alternatives to Monte Carlo returns.
- **Temporal structure (causality) cuts variance without bias.** The score function at step $t$ can only influence rewards from step $t$ onward, so each term is weighted by the return-to-go $G_t=\sum_{t'\ge t}r_{t'}$ instead of the full-trajectory return. This yields REINFORCE: $\theta\leftarrow\theta+\alpha\nabla_\theta\log\pi_\theta(a_t|s_t)G_t$.
- **Guarantees are weaker than in the tabular case.** Policy gradient converges to a local optimum within the chosen policy class, not a global optimum. This is better behaved than DQN, which has no convergence guarantee, but weaker than tabular value iteration or Q-learning.

## Detailed Notes

### Refresh Your Understanding: Q-Learning and Experience Replay [00:00–03:50]
- The poll concerns experience replay over a large finite set of $(s,a,r,s')$ tuples. (1) True: in the tabular case, with tuples from a fixed deterministic policy, Q-learning updates repeated infinitely often converge to $Q^\pi$ under a suitable learning-rate schedule. (2) True: batch TD / Q-learning updates equal the certainty-equivalent solution (estimate dynamics and rewards by maximum likelihood, then do policy evaluation), as in lecture 03. (3) False: DQN is not guaranteed to converge to $Q^*$.
- Why (3) fails: **realizability**. If the function class cannot represent $Q$ (for example a line fitted to a polynomial-shaped $Q$), no amount of data fixes it. There are also instabilities from function approximation. Empirically DQN often works well anyway.

### Why Policy Search? Motivation and Context [03:50–11:00]
- So far we kept explicit value or Q functions. Now we still have a policy (a map from states to action probabilities summing to 1) but need not represent a value function.
- RL algorithms involve optimization, delayed consequences, exploration and generalization. Policy gradient is not a formal reduction to online optimization, but it is related in spirit: search directly for a good policy.
- Influence: sequence-level training of RNNs built on REINFORCE, end-to-end visuomotor policy training from pixels (Levine, Finn et al.; a demo video is shown), and PPO, used in training ChatGPT and implemented in homework 2. These methods scale to images, high-dimensional robotics and language.
- Notation: last time $Q_w$ or $V_w$ with weights $w$ gave an implicit policy (for example $\epsilon$-greedy). Now $\pi_\theta(s,a)=P[a|s;\theta]$, a network outputting either an action or an action probability. We still do model-free learning and aim for the policy with highest $V^\pi$.
- The value-based / policy-based / actor-critic picture is credited to David Silver. Actor-critic methods sit in the intersection (AlphaGo has an explicit policy and value function). They are deferred. Today is purely policy-based.

### Why Stochastic Policies: Rock-Paper-Scissors and Aliasing [11:00–17:15]
- **Rock-paper-scissors.** No action strictly dominates. A deterministic policy ("always paper") is exploited by an adversary who can react to history. The system is not Markov from the agent's view, and the uniform random policy is the Nash equilibrium. All deterministic policies are dominated by a good stochastic one, and the optimum cannot be written as an argmax of a Q-function.
- **Aliased gridworld.** A robot has wall-sensor features $\phi(s,a)$ (for example wall to north, move east). Two grey states look identical. Value-based RL with $Q_\theta(s,a)=f(\phi(s,a);\theta)$ extracts a (near-)deterministic policy, moving west in both or east in both, so it can loop in the corridor and never reach the goal. The optimal stochastic policy plays $\pi_\theta(E)=\pi_\theta(W)=0.5$ in the grey states and reaches the goal in a few steps with high probability.
- Aliasing means partial observability. One remedy is a POMDP formulation (covered in other courses). A stochastic policy is a simpler alternative.

### Policy Optimization: Objectives and Gradient-Free Methods [17:15–24:00]
- In episodic tasks the objective is the policy value at the start state, $V(s_0,\theta)$. The goal is $\max_\theta V(\theta)$. This is an optimization problem over a function we cannot see: it is estimated from data, and $\theta$ may be all the weights of a deep network.
- **Gradient-free options:** hill climbing, simplex / Nelder-Mead, genetic algorithms, the cross-entropy method (CEM), and covariance matrix adaptation (CMA / CMA-ES).
- **Example: human-in-the-loop exoskeleton optimization** (Zhang et al., Science 2017, from Steve Collins' lab). People walk under several control parameter settings, CMA-ES shifts the sampled parameters toward the more effective ones with some stochasticity, and within a couple of hours metabolic effort drops substantially (the instructor recalls roughly 20-30%). No gradient and no temporal structure is used.
- OpenAI's evolution-strategies result (ES rivals standard RL on Atari/MuJoCo) shows these methods can work "embarrassingly well".
- **Pros:** works with any parameterization (even non-differentiable), easy to parallelize (many robot arms or customers). **Con:** often less data-efficient because it ignores sequential structure. They are a good first baseline.
- A student asks how a network yields a stochastic policy. The network outputs a distribution over actions, then you sample from it. All methods need an initial parameterization, as with Q initialized to zero or random DQN weights.

### Gradient-Based Policy Search and Finite Differences [24:00–29:25]
- The focus is differentiable policies and SGD, exploiting sequential structure. Policy gradient ascends $\Delta\theta=\alpha\nabla_\theta V(s_0,\theta)$ with $\nabla_\theta V=(\partial V/\partial\theta_1,\dots,\partial V/\partial\theta_n)^\top$. Note that $V(\theta)$ here is the value under policy parameters, not a parameterized value function.
- Without assuming convexity, the best we expect is a **local optimum**. This differs from tabular settings, where convergence to $Q^*$ or $V^*$ is guaranteed. The guarantee is specific to the policy class and only local.
- **Example: AIBO quadruped walking** (Kohl and Stone, ICRA 2004, Peter Stone's group, for RoboCup). The foot trajectory is parameterized by a set of numbers, and the robot walks back and forth while a **finite-difference** policy gradient perturbs the parameters and measures traversal time. A much faster gait was learned in roughly four hours, with a few battery swaps. It was done before autodiff, with unknown contact dynamics and commercial hardware whose parameters are not known, so purely data-driven learning helps.
- **Summary of pros and cons.** Pros: better convergence properties (local optimum), effective in high-dimensional or continuous action spaces, can learn stochastic policies. Cons: converges only to local optima, and policy evaluation is typically inefficient and high-variance.

### Differentiable Policy Classes and the Value of a Parameterized Policy [29:25–36:20]
- Assume $\pi_\theta$ is differentiable wherever nonzero and $\nabla_\theta\pi_\theta(s,a)$ is computable. Common classes are **softmax**, **Gaussian** and **neural networks**. A "policy class" is the functional form giving $P(a|s)$. Example: a Gaussian over speed with mean 0.5 and some standard deviation gives variable behavior.
- Episodic and finite horizon, so no discounting is needed. The value can be written several ways:
  - $V(s_0,\theta)=\sum_a\pi_\theta(a|s_0)Q(s_0,a,\theta)$ (Sutton and Barto ch. 13 starts here).
  - $V(\theta)=\sum_\tau P(\tau;\theta)R(\tau)$ with $\tau=(s_0,a_0,r_0,\dots,s_{T-1},a_{T-1},r_{T-1},s_T)$ and $R(\tau)=\sum_t R(s_t,a_t)$. The lecture uses this form.
- The trajectory sum is intractable to enumerate for long horizons or large state spaces, but it is a well-defined expectation that we can approximate with $m$ sampled trajectories, as in Monte Carlo evaluation.
- The objective becomes: find $\theta$ that makes high-reward trajectories likely.

### Deriving the Likelihood-Ratio Policy Gradient [36:20–53:00]
- Push the gradient inside the sum. $R(\tau)$ does not depend on $\theta$, so only $P(\tau;\theta)$ is differentiated. Multiply and divide by $P(\tau;\theta)$:
$$\nabla_\theta V(\theta)=\sum_\tau P(\tau;\theta)R(\tau)\underbrace{\frac{\nabla_\theta P(\tau;\theta)}{P(\tau;\theta)}}_{\text{likelihood ratio}}=\sum_\tau P(\tau;\theta)R(\tau)\nabla_\theta\log P(\tau;\theta).$$
- The last step uses $\nabla\log f=\nabla f/f$. The result is an expectation over trajectories of $R(\tau)\nabla_\theta\log P(\tau;\theta)$, so it can be sampled:
$$\nabla_\theta V(\theta)\approx\hat g=\frac1m\sum_{i=1}^m R(\tau^{(i)})\nabla_\theta\log P(\tau^{(i)};\theta).$$
- A student confirms that each trajectory gets weight $1/m$. More likely trajectories appear more often in the sample.
- **Decomposition.** $P(\tau;\theta)=\mu(s_0)\prod_{t=0}^{T-1}\pi_\theta(a_t|s_t)P(s_{t+1}|s_t,a_t)$, so
$$\nabla_\theta\log P(\tau;\theta)=\nabla_\theta\Big[\log\mu(s_0)+\sum_t\log\pi_\theta(a_t|s_t)+\log P(s_{t+1}|s_t,a_t)\Big]=\sum_{t=0}^{T-1}\nabla_\theta\log\pi_\theta(a_t|s_t).$$
  The initial-state distribution and dynamics do not depend on $\theta$, so they vanish: **no dynamics model required**.
- A student asks why the dynamics were written conditioned on the full history. The instructor wrote it that way deliberately to show that the Markov assumption on dynamics is not needed, since the term drops out either way. The policy is assumed to depend on the current state, but it could depend on history (for example an RNN).
- The term $\nabla_\theta\log\pi_\theta(a_t|s_t)$ is the **score function**: the derivative of the log of a parameterized likelihood.
- **Softmax policy:** $\pi_\theta(s,a)\propto e^{\phi(s,a)^\top\theta}$, so
$$\nabla_\theta\log\pi_\theta(s,a)=\phi(s,a)-\mathbb{E}_{\pi_\theta}[\phi(s,\cdot)].$$
  A temperature can be added. $\phi$ might be the last layer of a large network. A student asks what $\phi$ looks like, and the answer is that it can be hand-designed features or a learned representation.
- **Gaussian policy:** $a\sim\mathcal N(\mu(s),\sigma^2)$ with $\mu(s)=\phi(s)^\top\theta$ gives $\nabla_\theta\log\pi_\theta(s,a)=\frac{(a-\mu(s))\phi(s)}{\sigma^2}$. This suits continuous torques or accelerations. For deep networks, autodiff computes the score function.

### Check Your Understanding: Score-Function Gradient [53:00–58:25]
- Options asked whether the estimator requires differentiable rewards, only works for MDPs, or is mostly for infinite-horizon tasks. Answer: **none of the above**. Only the policy must be differentiable, which is "the elegant aspect": the reward can be discontinuous or unknown as long as we can sample it. Dynamics drop out, so the process need not be Markov. It needs episodic (finite-horizon) tasks so we can get $m>1$ trajectories.
- **Intuition.** For a generic estimator $\hat g_i=f(x_i)\nabla_\theta\log p(x_i|\theta)$, with $f$ scoring how good the sample is, a step moves up the log-probability of each sample in proportion to its score. It is valid for discontinuous or unknown $f$ and for discrete sample spaces.
- **Policy gradient theorem.** For any differentiable $\pi_\theta$ and objective $J$ (episodic reward, average reward per step, or average value), $\nabla_\theta J(\theta)=\mathbb{E}_{\pi_\theta}[\nabla_\theta\log\pi_\theta(s,a)\,Q^{\pi_\theta}(s,a)]$. It replaces the sampled return with a Q-function. The derivation is in Sutton and Barto section 13.2 and was not covered in lecture.

### Temporal Structure and REINFORCE [58:25–01:05:20]
- The estimator above is unbiased but noisy: it is a Monte Carlo estimate, and Monte Carlo is high-variance. Data efficiency matters because we must update weights from limited data. Fixes: temporal structure, baselines, and alternatives to Monte Carlo returns.
- For a single reward term $r_{t'}$: $\nabla_\theta\mathbb{E}[r_{t'}]=\mathbb{E}\big[r_{t'}\sum_{t=0}^{t'}\nabla_\theta\log\pi_\theta(a_t|s_t)\big]$, because only actions up to $t'$ can affect that reward. Summing over $t'$ and swapping the order of summation gives
$$\nabla_\theta V(\theta)=\mathbb{E}\Big[\sum_{t=0}^{T-1}\nabla_\theta\log\pi_\theta(a_t|s_t)\sum_{t'=t}^{T-1}r_{t'}\Big]\approx\frac1m\sum_{i=1}^m\sum_{t=0}^{T-1}\nabla_\theta\log\pi_\theta(a^{(i)}_t|s^{(i)}_t)\,G^{(i)}_t.$$
- Explanation: the score function at step $t$ can influence rewards at $t,t+1,\dots,T-1$ but not earlier ones ("time only flows one way"). Multiplying each score function only by the rewards it can influence uses far fewer terms, so variance drops without introducing bias.
- **REINFORCE (Monte Carlo policy gradient, about 1992).** Initialize $\theta$. For each episode $\{s_1,a_1,r_2,\dots\}\sim\pi_\theta$ and each step $t$: $\theta\leftarrow\theta+\alpha\nabla_\theta\log\pi_\theta(s_t,a_t)G_t$. We must wait until the episode ends, then make $T$ updates, and repeat. It converges to a local optimum of the value for the policy parameterization. Many later policy gradient algorithms build on it.

### Preview: Baselines and PPO [01:05:20–01:08:25]
- Goal: converge to a local optimum quickly, since reward or cost accrues while running the policy. Variance reduction helps.
- A **baseline** $b(s_t)$ depends only on the state, not the action: $\nabla_\theta V=\mathbb{E}\big[\sum_t\nabla_\theta\log\pi(a_t|s_t;\theta)(\sum_{t'\ge t}r_{t'}-b(s_t))\big]$. Any such $b$ leaves the estimator unbiased (proof next lecture). A near-optimal choice is the expected return $b(s_t)\approx\mathbb{E}[r_t+\dots+r_{T-1}]$.
- Intuition: raise the log-probability of an action in proportion to how much its return beats expectation. If two policies give returns 100 and 90, we want to move toward the better one even though both are positive.
- Next time: the baseline proof and the start of PPO (also in homework 2).

## Notable Quotes
- "We don't necessarily have to have an explicit representation of the value function anymore." [04:30]
- "Anything you do that's deterministic can be exploited by your opponent if you are playing repeatedly. And so the optimal thing to do here is to be stochastic." [12:39]
- "So this is great because now we don't depend on our dynamics model." [46:01]
- "You need the policy function to be differentiable, but the reward function does not have to be." [54:48]
- "My reward on time step three cannot be impacted by decisions I make on time step four. Time only flows one way." [01:02:07]

## Concepts Introduced
- [[Policy Search]] — directly optimizing the parameters of a policy to maximize start-state value, instead of deriving the policy from a value function
- [[Stochastic Policy]] — a policy that outputs a distribution over actions, necessary under adversaries or state aliasing
- [[State Aliasing]] — distinct states that look identical to the agent's features, making the problem non-Markov
- [[Gradient-Free Policy Optimization]] — hill climbing, genetic algorithms, CEM and CMA-ES applied to policy parameters
- [[Cross-Entropy Method]] — gradient-free search that resamples parameters around the best-scoring candidates
- [[Finite Difference Approximation]] — estimating the policy gradient by perturbing parameters and measuring return (AIBO walking)
- [[Local Optima in Policy Gradients]] — policy gradient converges only to a local optimum within the policy class
- [[Policy Gradients]] — gradient ascent on $V(s_0,\theta)$ with respect to policy parameters
- [[Likelihood Ratio Policy Gradient]] — the $\nabla P/P=\nabla\log P$ derivation giving a sampleable gradient
- [[Score Function]] — $\nabla_\theta\log\pi_\theta(a|s)$, the building block of the gradient estimator
- [[Softmax Policy]] — policy $\propto e^{\phi(s,a)^\top\theta}$ with score $\phi-\mathbb{E}_\pi[\phi]$
- [[Gaussian Policy]] — Gaussian over continuous actions with score $(a-\mu)\phi/\sigma^2$
- [[Policy Gradient Theorem]] — the gradient as $\mathbb{E}[\nabla\log\pi\,Q^\pi]$ for episodic, average-reward and average-value objectives
- [[Temporal Structure in Policy Gradients]] — causality lets each score term use only the future return $G_t$
- [[REINFORCE]] — Monte Carlo policy gradient: $\theta\leftarrow\theta+\alpha\nabla\log\pi_\theta(s_t,a_t)G_t$
- [[Baseline Subtraction]] — subtracting a state-dependent $b(s)$ to reduce variance without bias (previewed)

## Connections to Other Lectures
- **CS234 04:** value function approximation and DQN gave an implicit policy via $\epsilon$-greedy. This lecture replaces $Q_w$ with a directly parameterized $\pi_\theta$, and the realizability discussion explains why DQN lacks convergence guarantees.
- **CS234 03:** Monte Carlo returns $G_t$ reappear as the targets, with the same unbiased-but-high-variance trade-off.
- **CS234 06 and 07:** baselines (with proof), advantage functions, actor-critic, and the PPO / trust-region material that fix the variance and step-size problems flagged here.
- **CS234 11-13:** exploration. Stochastic policies provide some exploration, but the score-function estimator itself does not drive systematic exploration.
- **cs224r 03 (policy gradients):** the same log-derivative derivation and REINFORCE, framed as reward-weighted imitation learning with importance sampling. CS234 stresses finite-horizon temporal structure and policy classes.
- **cs4756 and cme295 04:** policy gradients and PPO underlie robot learning and RL with LLMs (RLHF). The ChatGPT/PPO remark points forward to that material.

## Open Questions
- How can we estimate the gradient with far less variance and data, using baselines, learned critics, or alternatives to Monte Carlo returns (next lecture)?
- When is a gradient-free method (CMA-ES, evolution strategies) preferable to a gradient-based one, given its simplicity and parallelism but lower sample efficiency?
- How large a step is safe for a policy parameter update, given that REINFORCE ignores how much the policy changes (motivating PPO)?
- Beyond a local optimum in a policy class, how good can the learned policy be, and does the policy class matter more than the optimizer?
- When state aliasing makes a problem non-Markov, is a stochastic memoryless policy better than a recurrent policy or an explicit POMDP treatment?
