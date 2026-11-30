---
type: Lecture Notes
title: "Exploration 2"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "12"
video: https://youtube.com/watch?v=gFJNsfg_35E
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture12post.pdf
tags: [reinforcement-learning, exploration, bandits, thompson-sampling, bayesian-bandits, pac, regret, optimism, gittins-index]
timestamp: 2024-05-13T00:00:00Z
---

# Exploration 2

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=gFJNsfg_35E)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture12post.pdf)

## TL;DR
The second "fast learning" lecture (slide deck: "Fast Reinforcement Learning") finishes the bandit toolkit. It opens with a poll on UCB and a real-world bandit (deciding whom to test for COVID at the Greek border). It then covers optimistic initialization as a simpler form of optimism, and a new performance criterion, Probably Approximately Correct (PAC), which counts only the non-$\epsilon$-optimal decisions. The main part is **Bayesian bandits**: put a prior over each arm's reward parameters, update it with Bayes' rule (analytic for Beta-Bernoulli via conjugacy), and act by **Thompson sampling**: sample a parameter per arm from the posterior and play the argmax. Thompson sampling implements probability matching, handles delayed or batched feedback naturally, and is analyzed with Bayesian regret. The lecture ends with its limits (a bad prior hurts, and it is not optimal) and the **Gittins index**, which is optimal for discounted Bayesian bandits.

## Key Takeaways
- **Bandits are single-state MDPs.** A $k$-armed bandit has actions that do not change the next state, and the only uncertainty is over the reward distributions $R_a$. Maximizing cumulative reward is equivalent to minimizing total regret $L_t=\mathbb{E}[\sum_\tau V^*-Q(a_\tau)]$.
- **Optimism only needs to be right, and a fixed bonus is not enough.** Adding a constant $b$ to the empirical mean is optimistic about the empirical mean but not necessarily about the true mean, so it can lock onto a suboptimal arm and incur linear regret. Principled bonuses come from Hoeffding-style confidence intervals.
- **PAC and regret measure different things.** PAC counts the steps where the chosen arm is worse than $\epsilon$-optimal and asks that count be polynomial with probability at least $1-\delta$. Regret penalizes every suboptimal pull, so an arm within $\epsilon$ of optimal costs regret but is not a PAC "mistake".
- **Bayesian bandits trade assumptions for performance.** With a prior $p(R)$ and a posterior $p(R\mid h_t)$, the algorithm can use known structure (Bernoulli, Gaussian) and does better when the prior is accurate. Conjugate priors make the update closed-form: a Beta prior on a Bernoulli arm just counts successes and failures.
- **Thompson sampling = sample from the posterior, then act greedily.** Sampling $\theta_a\sim p(\theta_a\mid h_t)$ for each arm and playing $\arg\max_a\theta_a$ selects arm $a$ with exactly the probability that $a$ is optimal under the posterior (probability matching). Uncertain arms get explored because they sometimes sample high.
- **Thompson sampling shines with delayed or batched feedback.** A deterministic UCB policy repeats the same arm until feedback arrives, while TS keeps sampling different parameters from the unchanged posterior. Its main weakness is a misleading prior, for example Beta(100,1) on an arm with $\theta=0.1$.
- **Optimal Bayesian bandit policies exist but are hard.** In general the optimal policy is POMDP planning over beliefs, which depends on the whole history. The Gittins index gives an optimal index policy for discounted reward, but Thompson sampling does not equal it.

## Detailed Notes

### Refresh Your Understanding: UCB and bonus terms [00:00–14:50]
The poll covers multi-armed bandits. Solutions: (1) minimizing regret also maximizes reward, true. (2) UCB picks $\arg\max_a \hat Q_t(a)+\sqrt{\tfrac{1}{N_t(a)}\log f(\delta)}$ is **false as written** because the $\log t$ dependence is missing; the Instructor stresses the confidence bound must hold over all time steps, so $t$ (or $t^2$) appears inside the log. (3) UCB samples every arm infinitely often, true, since the $t$-dependent log term keeps growing for arms that are not pulled. (4) A bonus that shrinks as $N_t(a)^{-1/4}$ instead of $N_t(a)^{-1/2}$ still learns the best arm: for $N=100$ the widths are $0.32$ vs $0.1$, so intervals are wider and it explores more, giving weaker regret bounds. (5) A fixed bonus $b=5$ is optimistic w.r.t. empirical rewards but may suffer linear regret. (6) A $k$-armed bandit is a single-state MDP with $k$ actions, true.

Side points: Hoeffding rates are often conservative in practice, so practitioners pick faster-shrinking bonuses (the Instructor likens this to PPO replacing the theoretical step size with clipping), while non-stationarity argues for more exploration. A coin with $\theta=0.5$ that yields one tail gives $\hat Q=0$; adding $0.01$ is still far below $0.5$, so "just add something" does not guarantee optimism about the true mean.

### Case study: whom to test for COVID [14:51–23:50]
Bandits are the single-state special case of MDPs, with arms as actions. The motivating paper (Bastani et al., Nature; the EVA system deployed in Greece) decides which arriving travelers to test given a pre-arrival form. Tests take 24-48 hours, results go to a central database, and the algorithm updates. The paper calls it a **non-stationary, contextual, batched bandit problem with delayed feedback and constraints**:
- *Small action space*: test or do not test ($K=2$).
- *Contextual*: a feature vector (country of origin, etc.) plays the role of state.
- *Non-stationary*: the pandemic evolves and external data is lagged and population-level.
- *Batched with delay*: e.g. 200 people arrive on a plane and all decisions are made before any result returns. The Instructor connects this to adaptive data collection for preference optimization (cf. DPO, lecture 09).
- *Constraints*: testing capacity (about 100 tests/day), political quotas, fairness. These change the policy class from per-individual decisions to population-level constraints, which is computationally harder.
The system was built in about a month, and offline (batch) counterfactual estimation was used to measure impact since a randomized trial was not feasible.

### Optimistic initialization and its limits [23:51–28:50]
Notation: regret $l_t=\mathbb{E}[V^*-Q(a_t)]$, total regret $L_t=\sum$ of these, $Q(a)$ the expected reward of arm $a$. A student's suggestion from last lecture is a simpler optimism: instead of tracking confidence bounds, initialize $\hat Q(a)$ high with $N(a)>0$ and use incremental Monte Carlo averaging
$$\hat Q_t(a_t)=\hat Q_{t-1}+\frac{1}{N_t(a_t)}\big(r_t-\hat Q_{t-1}\big).$$
This encourages systematic early exploration and converges asymptotically, but:
- You do not know how high to set it (rewards in $[0,1]$ might need initialization far above, like 70).
- If too low you can lock onto a suboptimal arm (linear regret); if too high you make bad decisions for a long time.
- With function approximation (a neural $Q$ as in DQN) it is unclear how to initialize parameters so that all reachable states are optimistic, and this is a recurring obstacle for optimism methods.
A carefully chosen initial value can still yield good guarantees under a different performance measure, PAC.

### PAC: Probably Approximately Correct [28:51–37:05]
Regret can come from many small mistakes or a few large ones. A PAC algorithm relaxes "optimal" to $\epsilon$-optimal: on each step it picks $a_t$ with
$$Q(a_t)\ge Q(a^*)-\epsilon$$
with probability at least $1-\delta$, **on all but a polynomial number of time steps** (polynomial in the number of actions, $\epsilon$, $\delta$, etc.). Smaller $\epsilon$ or $\delta$, or more actions, requires more samples (typically a $1/\epsilon^2$ dependence). The notion comes from the ML-theory community. Most PAC RL algorithms rely on optimism or Thompson sampling, and some theory papers simply initialize all values to a problem-specific high value, though the Instructor knows of no practical algorithm that does.

Worked toy example (surgery 0.95, taping 0.9, nothing 0.1, $\epsilon=0.05$): pulling $a_2$ costs regret $0.05$ but is **not** a PAC mistake because $0.9\ge0.95-0.05$; only pulling $a_3$ counts (regret $0.85$). A student asks about shrinking $\epsilon$ over time: normally $\epsilon$ is fixed in advance, and since bounds scale with $1/\epsilon^2$, $\epsilon\to0$ implies unbounded exploration; there is work on simultaneous guarantees across many $\epsilon$. Summary of baselines: greedy and constant $\epsilon$-greedy have linear regret, decaying $\epsilon$-greedy can be sublinear but needs the unknown gaps for its schedule, optimistic initialization is sublinear only if the initialization is optimistic enough, and $\epsilon$-greedy is not PAC.

### Bayesian bandits and conjugate updates [37:06–47:30]
So far only bounded, i.i.d. rewards were assumed (all Hoeffding needed). **Bayesian bandits** exploit prior knowledge $p[R]$ and maintain a posterior $p[R\mid h_t]$, $h_t=(a_1,r_1,\dots,a_{t-1},r_{t-1})$. Bayes' rule for arm $i$ with parameter $\phi_i$:
$$p(\phi_i\mid r_{i1})=\frac{p(r_{i1}\mid\phi_i)\,p(\phi_i)}{p(r_{i1})}=\frac{p(r_{i1}\mid\phi_i)\,p(\phi_i)}{\int p(r_{i1}\mid\phi)\,p(\phi)\,d\phi}.$$
It is a "distribution over distributions" and in general hard to compute exactly. When the prior and posterior have the same parametric form, the prior is **conjugate** to the likelihood (exponential families have conjugate priors), and the update is analytic. For Bernoulli rewards (click-through, treatment success) the conjugate prior is
$$p(\theta\mid\alpha,\beta)=\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}\theta^{\alpha-1}(1-\theta)^{\beta-1},$$
and after observing $r\in\{0,1\}$ the posterior is $\text{Beta}(\alpha+r,\;\beta+1-r)$. Hence $\alpha,\beta$ act as **pseudo-counts** of successes and failures: Beta(1,1) is uniform (uninformative); "100 successes and 2 failures" encodes strong confidence. Priors can come from clinicians and other domain experts.

### Probability matching and Thompson sampling [47:31–59:50]
Decisions can use Bayesian UCBs or **probability matching**: pick $a$ with probability that it is optimal given history,
$$\pi(a\mid h_t)=\mathbb{P}[Q(a)>Q(a'),\ \forall a'\neq a\mid h_t].$$
Hard to compute directly, but **Thompson sampling** (due to Thompson, 1919, rediscovered about 2010-2011) implements it:
1. Initialize a prior $p(R_a)$ for each arm.
2. For each iteration: sample a reward distribution $R_a$ from each posterior; compute $Q(a)=\mathbb{E}[R_a]$; play $a_t=\arg\max_a Q(a)$; observe $r$; update that arm's posterior with Bayes' rule.
It implements probability matching because $\pi(a\mid h_t)=\mathbb{E}_{R\mid h_t}[\mathbf{1}(a=\arg\max_a Q(a))]$.

Broken-toes example, all priors Beta(1,1): sample $(0.3,0.5,0.6)$, so play "nothing" ($a_3$), observe 0, posterior becomes Beta(1,2) (mass shifts toward low $\theta$). Throw away the old samples and resample: $(0.7,0.5,0.3)$, play surgery, observe 1, posterior Beta(2,1); resample $(0.71,0.65,0.1)$, play surgery again, success gives Beta(3,1), then Beta(4,1). The pull sequence under TS is $a_3,a_1,a_1,a_1,a_1$ versus optimistic UCB $a_1,a_2,a_3,a_1,a_2$. Notes: arms 1 and 2 need no initial pull because the prior already supports a decision, arm 2 has not been pulled yet but could be if it samples high, and a student confirms TS extends to many-parameter and feature-based models (function approximation).

### Why it works: Bayesian regret [59:51–1:05:20]
TS is "optimistic in the face of uncertainty" in a soft sense: an arm with a diffuse posterior is more likely to sample above a well-estimated arm. **Frequentist regret** fixes unknown parameters $\theta$: $\text{Regret}(\mathcal{A},T;\theta)=\mathbb{E}_\tau[\sum_{t=1}^T Q(a^*)-Q(a_t)\mid\theta]$. **Bayesian regret** adds an outer expectation over the prior:
$$\text{BayesRegret}(\mathcal{A},T)=\mathbb{E}_{\theta\sim p_\theta,\tau}\Big[\sum_{t=1}^T Q(a^*)-Q(a_t)\Big].$$
The proof technique mirrors UCB: frequentist regret is bounded by $\mathbb{E}[\sum_t U_t(a_t)-Q(a_t)]$ on the event that $U_t$ is a valid upper bound, and a similar decomposition works in the Bayesian case (the Instructor points to Lattimore and Szepesvari's book rather than proving it). Caveats: standard TS bounds (as last checked) do not match the best frequentist bounds for UCB-type algorithms, even though TS is often strong empirically, and Bayesian and frequentist regret bounds cannot be compared directly because one is relative to a prior.

### Thompson sampling in practice and the delayed-feedback check [1:05:21–1:13:40]
Chapelle and Li (2010) studied news-article recommendation as a **contextual bandit**: contexts are i.i.d. each step, arms are articles, reward is a click (logistic regression models the binary output). They compared TS, optimistic TS, UCB, epsilon-greedy and exploit across increasing feedback delay. TS barely degrades with delay while UCB drops substantially; hyperparameters matter for all methods.

Poll (a news site where new users arrive before earlier clicks are seen): (1) TS beats optimism because optimism is deterministic and repeats the same action until feedback arrives, true; (2) optimism has stronger regret bounds in this setting, false, since the bounds assume updating after every pull and do not cover batches; (3) TS can be much worse than optimism with a misleading prior, true, e.g. Beta(100,1) for an arm with $\theta=0.1$ keeps weight on high $\theta$ for a long time. Unless the posterior has collapsed, TS gets natural exploration without new data.

### Optimality, index policies, and the Gittins index [1:13:41–1:17:50]
TS is not optimal in general. Given a prior and a known horizon one could compute the optimal decision policy by treating the problem as a POMDP whose hidden state is the arm parameters and whose belief state is the posterior. This is intractable because a policy over histories grows exponentially. An **index policy** computes a real-valued index per arm from that arm's statistics (and the horizon) only and plays the largest. Greedy and UCB are index policies. The **Gittins index** gives the optimal policy for maximizing expected discounted reward in a Bayesian multi-armed bandit, though TS generally does not equal it. Next lecture moves from bandits to exploration in MDPs and with function approximation. Review goals: define regret and PAC, sketch why UCB has sublinear regret, show why greedy, epsilon-greedy and pessimism can have linear regret, and implement TS for Bernoulli rewards (e.g. "what is the Beta parameter after another count?") and UCB.

## Notable Quotes
- "If you minimize regret, you also maximize reward." [05:11]
- "Even though this holds for our theory, it's often somewhat conservative in practice." [09:53] (on theoretical bonus and step-size constants)
- "It's really elegant that that is, in fact, the same thing as doing probability matching." [01:02:11] (Thompson sampling implements probability matching)
- "Even if you don't get new data, you naturally sort of will try out different things." [01:12:43]
- "If your prior is reasonable and you've got this sort of delay or batch setting, it can be very helpful. If your prior is really bad, it could take a long time to sort of get past that." [01:13:22]

## Concepts Introduced
- [[Multi-Armed Bandit]] — a single-state MDP with $k$ actions and unknown reward distributions per arm
- [[Cumulative Regret]] — total opportunity loss $\sum_\tau V^*-Q(a_\tau)$; minimizing it equals maximizing reward
- [[Upper Confidence Bound]] — optimistic action selection using Hoeffding-style bonuses, with $t$ inside the log
- [[Optimism Under Uncertainty]] — act as if uncertain actions are as good as plausible; a fixed bonus does not guarantee it
- [[Optimistic Initialization]] — start $\hat Q$ high with incremental averaging; hard to calibrate and hard with function approximation
- [[Probably Approximately Correct RL]] — $\epsilon$-optimal actions with probability $1-\delta$ on all but polynomially many steps
- [[Bayesian Bandit]] — bandits with a prior and posterior over reward parameters, using history $h_t$
- [[Conjugate Prior]] — a prior whose posterior stays in the same family, giving closed-form updates
- [[Beta-Bernoulli Model]] — Beta($\alpha,\beta$) prior with Bernoulli rewards; updates add to success/failure pseudo-counts
- [[Posterior Sampling]] — Thompson sampling: sample parameters from the posterior and play the argmax arm
- [[Bayesian Regret]] — regret averaged over a prior on parameters, as opposed to frequentist regret at fixed parameters
- [[Contextual Bandit]] — bandit where i.i.d. context (features) affects each arm's reward, as in news recommendation
- [[Batch Bandit with Delayed Outcomes]] — decisions are made for a whole batch before feedback arrives; TS is robust to this
- [[Index Policy]] — chooses the arm with the largest per-arm index; greedy and UCB are examples
- [[Gittins Index]] — optimal index policy for discounted Bayesian bandits

## Connections to Other Lectures
- **CS234 lecture 11 (Exploration 1)**: introduced bandits, regret, and UCB with Hoeffding bounds, which this lecture polls on and then extends to Bayesian methods.
- **CS234 lecture 13 (Exploration 3)**: moves from bandits to exploration in MDPs and large state/action spaces, where optimism, PAC, and posterior sampling are lifted to sequential settings.
- **CS234 lecture 10 (Offline RL 3)**: the COVID testing study uses batch counterfactual evaluation; also relates to batch/delayed feedback.
- **CS234 lecture 09 (DPO)**: adaptive data collection for preference optimization needs the same batched feedback setting.
- **CS234 lectures 06-07 (Policy Search)**: the PPO clipping analogy for conservative theoretical constants.
- **cs224r lecture 14 (exploration)**: overlaps on bandits, Thompson sampling, and optimism versus exploration bonuses.
- **cs4756**: related uses of exploration versus exploitation in robot learning.

## Open Questions
- How can optimism (initial values, bonuses) or posterior sampling be implemented with deep function approximators where a "prior" or confidence interval is not available in closed form?
- How can one choose or learn a good prior, and detect that it is misleading, before it costs many samples?
- Can Thompson sampling's frequentist regret bounds be tightened to match UCB's?
- How should batch and delayed-feedback bounds be derived for UCB-style algorithms?
- Is there a computationally tractable approximation to the optimal (belief-state) policy when the Gittins index does not apply?
