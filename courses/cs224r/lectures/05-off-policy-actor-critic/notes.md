---
type: Lecture Notes
title: "Off-Policy Actor Critic"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "05"
video: https://youtube.com/watch?v=cRGKc-nAWho
slide_url: https://cs224r.stanford.edu/spring_2025/slides/05_cs224r_offpolicy_actor_critic_2025.pdf
tags: [reinforcement-learning, actor-critic, off-policy, ppo, soft-actor-critic, importance-sampling, replay-buffer, gae, kl-divergence]
timestamp: 2025-04-16T00:00:00Z
---

# Off-Policy Actor Critic

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=cRGKc-nAWho)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/05_cs224r_offpolicy_actor_critic_2025.pdf)

## TL;DR
Last lecture's actor-critic is fully on-policy: each batch supports exactly one gradient step. This lecture makes it progressively more off-policy to get more out of each sample, and arrives at the two workhorse algorithms, PPO and SAC. Step one reuses a batch for many gradient steps via importance weights. This is unstable because the advantages go stale and the policy is rewarded for drifting far from the old one. PPO fixes this by removing the incentive to move (clipped importance weights, a min with the unclipped objective, and GAE advantages). Step two reuses all past data through a replay buffer. That breaks the value function, since it no longer describes the current policy. The fix is to fit Q(s,a) with a target that samples the next action from the current policy, and to sample the policy-gradient action from the current policy too. The result is essentially Soft Actor-Critic: very data efficient (real-robot learning in about two hours), but harder to tune than PPO.

## Key Takeaways
- **Importance weights allow multiple gradient steps per batch.** Weight the gradient by $\pi_{\theta'}/\pi_\theta$ and the same batch can be used repeatedly. Only the weight and the backprop parameters change. The advantages stay those of the old policy $\pi_\theta$.
- **Too many steps overfits stale advantages.** The surrogate objective rewards pushing the ratio up on positive-advantage actions without limit. That also moves the policy far from the one that produced the advantages, so learning becomes unstable and can collapse.
- **Two ways to stay close: a KL penalty or clipping.** A KL term (with coefficient $\beta$) explicitly penalizes divergence from the old policy. Clipping the ratio to $[1-\epsilon, 1+\epsilon]$ removes the incentive to move rather than constraining it.
- **PPO objective = min(unclipped, clipped) with GAE advantages.** The min makes the objective a lower bound, so clipping can never make it look better than it is. Typical settings: about 2000 timesteps per batch, about 10 epochs (about 300 steps at batch size 64), $\epsilon=0.2$.
- **A replay buffer breaks the on-policy value function.** Fitting $V$ on buffer data learns the value of an unclean mixture of past policies, not the current one. Naive off-policy actor-critic is "broken" in this way.
- **Fit Q, not V, and sample actions from the current policy.** $Q(s,a)$ takes the buffer action as input. The target $r + \gamma Q(s',\bar a')$ with $\bar a' \sim \pi_\theta(\cdot|s')$ never touches the old policy's future actions. The policy gradient likewise uses $\bar a\sim\pi_\theta(\cdot|s)$ and $Q$ directly (no baseline).
- **Trade-off: efficiency vs stability.** SAC-style methods can be far more sample efficient (real-robot walking in about 2 hours; HIL-SERL assembly) but are harder to tune. PPO is the stable, less efficient default, and the standard choice when simulation data is cheap.

## Detailed Notes

### Recap: policy gradients, value functions, actor-critic [00:00–06:08]
- Policy gradient loop: collect a batch with the policy, raise the probability of actions with high future reward, subtract a baseline (average reward) so we do more above-average and less below-average behavior. All of this needs data from the exact policy being updated. Importance weights were introduced to allow multiple gradient steps per batch.
- Objects: $V^\pi(s)$ is expected future reward from $s$ following $\pi$. $Q^\pi(s,a)$ takes $a$ first, then follows $\pi$. $A^\pi(s,a)=Q^\pi(s,a)-V^\pi(s)$.
- Intuition via AlphaGo: with reward = win/loss, $V$ is the expected outcome given the board and the policy. It depends on both, so a stronger policy or a better board raises $V$.
- Actor-critic replaces the reward-to-go with an estimated advantage. Policy evaluation fits $V_\phi$ to Monte Carlo sums of rewards or to bootstrapped targets (n-step reward plus $V$). One-step advantage: $\hat A = r + \gamma \hat V(s') - \hat V(s)$.
- Plan: start from on-policy actor-critic and make it more off-policy, to reach PPO and SAC. The learning goal is the key concepts behind both.

### Version 1: multiple gradient steps with importance weights [06:08–10:00]
- On-policy actor-critic steps: (1) sample a batch from $\pi_\theta$, (2) fit $\hat V_\phi$, (3) compute advantages for all $(s,a)$, (4) estimate the policy gradient, (5) update.
- After one step the parameters are $\theta'$, but the data came from $\theta$. Reweight the gradient:
$$\nabla_{\theta'}J(\theta') \approx \sum_{i,t}\frac{\pi_{\theta'}(a_{i,t}|s_{i,t})}{\pi_\theta(a_{i,t}|s_{i,t})}\,\nabla_{\theta'}\log\pi_{\theta'}(a_{i,t}|s_{i,t})\,\hat A^{\pi_\theta}(s_{i,t},a_{i,t})$$
- This lets us sample once, fit the advantages once, then take many gradient steps. Only the ratio and the backprop parameters change. The advantage estimates stay those of the old policy.

### The surrogate objective and what goes wrong [10:00–21:16]
- In practice we write a **surrogate objective** $\tilde J(\theta')$ whose gradient equals the expression above, so autodiff (PyTorch or JAX) produces the gradients. This uses $\pi\nabla\log\pi=\nabla\pi$:
$$\tilde J(\theta')\approx\sum_{i,t}\frac{\pi_{\theta'}(a_{i,t}|s_{i,t})}{\pi_\theta(a_{i,t}|s_{i,t})}\hat A^{\pi_\theta}(s_{i,t},a_{i,t})$$
- $\tilde J$ is not the true objective (expected sum of rewards) but an estimate of it. The surrogate form also makes the incentive visible: raise the probability of positive-advantage actions (especially low-probability ones, for a large ratio) and lower it for negative ones.
- Failure mode: the advantages come from one finite batch (a few thousand timesteps) under the old policy. After 50-100 steps they are out of date. The incentive to push the ratio also makes the policy differ strongly from the old one, which makes the advantages staler still.
- Learning-curve sketch: 1 step per batch is stable but data hungry. About 5 steps is faster. Many steps is initially fastest, then unstable, and may collapse.
- Example of overfitting: an agent in a grid learns that "going right" is good but not that it must stop or turn, so it keeps heading in a straight line and misses the goal. Also, a near-deterministic policy puts high probability on one action and stops exploring.
- Student Q&A: the importance weight is exactly what enables more than one gradient step, because without it the old batch gives a biased gradient. The surrogate view is the same math, just easier to reason about.

### Idea 1: KL penalty [21:16–28:18]
- Key idea: keep the new policy near the old one so the advantages remain valid. Add a penalty to the surrogate:
$$\tilde J_{\text{con}}(\theta') = \tilde J(\theta') - \beta\,\mathbb{E}_{s\sim\pi_\theta}\big[D_{KL}(\pi_{\theta'}(\cdot|s)\,\|\,\pi_\theta(\cdot|s))\big]$$
- The ratio is controlled only through the new policy (the denominator is fixed). Without a constraint it can go toward 0 or infinity. The KL pulls it toward 1.
- Practical notes from the Q&A:
  - It needs the old parameters (or cached old log-probs) in memory, which is costly for large language models.
  - The ratio equals 1 at the first step and only diverges afterwards.
  - Efficient training of a vision policy needs many steps to change features without changing the action distribution much.
  - $\beta$ is an important hyperparameter, but only needs tuning within an order of magnitude.
  - KL for categorical or Gaussian policies has a closed form; just add it and let autodiff differentiate.
- A PPO variant uses this penalty, but it is not the common version. KL penalties recur in preference optimization (a few weeks later).

### Idea 2 and PPO tricks 1-2: clipping and the min [28:18–37:38]
- Alternative: bound the ratio instead of adding a penalty. With $w=\pi_{\theta'}/\pi_\theta$, use $\text{clip}(w,1-\epsilon,1+\epsilon)=\min(\max(w,1-\epsilon),1+\epsilon)$, with $\epsilon\approx0.2$ so the ratio is held to $[0.8,1.2]$.
- Trick 1 (clip the importance weights):
$$\tilde J(\theta')\approx\sum_{i,t}\text{clip}\!\Big(\tfrac{\pi_{\theta'}}{\pi_\theta},1-\epsilon,1+\epsilon\Big)\hat A^{\pi_\theta}(s_{i,t},a_{i,t})$$
  Once the ratio passes 1.2, more probability mass earns no more objective. This does not explicitly constrain the policy; it removes the incentive to change.
- Trick 2 (take the minimum with the original objective), the final PPO surrogate:
$$\tilde J(\theta')\approx\sum_{i,t}\min\!\Big(\tfrac{\pi_{\theta'}}{\pi_\theta}\hat A,\ \text{clip}\!\Big(\tfrac{\pi_{\theta'}}{\pi_\theta},1-\epsilon,1+\epsilon\Big)\hat A\Big)$$
- Why the min: clipping can occasionally improve the objective by accident. Worked example: $\hat A=-1000$, old probability 0.1, new probability 0.9, ratio 9. Clipping to 1.2 gives $-1200$ instead of $-9000$, so a bad move looks better. The min removes this loophole. The mirror case: $\hat A=+1000$, old probability 0.9, new probability 0.1, ratio about 1/9, clipped up to 0.8. Clipping on both sides plus the min means clipping can never help, and the clipped objective is a lower bound on the unclipped one. The speaker is unsure how often this matters in practice.

### PPO trick 3: GAE and the full algorithm [37:38–46:42]
- Generalized advantage estimation: still fit $V_\phi$ (Monte Carlo or bootstrapped), but estimate the advantage as a weighted mixture of n-step advantage estimates (one step, two steps, ...). Weights decay quickly with horizon (a $\lambda$-style hyperparameter) and combine with $\gamma$. Mostly short horizons are used, for lower variance and less bias than a single step.
- The speaker is candid that GAE is hard to motivate and has not compared with and without it. One view is that it hedges against an inaccurate $V$ and an unknown best $n$.
- Final PPO: (1) sample a batch from $\pi_\theta$, (2) fit $V_\phi$, (3) compute GAE advantages, (4) take $M$ gradient steps on the clipped surrogate, (5) repeat. $V$ can be warm-started or retrained from scratch.
- Example hyperparameters (per-domain, not universal): about 2000 timesteps per batch (only a couple of trajectories in a 1000-step task), about 10 epochs, about 300 gradient steps at batch size 64, $\epsilon=0.2$, about 500 iterations, about 1M timesteps total.
- Half-cheetah result: PPO learns much faster per sample than vanilla policy gradient, because it fits advantages and takes many clipped steps per batch.
- Tuning advice: tune on one or two environments, then reuse. Tuning per environment uses extra data not shown in the curve. Control frequency (1 Hz vs 50 Hz) or switching to language models will change the best settings.

### Version 2: replay buffers, and why the naive version is broken [46:42–53:18]
- Goal: reuse all past experience, not just the current batch. Two changes: keep a **replay buffer** (as in homework 1; old data may be evicted), and remove the on-policy assumptions from the equations.
- Online off-policy loop: collect a step from $\pi_\theta$ and add to the buffer, sample a minibatch $(s,a,r,s')$ from the buffer, update the value function on it, compute advantages, take a policy step.
- It is broken in two ways. First, with bootstrapped targets $r+\gamma V(s')$, which policy does the fitted $V$ describe? Not the current policy: the buffer holds almost none of its data, and the actions, next states and rewards come from earlier policies. The answer is a messy, state-dependent mixture of past policies with no clean closed form. Second, the action fed to the advantage and to the gradient is the buffer's old action, not what the current policy would take.

### Fixing the value function: fit Q [53:18–1:05:17]
- Idea: fit $Q(s,a)$ instead of $V(s)$. The action is an input, so it is fine that the buffer action differs from what $\pi_\theta$ would do.
- Unrolling the definition gives the Bellman-style recursion, valid for any $(s,a)$:
$$Q^{\pi_\theta}(s,a)=r(s,a)+\mathbb{E}_{s'\sim p(\cdot|s,a),\,\bar a'\sim\pi_\theta(\cdot|s')}\big[Q^{\pi_\theta}(s',\bar a')\big]$$
- The recursion makes no assumption on which policy collected $(s,a)$. The dynamics are the same for all policies, so we can use the buffer's $(s,a,s')$ and discard the buffer's future rewards.
- Fitting procedure:
  1. Sample $(s_i,a_i,s_i')$ (and reward) from the buffer.
  2. Sample $\bar a_i'\sim\pi_\theta(\cdot|s_i')$ from the current policy.
  3. Target $y_i = r(s_i,a_i)+\gamma\hat Q^{\pi_\theta}(s_i',\bar a_i')$ (the slides write the undiscounted form).
  4. Regress $\hat Q(s_i,a_i)$ to $y_i$ with an L2 loss.
- The single next-state and next-action sample is a one-sample estimate of the expectation. Multiple action samples per state are possible, and minibatches add diversity.
- Caveat from Q&A: the targets need sufficient action coverage. No data near a state, or only very different actions, makes the target inaccurate. Neural network generalization helps but does not remove the need to keep collecting current-policy data. A KL constraint to the previous policy could help here, and the speaker notes it is a good idea.

### Fixing the policy update, and the resulting algorithm (SAC) [1:05:17–1:07:36]
- Use $Q$ in place of $A$ (no baseline). It has higher variance, which is acceptable since the whole buffer is available.
- Take the action in the gradient from the current policy, as for the target: $\bar a_i\sim\pi_\theta(\cdot|s_i)$, with $\nabla_\theta J\approx\frac1N\sum_i\nabla_\theta\log\pi_\theta(\bar a_i|s_i)\hat Q(s_i,\bar a_i)$.
- The remaining issue is that the buffer states do not come from the current policy. This cannot be fixed, but is not necessarily bad, since the policy is trained on a broader state distribution.
- This is essentially **Soft Actor-Critic** (Haarnoja, Zhou, Abbeel, Levine 2018). Practical SAC adds fancier Q-fitting (next lectures) and the reparameterization trick for Gaussian policies for a better gradient estimate.

### Empirical comparison and when to use which [1:07:36–1:09:13]
- SAC (more off-policy, replay buffer) is far more data efficient than less off-policy methods, but harder to tune and less stable than PPO.
- Fully off-policy RL is efficient enough for real robots: walking from scratch in under 2 hours with SAC (Haarnoja et al., "Soft Actor-Critic Algorithms and Applications"). HIL-SERL (Luo et al. 2024, an SAC-based method seeded with demonstrations) reaches 100% success on precise assembly tasks, faster than imitation learning.
- PPO is the stable, less efficient choice when data is cheap: sim-to-real quadruped locomotion (Tan et al. 2018) and OpenAI's Rubik's cube hand (2019), although sim-to-real is much harder for manipulation. PPO is also common for language models, to be discussed with reward modeling next week.

## Notable Quotes
- "If we keep the new policy to be a little bit more close to the original policy, then those advantage estimates are more likely to be valid." [00:21:28]
- "It isn't actually explicitly constraining the policy not to change, but it's removing the incentive to change significantly from the old policy." [00:31:04]
- "The algorithm right now is currently broken." [00:49:50]
- "The policy that you'll be learning a value function for is... a conglomeration of your previous policies." [00:52:44]
- "You can be far, far more data efficient when you use this replay buffer. The downside is that it can be a lot harder to tune hyperparameters." [01:07:36]

## Concepts Introduced
- [[Off-Policy Actor-Critic]] — actor-critic that reuses data from policies other than the current one
- [[Importance Sampling Ratio]] — $\pi_{\theta'}/\pi_\theta$ weight that corrects for stale data and enables multiple gradient steps
- [[Importance-Weighted Surrogate Objective]] — proxy objective whose gradient matches the importance-weighted policy gradient, fed to autodiff
- [[KL Divergence]] — divergence between old and new action distributions, used as a penalty with coefficient $\beta$
- [[Clipped Surrogate Objective]] — PPO's min of unclipped and clipped ratio times advantage (a lower bound)
- [[PPO]] — Proximal Policy Optimization: clipping plus GAE plus many epochs per batch
- [[Generalized Advantage Estimation]] — weighted mix of n-step advantage estimates
- [[Replay Buffer]] — store of all past transitions sampled in minibatches
- [[Q-Function]] — action-conditioned value, fitted in place of $V$ to handle off-policy data
- [[Soft Actor-Critic]] — replay-buffer actor-critic with a Q-critic and policy-sampled actions
- [[Action Coverage]] — requirement that buffer data cover the actions the current policy would take
- [[On-Policy vs Off-Policy]] — spectrum from one step per batch to a full replay buffer
- [[Reparameterization Trick]] — lower-variance gradient for Gaussian policies, mentioned for SAC
- [[Sim-to-Real Transfer]] — PPO trained in simulation then run on real robots

## Connections to Other Lectures
- **CS224R 03 (Policy Gradients) and 04 (Actor-Critic):** this lecture builds directly on importance weights and the critic. Version 1 is lecture 04's algorithm with multiple steps.
- **CS224R 06 (Q-Learning):** the "fancier ways to fit Q" promised here arrive next, along with target networks and overestimation.
- **CS224R 07 (Offline RL):** the action-coverage caveat is the seed of the offline RL problem, where no new data is collected.
- **CS224R 08-10 (Reward learning, RL for LLMs):** PPO and KL penalties return in RLHF and preference optimization.
- **CS224R 17 (Ashish Kumar, sim-to-real):** PPO-in-simulation transfer is the pattern developed there.
- **cme295 lecture 04 (RL with LLMs):** the same ratio, clipping and KL penalty, applied to LLMs.
- **cs336 lectures 15-16:** PPO-style RLHF and RLVR use this clipped surrogate.
- **cs4756 (Cornell Robot Learning):** overlapping coverage of PPO, SAC and replay buffers.

## Open Questions
- How often does the min in the PPO objective (trick 2) actually matter in practice? The speaker is unsure.
- Is GAE necessary? The speaker has not compared with and without it, and finds it hard to motivate.
- What is a clean characterization of the value function learned from a replay buffer, and how much does it matter?
- How much would a KL constraint to the previous policy help the Q-target's action coverage in SAC-like methods?
- How can the hyperparameter fragility of SAC be reduced without giving up its data efficiency?
