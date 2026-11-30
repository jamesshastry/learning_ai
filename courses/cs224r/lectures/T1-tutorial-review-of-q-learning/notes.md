---
type: Lecture Notes
title: "Tutorial: Review of Q-Learning"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "T1"
video: https://youtube.com/watch?v=07MQNMcxhZU
slide_url: https://cs224r.stanford.edu/spring_2025/slides/section_q_learning_tutorial.pdf
tags: [reinforcement-learning, q-learning, tutorial, fitted-q-iteration, td-vs-mc, target-networks, replay-buffer, overestimation, critic-ensembling]
timestamp: 2025-04-18T00:00:00Z
---

# Tutorial: Review of Q-Learning

**Course:** CS224R Deep Reinforcement Learning
**Presenter:** Anikait Singh (TA; named on the slide title page)
**Video:** [YouTube](https://youtube.com/watch?v=07MQNMcxhZU)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/section_q_learning_tutorial.pdf)

## TL;DR
A TA section that re-derives Q-learning from the ground up to support the Q-learning lecture (06) and Homework 2. It starts with exact dynamic programming (Q-value iteration) on a 5-action grid world, where the value, Q-function, advantage and greedy policy can all be drawn. It then moves to neural Q-functions, writing Q-learning as a regression problem and deriving the one-step TD target from the Monte Carlo return by peeling off the first reward. The bias-variance trade-off between TD, n-step and Monte Carlo targets follows, along with dynamic programming's ability to stitch trajectories. The second half covers the engineering that makes the regression stable: stop-gradient (semi-gradient) targets, hard and Polyak-averaged target networks, gradient clipping, Huber loss and replay buffers. It ends with why the max operator overestimates under zero-mean noise and how ensembling plus a min (double Q-learning, SAC-N, EDAC) fixes it. The slides close with whiteboard walkthroughs of DQN and SAC, which are not in the transcript.

## Key Takeaways
- **Dynamic programming propagates reward backward one step per iteration.** Starting from $Q_0 = 0$, each application of the Bellman backup moves value one step further from the terminal states. A quick test for DP versus Monte Carlo: if the learned quantity appears on both sides of the update it is DP, and if the update contains only sampled rewards it is Monte Carlo.
- **The optimal policy is deterministic and read off the Q-function.** In a fully observed MDP, $\pi^*(s)=\arg\max_a Q^*(s,a)$. Under the optimal policy the advantage is 0 for the chosen action and negative for every other action. A suboptimal $Q^\pi$ is also useful, because actor-critic methods use it to find better actions.
- **TD is the Monte Carlo return with its tail replaced by a value estimate.** Substituting $V(s')$ for the discounted sum of future rewards gives a horizon-1 target. This lowers variance but adds bias, because the substituted value can be wrong. N-step returns interpolate between TD (bootstrap depth 1) and Monte Carlo (full episode).
- **The right target depends on the environment.** Monte Carlo is attractive when dynamics and rewards are nearly deterministic, as in LLM math and code reasoning. In robotics or agentic settings, noise returns and bootstrapping helps. Dynamic programming also stitches suboptimal trajectories (A to B and C to D yield a path from A to D), which Monte Carlo cannot do.
- **Stability comes from the target, not the architecture.** The target contains the network being trained, so you stop gradients through it (semi-gradient) and usually evaluate it with a slowly moving target network. The TA says Polyak averaging is preferred in practice, with a coefficient around 0.99. Gradient clipping and the Huber loss tame the large gradients TD produces.
- **Zero-mean noise still causes overestimation.** If $Q_{approx}=Q_{target}+Y$ with $\mathbb{E}[Y]=0$, then $\max_a Q_{approx}$ has a positive-mean error. The error compounds across DP iterations and can blow up the Q-values. An ensemble with a min reduction gives an underestimate. Two critics are enough online, and offline RL benefits from many more.

## Detailed Notes

### Outline and MDP Review [00:00–04:34]
The TA introduces the plan: a brief MDP refresher, tabular fitted Q-iteration, parametric Q-learning (TD vs Monte Carlo), practical details (replay buffer, overestimation, TD gradients), and a preview of the Homework 2 algorithms (DQN and SAC). An MDP is a set of states and actions, transition dynamics $p(s_{t+1}|s_t,a_t)$, reward $r(s_t,a_t)$, a start state, a discount factor $\gamma$ and a horizon $T$ (the trajectory length). The goal is $\max_\pi \mathbb{E}\big[\sum_{t=1}^T \gamma^t r(s_t,a_t)\,\big|\,\pi\big]$.

The running example is a grid world where a robot heads for a gem in the top-right corner. Three quantities are defined:
- $V^\pi(s)$: expected future reward from $s$ following $\pi$.
- $Q^\pi(s,a)$: the same, but conditioned on taking action $a$ first. $V^\pi$ is an expectation of $Q^\pi$ over the policy's actions.
- $A^\pi(s,a)=Q^\pi(s,a)-V^\pi(s)$: how much better action $a$ is than the policy's average behavior.

### Q-Value Iteration on the Grid World [04:34–11:08]
The Bellman optimality equation (no iteration index) says that for the optimal policy

$$Q^*(s,a)=\sum_{s'}p(s'|s,a)\Big(r(s,a)+\gamma\max_{a'}Q^*(s',a')\Big).$$

Turning it into an update gives Q-value iteration, where the right-hand side uses $Q_k$ and the left-hand side defines $Q_{k+1}$. $Q_0$ is all zeros, and $Q_1$ is a single backup, which is nonzero only where the reward is immediate. In the toy world there are five actions (stay, left, right, up, down), the goal square gives $+1$ and a lava square gives $-1$, both terminal, and the discount is $0.9$. After each iteration, the neighbors of the goal acquire values, and eventually the whole grid fills in and converges.
- A student asks how this differs from the Bellman equation. The TA says the Bellman equation holds only for the optimal policy and has no iteration subscript. The iterative form is what you run to reach it.
- A second question asks whether this is Monte Carlo or DP. The TA's heuristic is that Q appearing on both sides marks DP, while Monte Carlo updates contain only rewards.
- The TA calls this the foundation of TD and Q-learning in general. Each step is a full expectation over $p(s'|s,a)$, which is why this version is exact and tabular.

### Optimal Value, Q, Advantage and Policy [11:08–18:04]
The TA lays out four grids for the same world. $V^*(s)$ is $+1$ at the goal and decays by the discount with distance: 0.9 one step away, 0.81 two steps away, and so on. $Q^*(s,a)$ can come from converging the backup or be computed analytically. The policy is deterministic and equals the argmax of $Q^*$, which gives the shortest path to the goal. The advantage of the optimal policy is 0 for policy actions and negative otherwise. Where two actions tie (up or right from one cell), both have advantage 0 and the deterministic policy simply picks one.

A student asks why anyone needs $V$ or $Q$ if the policy is all you want. The TA gives two answers:
1. In the tabular case the policy is obtained from the Q-function by argmax.
2. Pure policy-gradient or Monte Carlo methods suffer when reward or transition noise is high. A Q-function lets you trade that variance for bias.

For a suboptimal, stochastic $\pi$, $Q^\pi$ differs from $Q^*$. That is exactly what an actor-critic critic is: it says which actions beat the current ones, enabling one step of policy improvement. $Q^*$ is already converged, so there is nothing left to improve.

### Parametric Q-Functions: Discrete vs Continuous [18:04–21:27]
Tabular values do not scale to thousands or millions of states, and they do not generalize. A neural network gives smoothness: similar states (semantically or literally) get similar Q-values, and learning becomes regression. Three network shapes appear:
- **$V^\pi(s)$:** state in, scalar out. This is the only common parameterization.
- **Continuous-action $Q(s,a)$:** state and action in, scalar out. Expectations over actions are sample-based, drawing actions from the policy.
- **Discrete-action $Q(s)$:** state in, one output per action (a vector, one entry per bin). Expectations can be enumerated exactly. It is usually preferred when the action space is tractable, though the continuous form also works for discrete actions.

### Q-Learning as Regression: MC to TD to N-Step [21:27–31:43]
On the whiteboard (adapted from Sutton and Barto) the TA derives the TD target for $V^\pi$, and notes the same works for $Q$. The Monte Carlo form is

$$V^\pi(s)=\mathbb{E}_\pi[R_t\mid s_t=s]=\mathbb{E}_\pi\Big[\sum_{k=0}^\infty \gamma^k r_{t+k}\,\Big|\,s_t=s\Big].$$

Pull out the $k=0$ term and re-index. The remaining sum is $\gamma$ times the value at the next state:

$$V^\pi(s)=\mathbb{E}\big[r_t+\gamma V^\pi(s_{t+1})\mid s_t=s\big].$$

Repeating the expansion $n$ times gives the n-step target $\sum_{k=0}^{n-1}\gamma^k r_{t+k}+\gamma^n V(s_{t+n})$.
- **Bias.** MC is unbiased. TD substitutes a learned value that can be inaccurate, which introduces bias.
- **Variance.** Variance comes from the horizon, since reward and dynamics noise accumulates at every step. TD cuts the horizon from very large to 1.
- **Convergence.** In the tabular case both converge to the same answer. With function approximation they need not.

| Method | Bootstrap depth | Bias | Variance |
|---|---|---|---|
| TD | 1 step | High | Low |
| N-step | $n$ steps | Medium | Medium |
| Monte Carlo | Full episode | Low | High |

The visualization contrasts MC rollouts (regression onto averaged reward-to-go from many rollouts) with a TD backup (dynamic programming from one step plus the next-state value).

### Environment Matters; Trajectory Stitching [31:43–33:08]
The right point on this spectrum depends on the environment. For language tasks such as math and code, dynamics are almost perfect and rewards can be exact, so Monte Carlo rollouts are the common choice. In agentic or robotic domains, noise in dynamics and rewards matters again.

A second benefit of DP is stitching. In a maze, if the data has one trajectory from A to B and another from C to D (with B and C overlapping), one-step DP combines them into a path from A to D. This gives better coverage and efficiency than treating whole trajectories as atoms. A slide aside poses the question of whether to use offline RL or imitation learning, and stitching is one reason offline RL can beat imitation of the data.

### Semi-Gradients and Target Networks [33:08–38:25]
The naive update $Q(s,a)\leftarrow r+\gamma\max_{\hat a}Q(s',\hat a)$ has the same learned network on both sides, which makes optimization hard if gradients flow through the target. The tutorial builds up in two steps:

$$\text{Semi-gradient: } Q_\theta(s,a)\leftarrow r+\gamma\max_{\hat a}\,\text{stopgrad}\big(Q_\theta(s',\hat a)\big)$$
$$\text{Target network: } Q_\theta(s,a)\leftarrow r+\gamma\max_{\hat a}\,\text{stopgrad}\big(Q_{target}(s',\hat a)\big)$$

With a semi-gradient the target uses the same parameters but no gradient flows into it. A target network uses a separate set of weights $w'$ that updates on a delay. Two update rules:
- **Hard update:** $w'\leftarrow w$ every $N$ steps.
- **Soft (Polyak/EMA) update:** $w'\leftarrow \tau w+(1-\tau)w'$ every step.

Both work empirically, but the TA says people tend to prefer the soft update, with a coefficient around 0.99 as a typical hyperparameter. Update frequency is a design choice. The loss for one sample is the MSE between $Q_\theta(s,a)$ and $y=r+\gamma V(s')$, where $V(s')$ is the stopped-gradient bootstrap term.

### Gradient Clipping and Huber Loss [38:25–39:58]
TD updates produce large gradients, so two more stabilizers are used. Gradient clipping caps gradient magnitude. On the loss-landscape slide, unclipped steps circle around the optimum while clipped steps approach it smoothly. The Huber loss interpolates between L1 and L2. It behaves like L1 for large errors, so outliers do not dominate, and like L2 near the target, so it settles precisely.

### Replay Buffers [39:58–42:46]
A replay buffer stores past experience as individual $(s,a,r,s')$ transitions rather than whole trajectories. Sampling indices uniformly across all trajectories breaks the temporal correlation of consecutive samples and avoids recency bias, since the data distribution is not narrowed to the current policy. Q-functions in particular benefit from broad coverage, and reusing data improves sample efficiency. Buffers can have a maximum size, and if capacity is a concern you may re-weight or discard entries. On history: RNN or transformer critics (Decision Transformer is mentioned) can condition on long histories. This is standard for language policies, but for robotics, where data is temporally correlated, learning with history needs more careful design choices.

### Overestimation and Critic Ensembling [42:46–50:29]
Let $Q_{approx}(s',\hat a)=Q_{target}(s',\hat a)+Y_{s'\hat a}$ with zero-mean modeling noise. The backup error after one step is

$$Z_{s'}=\gamma\Big(\max_{\hat a}Q_{approx}(s',\hat a)-\max_{\hat a}Q_{target}(s',\hat a)\Big),$$

and even when $\mathbb{E}[Y]=0$ for all $\hat a$, $\mathbb{E}[Z_{s'}]>0$ (often). The max picks whichever action's noise happens to be positive, and repeated DP rounds propagate and compound this. A student asks whether the problem is partial action sampling. The TA says no: the issue is modeling error in the Q-function itself, not which action is chosen, even with all discrete actions enumerated.

The fix is critic ensembling. An ensemble of Q-networks estimates epistemic uncertainty. Because each network is initialized differently, their errors across states differ, and a min over the ensemble gives a pessimistic estimate that cancels much of the noise. The slide figure, from the double Q-learning paper, shows standard Q-learning (red) with large overestimation error and ensembles of size 2 largely fixing it.
- **Online:** two critics are enough, and more saturates.
- **Offline:** larger ensembles help because errors off the data's support propagate more (SAC-N and EDAC increase the ensemble size).
- **Language:** reward models face a similar overestimation problem. Cheap approximations share most layers and use LoRA or linear adapters.

The video recording ends here. The slides finish with whiteboard walkthroughs of DQN (Q-learning) and SAC (actor-critic) as a Homework 2 preview, and a pointer to a Colab with the tabular environments.

## Notable Quotes
- "A quick way to sanity check that or get a heuristic sense of that is that if you see the Q function on both sides of your update, that will generally be a dynamic programming style of algorithm. Whereas for a Monte Carlo, you will see strictly only rewards." [09:08]
- "A Q value function can allow you to trade off the variance for bias, and is maybe another way to deal with those specific environment configurations." [14:29]
- "Even if that noise has zero mean, when you do these dynamic programming updates, it propagates to the left-hand side and allows you to essentially get non-zero mean noise that's being added due to this max operation." [46:28]
- "In language, Monte Carlo rollouts are actually the way that a lot of people do things, because in many cases, your environment dynamics are almost perfect, and your reward signal, especially in domains like math or code reasoning, are going to be perfect as well." [31:46]

## Concepts Introduced
- [[Q-Learning]] — off-policy value learning by regressing onto the Bellman backup, here seen as DP made sample-based
- [[Fitted Q-Value Iteration]] — iterating $Q_{k+1}\leftarrow$ backup of $Q_k$, shown exactly on the grid world
- [[Q-Function]] — action-conditioned value, in continuous-input and discrete-output forms
- [[Advantage Function]] — $Q-V$; zero for optimal actions and negative otherwise
- [[Bias-Variance Tradeoff]] — bootstrapping adds bias, long horizons add variance
- [[Temporal Difference Learning]] — one-step target $r+\gamma V(s')$ derived from the MC return
- [[Monte Carlo Policy Evaluation]] — full-return target: unbiased, high variance
- [[N-Step Return]] — interpolation between TD and MC with bootstrap depth $n$
- [[Trajectory Stitching]] — DP combining sub-trajectories into better paths than any in the data
- [[Semi-Gradient Update]] — stop-gradient on the bootstrapped target
- [[Target Network]] — delayed copy of the Q-network used for targets
- [[Polyak Averaging]] — soft EMA target update, as opposed to hard copies
- [[Huber Loss]] — L1/L2 interpolation robust to TD outliers
- [[Gradient Clipping]] — bounding gradient norm during TD training
- [[Replay Buffer]] — transition store that decorrelates data and removes recency bias
- [[Overestimation Bias]] — zero-mean noise inflated by the max operator
- [[Critic Ensembling]] — min over multiple critics as pessimistic estimate
- [[Double Q-Learning]] — two-critic ensemble that curbs overestimation

## Connections to Other Lectures
- **CS224R 06 (Q-Learning):** this section covers the same ground (Bellman backup, target networks, replay buffer, double Q) but adds the exact tabular walkthrough, the MC-to-TD derivation, trajectory stitching, semi-gradients, Huber loss and clipping, and the explicit zero-mean-noise argument for overestimation.
- **CS224R 03-05 (Policy Gradients, Actor-Critic, Off-Policy Actor-Critic):** the $Q^\pi$ critic is exactly what actor-critic uses for improvement, and the TA frames MC-vs-TD as the variance issue that motivated critics.
- **CS224R 07 (Offline RL):** trajectory stitching and large ensembles (SAC-N, EDAC) are previewed as offline-RL tools, and the pessimism idea carries forward.
- **CS224R 09-10 (RL for LLMs):** the TA's remark that language tasks often use Monte Carlo rollouts because dynamics are deterministic anticipates why LLM RL rarely uses learned critics.
- **cs4756 (Cornell Robot Learning):** overlaps heavily on value-based RL and imitation learning versus offline RL.
- **cme295 lecture 04 (RL with LLMs):** the bias-variance reasoning for critics versus sampled returns parallels PPO vs GRPO-style choices.

## Open Questions
- When does the bias of TD actually hurt more than the variance of MC under function approximation, given that the two agree only in the tabular case?
- How many critics are enough offline, and what is the cost of larger ensembles versus parameter-sharing approximations such as LoRA adapters?
- Hard versus soft target updates: does the choice interact with the update-to-data ratio or the Huber and clipping settings?
- How should history-conditioned critics be designed for temporally correlated robotics data when the replay buffer samples individual transitions?
- Does stitching survive function approximation, or does the overestimation seen off the data's support undo it?
