---
type: Lecture Notes
title: "Policy Search 2"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "06"
video: https://youtube.com/watch?v=8PwvNQ5WS-o
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture6post.pdf
tags: [reinforcement-learning, policy-gradients, baselines, actor-critic, advantage-function, performance-difference-lemma, kl-divergence, ppo]
timestamp: 2024-04-17T00:00:00Z
---

# Policy Search 2

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=8PwvNQ5WS-o)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture6post.pdf)

## TL;DR
The lecture finishes the basic policy-gradient toolkit and then builds up to PPO. It proves that a state-dependent baseline $b(s_t)$ leaves the likelihood-ratio gradient unbiased, and writes down the "vanilla" policy gradient algorithm. It then replaces Monte Carlo returns with critic-based targets (actor-critic, advantage function, $n$-step estimators) to trade variance for bias. The second half explains why vanilla policy gradients still fall short: they are sample-inefficient (one gradient step per batch) and take steps in parameter space, where step size is hard to choose. The performance difference lemma, an importance-sampling rewrite and a KL-based approximation bound let old data be reused safely. PPO follows in two forms: an adaptive KL penalty and the clipped objective. The slides draw on Joshua Achiam's (OpenAI) advanced policy gradient slides, and the lecture previews theory and generalized advantage estimation for next time.

## Key Takeaways
- **Any state-only baseline is unbiased.** $\mathbb{E}_\tau[\nabla_\theta\log\pi(a_t|s_t;\theta)\,b(s_t)]=0$, because $\sum_a\nabla_\theta\pi(a|s_t)=\nabla_\theta 1=0$. The baseline can be chosen purely to cut variance. A near-optimal choice is the expected return, so the value function $V^\pi(s)$ is the natural baseline.
- **Actor-critic trades variance for bias.** The actor is the policy $\pi_\theta$ and the critic is a learned $V$ or $Q$ with parameters $w$. Plugging a bootstrapped critic in place of the Monte Carlo return $G_t$ gives the advantage-based gradient $\nabla_\theta\log\pi\,\hat A$, where $A^\pi=Q^\pi-V^\pi$.
- **$n$-step estimators interpolate between TD and MC.** $\hat R^{(1)}_t=r_t+\gamma V(s_{t+1})$ has low variance and high bias. $\hat R^{(\infty)}_t$, the plain Monte Carlo return, has low bias and high variance. In practice a few steps then a bootstrap often minimizes mean squared error.
- **Vanilla policy gradients have two structural problems.** They are on-policy, so each batch is discarded after one step. Distance in parameter space is also not distance in policy space: a small change in $\theta$ can nearly make the policy deterministic, so step size is hard to set and performance can collapse.
- **The performance difference lemma links two policies.** $J(\pi')-J(\pi)=\frac{1}{1-\gamma}\mathbb{E}_{s\sim d^{\pi'},a\sim\pi'}[A^\pi(s,a)]$. Importance sampling on the action handles the new policy's actions. Replacing $d^{\pi'}$ with $d^\pi$ gives a surrogate $L_\pi(\pi')$ that can be estimated from old data.
- **The surrogate is accurate when policies are close in KL.** The error is bounded by $C\sqrt{\mathbb{E}_{s\sim d^\pi}[D_{KL}(\pi'\|\pi)[s]]}$. The bound is checkable because the state distribution is the current policy's, and it motivates trust-region and KL-penalty methods.
- **PPO takes many gradient steps per batch without overstepping.** The adaptive-KL variant maximizes $L_{\theta_k}(\theta)-\beta_k\bar D_{KL}$ and doubles or halves $\beta_k$. The clipped variant limits the ratio $r_t(\theta)$ to $[1-\epsilon,1+\epsilon]$ and uses a pessimistic $\min$. Clipping is simpler and works at least as well, and it reached strong MuJoCo performance with less data than TRPO.

## Detailed Notes

### Refresher and Roadmap [00:00–05:00]
- The opening poll asks which statements about policy gradients are true: the score-function form $\nabla_\theta V(\theta)=\mathbb{E}[\nabla\log\pi\,Q]$ is true. The claim that $\theta$ always moves along $\nabla\log\pi$ is false, because direction depends on returns or $Q$. Higher-$Q$ pairs gain probability on average (true). Convergence to a *global* optimum is false; only a local optimum is guaranteed.
- Policy search directly searches a parameterized policy: Gaussian, softmax, or usually a deep network. Today covers the baseline (and why it adds no bias), alternative targets, and most of PPO, which is enough for homework 2. PPO was used in ChatGPT and many other applications.
- Recall the estimator $\nabla_\theta V(\theta)\approx\frac1m\sum_i R(\tau^{(i)})\sum_t\nabla_\theta\log\pi_\theta(a^{(i)}_t|s^{(i)}_t)$. It is unbiased but noisy, much like Monte Carlo evaluation. Fixes: temporal structure (a reward at time 3 cannot depend on later actions), baselines, and alternatives to MC targets. The goal is to reach a good local optimum in as few iterations as possible, since acting to collect data may itself be suboptimal.

### Baselines and the Unbiasedness Proof [05:03–12:40]
- Subtract $b(s_t)$, a function only of the state, from the reward-to-go: $\nabla_\theta\mathbb{E}_\tau[R]=\mathbb{E}_\tau\big[\sum_t\nabla_\theta\log\pi(a_t|s_t;\theta)\big(\sum_{t'\ge t}r_{t'}-b(s_t)\big)\big]$. The instructor notes other work (including from her lab) on baselines that depend on more than the state, but today $b$ depends only on $s_t$.
- Proof that the baseline term vanishes:
$$\mathbb{E}_\tau[\nabla\log\pi(a_t|s_t;\theta)\,b(s_t)]=\mathbb{E}_{s_{0:t},a_{0:t-1}}\Big[b(s_t)\sum_a\pi_\theta(a|s_t)\frac{\nabla_\theta\pi_\theta(a|s_t)}{\pi_\theta(a|s_t)}\Big]=\mathbb{E}\Big[b(s_t)\nabla_\theta\sum_a\pi_\theta(a|s_t)\Big]=\mathbb{E}[b(s_t)\nabla_\theta 1]=0.$$
- Two insights from the proof. (1) Split the trajectory expectation into the part before $s_t$ and the part after, pull the baseline out, and reduce the inner expectation to one over $a_t$ alone. (2) Switch the gradient and the sum over actions: probabilities sum to 1 for any policy, a constant with zero gradient.
- Interpretation: increase the log-probability of an action in proportion to how much the return beats expectation. A near-optimal baseline is $b(s_t)\approx\mathbb{E}[r_t+\dots+r_{T-1}]$.

### The Vanilla Policy Gradient Algorithm [12:40–14:50]
- Initialize $\theta$ and baseline $b$. Each iteration: roll out the current policy; for every step compute the return $G^i_t=\sum_{t'\ge t}r_{t'}$ and advantage estimate $\hat A^i_t=G^i_t-b(s^i_t)$; **re-fit the baseline** by minimizing $\sum_i\sum_t|b(s^i_t)-G^i_t|^2$; update $\theta$ with $\hat g=\sum\nabla_\theta\log\pi(a_t|s_t,\theta)\hat A_t$ (via SGD or Adam).
- The baseline is refit each iteration because the policy changes. Unbiasedness holds for any $b$ (a zero baseline changes nothing), but an informative baseline close to the policy's value reduces variance.
- A student asks about the discount: this episodic version uses $\gamma=1$, and one could include a discount.

### Actor-Critic and the Advantage Function [14:48–21:50]
- $G_t$ is a single-rollout estimate of the value at $s_t$: unbiased but noisy. Two slots could take better estimates: the return term (use $Q$) and the baseline (use $V$). Bootstrapping or function approximation, as in deep Q-learning, can lower variance.
- **Actor-critic:** the actor is the policy $\pi_\theta$, the critic is a value function (parameters $w$) that says how good the actor's behavior was. Two networks are common (parameters may be shared but need not be). Data is gathered with the policy and used to fit the critic. A3C (Mnih et al., ICML 2016) is a popular instance, and many RL algorithms are essentially actor-critic.
- Gradient with a critic: $\nabla_\theta\mathbb{E}_\tau[R]\approx\mathbb{E}_\tau\big[\sum_t\nabla\log\pi(a_t|s_t;\theta)(Q(s_t,a_t;w)-b(s_t))\big]$. Setting the baseline to $V$ gives the **advantage function** $A^\pi(s,a)=Q^\pi(s,a)-V^\pi(s)=Q^\pi(s,a)-\mathbb{E}_{a\sim\pi}[Q^\pi(s,a)]$.

### N-Step Estimators and Bias-Variance [20:00–31:10]
- The critic need not pick pure TD(0) or pure MC. Define $\hat R^{(1)}_t=r_t+\gamma V(s_{t+1})$, $\hat R^{(2)}_t=r_t+\gamma r_{t+1}+\gamma^2V(s_{t+2})$, ..., $\hat R^{(\infty)}_t=r_t+\gamma r_{t+1}+\gamma^2 r_{t+2}+\dots$ (pure Monte Carlo). Subtracting $V(s_t)$ gives advantage estimators such as $\hat A^{(1)}_t=r_t+\gamma V(s_{t+1})-V(s_t)$.
- Poll (L6N2): $\hat A^{(1)}$ has **low variance and high bias**; $\hat A^{(\infty)}$ has high variance and low bias. Easiest to ignore the shared $-V(s_t)$ term and compare TD with MC.
- Bias: the $V$ values are only estimates, never converged, so bootstrapping early injects error. Variance: only one random reward is sampled before bootstrapping, while the MC return sums many rewards from a stochastic process. A robot that can wander anywhere in the room produces enormous return variance from a single trajectory. The MC return is, in expectation, the true value of the executed policy, hence low or zero bias.
- Conclusion: a trade-off. Choose $n$ to minimize mean squared error, often "a couple steps then bootstrap." Next lecture returns to this (generalized advantage estimation).

### Why Vanilla Policy Gradients Need Improvement [31:11–43:10]
- The slides frame the objective $\max_\theta J(\pi_\theta)=\mathbb{E}_{\tau\sim\pi_\theta}[\sum_t\gamma^t r_t]$ with gradient $g=\mathbb{E}[\sum_t\gamma^t\nabla\log\pi_\theta(a_t|s_t)A^{\pi_\theta}(s_t,a_t)]$. Two limitations:
- **Sample efficiency.** Policy gradient is an on-policy expectation (like SARSA). After one step from $\theta$ the new $\theta'$ has no data. Off-policy estimates from other policies are possible but less stable, and ideally we would take several steps per batch, but then how many?
- **Step size.** $\theta_{k+1}=\theta_k+\alpha_k\hat g_k$. Too large a step can collapse performance: the new policy visits bad states, rewards are uniformly poor, the gradient is nearly flat and hard to estimate, and recovery is difficult. Too small a step is slow. The right size varies with $\theta$. Adam-style optimizers and advantage normalization help but do not solve it, since data comes only from states the current policy visits.
- **Parameter distance is not policy distance.** Example: $\pi_\theta(a_1)=\sigma(\theta)$, $\pi_\theta(a_2)=1-\sigma(\theta)$. At $\theta=0$ the policy is 50-50, at $\theta=2$ $a_2$ is rare, and at $\theta=4$ $a_2$ is essentially never taken. A modest move in $\theta$ nearly makes the policy deterministic, and a deterministic policy cannot learn about other actions.
- Desiderata: use all collected data efficiently, take steps that respect distance in decision space, and ideally get monotonic improvement (as tabular policy improvement does), which matters in settings like healthcare. Vanilla methods can improve and then crash.

### Performance Difference Lemma [43:10–51:00]
- To use data from $\pi$ to evaluate a candidate $\pi'$, we need the relative performance of two policies. Homework 2 asks students to prove it:
$$J(\pi')-J(\pi)=\mathbb{E}_{\tau\sim\pi'}\Big[\sum_t\gamma^tA^\pi(s_t,a_t)\Big]=\frac1{1-\gamma}\mathbb{E}_{s\sim d^{\pi'},\,a\sim\pi'}[A^\pi(s,a)].$$
- Intuition: break the value gap into per-step gains, "how much better would I have done at this state taking the $\pi'$ action and then following $\pi$," and sum them (the instructor's joke: add up every day's gain from going to Stanford rather than Harvard).
- Moving from trajectories to state-action distributions clusters advantages by state. The discounted future state distribution is $d^\pi(s)=(1-\gamma)\sum_{t\ge0}\gamma^tP(s_t=s|\pi)$, where the discount makes it normalize.
- Good news: the new policy's performance is expressed through the old policy's advantages. Bad news: the expectation still needs states and actions from $\pi'$, which we do not have.

### Importance Sampling and the State-Distribution Approximation [51:00–1:02:40]
- Multiply and divide by $\pi(a|s)$: $J(\pi')-J(\pi)=\frac1{1-\gamma}\mathbb{E}_{s\sim d^{\pi'},a\sim\pi}\big[\frac{\pi'(a|s)}{\pi(a|s)}A^\pi(s,a)\big]$. This is importance sampling, and it is fine because we know the new policy's parameterization and can compute the probability it would assign to logged actions.
- Remaining problem: $s\sim d^{\pi'}$. The lecture simply pretends $d^{\pi'}\approx d^\pi$, defining
$$L_\pi(\pi')=\frac1{1-\gamma}\mathbb{E}_{s\sim d^\pi,a\sim\pi}\Big[\frac{\pi'(a|s)}{\pi(a|s)}A^\pi(s,a)\Big]=\mathbb{E}_{\tau\sim\pi}\Big[\sum_t\gamma^t\frac{\pi'(a_t|s_t)}{\pi(a_t|s_t)}A^\pi(s_t,a_t)\Big].$$
  This is computable from old-policy trajectories. Because the weights depend only on the current time step, not the whole history, they do not vanish or explode as trajectory-level importance weights would.
- The approximation is bad if the policies visit disjoint regions of state space and fine if they overlap. Achiam et al. (2017) bound the error:
$$J(\pi')\ge J(\pi)+L_\pi(\pi')-C\sqrt{\mathbb{E}_{s\sim d^\pi}[D_{KL}(\pi'\|\pi)[s]]}.$$
  The constant $C$ is not needed today (see the paper). The bound is tight when the policies are identical, and its KL term is evaluable because it uses the current policy's state distribution, unlike many theory bounds with unknowable constants.
- **KL divergence:** $D_{KL}(P\|Q)=\sum_xP(x)\log\frac{P(x)}{Q(x)}$. It is 0 iff $P=Q$, is non-negative, and is not symmetric. For policies it is taken per state, over actions: $D_{KL}(\pi'\|\pi)[s]=\sum_a\pi'(a|s)\log\frac{\pi'(a|s)}{\pi(a|s)}$.
- Takeaway: policy value is controlled by how different the *decisions* are in states already reached, not by closeness in $\theta$. This also connects to monotonic policy improvement and trust regions. Recommended reading: Kakade and Langford 2002, TRPO (Schulman et al. 2015), and Constrained Policy Optimization (Achiam et al. 2017).

### PPO with Adaptive KL Penalty [1:02:44–1:06:10]
- Proximal Policy Optimization is a family of methods that approximately keep policies from changing too much per step while allowing multiple gradient steps on one batch. Variant 1 solves an unconstrained problem:
$$\theta_{k+1}=\arg\max_\theta\;L_{\theta_k}(\theta)-\beta_k\bar D_{KL}(\theta\|\theta_k),\quad\bar D_{KL}=\mathbb{E}_{s\sim d^{\pi_k}}[D_{KL}(\pi_{\theta_k}(\cdot|s)\|\pi_\theta(\cdot|s))].$$
- Algorithm: collect trajectories with $\pi_k$, estimate advantages with any estimator, take $K$ minibatch SGD (Adam) steps on the objective, then adapt the penalty. If $\bar D_{KL}$ exceeds 1.5 times the target, $\beta_{k+1}=2\beta_k$. If it is below target/1.5, $\beta_{k+1}=\beta_k/2$. The initial $\beta$ matters little. Some iterations violate the constraint but most do not, and there is no monotonic-improvement guarantee. The instructor says this is not how most people do PPO. Natural gradients, another route to constrained steps, are skipped.

### PPO with the Clipped Objective [1:06:10–1:16:40]
- Let $r_t(\theta)=\pi_\theta(a_t|s_t)/\pi_{\theta_k}(a_t|s_t)$. The ratio can approach 0 or blow up (the instructor's example is $10^6$), shrinking or inflating the advantage weight. Clipping stops that:
$$L^{CLIP}_{\theta_k}(\theta)=\mathbb{E}_{\tau\sim\pi_k}\Big[\sum_t\min\big(r_t(\theta)\hat A_t,\ \mathrm{clip}(r_t(\theta),1-\epsilon,1+\epsilon)\hat A_t\big)\Big],\quad\theta_{k+1}=\arg\max_\theta L^{CLIP}.$$
  $\epsilon$ is a hyperparameter (maybe 0.2). The policy may move farther, but that no longer increases the objective.
- Poll (L6N3): with $A>0$ the objective rises linearly in $r$ until $r=1+\epsilon$ and is then flat, so there is no incentive to raise the action's probability further. With $A<0$ we want to push $r$ toward 0, but the objective flattens at $r=1-\epsilon$. The shape does not depend on $\epsilon$. The $\min$ makes the objective pessimistic far from $\theta_k$, which is how clipping keeps the policy near $\theta_k$ without an explicit KL term.
- Algorithm: collect $D_k$ on $\pi_k$, estimate advantages, take $K$ minibatch Adam steps on $L^{CLIP}$. Clipping is simpler to implement and works at least as well as the KL-penalty version.

### Empirical Results and Implementation Notes [1:16:43–1:19:17]
- In the PPO paper's MuJoCo plots, PPO-clip beats TRPO and other baselines in sample efficiency. The claim is faster progress with less data, not a better optimum. TRPO has a similar trust-region idea but is much more complicated.
- Optional: Engstrom et al., ICLR 2020 ("Implementation Matters in Deep RL: A Case Study on PPO and TRPO"), found that choices like reward scaling and learning-rate annealing make a significant difference, so algorithmic gains may be confounded with implementation details.
- Next lecture covers PPO theory and more on the advantage choice, including generalized advantage estimation.

## Notable Quotes
- "We're always trying to sort of converge as quickly as possible. So we want these estimates to be... as low variance as possible so we can try to be taking better steps in our policy space." [04:44]
- "The actor makes decisions and the critic says that's how good it was. That's why it's called actor critic." [18:12]
- "Distance in the parameter space doesn't necessarily equal the distance in the policy space." [32:32]
- "So what are we going to do about that? Well, we're just going to ignore it. Always an option." [55:37]
- "It's really about how different are the decisions you'd make in all the states you'd reach under your current state distribution." [1:00:49]

## Concepts Introduced
- [[Baseline Subtraction]] — subtracting a state-only $b(s_t)$ from returns leaves the gradient unbiased and lowers variance
- [[Vanilla Policy Gradient Algorithm]] — rollout, compute returns and advantages, refit the baseline, update $\theta$
- [[Actor-Critic]] — policy (actor) plus learned value function (critic) used as target or baseline
- [[Advantage Function]] — $A^\pi=Q^\pi-V^\pi$, how much better an action is than the policy's average
- [[N-Step Return]] — blend of $n$ observed rewards and a bootstrapped value, between TD and MC
- [[Bias-Variance Tradeoff]] — bootstrapped targets have low variance and high bias, MC the reverse
- [[Policy Gradient Step Size Problem]] — parameter-space steps do not map smoothly to policy changes, so collapse is possible
- [[Monotonic Policy Improvement]] — the property that each update never makes the policy worse, desired but not guaranteed here
- [[Performance Difference Lemma]] — $J(\pi')-J(\pi)$ expressed via advantages of $\pi$ under $\pi'$
- [[Discounted State Distribution]] — normalized, $\gamma$-weighted visitation distribution $d^\pi$
- [[Importance Sampling Ratio]] — $\pi'(a|s)/\pi(a|s)$ reweighting of old-policy data
- [[KL Divergence]] — non-symmetric distance between action distributions, controls approximation error
- [[Adaptive KL Penalty PPO]] — maximize surrogate minus $\beta\,\bar D_{KL}$, doubling or halving $\beta$
- [[Clipped Surrogate Objective]] — PPO-clip objective with ratio clipped to $[1-\epsilon,1+\epsilon]$
- [[PPO]] — proximal policy optimization, multiple gradient steps per batch with a closeness mechanism

## Connections to Other Lectures
- **CS234 05 (Policy Search 1):** introduced the likelihood-ratio gradient, temporal structure and the baseline idea that are proved and extended here.
- **CS234 03-04 (Policy Evaluation, Q-Learning):** the MC vs TD bias-variance discussion and bootstrapping carry over directly to critic targets and $n$-step advantages.
- **CS234 07 (Policy Search 3):** continues PPO with theory, additional discussion and generalized advantage estimation.
- **CS234 02 (Tabular MDP Planning):** the monotonic improvement of policy iteration is the property PPO and trust-region methods try to approximate.
- **CS224R 03-05 (policy gradients, actor-critic):** the same material in the Spring 2025 deep RL course, including baselines and importance sampling.
- **CME295 04 (RL with LLMs) and CS336:** PPO's clipped ratio and KL control are the core of RLHF training.
- **CS4756 (Cornell Robot Learning):** covers the policy-gradient derivation and trust-region ideas for robotics.

## Open Questions
- How to pick $n$ (or a blend) to minimize mean squared error of the advantage estimate in practice? (Deferred to GAE.)
- The state-distribution approximation $d^{\pi'}\approx d^\pi$ is ignored; how large is the error when the policies visit partly different states?
- What is the constant $C$ in the KL bound, and how loose is the bound in real problems?
- Clipping gives no formal monotonic-improvement guarantee; how much does it matter empirically?
- How much of PPO's reported advantage comes from algorithmic design versus implementation details?
