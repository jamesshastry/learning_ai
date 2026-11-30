---
type: Lecture Notes
title: "Offline RL 3"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "10"
video: https://youtube.com/watch?v=F6APGIAm5fw
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture10post.pdf
tags: [reinforcement-learning, offline-rl, batch-rl, off-policy-evaluation, importance-sampling, pessimism, fitted-q-evaluation, counterfactual-reasoning]
timestamp: 2024-05-06T00:00:00Z
---

# Offline RL 3

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=F6APGIAm5fw)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture10post.pdf)

## TL;DR
The lecture moves from learning from past human demonstrations (imitation learning) and past human preferences (RLHF, DPO) to learning from arbitrary past decisions and outcomes, called offline, batch or counterfactual RL. The goal is to beat the behavior that generated the data, in education and healthcare for example, but the data is censored (outcomes are observed only for the actions taken) and the target policy may drift into regions the data never covers. The lecture splits the problem into batch policy evaluation and offline policy optimization. For evaluation it compares three families: model-based (fast but biased under misspecification), model-free fitted Q evaluation (needs realizability and the Markov assumption), and importance sampling (unbiased, no Markov assumption, but high variance). For optimization it motivates pessimism under uncertainty: treat state-action pairs with insufficient data as worth the worst case, and optimize only within the well-supported policy class.

## Key Takeaways
- **Offline RL can beat imitation learning.** Imitation learning is capped by the demonstrator in the data. If the data contains natural variation in decisions, RL can find better policies. Brunskill's Refraction example (about 11k learners given levels in random order) gave a learned policy that raised student persistence by about 30%.
- **A better model is not necessarily a better policy.** In the Refraction study, richer state representations gave better held-out likelihood for the dynamics model, yet the policy obtained by planning in that model got worse in the real world. Under misspecification, $\hat V^{\hat\pi^*}$ and $V^{\hat\pi^*}$ diverge, so policies must be evaluated directly rather than by dynamics-model accuracy.
- **Fitted Q evaluation is DQN with the max removed.** The Bellman target uses the action the evaluation policy would take, $r+\gamma Q(s',\pi(s'))$, and a regressor is fit to it. Guarantees depend on $\gamma$, sample size, target accuracy and a concentrability coefficient measuring mismatch between data and target state-action distributions, and require realizability.
- **Importance sampling gives unbiased off-policy evaluation with minimal assumptions.** Reweighting returns by $\prod_t \pi(a_t|s_t)/\pi_b(a_t|s_t)$ makes the unknown dynamics cancel, so no model and no Markov assumption are needed. It needs coverage ($\pi_b>0$ wherever $\pi>0$) and no hidden confounding.
- **Importance sampling variance can grow exponentially with horizon.** The weight is a product over time steps, so the largest possible weighted return is $10^H$ in the lecture's example. Per-decision IS, marginalized IS, doubly robust and blended estimators reduce this.
- **Overlap is the central difficulty in offline optimization.** Before about 2020 many algorithms assumed every policy is covered by the data, which real data (physicians, teachers) rarely satisfies. Assuming it can yield a policy that looks great on estimates and fails when deployed.
- **Pessimism under uncertainty fixes this.** Mask out (set to zero, with $r\ge 0$) the backup values for state-action pairs with too little data. The result is a lower bound, and the guarantee is to find the best policy in the well-supported class. MBS, model-based MOPO-style methods, BCQ, BEAR and CQL all embody the same idea.

## Detailed Notes

### Refresher and Why Offline RL [00:00–19:30]
The Refresh Your Understanding poll (one line): RLHF learns an explicit reward model while DPO does not (so "both learn one" is false); neither is capped at the best preference example (a reward model that generalizes plus PPO can exceed the data, as arguably in ChatGPT); and both use a reference policy. The recurring theme is how far to extrapolate or interpolate from the data and when to stay close (imitation learning, PPO, DPO).

Today's setting is a dataset of $N$ trajectories of $(s,a,r,s')$ from a behavior policy, with no preferences and no further data collection. The instructor splits the topic as usual into policy evaluation and policy learning. Two worked motivations:
- **Refraction (fractions game).** Roughly 11,000 learners were given activities in random order by a human-designed system. Choosing the next level adaptively with RL gave about +30% persistence over behavior cloning. In answer to a student, the benefit appeared concentrated in the lowest performers in a later study.
- **Hypotension in MIMIC** (Futoma, Hughes, Doshi-Velez). Several learned policies were substantially better than the behavior baseline, depending on method and hyperparameters.

This is also called counterfactual RL because we want values of policies that differ from the one that collected the data. Two difficulties: data are censored (we see outcomes only for decisions made, the fundamental problem of causal inference), and we need generalization because we cannot enumerate all policies. Other application areas named: climate, robotics (experiments are expensive).

### Why Not Just Q-Learning? [17:10–19:30]
Q-learning is off-policy, but combining bootstrapping, function approximation and off-policy data is the deadly triad and can fail, which partly motivated PPO. The BCQ figure (Fujimoto, Meger, Precup 2019) shows DDPG much worse than the behavior data, DQN about equal, and behavior-constrained Q-learning substantially better. If the data are fixed and no fresh data will arrive, algorithms designed for offline data are worth using.

### Batch Policy Evaluation Setup [19:30–21:10]
Given a policy $\pi$ and dataset $D$, estimate $V^\pi(s)$ for one state or averaged over start states. Sample efficiency matters: Thomas, Theocharous and Ghavamzadeh (high-confidence OPE, Adobe data, 10 to 20 million trajectories) showed estimators differ greatly in how soon one can be confident a new policy beats the behavior policy. "Behavior policy" here means the policy that gathered the dataset.

### Model-Based Evaluation and Its Bias [21:10–31:30]
Learn dynamics $\hat P$ and reward $\hat r$ from the data (reward known in Refraction: persistence), treat the result as a simulator, and run any method (dynamic programming, Q-evaluation, Monte Carlo) to evaluate a policy or find $\hat\pi^*$.

Refraction experiment: sweep state representations of increasing complexity with fixed data. Held-out log-likelihood improves with complexity (this is not overfitting), yet the real-world value of $\hat\pi^*$ computed from each model gets worse. Reason: the model is misspecified (not realizable, with significant bias even with infinite data), so the model's own estimate $\hat V^{\hat\pi^*}$ is optimistic and differs from the true $V^{\hat\pi^*}$. Takeaway: do not use dynamics-model accuracy as a proxy for policy quality, and do not deploy just to find out (that would be online RL). A mitigation (Liu, Gottesman, Raghu, Komorowski, Faisal, Doshi-Velez, Brunskill, NeurIPS 2018): fit models with a loss that upweights state-action pairs the target policy will visit rather than those of the behavior policy, which gave better evaluation estimates in a medical domain.

### Fitted Q Evaluation [31:30–38:00]
With tuples $(s_i,a_i,r_i,s_{i+1})$ the target for policy $\pi$ is
$$y_i = r_i + \gamma\, Q_{\theta}(s_{i+1},\pi(s_{i+1})),\qquad \min_\theta \sum_i \big(Q_\theta(s_i,a_i)-y_i\big)^2 .$$
Steps: initialize $Q$ (it can be a deep network), compute targets using only actions $\pi$ would take, build a regression training set of $((s,a), y)$, fit, repeat. Compared with DQN the difference is that there is no $\max$ over actions; the policy is fixed. It is closely related to fitted Q iteration (the control version) and LSTD.

Guarantee (Le, Voloshin, Yue 2019, illustrative): the evaluation error depends on $\gamma$, the number of samples $n$, target accuracy $\epsilon$ and a concentrability coefficient comparing the state-action distribution of the data with that of the desired policy, related to the later notion of overlap and to divergence ideas in PPO. Limitations: it still relies on the Markov assumption and on realizability (a two-parameter line cannot fit a nonlinear $Q$ even with infinite data).

### Importance Sampling, Single Step [38:00–47:00]
Motivation: a method that does not need correct models or the Markov assumption, analogous to Monte Carlo for online evaluation, but for data from a different distribution. To estimate $\mathbb E_{x\sim p}[r(x)]$ with samples only from $q$:
$$\mathbb E_{x\sim p}[r(x)] = \mathbb E_{x\sim q}\Big[\tfrac{p(x)}{q(x)}\,r(x)\Big]\approx \frac1n\sum_{i=1}^n \frac{p(x_i)}{q(x_i)}\,r(x_i),\quad x_i\sim q .$$
Samples likely under $q$ but unlikely under $p$ are down-weighted, and vice versa. It is unbiased under two conditions: (1) coverage/overlap, $q(x)>0$ whenever $p(x)>0$ (you cannot evaluate going to the movies from restaurant-vs-coffee data); (2) no hidden confounding, meaning every feature that influenced the logged action is in the data. Confounding example: sicker patients get a treatment and die; unrecorded severity makes a good decision look bad. Another example: students with optional GPT-4 access who chose to use it may differ intrinsically. In simulators like MuJoCo you control the actions, so this is not a worry. Other names: inverse propensity weighting (IPW).

### Check Your Understanding: Bandit Evaluation [47:00–59:00]
Three arms: $A_1$ pays 100 w.p. 0.02 (mean 2), $A_2$ pays 2 w.p. 0.55 (mean 1.1), $A_3$ pays 1 w.p. 0.5 (mean 0.5). $\pi_1$ (data) pulls $A_3$ w.p. 0.8, $A_2$ otherwise: $V=0.8(0.5)+0.2(1.1)=0.62$ (the instructor first says about 0.42, then says to recheck). $\pi_2$ (target) pulls $A_2$ or $A_1$ with prob. 0.5 each: $V=0.5(1.1)+0.5(2)=1.55$. So statement 1 (π2 better) is true, and statement 2 (no unbiased IS estimate) is true because $\pi_1$ never pulls $A_1$. Statement 3 is false: with nonnegative rewards, missing coverage acts like putting zero mass on unseen actions, so IS gives a lower bound on $V^{\pi_2}$. This is useful if even the lower bound beats the behavior policy.

### Importance Sampling for RL and Its Variance [58:45–1:05:30]
The value is $V^\pi=\sum_\tau p(\tau|\pi)R(\tau)$. Multiply and divide by $p(\tau|\pi_b)$ and write $p(\tau|\pi)=\prod_t p(s_{t+1}|s_t,a_t)\,\pi(a_t|s_t)$ (initial state distribution included). Transition terms are identical in numerator and denominator and cancel, so
$$\hat V^\pi_{IS}=\frac1n\sum_{i=1}^n \Big(\prod_{t=1}^{H}\frac{\pi(a_t^i|s_t^i)}{\pi_b(a_t^i|s_t^i)}\Big)R(\tau^i).$$
No dynamics model, no Markov assumption, unbiased, and it is a Monte Carlo estimator corrected for mismatch (Precup, Sutton and Singh 2000). Like all Monte Carlo it has high variance, and especially so for sequences: Hoeffding-style bounds scale with the largest range of the weighted return, a product of per-step ratios. With max reward 1, $\pi_b(a|s)=0.1$ and $\pi(a|s)=1$ per step, the largest weighted return is $(1/0.1)^H=10^H$ (slide solution), i.e. exponential in horizon.

Extensions mentioned: per-decision importance sampling (later actions cannot affect earlier rewards, as in policy gradient, so weight each reward only by the ratios up to that time), marginalized IS over state-action distributions using Markov structure, doubly robust estimation (Jiang and Li 2016; Thomas and Brunskill 2016) and blended estimators mixing Markov and non-Markov methods.

### Offline Policy Optimization and Overlap [1:05:30–1:09:30]
Recap: simulators from history can be biased, model-free methods need care, IS is unbiased but high variance. With vasopressor, ventilation and antibiotics as actions, a target policy that uses vasopressors cannot be evaluated if the behavior data never uses them. In real data "sufficient coverage" is vague (one in a million?). Up to about 2020, evaluation methods assumed overlap for the policy of interest, and offline optimization assumed it for all policies, the concentrability assumption. That is unrealistic when behavior is by physicians or teachers, and violating it can send the learner into poorly covered regions. The remedy, "doing the best with what you've got," is like a KL constraint or PPO clipping, but entirely offline: be pessimistic where coverage or reward uncertainty is high.

### Pessimistic Offline Learning: MBS [1:09:30–1:20:00]
Chain MDP illustration (Liu, Swaminathan, Agarwal, Brunskill, NeurIPS 2020): $S_9$ rewards are stochastic with mean 0.5 (it is worse than $S_{10}$ with deterministic 0.8 in the lecture's description), but finite data may show a 1 and make the wrong state look better. Earlier conservative methods (those penalizing distance between $\pi$ and $\pi_b$, and SPIBB) showed non-monotone success rate: they find the optimal policy with little data, get misled at intermediate data size, and recover only with a lot of data.

Idea: define a filter $\zeta(s,a)=\mathbb 1[\hat\mu(s,a)\ge b]$ (data-density threshold $b$ accounts for finite-sample uncertainty) and apply it inside the Bellman backup so the value of any next pair $(s',a')$ with insufficient support is zero. With $r\ge 0$ (shift rewards if not) this gives a pessimistic lower bound. It works for policy evaluation, policy-gradient style or Q-learning style methods. The method is Marginalized Behavior Supported (MBS) policy optimization. Theory: past model-free batch RL with function approximation assumed every distribution realizable under any policy is covered. MBS only guarantees the best policy within the well-supported class (the policy set is never constructed explicitly), with finite-sample bounds under function approximation. Empirically on Hopper (D4RL): DDPG worse than behavior, behavior cloning about equal, BCQ and MBS substantially better.

Comparison table (normalized scores): Hopper-medium MBS-BCQ 75.9, MBS-BEAR 32.3, BCQ 54.5, BEAR 52.1, MOPO 26.5, CQL 58.0; HalfCheetah-medium 38.4, 39.7, 40.7, 41.7, 40.2, 44.4; Walker2d-medium 64.4, 75.4, 53.1, 59.1, 14.0, 79.2. Pessimistic approaches do well, different ones win in different domains, and MBS has the stronger theory. Concurrent work (Yu et al., Kidambi et al.; MOPO in the table) is model-based, penalizing model uncertainty in planning with limited theory; CQL remains popular. Pessimism can be placed in the model or in the Q function.

### Safe Policy Improvement [1:20:00–1:20:30, skipped in class]
Briefly shown: Thomas et al., Science 2019. Take behavioral constraints $g$, confidence $\delta$ and data; for each candidate policy compute a generalization bound on each constraint, mark it safe if all pass with confidence, estimate performance of the safe ones and return the best, or "no solution found". Demonstrated on insulin dosing (FDA-approved simulator, constraint on hypoglycemia), where confidence in a better policy arrives quickly. Next lecture: data-efficient exploration.

## Notable Quotes
- "I've got a better simulator. But the policy I get by optimizing for that better simulator is worse." [00:25:29]
- "What I've said here is that I really want to estimate the expectation of something over this policy p. I don't have any samples from p. What I can do is take samples from my policy q and re-weigh them." [00:41:33]
- "If all your reward is positive, that's essentially just lowering your estimated value." [00:58:09]
- "The key idea is pretty simple, which is just be pessimistic if you haven't seen a state action very much." [01:12:26]
- "It really can be beneficial to think explicitly about uncertainty and use that to penalize and constrain your function to be in the parts of the domain where you have support." [01:17:29]

## Concepts Introduced
- [[Offline Reinforcement Learning]] — learning policies from a fixed dataset of past decisions with no new data collection
- [[Counterfactual Reasoning from Batch Data]] — estimating what would have happened under actions not taken, with censored outcomes
- [[Batch Policy Evaluation]] — estimating a target policy's value from data gathered by another policy
- [[Behavior Policy]] — the policy that generated the dataset
- [[Model Misspecification Bias in Offline Evaluation]] — better-fitting dynamics models can still yield worse optimized policies
- [[Fitted Q Evaluation]] — regress $Q^\pi$ onto $r+\gamma Q(s',\pi(s'))$ with no max
- [[Concentrability Coefficient]] — measure of data vs target state-action distribution mismatch in error bounds
- [[Importance Sampling]] — reweighting samples from one distribution to estimate expectations under another
- [[No Hidden Confounding]] — requirement that all features driving logged actions be observed
- [[Overlap Assumption]] — coverage requirement that the behavior policy supports the target policy
- [[Per-Decision Importance Sampling]] — variance-reduced IS that weights each reward by ratios up to its time step
- [[Importance Sampling Variance Over Long Horizons]] — product of weights makes variance grow exponentially in horizon
- [[Doubly Robust Estimation]] — combining a model and IS to reduce variance
- [[Deadly Triad]] — bootstrapping, function approximation and off-policy data can diverge
- [[Pessimism in Offline RL]] — penalize or zero out value where data support is thin
- [[Marginalized Behavior Supported Policy Optimization]] — MBS, Bellman backups masked by a data-density filter
- [[Conservative Q-Learning]] — popular pessimistic Q-function method
- [[Safe Batch Policy Improvement]] — return a policy only if high-confidence bounds satisfy constraints

## Connections to Other Lectures
- **CS234 08 and 09 (imitation learning, RLHF, DPO):** this lecture generalizes "learn from the past" from demonstrations and preferences to arbitrary logged decisions, and answers the question of when one can exceed the data.
- **CS234 03 (policy evaluation):** IS is the off-policy counterpart of Monte Carlo evaluation; fitted Q evaluation extends TD/DQN ideas to a fixed batch.
- **CS234 04 (Q-learning and function approximation):** the deadly triad and the DQN comparison.
- **CS234 05-07 (policy search):** per-decision IS mirrors the reward-to-go causality argument; PPO/KL constraints are the online analogue of staying close to the data.
- **CS234 11-13 (exploration):** next lecture shifts from reusing data to gathering it efficiently; the chain MDP returns there.
- **CS234 16:** coins "Pessimism in Offline RL" in its review.
- **cs224r 07 (offline RL):** heavy overlap: CQL, IQL and distribution shift in Q-learning.
- **cs4756 (Cornell Robot Learning):** batch/offline policy learning for robotics.

## Open Questions
- How much data support is "enough" when the behavior probability is tiny but nonzero (one in a million)?
- How can hidden confounding be diagnosed or bounded in observational healthcare and education data?
- Can variance be controlled for long horizons without a Markov assumption?
- When does model-based pessimism beat model-free pessimism in practice and in theory?
- How should the density threshold be set, and how does it interact with function approximation?
