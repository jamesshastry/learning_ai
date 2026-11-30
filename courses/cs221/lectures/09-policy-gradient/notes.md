---
type: Lecture Notes
title: "Policy Gradient"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "09"
video: https://youtube.com/watch?v=lOMNskWVeD8
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=policy_gradient
tags: [reinforcement-learning, policy-gradient, reinforce, function-approximation, imitation-learning, variance-reduction, baselines, actor-critic, q-learning]
timestamp: 2025-10-20T00:00:00Z
---

# Policy Gradient

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=lOMNskWVeD8)
**Lecture material:** [Executable lecture (policy_gradient)](https://stanford-cs221.github.io/autumn2025-lectures/?trace=policy_gradient)

## TL;DR
This is the second reinforcement learning lecture. It lifts RL from lookup tables to large state spaces and then learns the policy directly. First, Q-learning is combined with function approximation: $Q_\theta(s,a)$ is a linear model or MLP trained with a squared loss against a bootstrapped target. Second, the lecture treats the policy as a probabilistic classifier $\pi_\theta(a\mid s)$. Imitation learning is supervised learning on expert demonstrations. Without demonstrations, the log-derivative trick turns $\nabla_\theta \mathbb{E}[\text{utility}(\tau)]$ into an expectation that a single sampled rollout estimates without bias. The result is REINFORCE, which is imitation learning on your own rollouts weighted by utility. Baselines, returns-to-go and bootstrapped Q-values then reduce its variance. The lecture closes with a three-way taxonomy: model-based, value-based and policy-based RL.

## Key Takeaways
- **RL algorithms decompose along a few axes.** Model-based vs. model-free, on-policy vs. off-policy, and full-rollout vs. bootstrapped targets together explain model-free Monte Carlo, SARSA and Q-learning. The instructor stresses seeing them as related, not isolated.
- **Function approximation replaces the table with a learned function.** Pick a hypothesis class (features $\phi(s,a)$ with a linear map or MLP), a loss (squared error to the target) and an optimizer (SGD). The RL skeleton only specifies the target. Everything else is ordinary machine learning, but convergence guarantees are lost.
- **A policy is a classifier, and probabilistic classifiers are optimizable.** The deterministic 0-1 classifier has zero gradient almost everywhere, so we learn a distribution $\pi_\theta(a\mid s)$ instead. With demonstrations, maximizing $\sum_t \log \pi_\theta(a_t\mid s_{t-1})$ is imitation learning, which is plain supervised learning.
- **The policy gradient identity.** $\nabla_\theta V(\theta)=\mathbb{E}_{\tau\sim p_\theta}[\nabla_\theta\log p_\theta(\tau)\,\text{utility}(\tau)]$. The transition probabilities drop out of the gradient because they do not depend on $\theta$. A single sampled rollout is an unbiased gradient estimate.
- **REINFORCE is imitation learning weighted by utility.** With utility in $\{0,1\}$ it is exactly imitation of your own successful rollouts. A utility of $-10$ means "don't do that". It is on-policy and needs no separate exploration policy, because the stochastic policy explores.
- **Variance reduction is the central practical problem.** Any zero-mean offset can be subtracted without adding bias (a control variate). For policy gradients, $\mathbb{E}[\nabla_\theta\log\pi_\theta(a\mid s)\,b(s)]=0$ for any state-only baseline $b(s)$.
- **Bias-variance trade-off with bootstrapping.** Baselines and returns-to-go stay unbiased. Plugging in a learned Q-value (actor-critic) cuts variance further but introduces bias.

## Detailed Notes

### Review: the RL setting, value types and algorithm taxonomy [00:00–17:00]
- RL is a setting more than an algorithm: an agent acts, the environment (an MDP) returns rewards and observations. The running example is the flaky tram MDP, with 6 locations. Walk goes from $i$ to $i+1$, tram goes from $i$ to $2i$, and the tram fails with probability 0.1.
- The agent sees the world only through `get_action` and `incorporate_feedback`, never the MDP itself. The value of an RL algorithm is the mean utility over many rollouts. A policy is a fixed state-to-action map, while an RL algorithm updates its internal policy as it learns.
- Four values: $V_\pi(s)$, $Q_\pi(s,a)$, $V^*(s)$ and $Q^*(s,a)$. A value means expected utility.
- Model-based RL estimates the MDP by counting transitions and rewards, then runs value iteration. Value-based (model-free) RL estimates Q directly. Going from Q to a policy is easy (argmax), but going from an MDP to Q is not.
- General value-based update: $Q(s,a)\leftarrow Q(s,a)+\eta\,(\text{target}-Q(s,a))$.
- On-policy means the exploration policy equals the estimation policy. Off-policy means they differ. SARSA estimates $Q_\pi$ and is on-policy. Q-learning estimates $Q^*$ and is off-policy, so it can explore aggressively (even randomly) and still target the optimal policy.
- Targets: a full rollout uses the actual utility and must wait until the end. Bootstrapping uses the immediate reward plus a current estimate of the future.

| Algorithm | Estimates | Target |
|---|---|---|
| Model-free Monte Carlo | $Q_\pi$ (on-policy) | utility of the rollout |
| SARSA | $Q_\pi$ (on-policy) | $r+\gamma Q(s',a')$, $a'=\pi(s')$ |
| Q-learning | $Q^*$ (off-policy) | $r+\gamma\max_{a'}Q(s',a')$ |

- Student question: SARSA vs. Q-learning. Both choose actions the same way (epsilon-greedy). They differ only in the target. This mirrors policy evaluation (one action from the policy) vs. value iteration (max over actions).

### Function approximation [17:01–34:20]
- So far the setting is **tabular**, with one number per $(s,a)$. Real states are images (a robot) or paragraphs (language models, where the action is the next token), so a table is impossible.
- Function approximation: parameterize $Q_\theta(s,a)$ and learn $\theta$. Three design decisions, as in the machine learning lectures: hypothesis class, loss and optimizer.
- Hypothesis class: features $\phi(s,a)$, then either linear $Q_\theta=\phi(s,a)\cdot\theta$ or $\text{MLP}_\theta(\phi(s,a))$. Deep RL treats this as a given, since there is no other choice for large state spaces.
- Demo (`ParameterizedQLearning`): one-hot features, one per state-action pair, deliberately simulate the tabular case so the result can be checked. The model is `nn.Linear(num_features, 1)` trained with SGD. The policy is $\pi(s)=\arg\max_a Q_\theta(s,a)$.
- `incorporate_feedback`: compute target $=r+\gamma Q_\theta(s',\pi(s'))$ (just $r$ at the end), compute the prediction $Q_\theta(s,a)$, form the loss $(Q_\theta(s,a)-\text{target})^2$, then backpropagate and take an SGD step. In the lecture the 100-trial run landed near, but not exactly on, the true values from value iteration, and in one run the learned policy was wrong. The instructor attributed this to a stochastic, unlucky run, and noted a previous run had found the optimal policy. Estimates are better for more-visited states.
- Why squared loss: the target is a noisy version of the value you want, so regression toward it moves the estimate toward the mean target. The SGD step lowers the loss, which can only happen if the value moves closer to the target.
- Convergence: in the tabular case Q-learning converges under conditions such as exploration that covers everything. With function approximation there are generally no guarantees, at best local optima.

### Policy as classifier, and imitation learning [34:22–40:24]
- Three levels of directness: estimate the MDP, then plan with value iteration; estimate Q, then take the argmax; or estimate the policy directly. The last is the policy-based approach.
- A policy maps state to action, so it is a classifier. Deterministic classifiers have 0-1 loss with zero gradient, as the linear classification lecture showed. A probabilistic classifier $\pi_\theta(a\mid s)$ defines a continuous distribution that can be optimized.
- Imitation learning: from an expert rollout (walk, walk, tram) make training examples $(1,\text{walk}),(2,\text{walk}),(3,\text{tram})$ and maximize $J(\theta)=\sum_t\log\pi_\theta(a_t\mid s_{t-1})$. Examples are robot teleoperation and human-written math solutions. This is just supervised learning.
- In RL there are no demonstrations, only rewards. The crude idea is to roll out, keep the high-reward trajectories and imitate them. This is roughly what policy gradient does.

### Probability of a rollout and the objective [40:24–44:30]
- A rollout (trajectory, episode) is $\tau=(s_0,a_1,r_1,s_1,a_2,r_2,\dots)$. By the chain rule its probability interleaves agent and environment terms:
$$p_\theta(\tau)=p(s_0)\,\pi_\theta(a_1\mid s_0)\,T(s_0,a_1,s_1)\,\pi_\theta(a_2\mid s_1)\,T(s_1,a_2,s_2)\cdots$$
- The goal is stated directly: $V(\theta)=\mathbb{E}_{\tau\sim p_\theta}[\text{utility}(\tau)]=\sum_\tau p_\theta(\tau)\,\text{utility}(\tau)$. There is no MDP and no Q-values, and the only optimization tool we have is gradient ascent.

### Deriving the policy gradient [44:30–53:59]
- Move the gradient inside the sum (linearity): $\nabla V=\sum_\tau \nabla p_\theta(\tau)\,\text{utility}(\tau)$.
- Log-derivative trick: $\nabla\log p=\nabla p/p$, so $\nabla p_\theta=p_\theta\nabla\log p_\theta$. The sum becomes an expectation again:
$$\nabla_\theta V(\theta)=\mathbb{E}_{\tau\sim p_\theta}\big[\nabla_\theta\log p_\theta(\tau)\,\text{utility}(\tau)\big]$$
- The instructor calls this identity "the policy gradient theorem" but says it is too elementary to deserve the name.
- The exact expectation requires summing over all trajectories. Instead, sample one $\tau\sim p_\theta$, define $J(\theta,\tau)=\log p_\theta(\tau)\,\text{utility}(\tau)$, and step along $\nabla_\theta J$. This estimate is unbiased.
- Unpacking (the slides): the transition terms do not depend on $\theta$, so $\nabla_\theta J=\text{utility}(\tau)\sum_t\nabla_\theta\log\pi_\theta(a_t\mid s_{t-1})$. This is **REINFORCE** (Williams, 1992), the earliest and simplest policy gradient algorithm.
- Intuition: without the utility it is imitation learning on your own rollouts. With utility in $\{0,1\}$ it is imitation of the successes only. A weight of 0.5 half-counts a trajectory, and a utility of $-10$ pushes probability away from it. Utility is the discounted sum of rewards (e.g. $-1-\gamma-2\gamma^2$).
- Summary: optimize the policy directly, get an unbiased gradient from one sampled rollout (on-policy), and update every $(s,a)$ in the rollout weighted by its utility.

### Implementing REINFORCE [53:59–1:01:11]
- `Reinforce` uses `nn.Linear(num_locs, num_actions)` on one-hot state features. The matrix is multi-class because this is a classifier. Like model-free Monte Carlo, it records the rollout and updates only at the end, since utility is needed.
- No explicit exploration policy is needed, because sampling from the stochastic policy explores. Extra exploration can be added.
- `get_action`: features, then logits, then softmax, then sample. `incorporate_feedback`: at the end of the rollout, sum the cross-entropy between logits and the one-hot taken action over every step, multiply by utility, backpropagate and step.
- In the live demo the instructor noticed the utility multiplication was missing from the loss, said it should be there, and the run learned a sensible policy anyway (walk, walk, tram in state 3). The slide code does multiply by utility.
- Everything is online: act, incorporate feedback, repeat. One can batch several rollouts, but the spirit is online.
- Student question on initialization of $\theta$: it matters even more than in supervised learning, because the initial policy $\pi_\theta$ also generates the data. Use small initial values for a near-uniform action distribution.

### Variance reduction by control variates [1:01:13–1:07:12]
- REINFORCE is one unbiased estimator of the gradient. To say what "better" means, the lecture studies mean estimation: $\mu=\sum_i p(i)f(i)$ with points $-4,-6,6,8$ (true mean 1).
- An estimator is a random variable aimed at $\mu$, with bias, variance and cost. Results from the demo:

| Estimator | Mean | Variance |
|---|---|---|
| Sample one point | about 1 | about 36 |
| Average of two samples | about 1 | much smaller |
| One point plus random noise | about 1 | worse than one point |
| One point minus offset $(-6,-6,6,6)$ | about 1 | far smaller |

- Offset trick: if $\mathbb{E}[\text{offset}(i)]=0$ then $\mathbb{E}[f(i)-\text{offset}(i)]=\mathbb{E}[f(i)]$. This is a **control variate**. It lowers variance by pulling too-low points up and too-high points down, using prior knowledge of roughly where the mean is. High variance means SGD needs more iterations.

### Baselines, returns-to-go and actor-critic [1:07:12–1:12:46]
- Key identity: for any $b(s)$ that depends on the state but not the action, $\mathbb{E}_{a\sim\pi_\theta}[\nabla_\theta\log\pi_\theta(a\mid s)\,b(s)]=0$.
- Proof sketch: $\sum_a\pi_\theta(a\mid s)=1$, so $\nabla_\theta\sum_a\pi_\theta(a\mid s)\,b(s)=0$. Then apply $\nabla\pi=\pi\nabla\log\pi$. It is the policy gradient derivation run in reverse. The instructor skipped the details for time.
- The instructor likens the baseline to a heuristic in A*, using domain knowledge to speed things up.
- Three enhancements (slides):
  1. **Baseline:** weight by $\text{utility}(\tau)-b(s_{t-1})$. Stays unbiased.
  2. **Returns-to-go:** weight step $t$ by $r_t+\gamma r_{t+1}+\dots$. This is valid because the past cannot be affected by later actions.
  3. **Bootstrapping:** weight by $Q(s_{t-1},a_t)-b(s_{t-1})$ with a learned, biased $Q$. These are **actor-critic** methods (the policy is the actor, the value estimate is the critic), and in deep learning their parameters can be shared.
- The game: a gradient estimate with low bias and low variance. Baselines are general purpose and unbiased. Bootstrapping lowers variance at the cost of some bias.

### Summary of MDPs and RL [1:12:46–1:13:53]
- Three RL families: model-based (estimate the MDP, compute the policy), value-based (estimate Q, derive the policy) and policy-based (estimate the policy). All share one loop: roll out with an exploration policy, form a loss on MDP parameters, Q-values or policy, and take a gradient step.
- Next lecture: adversaries in the environment, where expectation no longer suffices and the worst case must be considered.

## Notable Quotes
- "RL is more of a setting than necessarily a particular algorithm... in some sense, the most general way to think about AI." [00:50]
- "The environment is cruel. It'll just give you reward or no reward." [39:02]
- "In policy gradient, you basically just roll out your policy, you collect a bunch of rollouts, and you take the ones that have high reward and you do imitation learning on them." [39:56]
- "It's easy to make the variance go down if you don't care about the mean. You just return zero." [1:06:48]
- "Whenever you see an expectation... you can think maybe I can just take a random sample from that." [48:23]

## Concepts Introduced
- [[Function Approximation]] — replace the Q lookup table with a parameterized function (linear or MLP) over features, trained by gradient descent
- [[Tabular Reinforcement Learning]] — keeping one Q-value per state-action pair, infeasible for images or text
- [[Q-Learning]] — off-policy bootstrapped target $r+\gamma\max_{a'}Q(s',a')$, here with a squared loss on $Q_\theta$
- [[SARSA]] — on-policy bootstrapped estimate of $Q_\pi$
- [[On-Policy vs Off-Policy]] — whether the exploration policy equals the estimation policy
- [[Bootstrapping in RL]] — using current value estimates instead of full rollouts as targets
- [[Imitation Learning]] — supervised maximization of $\log\pi_\theta(a\mid s)$ on expert demonstrations
- [[Trajectory]] — rollout $\tau$ of states, actions and rewards with probability $p_\theta(\tau)$
- [[Policy Gradients]] — optimize the policy directly to maximize expected utility
- [[Policy Gradient Theorem]] — $\nabla V=\mathbb{E}[\nabla\log p_\theta(\tau)\,\text{utility}(\tau)]$
- [[Log-Derivative Trick]] — $\nabla p=p\nabla\log p$, turning a gradient of an expectation into an expectation
- [[REINFORCE]] — single-rollout unbiased policy gradient weighted by utility
- [[Control Variates]] — subtract a zero-mean offset to cut variance without bias
- [[Baseline Subtraction]] — subtract a state-only $b(s)$ from the utility
- [[Reward-to-Go]] — weight each step only by rewards from that step onward
- [[Actor-Critic]] — policy gradient with a learned value estimate, trading bias for variance

## Connections to Other Lectures
- **Lecture 07 (MDPs) and 08 (Reinforcement Learning):** this lecture directly continues them. It reuses the flaky tram MDP, value iteration, Q-values, SARSA, Q-learning, `get_action`/`incorporate_feedback`, and the policy evaluation vs. value iteration analogy.
- **Lectures 02-04 (Learning I-III):** loss, SGD and backpropagation, linear classification (probabilistic classifiers, cross-entropy, softmax) and MLPs are all reused here.
- **Lecture 06 (Search II):** the baseline is compared to an A* heuristic.
- **Lecture 10 (Games I):** moves from expected utility to worst-case reasoning against adversaries.
- **Lecture 11 (Games II):** per the schedule, covers TD learning, which connects to the bootstrapped targets used here.
- **Lecture 17 (Language Models):** this lecture notes that for language models the state is a sentence or paragraph and the action is the next token, which is where policy-based RL applies.
- **cs224r (deep RL):** lecture 03 on policy gradients covers the same derivation, causality and baselines in more depth, with importance sampling and KL constraints.
- **cs4756 (robot learning):** imitation learning and robot teleoperation.
- **cme295:** later RL-based post-training of language models builds on policy gradients.

## Open Questions
- The baseline identity was stated but its proof was skipped. How should $b(s)$ be chosen to minimize variance in practice?
- Function-approximation Q-learning has no convergence guarantee. When does it fail or diverge?
- How well does the single-rollout estimate scale to long horizons, where variance grows with the number of steps?
- How do batching several rollouts and taking multiple updates per batch change the on-policy assumption?
- How do actor-critic methods choose how much bias to accept in exchange for lower variance?
