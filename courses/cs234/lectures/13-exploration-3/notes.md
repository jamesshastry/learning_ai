---
type: Lecture Notes
title: "Exploration 3"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "13"
video: https://youtube.com/watch?v=pc7oayCSZmQ
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture13post.pdf
tags: [reinforcement-learning, exploration, mbie-eb, psrl, pac, simulation-lemma, thompson-sampling, contextual-bandits, deep-rl-exploration, meta-rl]
timestamp: 2024-05-15T00:00:00Z
---

# Exploration 3

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=pc7oayCSZmQ)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture13post.pdf)

## TL;DR
The final "fast RL" lecture lifts the two bandit exploration ideas, optimism under uncertainty and posterior (Thompson) sampling, from bandits to tabular MDPs. The optimism side is MBIE-EB, a model-based algorithm that adds a count-based bonus inside every Bellman backup and is provably PAC, with the simulation lemma as the key proof tool. The Bayesian side is PSRL, which samples a whole MDP from a posterior, solves it, and commits to its policy for an episode. The lecture then covers generalization: linear contextual bandits, count and pseudo-count bonuses for deep RL (Montezuma's Revenge), Thompson-style deep methods, and meta-exploration (DREAM, Decision-Pretrained Transformers).

## Key Takeaways
- **Optimism in MDPs means a bonus inside the Bellman backup.** MBIE-EB plugs empirical $\hat R$ and $\hat T$ into the Bellman equation and adds $\beta/\sqrt{n(s,a)}$. Repeated backups propagate the optimism backwards, so the policy is drawn toward poorly visited state-action pairs.
- **PAC bounds are guarantees, not predictions.** MBIE-EB makes at most polynomially many $\epsilon$-mistakes. With $|S|=|A|=10$, $\epsilon=0.1$, $\gamma=0.9$ the bound is on the order of $10^{12}$ steps, far looser than real performance on a 10-state gridworld.
- **The simulation lemma links model error to value error.** If rewards differ by at most $\alpha$ and dynamics by at most $\beta$, then for a fixed policy $\|Q_1^\pi-Q_2^\pi\|_\infty \le \frac{1}{1-\gamma}(\alpha+\gamma V_{\max}\beta)$. Better models therefore imply better value estimates.
- **PSRL replaces optimism with sampling.** It samples a reward and dynamics model for every $(s,a)$, solves the sampled MDP for $Q^*$, and acts greedily for the whole episode. Committing avoids thrashing between sampled MDPs mid-episode. The cost is a planning step per episode.
- **Generalization breaks the count-based bonus.** Counts are useless when each state is seen about once, so the bonus must come from pseudo-counts or density models, or from uncertainty over parameters, as in linear contextual bandits.
- **Structure sharing lowers regret.** Plain UCB regret grows with the number of arms $k$, while linear UCB depends on the feature dimension $d$.
- **Exploration can be learned across tasks.** DREAM and Decision-Pretrained Transformers treat exploration as meta-learning. Training a transformer to predict the optimal action mimics Thompson sampling, with a much richer implicit prior.

## Detailed Notes

### Refresher and a motivating application [00:00–09:45]
The opening poll asked about Beta priors for two arms, $\mathrm{Beta}(1,2)$ and $\mathrm{Beta}(1,1)$, and about Thompson sampling. Key points: a $\mathrm{Beta}(1,1)$ prior is uniform on $[0,1]$, so any true parameter is possible, and Thompson sampling is not guaranteed to be optimistic about every arm. It can sample parameters that merely fit the prior.

The instructor then motivates exploration with a grading problem. The Breakout programming assignment is used in many intro CS courses, and students implement the game environment themselves. Grading means playing each submission against a rubric (is the paddle drawn right, does the bounce follow the intended dynamics), at roughly 8 minutes per submission. This does not scale and cannot be done with ordinary unit tests, because errors appear only after specific action sequences. The proposal is an RL agent that explores quickly to uncover bugs. This is meta-RL plus exploration: learn a policy that, in a new buggy or correct environment, finds the discriminating behaviors fast. It comes from a series of papers (including a NeurIPS paper on explicit fast exploration) and was later shown to cut grading time and raise accuracy when combined with humans. This returns at the end as DREAM.

Today's roadmap: tabular MDPs first, then function approximation. The frameworks (regret, Bayesian regret, PAC) and approaches (optimism, Thompson sampling) are the same as for bandits.

### MBIE-EB: optimism for tabular MDPs [09:45–20:25]
Model-Based Interval Estimation with Exploration Bonus (Strehl and Littman, 2008) is an upper-confidence-bound algorithm for MDPs. It maintains counts $n_{sa}(s,a)$ and $n_{sas}(s,a,s')$, the empirical reward $\hat R(s,a)$ (running average) and empirical dynamics $\hat T(s'|s,a)=n_{sas}/n_{sa}$. These are the same quantities used for certainty-equivalence planning in lectures 2-3. $\tilde Q$ is initialized to $1/(1-\gamma)$. At each step the agent acts greedily, $a_t=\arg\max_a \tilde Q(s_t,a)$, observes $(r_t,s_{t+1})$, updates counts and model, and then runs Bellman backups to convergence:

$$\tilde Q(s,a)=\hat R(s,a)+\gamma\sum_{s'}\hat T(s'|s,a)\max_{a'}\tilde Q(s',a')+\frac{\beta}{\sqrt{n_{sa}(s,a)}},\qquad \beta=\frac{1}{1-\gamma}\sqrt{0.5\ln\frac{2|S||A|m}{\delta}}$$

- The bonus is large when $n_{sa}$ is small. Since it sits inside a Bellman backup, it behaves like pretending the discounted return from a rarely tried $(s,a)$ is very high, and the optimism propagates to predecessor states. This drives the agent through the MDP to cover uncertain regions, as long as they might hold reward.
- The $1/(1-\gamma)$ factor plays the role of the horizon $H$ when rewards lie in $[0,1]$.
- The instructor notes this is one of several model-based interval estimation variants; it was chosen because it only needs a simple bonus term.

### PAC guarantee and a reality check [17:25–24:25]
An algorithm is PAC (probably approximately correct) for an MDP if, with probability at least $1-\delta$, on all but $N$ time steps its action is $\epsilon$-close to optimal in value, $Q(s_t,a_t)\ge V^*(s_t)-\epsilon$, where $N$ is polynomial in $|S|,|A|,\frac1{1-\gamma},\frac1\epsilon,\frac1\delta$. Not every algorithm has this property: acting randomly makes mistakes forever, and the quiz stressed that the bound must be polynomial, not exponential. MBIE-EB is PAC.

The instructor's advice is to plug numbers into bounds. With $S=A=10$, $\epsilon=0.1$, $\gamma=0.9$ the count is about $10^3\cdot10^9=10^{12}$ steps. That is a worst-case upper bound, not a prediction: in practice optimism-based methods often work far better.

### Simulation lemma [20:30–34:10]
One core piece of the PAC proof (also covered in the course problem sessions) is the simulation lemma. Take a fixed policy $\pi$ and two MDPs with $\|R_1-R_2\|_\infty\le\alpha$ and $|T_1(s'|s,a)-T_2(s'|s,a)|\le\beta$ for every $s'$. In applications MDP 1 is the empirical model and MDP 2 the true one, with Hoeffding giving $\alpha$ and $\beta$.

Derivation sketch: write both $Q^\pi$ values with the Bellman definition and apply the triangle inequality to split reward and dynamics terms:

$$|Q_1^\pi-Q_2^\pi|\le |R_1-R_2|+\gamma\Big|\sum_{s'}T_1V_1^\pi-\sum_{s'}T_2V_2^\pi\Big|$$

Add and subtract $\sum_{s'}T_1(s'|s,a)V_2^\pi(s')$ so that one term differs only in the value function and the other only in dynamics. With $\Delta=\max_{s}|V_1^\pi-V_2^\pi|$ (the same bound holds for $Q$ because it must hold for every state-action pair), and using $V_{\max}=R_{\max}/(1-\gamma)$ on the dynamics-difference term:

$$\Delta\le\alpha+\gamma\Delta+\gamma V_{\max}\beta\;\Longrightarrow\;\Delta\le\frac{\alpha+\gamma V_{\max}\beta}{1-\gamma}.$$

Takeaway: if the learned reward and dynamics models are accurate, the value function is accurate. In PAC proofs this says you cannot keep sampling a state-action pair forever without its value estimate improving.

Student questions: the bound has no explicit $|S|$ factor because $\beta$ is assumed per-$s'$; the number of states enters when computing how much data is needed so that every state-action confidence interval holds (union bound). The bound says nothing about sample counts; that is another part of the proof.

### Bayesian model-based RL and PSRL [34:10–45:45]
Bayesian bandits maintain a prior over arm parameters, update a posterior after every observation (closed form for conjugate pairs, e.g. Beta-Bernoulli), and Thompson sample. For MDPs, maintain a posterior over the model, $p[P,R\mid h_t]$, and use Thompson sampling, which implements probability matching: $\pi(s,a\mid h_t)=P[Q(s,a)\ge Q(s,a'),\forall a'\mid h_t]$.

The difference from bandits is that a sampled parameter does not directly say how to act. You must sample a full MDP and solve it (e.g. value iteration) to get $Q^*_M$. Posterior Sampling for RL (PSRL; Osband, Russo, Van Roy, NeurIPS 2013):

1. For each episode, sample $T(\cdot|s,a)$ and $R(s,a)$ for every $(s,a)$ from the current posterior.
2. Compute $Q^*_M$ for the sampled MDP.
3. For $t=1..H$, act with $a_t=\arg\max_a Q^*_M(s_t,a)$ and record transitions and rewards.
4. At the end of the episode, update the posterior with Bayes' rule.

Modeling: rewards can use the Beta-Bernoulli update from last time (or Gaussians). For dynamics, use a multinomial over next states for each $(s,a)$ with a **Dirichlet** conjugate prior. Example: after seeing $(s_1,a_1)$ lead to $s_3$ seven times and $s_7$ three times, you add those counts to the Dirichlet parameters, the multinomial analogue of the Beta update. The instructor does not expect students to implement this.

A student asked what "sample an MDP, then sample dynamics and rewards" means: it is one thing. An MDP is fully specified, for known states, actions and $\gamma$, by a dynamics and reward model for every $(s,a)$.

The in-class quiz had these answers: strategic exploration matters because the data distribution depends on the policy; optimism over both dynamics and reward models is valid; PAC needs a polynomial, not exponential, bound; and PSRL's planning each posterior update is one design choice with alternatives, and is more expensive than a Q-learning step.

### Why commit for an episode, and seed sampling [45:45–54:00]
Why update only every $H$ steps? If the agent resamples an MDP within an episode it can thrash. In a chain MDP with a good state at either end, a sample favouring the left end sends the agent left; a little zero reward there flips the posterior sample to the right end; the agent turns around, and so on. Committing to one sampled MDP for the episode gives temporally consistent exploration, which is also why PSRL does it.

Seed sampling and concurrent PSRL (Dimakopoulou and Van Roy, ICML 2018) handle many agents acting in the same MDP at once (the video shows many mice looking for cheese). The agents should commit to different sampled MDPs so they cover different regions, then pool data into one posterior. Without coordination, concurrent versions of PSRL or UCRL explore redundantly. A student asked how this differs from PSRL: PSRL assumes a single agent, whereas seed sampling picks which MDP each of $M$ agents believes in so that exploration is distributed. The instructor notes a theory-practice gap: a 2015 paper shows that without coordination one still gets near-linear speedup, yet coordination helps empirically.

### Generalization and contextual bandits [54:00–1:01:05]
Both principles are hard to scale: optimism needs an uncertainty estimate (hard for deep networks) and Thompson sampling needs a posterior over complex models. The warm-up is the **contextual bandit**: states (contexts) exist but actions do not affect the next state, so the reward is $R_{a,s}(r)=P[r\mid a,s]$. With large spaces we model it parametrically, commonly linear: $r=\theta^\top\phi(s,a)+\epsilon$ with $\epsilon\sim\mathcal N(0,\sigma^2)$. The disjoint variant gives each arm its own $\theta_a$ (it can be represented by a joint $\phi(s,a)$ with block structure).

- Benefit of generalization: in a figure from Lattimore and Szepesvari, UCB regret grows with the number of arms $k$ (no sharing across arms), while linear UCB with $\theta\in\mathbb R^d$ does not blow up as arms are added. Sharing features (e.g. two ad campaigns about the same topic) is what makes this work.
- Features can come from a deep network or an LLM with a linear last layer; interpretable features give an interpretable reward model.
- A linear reward model does not make the policy linear: taking a max over linear arm values gives a piecewise-linear value function.
- Uncertainty is now over the vector $\theta$, through confidence sets (via results such as the elliptical potential lemma) that can be computed tractably and give an upper confidence bound on reward. This is LinUCB, used for news recommendation (Li et al., WWW 2010; Lattimore and Szepesvari ch. 19). Students doing the default project implement UCB and Thompson sampling for a linear contextual bandit.

### Deep RL: bonuses and approximate posteriors [1:01:05–1:05:50]
MBIE-EB's bonus rests on counts, which are meaningless when almost every Atari frame is seen once. The idea is to keep the form of the update and replace the count with another uncertainty measure. For Q-learning with function approximation:

$$\Delta w=\alpha\big(r+r_{\text{bonus}}(s,a)+\gamma\max_{a'}\hat Q(s',a';w)-\hat Q(s,a;w)\big)\nabla_w\hat Q(s,a;w)$$

- Bellemare et al. (2016) and later work (Ostrovski 2017, Tang 2017) estimate visit density, or pseudo-counts, to build the bonus. Wrinkle: bonuses are computed at visit time, so replayed experience in the buffer may carry outdated bonuses.
- Montezuma's Revenge: standard DQN with $\epsilon$-greedy for 50M frames never gets past the second room, while count-based bonuses do far better.
- Thompson sampling at scale: Thompson sampling over representation and parameters (Mandel, Liu, Brunskill, Popovic 2016); Bootstrapped DQN (Osband 2016) trains $C$ DQN heads on bootstrapped samples as a coarse posterior approximation, with some gain but weaker than reward bonuses; Bayesian DQN (Azizzadenesheli and Anandkumar) uses Bayesian linear regression on the last layer and is optimistic with respect to that posterior, which is simple and often beats bootstrapped DQN but not always the bonus methods.

### Meta-exploration and wrap-up [1:05:50–1:10:10]
Agents often face many related tasks, so they could learn how to explore. DREAM (Liu et al., NeurIPS 2022) learns exploration across a task distribution and was used for the Breakout grading problem. The **Decision-Pretrained Transformer** (Lee, Xie, Pacchiano, Chandak, Finn, Nachum, Brunskill, NeurIPS 2023) is trained across many bandit or RL tasks to predict the optimal action $a^*$ given an in-context history. This resembles behavior cloning but with the optimal action as the label, and it provably maps to Thompson sampling, inheriting its guarantees in settings where those hold. Empirically, on tasks with hidden linear structure, the transformer learns to exploit that structure without being told, approaching a bandit that was given the features and beating a Thompson sampler that assumes no structure (cumulative regret plot).

Wrap-up checklist: explain exploration versus exploitation (the instructor dislikes these terms, preferring "learning about the domain" versus "using that knowledge"), compare empirical, convergence, regret and PAC criteria, know which criteria each algorithm satisfies (greedy does not have sublinear regret), and understand the UCB regret proof sketch. Next lecture: Monte Carlo Tree Search and AlphaGo.

## Notable Quotes
- "If you can bound your error in the dynamics model or the error in your reward function, that also means that your Q functions can't be too different." [31:09]
- "I always encourage my research students to plug in for bounds, because theoretical bounds are beautiful, but it's nice to know whether or not they are at all related to practice." [18:59]
- "It's sampling a new Markov decision process each time, and so your agent can end up kind of toggling back and forth between its ideas over which MDP it's in." [48:19]
- "Even if you have a linear reward model, it doesn't mean your policy has to be linear." [59:49]
- "Training to predict the optimal action ... we can exactly map that back to doing the equivalent of Thompson sampling." [1:06:59]

## Concepts Introduced
- [[Model-Based Interval Estimation with Exploration Bonus]] — MBIE-EB: Bellman backups on empirical models plus a $\beta/\sqrt{n}$ bonus, a PAC optimistic algorithm
- [[Exploration Bonus]] — extra reward term reflecting uncertainty about an $(s,a)$, large when it is rarely visited
- [[Simulation Lemma]] — bounds value-function error by reward and dynamics model error
- [[Probably Approximately Correct RL]] — polynomially many $\epsilon$-suboptimal steps with high probability (reused)
- [[Optimism Under Uncertainty]] — act as if uncertain states are as good as plausible (reused)
- [[Posterior Sampling for Reinforcement Learning]] — PSRL: sample an MDP, solve it, commit for an episode
- [[Posterior Sampling]] — Thompson sampling / probability matching (reused)
- [[Dirichlet-Multinomial Model]] — conjugate Bayesian model for discrete next-state distributions
- [[Seed Sampling]] — coordinating sampled MDPs across concurrent agents
- [[Contextual Bandit]] — bandit with states where actions do not affect the next state (reused)
- [[Linear UCB]] — optimism with a confidence set over a linear reward parameter
- [[Count-Based Exploration]] — pseudo-count or density bonuses for large state spaces
- [[Montezuma's Revenge]] — Atari game showing the gap between $\epsilon$-greedy DQN and strategic exploration
- [[Bootstrapped DQN]] — ensemble of Q-heads on bootstrapped data as an approximate posterior
- [[Meta-Reinforcement Learning]] — learning to explore and adapt across tasks (reused)
- [[Decision-Pretrained Transformer]] — transformer trained to predict optimal actions, approximating Thompson sampling in context

## Connections to Other Lectures
- **CS234 lectures 11-12:** bandit regret, UCB, PAC, Bayesian bandits, and Thompson sampling; this lecture is the MDP version of each.
- **CS234 lectures 2-3:** certainty-equivalence models and Bellman backups are the substrate of MBIE-EB, and Hoeffding bounds supply $\alpha,\beta$.
- **CS234 lecture 4:** the bonus-augmented TD target modifies Q-learning with function approximation.
- **CS234 lecture 14:** next up, Monte Carlo Tree Search for AlphaGo.
- **cs224r 14 (exploration):** overlapping coverage of count-based bonuses, posterior sampling, and meta-exploration.
- **cs224r 11 (model-based RL):** the sampled-MDP planning of PSRL is model-based planning.

## Open Questions
- PAC bounds are enormous (about $10^{12}$ for 10 states); can bounds be made tight enough to predict practice?
- When is coordinated exploration worth the extra machinery, given theory says uncoordinated concurrent agents already get near-linear speedup?
- How should bonuses be handled in replay buffers when they change over time?
- Can a pretrained transformer's implicit prior be characterized, and when does it help versus hurt?
