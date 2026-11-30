---
type: Lecture Notes
title: "Policy Search 3"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "07"
video: https://youtube.com/watch?v=4ngb0IZTg8I
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture7post.pdf
tags: [reinforcement-learning, policy-gradients, ppo, generalized-advantage-estimation, monotonic-improvement, imitation-learning, behavior-cloning, dagger, inverse-rl]
timestamp: 2024-04-22T00:00:00Z
---

# Policy Search 3

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=4ngb0IZTg8I)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture7post.pdf)

## TL;DR
The lecture finishes policy search by filling in two pieces of PPO. The first is how to estimate the advantage: Generalized Advantage Estimation (GAE) is an exponentially weighted average of all $k$-step advantage estimators, and it collapses to a discounted sum of one-step TD errors. The second is why PPO's conservative updates make sense: maximizing a lower bound on $J(\pi')-J(\pi)$ gives a proof of monotonic improvement, but the theoretical penalty constant is too large to use directly, which motivates tuned KL penalties, trust regions and clipping. The second half starts imitation learning, where there is no reward, only expert state-action trajectories. It covers behavior cloning, its compounding-error failure ($\epsilon T^2$ instead of $\epsilon T$), DAgger as the fix, and the setup of reward learning (inverse RL) through linear features and feature matching. The unidentifiability of the reward is flagged as the central difficulty.

## Key Takeaways
- **GAE is a free bias-variance dial.** $\hat A_t^{GAE(\gamma,\lambda)}=\sum_{l\ge0}(\gamma\lambda)^l\delta_{t+l}^V$. With $\lambda=0$ it is the one-step TD advantage (low variance, high bias). With $\lambda=1$ it is the Monte Carlo advantage (low bias, high variance). Intermediate $\lambda$ trades them off, and only the one-step deltas need to be stored.
- **PPO truncates GAE.** The sum is cut off after $T$ steps (e.g. 200 in a very long episode), so the agent can update every $T$ steps instead of waiting for the end of the episode.
- **Maximizing a lower bound guarantees improvement.** Because $\pi_k$ is feasible and gives value exactly 0 for the bound ($L_{\pi_k}(\pi_k)=0$ and $D_{KL}(\pi_k\|\pi_k)=0$), the argmax has value $\ge 0$, so $J(\pi_{k+1})\ge J(\pi_k)$. This holds even inside a restricted parametric policy class.
- **The theory is too conservative in practice.** The constant $C$ grows like $1/(1-\gamma)$ (scaled by $V_{max}$), so the KL penalty forces tiny steps. PPO's adaptive penalty, trust region or clipping give larger steps and approximate, but do not guarantee, monotonic improvement.
- **Behavior cloning is supervised learning on demonstrations.** It is simple, a strong baseline, and works well with lots of data (and with history-aware models such as RNNs), but it assumes i.i.d. data.
- **Errors compound under distribution shift.** Training states come from $\pi^*$ and test states from $\pi_\theta$, so a small mistake leads to states with little data and more mistakes. Expected total errors grow like $\epsilon T^2$, not $\epsilon T$. DAgger fixes this by querying the expert on states the learner visits and aggregating datasets, at the cost of constant expert supervision.
- **Reward recovery is ill-posed.** Many reward functions (including $R\equiv0$ or any positive rescaling) make the expert optimal. With linear rewards $R(s)=w^\top x(s)$ we get $V^\pi=w^\top\mu(\pi)$, so matching the expert's discounted feature expectations guarantees matching its value, but the ambiguity remains.

## Detailed Notes

### Refresh Your Understanding on REINFORCE [00:00–04:40]
- Poll (REINFORCE true/false): a baseline reduces variance (true); it does not converge to a global optimum (false); it cannot be initialized with a deterministic policy and still converge, because a deterministic policy never tries other actions and so cannot discover the optimum (false); one PG step can make the policy worse (true).
- The last point sets up the day: policy gradients give no monotonic improvement guarantee, and PPO is an attempt to get closer to one.
- Agenda: GAE, the theory behind PPO (monotonic improvement), then imitation learning (behavior cloning, DAgger, and max-entropy inverse RL, which is deferred to next lecture). Students implement REINFORCE and PPO in the homework.

### Why PPO: Recap of Policy Gradient Problems [04:40–08:30]
- Policy gradients ascend $J(\pi_\theta)=\mathbb E_{\tau\sim\pi_\theta}[\sum_t\gamma^t r_t]$ using $g=\mathbb E[\sum_t\gamma^t\nabla_\theta\log\pi_\theta(a_t|s_t)A^{\pi_\theta}(s_t,a_t)]$.
- Two limitations: poor sample efficiency (one gradient step per batch of on-policy data), and distance in parameter space is not distance in policy space, so step sizes are hard to set.
- PPO takes larger steps while encouraging monotonic improvement. Variant 1, adaptive KL penalty: $\theta_{k+1}=\arg\max_\theta L_{\theta_k}(\theta)-\beta_k\bar D_{KL}(\theta\|\theta_k)$, with $\beta_k$ adjusted between iterations. Variant 2, clipped objective with $r_t(\theta)=\pi_\theta(a_t|s_t)/\pi_{\theta_k}(a_t|s_t)$:
$$L^{CLIP}_{\theta_k}(\theta)=\mathbb E\Big[\sum_t\min\big(r_t(\theta)\hat A_t,\ \mathrm{clip}(r_t(\theta),1-\epsilon,1+\epsilon)\hat A_t\big)\Big],\ \epsilon\approx0.2.$$
- Open question from last time: what advantage estimate $\hat A_t$ do we plug in?

### $n$-Step Advantage Estimators and the Telescoping Sum [08:30–14:15]
- Recall the $n$-step advantages: $\hat A^{(1)}_t=r_t+\gamma V(s_{t+1})-V(s_t)$ is the TD estimate, $\hat A^{(\infty)}_t=\sum_l\gamma^l r_{t+l}-V(s_t)$ is the Monte Carlo estimate. The first has low variance and high bias, the last low bias and high variance.
- Define the TD error $\delta^V_t=r_t+\gamma V(s_{t+1})-V(s_t)$. Then $\hat A^{(1)}_t=\delta^V_t$, and
$$\hat A^{(2)}_t=\delta^V_t+\gamma\delta^V_{t+1}=r_t+\gamma r_{t+1}+\gamma^2V(s_{t+2})-V(s_t),$$
because the $+\gamma V(s_{t+1})$ in $\delta_t$ cancels with the $-\gamma V(s_{t+1})$ in $\gamma\delta_{t+1}$.
- In general $\hat A^{(k)}_t=\sum_{l=0}^{k-1}\gamma^l\delta^V_{t+l}=\sum_{l=0}^{k-1}\gamma^lr_{t+l}+\gamma^kV(s_{t+k})-V(s_t)$. This is a telescoping sum: intermediate bootstrapped terms cancel, leaving the discounted rewards plus the final bootstrap. The instructor notes the technique recurs in many RL proofs. A student catches a typo on the slide (an index should be $t$); the two forms are identical.

### Generalized Advantage Estimation [14:15–28:35]
- Instead of choosing one $k$, take an exponentially weighted average of all of them (Schulman et al., ICLR 2016, "High-Dimensional Continuous Control Using Generalized Advantage Estimation"):
$$\hat A_t^{GAE(\gamma,\lambda)}=(1-\lambda)\big(\hat A^{(1)}_t+\lambda\hat A^{(2)}_t+\lambda^2\hat A^{(3)}_t+\dots\big).$$
- Derivation: write every $\hat A^{(k)}$ in terms of deltas and collect terms. $\delta_t$ appears in every estimator with total weight $1+\lambda+\lambda^2+\dots=\tfrac1{1-\lambda}$. $\gamma\delta_{t+1}$ appears in all but the first, with weight $\lambda+\lambda^2+\dots=\tfrac{\lambda}{1-\lambda}$, and so on. Each is a geometric series, and the $(1-\lambda)$ prefactor cancels the $\tfrac1{1-\lambda}$, giving
$$\hat A_t^{GAE(\gamma,\lambda)}=\sum_{l=0}^{\infty}(\gamma\lambda)^l\,\delta^V_{t+l}.$$
- Practical benefit: no need to store each $k$-step estimator separately; just the one-step deltas, weighted by $(\gamma\lambda)^l$.
- Check-your-understanding: $GAE(\gamma,0)$ is the TD(0) advantage and has higher bias and lower variance than $GAE(\gamma,1)$ (answers b and d). The instructor admits the slide is imprecise at the boundaries ($\lambda=1$ is a sum over infinitely many terms, only equivalent to Monte Carlo in the episodic limit) and promises to clarify next year. In general prefer $\lambda\in(0,1)$ to balance bias and variance.
- Better advantage estimates give better gradient estimates and so less data to reach a good policy, which is why so much effort goes into this.
- **Truncated GAE in PPO:** $\hat A_t=\sum_{l=0}^{T-t-1}(\gamma\lambda)^l\delta^V_{t+l}$. The full version needs the whole episode, losing TD's ability to update before the episode ends. With a truncation length $T$ (say 200 in a horizon of 2000) the algorithm computes advantages and updates every $T$ steps.

### Monotonic Improvement Theory [28:35–42:45]
- Recall the PPO derivation: use data from $\pi$ to estimate the performance of $\pi'$ by ignoring the change in state distribution, giving the surrogate
$$J(\pi')-J(\pi)\approx L_\pi(\pi')=\frac1{1-\gamma}\mathbb E_{s\sim d^\pi,\,a\sim\pi}\Big[\frac{\pi'(a|s)}{\pi(a|s)}A^\pi(s,a)\Big].$$
- Relative policy performance bound (Achiam, Held, Tamar, Abbeel, 2017; these slides come from Joshua Achiam): $|J(\pi')-J(\pi)-L_\pi(\pi')|\le C\sqrt{\mathbb E_{s\sim d^\pi}[D_{KL}(\pi'\|\pi)[s]]}$, hence
$$J(\pi')-J(\pi)\ \ge\ L_\pi(\pi')-C\sqrt{\mathbb E_{s\sim d^\pi}[D_{KL}(\pi'\|\pi)[s]]}.$$
- This is a majorize-maximize scheme: the right side lower-bounds the true objective and both terms can be estimated from samples of $\pi$.
- **Proof of improvement.** Let $\pi_{k+1}=\arg\max_{\pi'}\big[L_{\pi_k}(\pi')-C\sqrt{\mathbb E[D_{KL}(\pi'\|\pi_k)]}\big]$. Evaluate the objective at $\pi'=\pi_k$ (which is feasible):
  - $L_{\pi_k}(\pi_k)\propto\mathbb E_{s,a\sim d^{\pi_k},\pi_k}[A^{\pi_k}(s,a)]=0$, since the importance ratio is 1 and the advantage of a policy with respect to itself is 0 ($\sum_a\pi_k(a|s)Q^{\pi_k}(s,a)=V^{\pi_k}(s)$).
  - $D_{KL}(\pi_k\|\pi_k)=0$.
  - So the objective at $\pi_k$ is 0, the argmax is at least 0, and by the bound $J(\pi_{k+1})-J(\pi_k)\ge0$.
- The proof holds for any parametrized class $\Pi_\theta$ as long as $\pi_k\in\Pi_\theta$ (Gaussian, deep network, etc.).
- Motivation for monotonic improvement: domains such as healthcare or education, where random exploration or epsilon-greedy is unpalatable and one wants to deploy only policies known to be at least as good.
- **Catch:** the constant $C$ is large when $\gamma$ is near 1 (often scaling like $V_{max}/(1-\gamma)$), so the penalty shrinks the step size and learning is far too slow. The fix is to tune the KL penalty, use a hard KL constraint (trust region), or clip, as in PPO. A student asks about small $\gamma$; the instructor does not know $C$ there, but notes episodic problems usually warrant $\gamma\approx1$.
- **PPO summary:** reuses data for several gradient steps, uses clipping or KL to make monotonic improvement more likely (not guaranteed), converges to a local optimum, is easy to implement, works with non-differentiable rewards, and was used in ChatGPT tuning. Policy gradients are often combined with a learned critic (actor-critic), and REINFORCE and PPO are the backbone and standard baselines for many later methods.

### Learning from Demonstrations: Motivation and Setup [42:45–50:05]
- Idea: reduce RL to a problem we know how to solve. Instead of gathering online data, use existing high-quality demonstrations (ICU doctors, pilots, drivers) so that no human has to be in the loop for every decision.
- Rewards are often hard to write down. In the off-road navigation example (Silver et al., 2010) water or trees should usually be avoided but not always, which is easy to demonstrate but hard to specify. Teleoperation of robot arms is another source of demonstrations.
- Setup: known state/action spaces and transition model (or samples), no reward function, and a set of expert trajectories $(s_0,a_0,s_1,\dots)$ with actions from the teacher's policy $\pi^*$. Three questions: behavior cloning (learn $\pi^*$ directly by supervised learning), inverse RL (recover $R$), and apprenticeship learning (use the recovered $R$ to produce a good policy).

### Behavior Cloning [50:05–54:15]
- Fix a policy class and fit $(s,a)$ pairs with any supervised method. Early successes were ALVINN (Pomerleau 1989, a small neural net on a 30x32 camera image for driving) and learning to fly in a flight simulator (Sammut et al. 1992).
- Works very well with lots of data and sophisticated models, especially a recurrent policy (BC-RNN) that uses history, rather than a Markov state. The instructor points to Mandlekar et al. (CoRL 2021), "What Matters in Learning from Offline Human Demonstrations for Robot Manipulation". In a student exchange she argues a history is needed whenever the state does not already include velocity or acceleration.
- A natural, extensively used baseline, but it can fail for the reason below.

### Compounding Errors and DAgger [54:15–01:03:45]
- Supervised learning assumes i.i.d. $(x,y)$. If each of $T$ independent decisions errs with probability $\le\epsilon$, expected total errors are $\le\epsilon T$.
- In an MDP, actions determine the next state. A small mistake (a race car drifting) moves the agent to a region the expert never visited, where data coverage is poor and errors are more likely. Training: $s_t\sim D_{\pi^*}$; test: $s_t\sim D_{\pi_\theta}$. This is a train/test distribution mismatch.
- Intuition: an error at time $t$ can cause errors in all remaining steps, giving $\epsilon(T+(T-1)+\dots+1)\propto\epsilon T^2$. The rigorous result is in Ross, Gordon and Bagnell (2010; slide cites Theorem 2.1 of the AISTATS paper), and the proof is not covered.
- **DAgger (Dataset Aggregation, Ross et al. 2011):** (1) run the current policy in the environment, (2) ask the expert to label what they would have done at every visited state (the "coach"), (3) aggregate the new labels with all earlier data, (4) retrain by behavior cloning, and repeat. It yields a stationary deterministic policy that performs well under its own induced state distribution; the paper demonstrated this in simulated driving (a Mario-Kart-like game).
- **Limitation:** it needs the expert in the loop throughout training, which is expensive, so behavior cloning remains more popular in robotics despite DAgger's guarantees.

### Reward Learning (Inverse RL) and Feature Matching [01:03:45–01:18:35]
- Why learn a reward: to understand human decision making (e.g., how surgeons trade off time and risk), or to use it to learn a policy. This links forward to RLHF in homework 3.
- Poll: given an optimal teacher, is the compatible $R$ unique? No: there are infinitely many. Any positive rescaling works, and $R\equiv0$ makes every policy optimal. This is an identifiability problem that will return with RLHF and DPO, so extra assumptions are needed.
- **Linear features:** assume $R(s)=w^\top x(s)$ with $w\in\mathbb R^n$ and feature map $x:S\to\mathbb R^n$ (e.g. distances to walls). Then
$$V^\pi(s_0)=\mathbb E_\pi\Big[\sum_t\gamma^t w^\top x(s_t)\,\Big|\,s_0\Big]=w^\top\mu(\pi),\quad \mu(\pi)=\mathbb E_\pi\Big[\sum_t\gamma^tx(s_t)\,\Big|\,s_0\Big],$$
  the discounted feature expectation (discounted weighted frequency of state features). $\mu(\pi^*)$ can be estimated from expert demonstrations.
- Since $V^*\ge V^\pi$ for all $\pi$, the true $w^*$ must satisfy $w^{*\top}\mu(\pi^*)\ge w^{*\top}\mu(\pi)$ for all $\pi$. This constrains the search for $w$.
- **Feature matching** (Abbeel and Ng, 2004): if $\|\mu(\pi)-\mu(\pi^*)\|_1\le\epsilon$, then for all $\|w\|_\infty\le1$, $|w^\top\mu(\pi)-w^\top\mu(\pi^*)|\le\epsilon$ (Hölder's inequality). So matching the expert's feature expectations guarantees near-expert performance without knowing $w$.
- **Ambiguity remains:** infinitely many rewards share the optimal policy, and many stochastic policies match feature counts. Two influential resolutions are Maximum Entropy IRL (Ziebart et al., AAAI 2008, covered next lecture) and Generative Adversarial Imitation Learning (Ho and Ermon, NeurIPS 2016).

## Notable Quotes
- "If you actually did this, you would get monotonic improvement." [38:52]
- "Using a lower bound on the gap between the performance of the policies is sufficient to allow us to make monotonic improvement. That's super elegant." [38:35]
- "If you make small mistakes early on, those can compound and get you into parts of the state space where you have even less coverage." [57:32]
- "There is not a single R. Even if you know that the demonstrations are expert, there's not a single reward function that's compatible with them." [01:09:40]

## Concepts Introduced
- [[Generalized Advantage Estimation]] — exponentially weighted average of $k$-step advantages, $\sum_l(\gamma\lambda)^l\delta_{t+l}$
- [[Telescoping Sum]] — cancellation of bootstrapped terms that turns $k$-step estimators into sums of TD errors
- [[N-Step Return]] — family of estimators interpolating between TD(0) and Monte Carlo
- [[TD Error]] — $\delta_t=r_t+\gamma V(s_{t+1})-V(s_t)$, the building block of GAE
- [[PPO]] — practical approximate-trust-region policy gradient with truncated GAE
- [[Clipped Surrogate Objective]] — PPO objective with clipped importance ratio
- [[Adaptive KL Penalty]] — PPO variant that tunes the KL coefficient between iterations
- [[Monotonic Improvement Theory]] — lower bound on $J(\pi')-J(\pi)$ whose maximization guarantees no regression
- [[Majorize-Maximize]] — optimize a surrogate lower bound that touches the true objective at the current point
- [[Actor-Critic]] — policy gradient combined with a learned value-function critic
- [[Imitation Learning]] — learning from expert demonstrations instead of rewards
- [[Behavior Cloning]] — supervised learning of expert state-to-action mapping
- [[Compounding Error]] — errors grow like $\epsilon T^2$ when the learner leaves the expert's state distribution
- [[Distribution Shift]] — train states from the expert, test states from the learner
- [[DAgger]] — iteratively relabel learner-visited states with expert actions and aggregate data
- [[Inverse Reinforcement Learning]] — inferring a reward function from demonstrations
- [[Feature Expectation Matching]] — matching discounted feature expectations to match expert value
- [[Reward Ambiguity]] — many reward functions make the same policy optimal

## Connections to Other Lectures
- **CS234 05-06 (Policy Search 1-2):** REINFORCE, baselines, importance sampling, the surrogate objective and the PPO losses are used here. This lecture adds the advantage estimator and the monotonic-improvement theory behind PPO.
- **CS234 02:** Policy improvement and policy iteration in the tabular setting also guarantee monotonic improvement, here extended to approximate policy search.
- **CS234 03:** The $n$-step/TD/Monte Carlo bias-variance trade-off from policy evaluation reappears as the $\lambda$ trade-off in GAE.
- **CS234 08-10 (Offline RL):** Behavior cloning and distribution shift lead into offline RL and RLHF; max-entropy IRL is next (08) and RLHF/DPO follow in 09.
- **cs224r:** 03 (policy gradients), 02/04 (imitation learning, compounding error), 08 (reward learning), 09 (preference optimization).
- **cs4756 (Cornell Robot Learning):** covers behavior cloning, DAgger and inverse RL in more depth.
- **cme295 04 / cs336:** PPO with GAE is the RL algorithm used in RLHF for language models.

## Open Questions
- How can one get monotonic-improvement guarantees without the overly small steps implied by the constant $C$?
- How should GAE's $\lambda$ be chosen, and how does it interact with truncation length $T$ and critic error?
- Can DAgger-style corrections be obtained with limited or cheaper expert queries?
- How can the reward be made identifiable from demonstrations (max-entropy IRL, GAIL) and from preferences in RLHF and DPO?
