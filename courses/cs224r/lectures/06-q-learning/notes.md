---
type: Lecture Notes
title: "Q-Learning"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "06"
video: https://youtube.com/watch?v=-7kv6jf0isQ
slide_url: https://cs224r.stanford.edu/spring_2025/slides/06_cs224r_qlearning_2025.pdf
tags: [reinforcement-learning, q-learning, value-based-rl, dqn, bellman-optimality, policy-iteration, double-dqn, n-step-returns, off-policy]
timestamp: 2025-04-18T00:00:00Z
---

# Q-Learning

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=-7kv6jf0isQ)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/06_cs224r_qlearning_2025.pdf)

## TL;DR
Lecture 06 finishes the online RL section by dropping the explicit policy network. If you have a good estimate of $Q^\pi$, the greedy policy that takes $\arg\max_a Q^\pi(s,a)$ is at least as good as $\pi$. Alternating policy evaluation with this greedy improvement gives policy iteration. Folding the improvement step into the target gives the Q-learning target $y = r + \gamma \max_{a'} Q(s',a')$, which is a sample-based version of the Bellman optimality equation. The algorithm is off-policy, but it needs broad action coverage, so data is collected with epsilon-greedy or Boltzmann exploration into a replay buffer. Tabular Q-learning converges. With neural networks it can diverge, so the lecture covers three stabilizers. Target networks give the DQN algorithm, Double DQN fixes the overestimation caused by the max operator, and N-step returns speed up learning at the cost of some off-policy bias. It closes with Atari and robot-grasping results and advice on choosing between PPO, DQN and SAC.

## Key Takeaways
- **A Q-function gives you a policy for free.** Define $\pi_{new}(a|s)=1$ if $a=\arg\max_a Q^\pi(s,a)$ and 0 otherwise. This policy is never worse than $\pi$, and it is optimal only if $\pi$ already was. From $V$ alone you cannot do this without a dynamics model, which is why the lecture is about $Q$.
- **Q-learning is policy iteration with the improvement step folded in.** Policy evaluation fits $Q^\pi$ with a bootstrapped regression, and greedy improvement defines the new policy. Replacing the sampled next action $a'\sim\pi$ with $\max_{a'}$ in the target makes the regression learn $Q$ for the greedy policy directly. The only learned model is the Q-network.
- **The max-target enforces the Bellman optimality equation.** $Q^*(s,a)=r(s,a)+\gamma\,\mathbb{E}_{s'}[\max_{a'}Q^*(s',a')]$ holds only for the optimal policy, and fitting it drives the Q-function toward $Q^*$. Reward information propagates one step per iteration, so sparse-reward problems need many iterations, about as many as the horizon.
- **Convergence is guaranteed only in the tabular case.** With a table of Q-values and sufficient exploration it converges. Otherwise there is no guarantee, and divergence can be constructed even with linear Q-functions. In practice it works well with the right tricks.
- **Off-policy does not mean any data will do.** The max queries many actions, and any action with no data can have an erroneously high Q-value, which poisons the target. So collect data with a broader policy (epsilon-greedy or Boltzmann), keep it in a replay buffer, and deploy the greedy policy at the end.
- **Three tricks make it work with neural networks.** A target network $\phi'$ that is frozen and refreshed periodically (DQN), Double DQN (select the action with the current network and evaluate it with the target network), and N-step returns (less bias early, but biased off-policy).
- **When to use what.** PPO for stability and ease of use when data efficiency does not matter. DQN for discrete or low-dimensional actions. SAC for the best data efficiency, if you can tolerate tuning and less stability.

## Detailed Notes

### Recap and Plan for Today [00:00–04:25]
- Recap of the objects: $V^\pi(s)$ is the expected future reward from $s$ following $\pi$, and $Q^\pi(s,a)$ is the expected future reward from $s$, taking $a$, then following $\pi$.
- Methods so far: policy gradients (increase log-likelihood of actions weighted by reward minus baseline), on-policy actor-critic (add a critic to estimate what is good), and off-policy actor-critic (reuse all past data).
- The off-policy critic is fit with the recursive Bellman equation $Q^\pi(s,a)=r(s,a)+\gamma\,\mathbb{E}_{s',a'\sim\pi}[Q^\pi(s',a')]$. This holds for every $(s,a)$, so replay-buffer transitions $(s,a,s')$ can be used. The next action $a'$ is sampled from the current policy, and the regression target is $y_i=r_i+\gamma \hat Q_\phi(s_i',a_i')$. Accuracy requires coverage of the actions the newest policy would take.
- Today's goals are how Q-functions relate to policies, how to do RL without an explicit policy, and how to stabilize Q-learning. The first half is "Q-learning the method" (policy iteration, the Bellman optimality equation, data collection). The second half is "in practice" (target networks, Double DQN, N-step returns). Q-learning is described as arguably the first deep RL method.

### Thought Exercise: Greedy Policy from Q$^\pi$ [04:25–13:00]
- Setup: given $\hat Q^\pi(s,a)$ for all $(s,a)$, define $\pi_{new}(a_t|s_t)=1$ if $a_t=\arg\max_a Q^\pi(s_t,a)$, else 0. Is it better, worse, the same, or optimal?
- Example: 2D navigation, reward 1 at a star and 0 elsewhere, start states in a box. The current policy always moves right, and moving vertically costs a different number of time steps than horizontally. The discount is 1 for simplicity.
  - In the row with the star, $Q^\pi=1$ for the "right" action, while "up" can miss the star.
  - In the row below, $Q^\pi(\text{right})=0$ but $Q^\pi(\text{up})=1$, so the greedy policy goes up there.
  - In rows far from the star all Q-values are 0, so ties default to the old behavior (keep going right).
  - Result: the new policy is strictly better but not optimal, because from the far rows it still goes right and never reaches the star.
- Iterating (re-estimate $Q^{\pi_{new}}$, take the argmax again) pushes reward information backward one "backup" at a time. You need as many iterations as the horizon, which is the cost of sparse rewards.
- With a discount below 1 (for example 0.9), Q-values decay with distance (1, 0.9, 0.8, ...). With a dense reward such as negative distance to the star, a single improvement step already gives a policy that reaches the star from all states.
- **General guarantee:** the argmax action has expected return at least as high as any action $\pi$ would take, so $\pi_{new}$ is always at least as good as $\pi$, assuming $\hat Q^\pi$ is accurate. It is equal when $\pi$ is already optimal.
- Continuous actions: the argmax is harder. Gradient ascent on $a$ works poorly. Sampling many candidate actions and taking the best works for low-dimensional actions, and iterative sampling-based optimizers (refine the sample distribution) also work. For text-like discrete spaces you could search.

### From Actor-Critic to Critic-Only: Policy Iteration [13:00–26:30]
- Loop: collect data, fit $Q^\pi$ with the replay buffer, then set $\pi(a|s)=\mathbb 1[a=\arg\max_a Q(s,a)]$. The policy is never represented as a network, and the notation is only a convenience.
- Two steps: **policy evaluation** (fit $Q^\pi$, with multiple gradient steps allowed because it is off-policy supervised regression) and **policy improvement** (greedy). Together this is **policy iteration**.
- Target with sampled $a'$: $y_i=r_i+\gamma Q_\phi(s_i',a_i')$ with $a_i'\sim\pi$. Averaging several samples of $a'$ would reduce variance in the target.
- **Merging the steps:** use $y_i = r_i + \gamma \max_{a'} Q_\phi(s_i',a')$. Because $\pi$ is the greedy policy, this target is exactly $Q$ for the new policy, so the improvement is already inside the regression. This is **Q-learning** (the "fitted Q-iteration" form with a replay buffer).
- Why it makes sense: the Bellman equation holds for any policy. For the optimal policy, which always picks the maximizing action, the expectation over $a'$ becomes a max:
$$Q^*(s,a)=r(s,a)+\gamma\,\mathbb{E}_{s'\sim p(\cdot|s,a)}\Big[\max_{a'}Q^*(s',a')\Big]$$
- Fitting the targets amounts to making the left and right sides of this equation equal. When they are equal everywhere, the policy is optimal.
- **Why Q and not V:** $V$ satisfies analogous equations, but acting on a $V$ estimate requires predicting the next state, which means a dynamics model. With $Q$, the argmax over actions directly gives an improved policy.
- Terminology: the first equation is the **Bellman equation** (used for policy evaluation). The second is the **Bellman optimality equation**, though people informally call both "Bellman equation". The same pair exists for $V$.

### Convergence and Data Collection [26:30–40:40]
- **Convergence:** with a tabular Q (small discrete state and action space) and sufficient exploration (full coverage), it converges to the optimal Q. Otherwise there is no guarantee, and divergence can be constructed even with linear function approximation. The "if" is about table size and coverage, not about accuracy of Q-values.
- Q-learning is **off-policy**, because the Bellman optimality equation holds for all $(s,a)$. In fact the data should be broader than the greedy policy. Since the max considers all actions, an action with no data may have an erroneously high Q-value and give a bad target. The greedy policy is deterministic and gives poor coverage.
- **Epsilon-greedy:** with probability $\epsilon$ take a uniformly random action, otherwise follow the greedy policy. Usually $\epsilon$ starts large and is annealed as Q improves.
- **Boltzmann (softmax) exploration:** sample actions with probability proportional to $\exp(Q(s,a))$, normalized. Higher-Q actions are taken more often.
- Continuous actions: a uniform distribution needs a defined range. A wide Gaussian is more common, and details were deferred to after class.
- Exploration tradeoff, with a restaurant-recommendation analogy: collect suboptimal data early to learn a more accurate Q, then explore less once Q is good.
- **Full algorithm:**
  1. Collect transitions with the exploration policy and add them to the replay buffer.
  2. Sample a batch uniformly from the buffer (this decorrelates the data and makes it roughly i.i.d.).
  3. Take a gradient step on the L2 loss $\tfrac12\big(Q_\phi(s,a)-y\big)^2$. The gradient is $(Q_\phi - y)\nabla_\phi Q_\phi$, with no gradient through the target.
  4. Repeat $K$ gradient steps per batch (K=1 is common, larger K is more data-efficient), then collect more data.
  5. The deployed policy is the greedy policy $\arg\max_a Q$.
- Q&A points: warm-start the Q-parameters across iterations rather than resetting them. The buffer is "off-policy" because it mixes data from many policies, even if some of it comes from the current one. It is usually FIFO with a fixed size and may be pre-populated at the start. Asynchronous variants run collection and updates in separate threads, which makes buffer management more important (avoid a thousand updates on one point).

### Target Networks and the DQN Algorithm [40:40–44:20]
- Problem: the target $\max_{a'}Q_\phi(s',a')$ moves every time $\phi$ changes, so optimization is non-stationary and unstable, especially with $K=1$.
- Fix: keep a copy $\phi'$ of the Q-parameters and use $y=r+\gamma\max_{a'}Q_{\phi'}(s',a')$. Refresh $\phi'\leftarrow\phi$ only periodically (for example every ~100 gradient steps). The inner loop is then ordinary supervised regression with fixed labels.
- With a target network this is the **DQN** algorithm (Mnih et al., 2013, "Playing Atari with Deep Reinforcement Learning"). It trained from raw pixels on many Atari games, which was a big step beyond low-dimensional RL.
- You must store parameters, not a table of Q-values, because new data keeps arriving and its targets need to be computed. This is implemented in Homework 2.

### Are the Q-values Accurate? Overestimation and Double DQN [44:20–53:20]
- Atari (Breakout and another game): the return rises during training and so do the predicted Q-values. The **loss** often rises too, because new data has larger Q-values, so don't be alarmed. Visualized Q-values look sensible: when the agent must move up, Q(up) is higher, and when the ball is on the opponent's side, Q is nearly uniform.
- But comparing predicted values to the true discounted return, the Q-network is **always much higher** than the truth. This is overestimation.
- Cause: $\max_{a'}Q_{\phi'}(s',a')=Q_{\phi'}\big(s',\arg\max_{a'}Q_{\phi'}(s',a')\big)$. The same noisy network both picks the action and evaluates it, so the max exploits positive noise.
- **Double Q-learning:** use two networks with different noise. One picks the action and the other evaluates it. Their errors are decorrelated, so the maximizing action no longer exploits the same noise.
- **Double DQN in practice:** you already have two networks, the current $\phi$ and the target $\phi'$. Use the current network to select the action and the target to evaluate it:
$$y=r+\gamma\,Q_{\phi'}\big(s',\arg\max_{a'}Q_\phi(s',a')\big)$$
- Results: overestimation is much smaller but not eliminated. Independence isn't guaranteed (some noise comes from the architecture), but the networks differ because the current network has had many updates since the target was frozen. A triple or quadruple version could plausibly help but wasn't examined. Practice mostly uses two.

### N-Step Returns [53:20–58:00]
- When Q is poor early on, the single reward $r$ in the target is the only reliable signal. An N-step target uses more real rewards:
$$y_t=\sum_{t'=t}^{t+N-1}\gamma^{t'-t}r_{t'}+\gamma^{N}\max_{a}Q_{\phi'}(s_{t+N},a)$$
- Interpolates between bootstrapping ($N=1$) and Monte Carlo ($N=T$), as in the actor-critic lecture. It gives lower bias when Q is inaccurate, and typically faster learning, especially early.
- **Catch:** the intermediate rewards come from the behavior policy that filled the buffer, not from the greedy/optimal policy whose Q is being estimated, so the target is only correct on-policy. This is not an issue for $N=1$.
- Fixes: most commonly ignore it and use $N>1$ anyway (it often helps despite being incorrect). Alternatives are dynamically choosing $N$ to only use data whose actions agree with the greedy policy (only sensible with small action spaces and mostly on-policy data), shrinking $N$ later in training, or importance sampling the rewards.

### Results and Which Algorithm to Use [58:00–01:01:30]
- Mnih et al. 2015: Q-learning exceeds human level on most Atari games. Kalashnikov et al. 2018 (the QT-Opt robot grasping system): Q-learning with continuous-action optimization over candidate grasps, about 96% grasp success, learning non-trivial behaviors such as moving objects around to grasp them.
- Chelsea's advice:
  - **PPO and variants:** when you care about stability and ease of use and not data efficiency.
  - **DQN and variants:** discrete actions or low-dimensional continuous actions. Can be fairly data-efficient depending on how off-policy it is.
  - **SAC and variants:** when data efficiency matters most and you can tune hyperparameters and accept less stability.
- Online RL is done. Next: offline RL (learning from existing datasets), then reward learning and RL for LLMs.

## Notable Quotes
- "We're not learning a neural network for the policy... The only model here, the only neural network here, is this Q network." [00:14:13]
- "The thing that's very nice about Q is that we can actually get a policy out of Q." [00:23:35]
- "When the loss values go up through training... sometimes that means that the policy is starting to work." [00:45:03]
- "If you had two different Q functions, they would have naturally different noise and different errors that they're making." [00:49:25]
- "Most commonly, just ignore this, pretend it isn't true, and still use an N greater than 1." [00:56:52]

## Concepts Introduced
- [[Q-Learning]] — critic-only RL using the max-target $r+\gamma\max_{a'}Q(s',a')$ with no explicit policy network
- [[Q-Function]] — expected future reward from taking $a$ in $s$ then following a policy
- [[Policy Iteration]] — alternating policy evaluation and greedy policy improvement
- [[Policy Evaluation]] — fitting $Q^\pi$ or $V^\pi$ for a fixed policy via the Bellman equation
- [[Policy Improvement]] — acting greedily with respect to $Q^\pi$, which is never worse than $\pi$
- [[Bellman Equation]] — recursive definition of $Q^\pi$ for any policy
- [[Bellman Optimality Equation]] — the version with a max over the next action, true for the optimal policy
- [[Epsilon-Greedy Exploration]] — random action with probability epsilon, greedy otherwise
- [[Softmax Exploration]] — sampling actions proportional to exponentiated Q-values (Boltzmann)
- [[Replay Buffer]] — FIFO store of past transitions sampled uniformly for off-policy updates
- [[Target Network]] — periodically refreshed copy of Q-parameters that stabilizes targets
- [[Deep Q-Network]] — Q-learning with a neural network, replay buffer and target network
- [[Overestimation Bias]] — Q-values biased upward because the max exploits noise
- [[Double Q-Learning]] — selects the action and evaluates it with different networks
- [[N-Step Return]] — multi-step reward sum before bootstrapping the max Q-value
- [[On-Policy vs Off-Policy]] — Q-learning learns from data produced by other policies

## Connections to Other Lectures
- **Lecture 03 (Policy Gradients) and 04 (Actor-Critic):** this lecture removes the policy-gradient step entirely. The N-step discussion reuses the bias/variance tradeoff between Monte Carlo and bootstrapped targets from lecture 04.
- **Lecture 05 (Off-Policy Actor-Critic):** supplies the replay buffer and the Bellman regression. Q-learning replaces the sampled $a'$ with a max.
- **Lecture 07 (Offline RL):** the coverage issue (the max exploiting unseen actions) is the central problem of offline RL.
- **Lecture 14 (Exploration):** epsilon-greedy and Boltzmann are the simplest exploration strategies, extended there.
- **Lecture 11 (Model-Based RL):** the remark about needing dynamics to act on $V$ connects to planning.
- **cs4756 (Cornell Robot Learning):** covers the same Q-learning, DQN and Double DQN material.
- **cme295 lecture 04 / cs336:** LLM RL (PPO, GRPO) mostly avoids Q-functions in favor of policy gradients, which makes a useful contrast.

## Open Questions
- How should the max be handled for continuous or text-like action spaces, where sampling-based or search-based argmax is approximate? The lecture left this partly open.
- Can ensembles larger than two networks further reduce overestimation, or does shared-architecture noise limit this?
- Is there a principled fix for the off-policy bias of N-step returns, short of importance sampling, which has high variance?
- Why does Q-learning work so well in practice despite having no convergence guarantee with function approximation?
