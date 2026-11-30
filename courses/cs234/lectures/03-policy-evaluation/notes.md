---
type: Lecture Notes
title: "Policy Evaluation"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "03"
video: https://youtube.com/watch?v=jjq51TRNVvk
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture3post.pdf
tags: [reinforcement-learning, policy-evaluation, monte-carlo, temporal-difference, bootstrapping, certainty-equivalence, bias-variance, batch-rl, tabular]
timestamp: 2024-04-08T00:00:00Z
---

# Policy Evaluation

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=jjq51TRNVvk)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture3post.pdf)

## TL;DR
Last lecture assumed the dynamics and reward models were given. This lecture drops that assumption and asks how to estimate $V^\pi$ for a fixed policy purely from experience, still in the tabular setting. Three families are compared. Monte Carlo (MC) averages full-episode returns: it is unbiased (first-visit) and needs no Markov assumption, but it has high variance and needs episodes to terminate. Temporal difference learning, TD(0), updates after every $(s,a,r,s')$ tuple toward the target $r+\gamma V(s')$, so it samples and bootstraps at the same time. Certainty equivalence fits a maximum-likelihood MDP and runs dynamic programming on it, which is data efficient but computationally heavy. The lecture closes with batch evaluation. Run to convergence on a fixed finite dataset, MC finds the minimum-MSE fit to the observed returns, while TD(0) finds the value of the maximum-likelihood MDP. These differ, as the Sutton and Barto A/B example shows.

## Key Takeaways
- **Value is a mean of returns, so average them.** MC policy evaluation rolls out $\pi$ many times and averages the discounted returns. It needs no model, does not assume the state is Markov, and works with episodes of different lengths, but each episode must terminate.
- **TD combines sampling and bootstrapping.** The MC target $G_t$ is replaced by $r_t+\gamma V(s_{t+1})$. One sampled next state stands in for the expectation over $P(s'|s,a)$, and the current estimate stands in for the future return. Updates can happen immediately, so TD works in non-episodic, infinite-horizon problems.
- **Bias, variance and consistency are the yardsticks.** First-visit MC is unbiased and consistent. Every-visit MC is biased (returns within one trajectory are correlated) but consistent and often has lower MSE. Incremental MC and TD converge if the learning rates satisfy $\sum\alpha_n=\infty$ and $\sum\alpha_n^2<\infty$.
- **TD is lower variance, MC has no bootstrapping bias.** TD makes many more updates, but its target depends on a possibly wrong $V$. MC's target is a long, noisy sum of rewards. $n$-step targets interpolate between the two.
- **Certainty equivalence is the most data efficient and the most expensive.** Count-based estimates of $\hat P$ and $\hat r$ give a full model, and DP then spreads information to every state. The cost is roughly $|S|^2|A|$ or worse per evaluation.
- **With finite data, MC and TD(0) converge to different answers.** MC minimizes MSE against the observed returns. TD(0) returns the DP solution of the maximum-likelihood MDP, so it exploits the Markov structure. If the system is not really Markov, MC can be the safer choice.
- **A fixed $\alpha$ interacts with stochasticity.** $\alpha=1$ can oscillate when transitions or rewards are stochastic, because the target is a single noisy sample. $\alpha=0$ never learns.

## Detailed Notes

### Review Poll and Setup [00:00–10:20]
- Refresh poll (one line): in a tabular MDP, VI and PI asymptotically give a policy of the same value (true), and VI can need more than $|A||S|$ iterations (also true).
- Counterexample for the second: one state, one action, $r=1$, $\gamma=0.9$, $V_0=0$. Then $V^*=1/(1-\gamma)=10$ but $V_1=1$, so VI keeps iterating while PI is done after evaluating its single policy. Both converge, but only in the limit and with different short-term behavior. PI visits each of the at most $|A|^{|S|}$ deterministic policies once.
- "Tabular" means one table entry (parameter) per state, in contrast to a neural network.
- Today: no dynamics model and no reward model. The agent only has data from executing the policy, which the instructor motivates with "how good is this advertising strategy or patient protocol?". Policy evaluation is also a subroutine inside DQN and policy-gradient methods. Off-policy data is deferred to later.
- Plan: Monte Carlo, temporal difference, certainty equivalence, batch policy evaluation. The instructor notes that Q-learning is the control version of TD.

### Recap: Returns, Values and Bootstrapping [10:20–19:15]
- Return $G_t=r_t+\gamma r_{t+1}+\gamma^2 r_{t+2}+\cdots$; $V^\pi(s)=\mathbb{E}_\pi[G_t|s_t=s]$; $Q^\pi(s,a)=\mathbb{E}_\pi[G_t|s_t=s,a_t=a]$.
- With models, DP evaluation is the Bellman backup for a fixed policy (no max over actions):
$$V^\pi_k(s)=r(s,\pi(s))+\gamma\sum_{s'}p(s'|s,\pi(s))V^\pi_{k-1}(s').$$
  Before convergence $V_k^\pi$ is only an estimate. Plugging in $V_{k-1}$ for the expected future return is **bootstrapping**: one estimate used to build another.
- For most of the lecture $\pi$ is deterministic, only to avoid writing an expectation over actions. Nothing depends on it.

### Monte Carlo Policy Evaluation [19:15–36:30]
- Idea: $V^\pi(s)=\mathbb{E}_{\tau\sim\pi}[G_t|s_t=s]$ is a mean, so sample trajectories and average. Example: 100 patients follow a treatment protocol for a year and their outcomes are averaged. Episode lengths may differ (dropout, early completion) as long as every episode is guaranteed to end.
- It does not require a model, and it does not require the state to be Markov. This matters when the features may not capture everything that determines a patient's response.
- **First-visit MC:** keep $N(s)$ and total return $G(s)$. For each state, only the first visit in each episode contributes: $N(s)\mathrel{+}=1$, $G(s)\mathrel{+}=G_{i,t}$, $V(s)=G(s)/N(s)$. A trajectory $s_1,s_2,s_3,s_2,s_3$ updates each state once. **Every-visit MC** updates at every occurrence.
- **Incremental MC:**
$$V(s)\leftarrow\frac{N(s)-1}{N(s)}V(s)+\frac{G_{i,t}}{N(s)}=V(s)+\frac{1}{N(s)}\big(G_{i,t}-V(s)\big),$$
  and generally $V(s)\leftarrow V(s)+\alpha(G_{i,t}-V(s))$, an ML-style learning-rate update toward a "target" $G_{i,t}$. This template (learning rate, target, incremental update) recurs throughout the course.
- Tree picture: exact evaluation expands a tree over next states (no action branching, since the policy fixes actions) and backs values up like an expensive form of DP. MC replaces the whole expectation with one sampled path to the end, with no bootstrapping. The instructor links this sampling idea to Kearns and others' sparse sampling work and, through it, to Monte Carlo Tree Search and AlphaGo.
- Rare states need many episodes to be seen (the COVID vaccine rare-side-effect analogy). An unreachable state has no defined value.
- A student asked how MC copes with a reward model that is not explicit. Answer: rewards come from the world (a customer buys or not), not from a parametric model.

### How to Judge an Estimator [29:35–36:30]
- Desiderata: consistency, computational cost and memory, statistical efficiency (accuracy versus data), and empirical MSE.
- $\text{Bias}(\hat\theta)=\mathbb{E}[\hat\theta]-\theta$, $\text{Var}(\hat\theta)=\mathbb{E}[(\hat\theta-\mathbb{E}\hat\theta)^2]$, and
$$\text{MSE}(\hat\theta)=\text{Var}(\hat\theta)+\text{Bias}(\hat\theta)^2.$$
- Consistent: $\lim_{n\to\infty}\Pr(|\hat\theta_n-\theta|>\epsilon)=0$ for all $\epsilon>0$. Unbiased does not imply consistent.
- **First-visit MC** is unbiased (i.i.d. returns per state) and, by the law of large numbers, consistent as $N(s)\to\infty$. **Every-visit MC** is biased because returns from revisits to the same state in one trajectory are correlated, but it is consistent and often has better MSE since it uses more data.
- **Incremental MC** converges to $V^\pi(s)$ if the per-state step sizes satisfy $\sum_n\alpha_n(s)=\infty$ and $\sum_n\alpha_n^2(s)<\infty$. A student asked if these are necessary. They are sufficient conditions, and the instructor knows of no general necessary ones.
- Limitations: high variance (an outcome that occurs 1 time in 100 slows convergence), which is a problem when data is costly or stakes are high. It also needs episode termination before any update, which is a handicap for control, e.g. a self-driving car already seeing signs of trouble mid-episode.
- MC is sometimes preferred over DP even when the true model is known, and when the Markov property may be violated.

### Temporal Difference Learning, TD(0) [36:30–48:40]
- Sutton and Barto: if one idea is central and novel to RL, it is TD learning. It is model-free and works in episodic or infinite-horizon settings. It updates immediately after each $(s_t,a_t,r_t,s_{t+1})$.
- Derivation: the Bellman operator uses an expectation over $s'$. MC replaced it with a full sampled return $G_t$. TD instead uses the observed reward plus the current estimate at the next state:
$$V^\pi(s_t)\leftarrow V^\pi(s_t)+\alpha\big([r_t+\gamma V^\pi(s_{t+1})]-V^\pi(s_t)\big).$$
  The bracket is the **TD target**. The **TD(0) error** is $\delta_t=r_t+\gamma V^\pi(s_{t+1})-V^\pi(s_t)$. It looks like Q-learning without the max.
- Algorithm: initialize $V$, then loop: sample a tuple, apply the update, $t\leftarrow t+1$.
- Worked Mars rover example ($R=[1,0,0,0,0,0,+10]$, $\pi(s)=a_1$, $\gamma=1$, $s_1$ and $s_7$ terminate), trajectory $s_3,s_2,s_2,s_1,\text{terminal}$ with reward 1 on the final step. With $V$ initialized to 0 and $\alpha=1$, TD changes only $V(s_1)$ to 1, giving $[1,0,0,0,0,0,0]$ after one episode. First-visit MC with $\gamma=1$ gives $[1,1,1,0,0,0,0]$. MC needs the full return to propagate, so it fills in more states from one episode. TD needs repeated episodes to propagate value backward.
- Tree picture: TD samples one next state (approximating the expectation over $s'$) and then bootstraps with $V(s')$ rather than rolling out. It does both approximations. MC does only the first.

### Poll: Learning Rate and Stochasticity [48:40–59:00]
- Statements about $\alpha$ in TD(0), with answers from the discussion:
  - $\alpha=0$ ignores the target, so the estimate never updates (the claim that it still learns is false).
  - $\alpha=1$ overwrites the old estimate entirely with the target (true).
  - In a stochastic MDP, $\alpha=1$ may fail to converge: with a 50/50 chance of $+1$ or $-1$ and then reset, the estimate flips between $+1$ and $-1$ because one sample approximates the expectation.
  - In deterministic MDPs it may still converge, e.g. when the next step goes to a terminal state with a fixed reward of $+10$. This is not guaranteed in general.
- Summary of TD(0): bootstraps and samples, works episodic or not, usually lower variance, and is consistent under the same $\alpha$ conditions as incremental MC.

### $n$-Step Returns, Certainty Equivalence, Batch Evaluation Setup [59:00–1:06:45]
- TD(0) plugs in $V$ after one reward. One can instead sum $r_t+\gamma r_{t+1}+\gamma^2V(s_{t+2})$ or longer, interpolating between TD(0) and MC. A student asked about the best choice. The instructor said it is domain dependent. Short horizons keep some robustness to non-Markov structure while reducing variance, and such intermediate choices often have lower bias.
- **Certainty equivalence:** use the data to fit models. In the tabular case the MLE is just counts:
$$\hat P(s'|s,a)=\frac{N(s,a,s')}{N(s,a)},\qquad \hat r(s,a)=\frac{1}{N(s,a)}\sum \text{rewards observed}.$$
  Then evaluate $\pi$ on the fitted MDP with last week's DP methods. It is called certainty equivalence because it treats the estimated model as if it were exact, ignoring model error from finite data. More powerful function approximators can fit the model.
- Pros: very data efficient (a reward found anywhere is propagated to every state known to lead to it, so every state's value updates, versus 1 for TD and 3 for MC in the Mars rover example). Consistent for Markov models. Reusable for evaluating other policies. Cons: computationally expensive (about $|S|^2|A|$ per iterative evaluation or worse).
- A student asked how this differs from MC. It differs in that it bakes in the model structure and propagates information, which sets up the next section.
- **Batch policy evaluation:** given $K$ episodes, repeatedly resample one and apply MC or TD(0), many times. The question is what each converges to on this fixed finite dataset. Motivation: patient, student or legal data that is costly or risky to collect.

### Batch Example: MC versus TD(0) on a Fixed Dataset [1:06:45–1:20:00]
- Sutton and Barto example: two states $A,B$, $\gamma=1$, 8 episodes. One episode is $A\to(r{=}0)\to B\to(r{=}0)$. Six episodes are $B$ with reward 1. One episode is $B$ with reward 0.
- $V(B)$: both TD (the target is just the immediate reward, then terminal) and MC give $6/8=0.75$.
- $V(A)$: TD(0) gives $0+\gamma V(B)=0.75$. MC gives 0, since the only return observed from $A$ is 0.
- General result: batch **MC converges to the minimum-MSE estimate on the observed returns**. Batch **TD(0) converges to the DP solution of the maximum-likelihood MDP** (the certainty-equivalence answer). TD exploits the Markov structure, tying $V(A)$ to $V(B)$ through the bootstrapping relation, while MC ignores it. Depending on whether the Markov property really holds, one may prefer either.
- Both are asymptotically right with infinite data under mild assumptions, but with finite data (almost always the real case) they can differ. Next: control and function approximation.

## Notable Quotes
- "Tabular MDP is where we can write down what the value is of a state as a table." [00:53]
- "The value function is just an average over the returns... we know how to approximate means. We just do things a bunch of times and we average." [15:08]
- "TD does both sampling to approximate expectations, and it bootstraps by using your existing estimate of the value function." [48:29]
- "Even though asymptotically all of these things converge to the right thing... with finite data, which is what we're almost always going to have in reality, even if you go over it multiple times, they're converging to sometimes totally different things." [1:17:24]
- "TD learning is explicitly baking that into the solution you get, whereas Monte Carlo is not." [1:19:12]

## Concepts Introduced
- [[Policy Evaluation]] — estimating $V^\pi$ for a fixed policy, here from experience without models
- [[Monte Carlo Policy Evaluation]] — average sampled returns; no model, no Markov assumption, needs episodes to end
- [[First-Visit Monte Carlo]] — only the first visit to a state per episode updates it; unbiased
- [[Every-Visit Monte Carlo]] — every visit updates; biased but consistent and often lower MSE
- [[Incremental Monte Carlo]] — $V\leftarrow V+\alpha(G-V)$ running update
- [[Temporal Difference Learning]] — update toward $r+\gamma V(s')$ after each transition (TD(0))
- [[TD Error]] — $\delta_t=r_t+\gamma V(s_{t+1})-V(s_t)$, the gap between target and current estimate
- [[Bootstrapped Value Targets]] — using a current value estimate inside the target
- [[Bias-Variance Tradeoff]] — MSE = variance + bias$^2$; MC low bias/high variance, TD the reverse
- [[Consistent Estimator]] — estimate converges in probability to the truth as data grows
- [[Learning Rate Convergence Conditions]] — $\sum\alpha_n=\infty$, $\sum\alpha_n^2<\infty$ for convergence
- [[Certainty-Equivalence Model]] — fit an MLE MDP from counts, then do DP as if it were exact
- [[Batch Policy Evaluation]] — repeatedly applying MC or TD to a fixed set of episodes
- [[N-Step Return]] — partial return plus bootstrapped value, interpolating TD(0) and MC
- [[Mars Rover MDP]] — worked example comparing MC and TD updates
- [[Bellman Backup Operator]] — expected-value backup that TD approximates with one sample

## Connections to Other Lectures
- **CS234 02 (Tabular MDP Planning):** policy evaluation by DP and the Bellman backup are here replaced by sampled versions. Certainty equivalence feeds a fitted model into that machinery, and the Mars rover MDP recurs.
- **CS234 04 (Q-Learning and Function Approximation):** Q-learning is the control analogue of TD; function approximation replaces the table, and the batch/replay ideas return.
- **CS234 05-07 (Policy Search):** MC returns and TD-style value estimates become baselines, critics and advantage estimates.
- **CS234 10 (Offline RL 3):** batch policy evaluation with data from other policies extends the finite-data analysis at the end of this lecture.
- **CS234 14 (Multi-Agent Game Playing):** sampling instead of full expansion is the basis of Monte Carlo Tree Search.
- **CS224R 06 (Q-Learning)** and **CS224R 03-04 (policy gradients, actor-critic):** use the same MC versus TD target tradeoff and $n$-step returns.
- **CS4756 (Cornell Robot Learning):** covers the same value estimation basics.

## Open Questions
- What is the best $n$ for $n$-step returns, or how to choose between MC and TD without domain knowledge?
- Are there general necessary (not just sufficient) conditions on the learning rate for convergence?
- How should one evaluate a policy when the data came from a different policy (deferred to later lectures)?
- Can certainty equivalence stay tractable with function approximation, and how should model error be handled instead of ignored?
- How to evaluate rare states or rare side effects with limited data?
