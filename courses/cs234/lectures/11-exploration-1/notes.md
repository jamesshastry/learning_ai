---
type: Lecture Notes
title: "Exploration 1"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "11"
video: https://youtube.com/watch?v=sqYii3nd78w
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture11post.pdf
tags: [reinforcement-learning, exploration, bandits, regret, epsilon-greedy, ucb, optimism, hoeffding-inequality, sample-efficiency]
timestamp: 2024-05-08T00:00:00Z
---

# Exploration 1

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=sqYii3nd78w)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture11post.pdf)

## TL;DR
The first lecture of the "fast / data-efficient RL" block (slide deck: "Fast Reinforcement Learning") switches from learning from fixed data to **choosing which data to gather**. It introduces the multi-armed bandit as the simplest RL problem, using a toy "treat a broken toe" example with three Bernoulli arms. It then defines **regret** (total opportunity loss, a function of arm counts and gaps) as a formal quality measure. Greedy and fixed-$\epsilon$ epsilon-greedy are shown to have linear regret, while the Lai-Robbins lower bound shows logarithmic regret is the best possible. The lecture ends with **optimism under uncertainty**: Hoeffding's inequality yields the UCB1 algorithm, and a proof sketch shows each suboptimal arm is pulled $O(\log T/\Delta_a^2)$ times, so UCB has logarithmic regret.

## Key Takeaways
- **Sample efficiency matters when data is real.** With simulators (Atari, Go) computation and data are interchangeable. With patients, students or ad customers, real samples are scarce, so exploration has to be strategic.
- **Greedy can lock onto a suboptimal arm forever.** After one sample per arm, an arm whose single draw was a 0 has estimate 0, while an arm with a single 1 can never fall to 0. The greedy rule then never revisits the optimal arm and its regret grows linearly in $T$.
- **Regret = counts times gaps.** $L_t=\sum_a \mathbb{E}[N_t(a)]\,\Delta_a$ with $\Delta_a=V^*-Q(a)$. A good algorithm pulls large-gap arms rarely, but it must do so without knowing the gaps.
- **Constant $\epsilon$ means linear regret.** Every arm is pulled at least $\frac{\epsilon}{|A|}t$ times, so any $\epsilon>0$ has linear regret, as does $\epsilon=0$ (greedy). Decaying $\epsilon$ helps but its good schedule depends on unknown problem properties.
- **Sublinear regret is possible.** The Lai-Robbins lower bound is $\Omega(\log t)$ and depends on gaps and KL divergences, so it is an instance-dependent bound that does not rule out sublinear regret.
- **Optimism is a win-win.** Pulling an arm that might be good either yields high reward or reveals a lower mean and shrinks uncertainty. UCB turns this into $\arg\max_a \hat Q_t(a)+\text{bonus}$.
- **UCB1 gets logarithmic regret from Hoeffding.** The confidence width shrinks as $1/\sqrt{N_t(a)}$, so a suboptimal arm is pulled only until its width drops below its gap, giving $N_t(a)\le 4C\log(1/\delta)/\Delta_a^2$.

## Detailed Notes

### Refresher and motivation: why data efficiency [00:00–09:00]
The Instructor opens with spaced repetition: refresh polls revisit earlier material. The one-line poll: importance sampling does *not* require the Markov assumption (it works for non-Markov systems), and the performance difference lemma lets you bound the value difference between two policies using one policy's advantage and samples from the other, which PPO exploits. The approximation error is bounded by the average, over states visited by one policy, of the KL divergence between policies.

Where the course stands: the last lectures covered learning from human feedback, demonstrations and historical data. Now the agent can gather data itself, so *how* it gathers matters (so far only epsilon-greedy, with no strategic thought). The Instructor separates **computational efficiency** from **sample efficiency**. With a simulator, extra compute can either generate samples or run Bellman backups, so the two blur. In health interventions on phones, consumer marketing, ed-tech or conservation policy, computation is cheap but real-world samples (say 500,000 patients) are far fewer than an Atari or AlphaGo simulator provides.

### Evaluation criteria for RL algorithms [09:00–12:30]
Questions to ask of an algorithm: does it converge at all (the deadly triad shows not always; it may oscillate), does it converge to the optimal policy, and how quickly (how much data)? Reward-versus-time curves can look very different: one algorithm may do great on average but occasionally make terrible mistakes, another may never be best but always fine. For an AI clinician, "80% accurate on everyone" is a different guarantee from "fully manages 80% of patients and fails 20%". The next lectures cover two settings (bandits, then MDPs), several evaluation frameworks (regret, then Bayesian regret and PAC) and several approaches (greedy, $\epsilon$-greedy, optimism, probability matching). Ideas learned for bandits transfer to MDPs.

### Multi-armed bandits and the broken-toe example [12:30–16:40]
A multi-armed bandit is a tuple $(\mathcal{A},\mathcal{R})$: a known set of $m$ arms (actions), an unknown reward distribution $R_a(r)=P[r\mid a]$ for each, and no state. At each step the agent pulls $a_t$ and receives $r_t\sim R_{a_t}$, aiming to maximize $\sum_{\tau\le t} r_\tau$. Bandits date to at least the 1920s and appear in clinical trials, ads and more.

Running example: treat broken toes with (1) surgery, (2) buddy taping, or (3) nothing, with reward 1 if the toe has healed after six weeks (made-up numbers). Each arm is Bernoulli($\theta_i$): $\theta_1=0.95$, $\theta_2=0.9$, $\theta_3=0.1$. Poll answer: pulling an arm means treating a patient (not the outcome); a bandit fits better than an MDP because each patient needs one decision and patients are independent; if $0<\theta_i<1$ outcomes are stochastic. A student asks about time dependence: rewards are assumed **stationary** here; non-stationarity is deferred.

### The greedy algorithm and why exploration is needed [16:40–19:40]
Here $Q(a)=\mathbb{E}[R(a)]$ is the mean reward of an arm (a single state, immediate reward). Estimate it by Monte Carlo counting
$$\hat Q_t(a)=\frac{1}{N_t(a)}\sum_{i=1}^{t-1} r_i\,\mathbb{1}(a_i=a),\qquad a_t=\arg\max_a \hat Q_t(a).$$
With small action sets one usually pulls each arm once first. Suppose the draws are $0$ (surgery), $1$ (buddy tape), $0$ (nothing). Greedy now picks arm 2 with probability 1. The estimate for arm 2 can never reach 0 (it has at least one success), so unless arm 1 or 3 is re-sampled it never recovers. Greedy "will never find" the optimal arm and can make infinitely many bad decisions, which is the case for exploration.

### Regret [19:40–26:15]
Formalizing "infinitely many bad decisions": the optimal value is $V^*=Q(a^*)=\max_a Q(a)$, one-step regret is the opportunity loss $l_t=\mathbb{E}[V^*-Q(a_t)]$ (like the advantage of the optimal action), and total regret is
$$L_t=\mathbb{E}\Big[\sum_{\tau=1}^t V^*-Q(a_\tau)\Big]=\sum_{a}\mathbb{E}[N_t(a)]\,(V^*-Q(a))=\sum_a\mathbb{E}[N_t(a)]\,\Delta_a.$$
The Instructor compares expected values, ignoring that noise can occasionally make a bad arm pay more. Because $V^*$ is fixed but unknown, maximizing cumulative reward equals minimizing total regret, and bandit papers use regret. The **gap** $\Delta_a$ is the bandit name for the (negative) advantage. Large gaps are easy to learn from (few samples) and small gaps are hard. Regret cannot be computed in practice (it needs $a^*$), so algorithms are judged by provable upper bounds on how it grows.

Worked toy trace for greedy: pulls $a_1,a_2,a_3,a_2,a_2$ give regrets $0,\,0.05,\,0.85,\,0.05,\,0.05$ (the gaps $0.95-0.9$ and $0.95-0.1$). If greedy settles on $a_3$ forever the regret is $0.85\,t$. Regret regimes: **constant** (finitely many mistakes; ideal but hard), **sublinear** (grows with $t$ but slower than linear; the realistic target), **linear** (worst case; mistakes forever). Explore-forever and explore-never are both linear.

### Epsilon-greedy has linear regret [26:15–36:00]
With probability $1-\epsilon$ take $\arg\max_a \hat Q_t(a)$, otherwise a uniformly random arm, so a suboptimal action is taken at least an $\epsilon$-fraction of the time (unless all gaps are zero). In the toy case with $\epsilon=0.1$ and arms 1 and 2 tied at estimate 1, arms 1 and 2 are each picked with probability about $0.45+0.033$ and arm 3 with about $0.033$. Poll: assume some $\Delta_a>0$. For $\epsilon>0$, each arm's count is at least $\frac{\epsilon}{|A|}t$, so there is a $t$ times a constant term and regret is linear. For $\epsilon=0$ it is greedy, also linear, so both statements are true. Decaying $\epsilon$ helps a lot, and regret-versus-time plots show greedy and constant $\epsilon$ linear, decayed $\epsilon$ much closer to sublinear. The difficulty is that good $\epsilon$ values depend on unknown problem properties (gaps), and we want guarantees without that knowledge.

### Regret bounds and the Lai-Robbins lower bound [33:40–37:10]
- **Problem-independent (worst-case) bounds** limit regret as a function of $T$ for any bandit instance.
- **Problem-dependent (instance-dependent) bounds** depend on the gaps. The algorithm need not know the gaps; it simply does better when they are large. This is the adaptive behavior the Instructor's lab cares about.

Gap sizes depend on the domain: Bernoulli rewards lie in $[0,1]$, but ad click-through rates (e.g., 0.01 vs 0.11) make tiny gaps, which demand lots of data and data-efficient algorithms.

**Lai-Robbins (1950s):** asymptotically any algorithm suffers
$$\lim_{t\to\infty}L_t\;\ge\;\log t\sum_{a:\Delta_a>0}\frac{\Delta_a}{D_{KL}(R_a\,\|\,R_{a^*})}.$$
Hard problems have arms with similar distributions but different means. The bound is logarithmic, hence sublinear, so it is a reason for hope.

### Optimism in the face of uncertainty and UCB [37:10–50:55]
"One of my favorite ideas in the course": choose actions that *might* have high value. Only two outcomes: you get high reward, or you get low reward and learn something (the estimate drops and the uncertainty shrinks). Both are valuable, which is why optimism is provably good. It needs a formal notion of "might", via confidence intervals.

Define an upper confidence bound $U_t(a)$ with $Q(a)\le U_t(a)$ with high probability, depending on $N_t(a)$, and act by $a_t=\arg\max_a U_t(a)$ (the frequentist, count-based view; Bayesian versions come later). Variants are called UCB or optimism in the face of uncertainty (OFU).

**Hoeffding's inequality.** For i.i.d. $X_i\in[0,1]$ with sample mean $\bar X_n$: $P(\mathbb{E}[X]>\bar X_n+u)\le \exp(-2nu^2)$. The two-sided form is $P(|\mathbb{E}[X]-\bar X_n|>u)\le 2\exp(-2nu^2)$. Setting the right-hand side to $\delta$ gives $u=\sqrt{\tfrac{1}{2n}\log\tfrac{2}{\delta}}$ (the lecture writes $u^2=\frac1n\log\frac2\delta$, loosely), so with probability at least $1-\delta$ the true mean lies within $u$ of the empirical mean. The deviation falls exponentially fast with data. That gives the **UCB1** rule (Auer, Cesa-Bianchi, Fischer 2002):
$$a_t=\arg\max_a\ \hat Q_t(a)+\sqrt{\frac{2\log (1/\delta)}{N_t(a)}}\quad\text{(slides' final form: } \sqrt{2\log t/N_t(a)}\text{)}.$$
The extra term is a **bonus**. A student asks about the "1": UCB has many variants and UCB1 was the first named in that paper.

Toy trace: after one pull each, arm estimates are $1,1,0$ (in the slides' example). UCBs of arms 1 and 2 are equal ($1+\sqrt{2\log(1/\delta)}$), so one of them is chosen; after it is pulled twice its bonus halves in the denominator, so alternation among arms follows the counts and rewards, and arm 3 may occasionally be tried since little data leaves open that it is as good. This differs from greedy because uncertainty shrinks with counts.

**Setting $\delta$.** The bounds must hold for all arms and all time steps simultaneously. With known horizon $T$, use a union bound ($P(\cup E_i)\le\sum_iP(E_i)$) over $|A|T$ events by using $\delta/(|A|T)$ per event. This inflates the log term (to roughly $\log(|A|T/\delta)$); tighter approaches such as the law of the iterated logarithm exist.

### Proof sketch: UCB has logarithmic regret [50:55–1:05:55]
The Instructor points to Lattimore and Szepesvari's *Bandit Algorithms* (about chapter 7) for the rigorous version. The claim: any suboptimal arm $a\ne a^*$ is pulled at most
$$\mathbb{E}[N_T(a)]\le C'\frac{\log(1/\delta)}{\Delta_a^2}+\frac{\pi^2}{3}+1,$$
where $C'$ is a constant independent of arms and gaps. Hence
$$L_T=\sum_a\Delta_a\mathbb{E}[N_T(a)]\le\sum_a C'\frac{\log(1/\delta)}{\Delta_a}+|A|\Big(\frac{\pi^2}{3}+1\Big)$$
(arm means in $[0,1]$ so gaps are at most 1). Only arms with $\Delta_a>0$ matter, since pulling $a^*$ or a tied arm costs nothing.

Core argument, on the event that all confidence intervals hold:
1. Validity: $Q(a)-w_a\le\hat Q_t(a)\le Q(a)+w_a$, where $w_a=\sqrt{C\log(1/\delta)/N_t(a)}$.
2. If UCB picks suboptimal $a$ then $\hat Q_t(a)+w_a\ge \hat Q_t(a^*)+w_{a^*}\ge Q(a^*)$ (the optimal arm's UCB is above its true value).
3. Substitute $\hat Q_t(a)\le Q(a)+w_a$ to get $Q(a)+2w_a\ge Q(a^*)$, i.e. $2w_a\ge\Delta_a$.
4. Hence $N_t(a)\le 4C\log(1/\delta)/\Delta_a^2$.

The Instructor first dropped the factor 2 at step 3, noticed the slip, and corrected it on the board (so it is $2w_a$, giving the 4). Intuition: a wrong pull happens only while the interval width exceeds the gap; widths shrink with $N_t(a)$, so after finitely many (log-many) pulls the arm is excluded. The rare case where the bounds fail (probability about $\delta$) is handled by splitting the expectation into the good and bad events, which gives the $\pi^2/3+1$ constant. The result is **logarithmic asymptotic regret**; the slides state $\lim_{t\to\infty}L_t\le 8\log t\sum_{a:\Delta_a>0}\frac{1}{\Delta_a}$. It is the first algorithm in the course with provably sublinear regret. Empirically, theoretical constants make UCB explore a long time, so practitioners are more aggressive; tuned $\epsilon$-greedy can do well but UCB shows the log shape.

### Why not pessimism? [1:05:55–1:14:45]
Optional check: why does always picking the arm with the **highest lower bound** yield linear regret? A two-arm construction: arm 1 has a higher lower bound; arm 2 has a *lower* lower bound but higher true mean and a very wide interval (high upper bound). Pessimism picks arm 1 forever; its interval only tightens around its own mean, so arm 2 is never learned about. With optimism, either you are right or you learn something; with pessimism you may learn nothing. Next lecture: Bayesian bandits with priors, which end up behaving similarly to optimism, and more fast learning.

## Notable Quotes
- "Because you can in fact make an infinite number of bad decisions." [19:35]
- "It's a lovely principle because it shows why it's provably optimal to be optimistic about things, which is kind of beautiful." [37:15]
- "Either you get higher reward or you learn something." [38:34]
- "If you're optimistic, either you're correct or you learned something. The problem with being pessimistic is that you may not learn anything." [01:12:33]

## Concepts Introduced
- [[Multi-Armed Bandit]] — stateless RL problem with unknown per-arm reward distributions; running toy: three-arm broken-toe treatment
- [[Sample Efficiency]] — how little real-world data an algorithm needs, as distinct from computation
- [[Exploration vs Exploitation]] — the tension between gathering information and using what is known
- [[Greedy Action Selection]] — pull the arm with the highest empirical mean; can lock onto a suboptimal arm forever
- [[Epsilon-Greedy Exploration]] — random arm with probability $\epsilon$; linear regret for fixed $\epsilon$
- [[Cumulative Regret]] — total opportunity loss $L_t=\sum_a\mathbb{E}[N_t(a)]\Delta_a$
- [[Suboptimality Gap]] — $\Delta_a=V^*-Q(a)$, the bandit analogue of the advantage
- [[Sublinear Regret]] — regret growing slower than $T$; the goal for good algorithms
- [[Lai-Robbins Lower Bound]] — any algorithm's regret is at least logarithmic in $t$, scaled by gaps over KL divergences
- [[Optimism Under Uncertainty]] — pick actions that might be good: either high reward or learn something
- [[Upper Confidence Bound]] — UCB1 selects $\arg\max_a\hat Q+\sqrt{2\log(\cdot)/N_t(a)}$; logarithmic regret
- [[Hoeffding's Inequality]] — exponential concentration of sample means for bounded variables, source of the bonus
- [[Union Bound]] — splits $\delta$ across arms and time steps so all intervals hold simultaneously
- [[Exploration Bonus]] — the term added to the empirical mean to encode uncertainty

## Connections to Other Lectures
- **Lecture 02-03 / 04:** Epsilon-greedy was the exploration rule used in Q-learning and MC control; here its linear regret is shown formally.
- **Lecture 08-10:** Offline RL learns from fixed data; this block asks how to collect good data online. Lecture 08-09 mentioned bandits in RLHF and preference learning.
- **Lecture 12 (Exploration 2):** optimistic initialization, PAC, Bayesian bandits, Thompson sampling (probability matching), and delayed feedback.
- **Lecture 13 (Exploration 3):** extends optimism to MDPs, with exploration bonuses and PAC RL.
- **cs224r 14 (exploration):** covers exploration in deep RL, with count-based bonuses and bandit foundations.
- **cs224r 03 / 07:** refresher links to policy gradients and importance sampling.
- **cme295 04 / cs336:** RLHF pipelines use bandit-like single-step reward feedback.

## Open Questions
- How should the confidence level $\delta$ and bonus constants be set in practice, given that the theoretical values explore too long?
- How does optimism transfer to function approximation and deep RL, where counts are not available?
- What happens under non-stationary rewards, where the stationarity assumption breaks?
- How do instance-dependent (log) bounds compare with worst-case ($\sqrt{T}$-type) bounds, and can one algorithm get both?
