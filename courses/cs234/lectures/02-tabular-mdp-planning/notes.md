---
type: Lecture Notes
title: "Tabular MDP Planning"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "02"
video: https://youtube.com/watch?v=gHdsUUGcBC0
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture2post.pdf
tags: [reinforcement-learning, mdp, planning, policy-iteration, value-iteration, bellman-operator, contraction, dynamic-programming, tabular]
timestamp: 2024-04-03T00:00:00Z
---

# Tabular MDP Planning

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=gHdsUUGcBC0)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture2post.pdf)

## TL;DR
Given a known model of the world (dynamics $P$ and reward $R$) over a small, enumerable state space, how do we evaluate a policy and compute an optimal one? The lecture starts with Markov reward processes (analytic solution $V=(I-\gamma P)^{-1}R$ versus an iterative dynamic-programming sweep), adds actions to get MDPs, and shows that an MDP plus a policy is just an MRP. It then develops two planning algorithms. **Policy iteration** alternates policy evaluation with greedy improvement via $Q^\pi$, and is proved to improve monotonically and halt in at most $|A|^{|S|}$ rounds. **Value iteration** repeatedly applies the Bellman backup operator, and is proved to converge because the operator is a $\gamma$-contraction in the $\infty$-norm. The lecture closes with finite-horizon value iteration and simulation-based policy evaluation.

## Key Takeaways
- **An MDP plus a policy is an MRP.** Averaging reward and dynamics over the policy gives $R^\pi(s)=\sum_a\pi(a|s)R(s,a)$ and $P^\pi(s'|s)=\sum_a\pi(a|s)P(s'|s,a)$, so every MRP evaluation technique carries over to evaluating a policy in an MDP.
- **Two ways to evaluate: invert or iterate.** The analytic solution $V=(I-\gamma P)^{-1}R$ costs roughly $O(N^3)$ and needs an invertible matrix. The iterative Bellman backup costs $O(|S|^2)$ per sweep and avoids the inverse. In practice real state spaces are too large for the inverse.
- **Policy iteration improves monotonically.** Taking $\pi_{i+1}(s)=\arg\max_a Q^{\pi_i}(s,a)$ gives $V^{\pi_{i+1}}\ge V^{\pi_i}$ at every state. The proof nests the one-step improvement inequality all the way out. Once the policy stops changing it can never change again, so with deterministic policies it halts in at most $|A|^{|S|}$ iterations.
- **Value iteration keeps the optimal value for the wrong horizon.** After $k$ backups, $V_k$ is the optimal value if you had $k$ decisions left. Policy iteration instead always holds a full infinite-horizon value, just for a possibly bad policy. Value iteration's extracted policies need not improve monotonically.
- **The Bellman backup is a $\gamma$-contraction in the max norm.** $\|BV_k-BV_j\|_\infty\le\gamma\|V_k-V_j\|_\infty$, so value iteration converges to a unique fixed point when $\gamma<1$ (or termination is certain). This also explains why the optimal value function is unique.
- **Optimal infinite-horizon policies are deterministic and stationary, but not necessarily unique.** There are $|A|^{|S|}$ deterministic policies (so $2^7$ for the 7-state Mars rover). Ties between actions give multiple optimal policies. In finite-horizon problems the optimal policy is in general not stationary.
- **When you can sample, you can skip the sum over $s'$.** Rolling out a policy and averaging returns needs no Markov assumption, and concentration inequalities give $1/\sqrt n$ accuracy.

## Detailed Notes

### Poll, Motivation and Scope [00:00–07:36]
- Poll: a large discount factor $\gamma$ does not mean short-term rewards dominate; it is the opposite. $\gamma=1$ weights all rewards equally and $\gamma=0$ is fully myopic. The extra question for the day is whether algorithms exist that are guaranteed to improve monotonically with more computation or iterations, and whether all algorithms have that property.
- The instructor retracts last lecture's contrast that RL involves "optimization" while other ML does not. Supervised learning also minimizes a loss, so the distinction is not helpful. What matters in decision making is the choice of metric, which can be a loss, a scalar value or multiple objectives.
- This week overlaps with other decision-making classes (the instructor names one on decision making under uncertainty), but this course has more theory about algorithm properties and guarantees in the first two weeks, then diverges.
- Why start with a seven-state Mars rover rather than AlphaGo, robots or LLMs? Ideas behind AlphaGo and RLHF build on decision processes, and they are easiest to see when the problem is tabular, i.e. every state can be written down. Policy search here is the foundation for policy gradients.
- Setting: we are given the dynamics model and the reward model, and want to (a) evaluate a given policy and (b) find an optimal one.

### Markov Reward Processes: Analytic and Iterative Value [07:37–14:03]
- Return $G_t=r_t+\gamma r_{t+1}+\dots$ is one sampled sum of discounted rewards, and $V(s)=\mathbb{E}[G_t|s_t=s]$ is its average. With $\gamma<1$ and infinite horizon the value is finite.
- The Markov property (future independent of past given present) lets us write
$$V(s)=R(s)+\gamma\sum_{s'}P(s'|s)V(s').$$
Intuition via tree search: the immediate reward plus the next states weighted by their transition probabilities. This is the basis of the Bellman equation.
- In a tabular world this is a matrix equation $V=R+\gamma PV$, so
$$V=(I-\gamma P)^{-1}R.$$
It costs about $O(N^3)$ (somewhat faster algorithms exist) and requires $I-\gamma P$ to be invertible. In response to a student's question: state spaces are normally far too large to do this in practice. The notation $P$ versus $T$ for the transition matrix varies by textbook.
- Dynamic programming alternative: initialize $V_0(s)=0$ and sweep $V_k(s)=R(s)+\gamma\sum_{s'}P(s'|s)V_{k-1}(s')$ until the values stop changing. Cost is $O(|S|^2)$ per iteration, with no inverse.

### MDPs, Policies and the MDP+Policy = MRP Reduction [14:03–21:32]
- An MDP adds actions: the tuple $(S,A,P,R,\gamma)$ with $P(s'|s,a)$ and $R(s,a)=\mathbb{E}[r|s,a]$. Reward is sometimes defined on state or on $(s,a,s')$; the course mostly uses $(s,a)$. The Mars rover has two deterministic actions (a1, a2), reward +1 at $s_1$, +10 at $s_7$, 0 elsewhere. "Left" means "try left", so at the boundary the rover stays put.
- A policy $\pi(a|s)=P(a_t=a|s_t=s)$ can be deterministic or stochastic. MDP + $\pi$ is the MRP $(S,R^\pi,P^\pi,\gamma)$ with the policy-averaged reward and dynamics above. So policy evaluation reduces to MRP evaluation.
- Iterative policy evaluation, a "Bellman backup for a particular policy":
$$V^\pi_k(s)=\sum_a\pi(a|s)\Big[R(s,a)+\gamma\sum_{s'}p(s'|s,a)V^\pi_{k-1}(s')\Big].$$
For a deterministic $\pi$ the sum over $a$ collapses to $R(s,\pi(s))+\gamma\sum_{s'}p(s'|s,\pi(s))V_{k-1}(s')$.
- Worked exercise (answer on slides): with $\pi(s)=a_1$, $\gamma=0.5$, $V_k=[1,0,0,0,0,0,10]$, $p(s_6|s_6,a_1)=p(s_7|s_6,a_1)=0.5$, then $V_{k+1}(s_6)=0+0.5(0.5\cdot0+0.5\cdot10)=2.5$.
- Poll results: the number of deterministic policies is $|A|^{|S|}=2^7$, and the optimal policy is not always unique, because two actions can have identical value. Student Q&A: action spaces can differ per state (e.g. recommender systems), but the course mostly assumes one shared action space.
- MDP control: $\pi^*(s)=\arg\max_\pi V^\pi(s)$, pointwise in every state. Facts stated: a unique optimal value function exists (proved later today); in the infinite-horizon tabular case an optimal policy is deterministic and stationary (depends on state, not time step), but not necessarily unique.

### Policy Iteration and the Q-Function [21:32–30:00]
- Enumerating all $|A|^{|S|}$ policies is wasteful. Policy iteration alternates: evaluate the current candidate policy, then try to improve it, halting when the policy no longer changes (measured with an $L_1$ norm over states).
- Define the state-action value
$$Q^\pi(s,a)=R(s,a)+\gamma\sum_{s'}P(s'|s,a)V^\pi(s'),$$
i.e. take action $a$ now, then follow $\pi$ forever. The student question about its relation to $V$ is answered: $Q$ is the state-action value function. It makes the improvement step trivial: $\pi_{i+1}(s)=\arg\max_a Q^{\pi_i}(s,a)$.
- Key preliminary inequality: $\max_a Q^{\pi_i}(s,a)\ge Q^{\pi_i}(s,\pi_i(s))=V^{\pi_i}(s)$, because one of the candidate actions is exactly what the old policy would do. So deviating for one step and then following $\pi_i$ is at least as good as always following $\pi_i$.
- The caveat the instructor stresses: the new policy $\pi_{i+1}$ is followed at every step, not just the first, so this alone does not prove improvement.

### Proof of Monotonic Policy Improvement [30:00–36:30]
- Claim: $V^{\pi_{i+1}}\ge V^{\pi_i}$ (pointwise over states, strictly in some state unless $\pi_i$ is already optimal). Chain:
$$V^{\pi_i}(s)\le\max_a Q^{\pi_i}(s,a)=R(s,\pi_{i+1}(s))+\gamma\sum_{s'}P(s'|s,\pi_{i+1}(s))V^{\pi_i}(s').$$
- The equality uses the definition of $\pi_{i+1}$ as the argmax. Next bound $V^{\pi_i}(s')\le\max_{a'}Q^{\pi_i}(s',a')$ inside the sum, and expand that $Q$ again with $\pi_{i+1}$. Each bound adds one more step where $\pi_{i+1}$ is used instead of $\pi_i$. Nesting repeatedly ("you just keep expanding this all the way in", a student confirms the dots are algebraic expansion) the right-hand side converges to $V^{\pi_{i+1}}(s)$.
- Conclusion: with each evaluate-then-greedy step the policy gets no worse at any state. Answer to a student: the inequalities only give $\le$, but if any state can be improved, it will be. Equality everywhere means the policy is already optimal.

### Termination of Policy Iteration [36:30–47:06]
- Poll (assume no ties, a single deterministic $\pi^*$): if the policy does not change, can it change again? No. If $\pi_{i+1}=\pi_i$ then $Q^{\pi_{i+1}}=Q^{\pi_i}$, so the next argmax gives the same policy forever. With ties, oscillation among equally good optimal policies is possible unless ties are broken deterministically.
- Is there a maximum number of iterations? Yes, $|A|^{|S|}$. Each iteration either strictly improves value or halts, so no policy is visited twice. Generally far fewer are visited.
- Practical benefit, an "anytime" property: because every iterate is at least as good as the last, you can stop after 100 or 1000 iterations and use the current policy. Student Q&A: the converged policy may be random-like if all actions are equally good; the hope is that in general it is much better than random.

### Bellman Backup Operator and Value Iteration [47:06–57:24]
- Contrast of the two methods. Policy iteration always has a policy with its infinite-horizon value, but early policies may be poor. Value iteration maintains the optimal value assuming a finite number $k$ of decisions, building from one decision to two, and so on, using dynamic programming. You always have an optimal value, but for the wrong horizon.
- Bellman backup operator (Richard Bellman's work):
$$BV(s)=\max_a\Big[R(s,a)+\gamma\sum_{s'}p(s'|s,a)V(s')\Big],$$
which maps a value vector to a new value vector over all states.
- Value iteration: $V_0=0$; repeat $V_{k+1}=BV_k$ until $\|V_{k+1}-V_k\|_\infty\le\epsilon$ (the $\infty$-norm is the largest per-state difference). With $V_0=0$, the first iteration gives $V_1(s)=\max_aR(s,a)$, the best single-decision value, and each further iteration extends the horizon by one. Max over $a$ of the bracket is $\max_aQ(s,a)$.
- Extracting a policy: do not compute it along the way; run backups, then take the argmax in one extra backup: $\pi(s)=\arg\max_a[R(s,a)+\gamma\sum_{s'}P(s'|s,a)V_{k+1}(s')]$.
- Policy iteration in operator language: $B^\pi V(s)=R^\pi(s)+\gamma\sum_{s'}P^\pi(s'|s)V(s')$. Evaluation is the fixed point of $B^\pi$, reached by applying it repeatedly; improvement is a backup with argmax in place of max.
- Student Q&A: policy iteration's evaluation could also halt on value changes. On convergence rates, the instructor says she will look up whether there are instance-independent guarantees. Policy-search-style methods are very popular, perhaps partly because of the monotonic improvement. Value iteration does not guarantee monotonic improvement of extracted policies but is optimal for the horizon at hand.

### Contraction and Convergence of Value Iteration [57:24–1:08:07]
- Definition: an operator $O$ is a contraction if $\|OV-OV'\|\le\|V-V'\|$ under some norm (the lecture's proof shows the stronger factor $\gamma$). Applied to two value functions, the maximum disagreement shrinks.
- Theorem: if $\gamma<1$ (or a terminal state is reached with probability 1, which also bounds discounted sums) the Bellman backup is a contraction under the $\infty$-norm.
- Proof:
$$\begin{aligned}\|BV_k-BV_j\|_\infty&=\max_s\Big|\max_a\big[R+\gamma\textstyle\sum_{s'}P V_k\big]-\max_{a'}\big[R+\gamma\textstyle\sum_{s'}PV_j\big]\Big|\\&\le\max_{s,a}\gamma\Big|\textstyle\sum_{s'}P(s'|s,a)\,(V_k(s')-V_j(s'))\Big|\\&\le\gamma\|V_k-V_j\|_\infty\textstyle\sum_{s'}P(s'|s,a)=\gamma\|V_k-V_j\|_\infty.\end{aligned}$$
- The first inequality forces both maxes to use the same action. A student asks why that is valid: if the two maxes differ, the second max is larger than its value at the first action, so subtracting it makes the difference smaller. Then rewards cancel, the per-state difference is bounded by the max over states, that factor leaves the sum, and probabilities sum to 1. Even if all inequalities were equalities it is still a contraction when $\gamma<1$ (e.g. at most $0.9\times$ the previous distance).
- Consequence: the sequence $V_0,V_1,V_2,\dots$ has shrinking successive distances and converges to a unique fixed point; two distinct fixed points would be impossible because backup would pull them together. Exercises left to the student: prove convergence to a unique solution, ask whether initialization matters, and ask whether the policy extracted from value iteration at each round improves monotonically (not proved today).

### Finite Horizon, Simulation, and Wrap-Up [1:08:07–1:13:23]
- Finite horizon $H$: iterate $k=1..H$ with $V_{k+1}=BV_k$ and the associated argmax policy $\pi_{k+1}$ per step, giving a series of policies, one per number of remaining steps. The optimal finite-horizon policy is in general not stationary (homework topic).
- Policy evaluation by simulation: if you can sample the dynamics but cannot write the sum over $s'$, roll out the policy many times and average returns (slide example: Mars rover 4-step episodes from $s_4$ with $\gamma=1/2$ give returns 1.25, 0, 0.125). Hoeffding or Bernstein concentration inequalities bound the needed samples, error shrinks like $1/\sqrt n$, and no Markov assumption is needed, so it also works for partially observable cases. A student notes this can be done per action ($Q$-style) by starting with each action then following the policy.
- Terminology: model (math model of dynamics and reward), policy (states to actions, possibly stochastic), value function (expected discounted return from a state under a policy). What to know: define MP, MRP, MDP, Bellman operator, contraction, $Q$; implement both algorithms; compare evaluation methods; know which methods rely on the Markov assumption. Slide appendix: bandits are single-state MDPs, and POMDPs are MDPs whose state is the history.
- Next lecture: learning to evaluate policies without a model, and function approximation.

## Notable Quotes
- "If I get to make one decision differently, and then from then on I follow my old policy, the value I can expect is at least as good as the value I could expect if I had always followed the old policy." [00:29:32]
- "In value iteration, you always have an optimal value, but for the wrong horizon." [00:48:22]
- "What this says is that the distance, the max difference between the Bellman backed up value functions... has to be no larger than the max difference between the value functions before times gamma." [01:03:31]
- "You may not actually want to go till where your policy entirely stops changing... you can still guarantee that I'm getting better and better and maybe I stop after a hundred iterations." [00:46:03]

## Concepts Introduced
- [[Markov Process]] — memoryless random process with states and a transition model, no rewards or actions
- [[Markov Reward Process]] — Markov process plus a reward function and discount factor
- [[Markov Decision Process]] — the tuple $(S,A,P,R,\gamma)$ adding actions to an MRP
- [[Analytic Solution for MRP Value]] — $V=(I-\gamma P)^{-1}R$, cubic in state count
- [[Policy Evaluation]] — computing $V^\pi$ by repeated policy-specific Bellman backups
- [[Q-Function]] — state-action value of a policy, take $a$ then follow $\pi$
- [[Policy Iteration]] — alternate evaluation and greedy improvement until the policy stops changing
- [[Monotonic Policy Improvement]] — the proof that $V^{\pi_{i+1}}\ge V^{\pi_i}$
- [[Value Iteration]] — repeatedly apply the Bellman backup, optimal value for a growing horizon
- [[Bellman Backup Operator]] — maps a value function to a new one via max over actions
- [[Bellman Contraction]] — backup shrinks max-norm distance by factor $\gamma$, guaranteeing convergence
- [[Fixed Point]] — the value function unchanged by the operator
- [[Finite-Horizon MDP]] — H-step problem with time-dependent optimal policy
- [[Monte Carlo Policy Evaluation]] — estimate policy value by averaging simulated returns
- [[Mars Rover MDP]] — seven-state running example with two actions

## Connections to Other Lectures
- **CS234 01 (Introduction):** supplies the model/value/policy decomposition and the Markov assumption used here.
- **CS234 03 (Policy Evaluation):** removes the known-model assumption, replacing the exact sum over $s'$ with Monte Carlo and TD estimates, and revisits certainty-equivalence models.
- **CS234 04 (Q-Learning and Function Approximation):** value iteration with a max backup, sampled and approximated, becomes Q-learning and fitted Q-iteration.
- **CS234 05-07 (Policy Search):** policy iteration's evaluate-then-improve loop is the tabular ancestor of policy gradient and actor-critic methods, as the slides note.
- **CS234 11-13 (Exploration):** bandits appear as single-state MDPs.
- **cs224r 06 (Q-learning):** the Bellman optimality backup and its contraction underlie Q-learning convergence arguments; cs224r 11 (model-based RL) uses these planning routines given a learned model.
- **cs4756 (Cornell Robot Learning):** the same MDP and value-iteration foundations appear in its control and RL sections.

## Open Questions
- Does the policy extracted from value iteration improve monotonically at each round when executed in the infinite-horizon problem? (Posed, not answered.)
- Does initialization of $V_0$ matter for value iteration's limit or its speed?
- Are there instance-independent convergence-rate guarantees comparing policy iteration and value iteration? The instructor said she would look this up.
- How do ties among optimal actions affect policy iteration's behaviour (oscillation versus fixed tie-breaking)?
- Why exactly is the optimal policy non-stationary with a finite horizon, and how does the time-indexed policy look in the Mars rover?
