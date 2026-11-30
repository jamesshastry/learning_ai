---
type: Lecture Notes
title: "Markov Decision Processes"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "07"
video: https://youtube.com/watch?v=2ZtF1j3n6XE
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=mdp
tags: [markov-decision-process, policy, rollout, discounting, policy-evaluation, value-iteration, q-value, dynamic-programming, stochastic-environments]
timestamp: 2025-10-13T00:00:00Z
---

# Markov Decision Processes

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=2ZtF1j3n6XE)
**Lecture material:** [Executable lecture (mdp)](https://stanford-cs221.github.io/autumn2025-lectures/?trace=mdp)

## TL;DR
Markov decision processes (MDPs) generalize search problems by letting an action lead to a *distribution* over next states instead of one deterministic state. Because outcomes are uncertain, a solution is no longer an action sequence but a **policy** mapping every state to an action. Running a policy in an MDP (a **rollout**) yields a discounted sum of rewards (the **utility**), and the **value** of a policy is its expected utility. The lecture first estimates values by Monte Carlo averaging over rollouts, then computes them exactly with **policy evaluation**, an iterative recurrence built on **Q-values**. Changing one step of that recurrence (take a max over actions instead of the policy's action) gives **value iteration**, which computes the optimal value and the optimal policy.

## Key Takeaways
- **MDPs add stochastic outcomes to search.** The interface (`start_state`, `successors`, `is_end`) is the same as for search problems, but each successor now carries a probability, and the probabilities over successors of each (state, action) pair sum to 1. Rewards are the negation of costs, which is only a convention.
- **A solution is a policy, not a plan.** Since the agent may land in different states after an action, it needs a rule for every state: $\pi(s)\to a$. The agent chooses the action; nature (the transition function $T$) chooses the successor.
- **Utility and value are different things.** A rollout gives one random utility $\sum_i \gamma^i r_i$. The value $V_\pi(s)$ is the expectation of that utility over rollouts, a deterministic number.
- **Discounting says how much the future matters.** $\gamma=1$ is no discounting, $\gamma=0$ ignores the future. In practice $\gamma$ is at or near 1, and values like 0.99 act like a mild length penalty.
- **Policy evaluation replaces sampling with a recurrence.** $V_\pi(s)=\sum_{s'}T(s,\pi(s),s')[R(s,\pi(s),s')+\gamma V_\pi(s')]$, iterated from initial "terminate" values until the maximum change is below a tolerance. This is exact in the limit, whereas Monte Carlo error shrinks only as $1/\sqrt{N}$.
- **Value iteration is policy evaluation with a max.** $V^*(s)=\max_a\sum_{s'}T(s,a,s')[R(s,a,s')+\gamma V^*(s')]$. Finding the optimal policy is barely harder than evaluating one, and the argmax gives the policy as a side effect.
- **Optimal MDP policies can be deterministic.** The max over actions can always be attained by a single action. (Games next week are different: randomness can help there.)

## Detailed Notes

### Recap and Motivation [00:00–02:25]
- Last week: search was the first step toward agents that reason. A search problem has a start state, successors (action, cost, next state) and an `is_end` test. The key property: an action is **deterministic**.
- MDPs generalize this. Stochastic outcomes arise in games with dice, or in choosing to walk, bike or drive to the grocery store given uncertain traffic and parking time. Search cannot express this because everything is deterministic. Most of the structure carries over from search.

### Defining an MDP and the Flaky Tram [02:25–13:06]
- Origins: operations research in the 1950s. **Markov** comes from Markov chains (past and future are independent given the state, which is the same role the state plays in search). **Decision** means an agent chooses actions, unlike a pure simulation. **Process** means things unfold sequentially over time.
- **Flaky tram:** locations 1 to $n$, walking $i\to i+1$ costs 1 minute, tram $i\to 2i$ costs 2 minutes, but the tram fails with probability $p$ (here $n=10$, $p=0.4$) and leaves you where you are. The goal is least time *in expectation*.
- Successors from state 1: `walk` with prob 1, reward $-1$, to state 2; `tram` with prob 0.6, reward $-2$, to state 2; `tram` with prob 0.4, reward $-2$, back to state 1. Probability 1 is the probabilistic way of saying deterministic. The failure edge creates a cycle, which the algorithms below handle. The number of successors can exceed the number of actions.
- The graph uses dotted **chance nodes** for "in state $s$, having taken action $a$". Edges out of a chance node carry probability and reward.
- Notation: $\text{Actions}(s)$, $\text{Reward}(s,a,s')$ and the transition probability $T(s,a,s')$. For every $(s,a)$, $\sum_{s'}T(s,a,s')=1$ (e.g. $T(5,\text{tram},5)=0.4$, $T(5,\text{tram},10)=0.6$). The edge $s\to a$ is the agent's decision and $a\to s'$ is nature's.
- Q&A: the probabilities are part of the problem definition (0.4 is just made up). When they are unknown, they can be estimated or one can use reinforcement learning (Wednesday). A student asked why reward depends on $(s,a,s')$; the instructor said the variants are essentially equivalent (a dummy state can absorb the reward) and the general form is more natural without changing the algorithms.

### The Dice Game and MDP vs. Search [13:06–17:46]
- Each round: **quit** for \$10 and the game ends, or **stay** for \$4 and then roll a 6-sided die. A 1 or 2 ends the game, otherwise play continues.
- As an MDP: start state `in`, end state `end`. `quit` goes to `end` with prob 1, reward 10. `stay` goes to `end` with prob 1/3 and to `in` with prob 2/3, reward 4 either way. Only two states.
- Search vs. MDP: both have states, actions, `start_state`, `successors`, `is_end`. The superficial difference is cost vs. reward (like error rate vs. accuracy). The deep difference: in search each action has one next state, in an MDP it has a distribution over next states.

### Policies, Rollouts and Utility [17:46–32:15]
- In search, a solution was an action sequence. With stochastic outcomes the sequence cannot be pre-planned (you might end in state 3 or 5), so a solution is a **policy**: a function from state to action ("my guiding light").
- Example policies for the tram: `always_walk`, and `tram_if_possible` (tram if $2s\le n$, else walk; at state 3 it trams, at state 6 it walks).
- A **rollout** simulates a policy in an MDP: loop until `is_end`; the policy picks an action, the MDP samples a successor among the steps with that action according to their probabilities.
- The **utility** of a rollout is the discounted sum $\sum_i \gamma^i r_i$. Walking from 1 to 10 gives nine rewards of $-1$: utility $-9$ with $\gamma=1$, $-1$ with $\gamma=0$ (future zeroed out), and a heavily squashed value with $\gamma=0.5$ ("a dollar today is worth 50 cents tomorrow").
- Discounting Q&A: the form $\gamma^i$ is the only one used in the course (mathematically convenient). $\gamma$ is normally 1 or close to it, since long-term decision making is the point of MDPs; smaller $\gamma$ means grabbing reward now. For a policy that must think long and then answer, use little discounting; $\gamma=0.99$ adds mild pressure to be short, "kind of a length penalty".

### Value of a Policy and Monte Carlo Evaluation [32:15–42:27]
- The same policy gives different rollouts (the tram may get stuck or not), so a single utility is not a score. The **value** $V_\pi(s)$ is the expected utility of starting in $s$ and following $\pi$ (any $s$, not just the start). It resembles future cost from dynamic programming but is not quite the same.
- **Monte Carlo policy evaluation:** run `num_rollouts` rollouts and average. `always_walk` needs one rollout (deterministic). `tram_if_possible` with 20 rollouts gave about $-11.7$. Error shrinks like $1/\sqrt{N}$ (100 rollouts, error about 1/10).
- A student was confused about why the estimate converges to one number. The instructor used a coin: the heads/tails sequence never converges, but the fraction of heads does.
- Dice game: `always_quit` has value 10 (one rollout). `always_stay` over 20 rollouts gave utilities like 4, 8 and (once) 60, with average 12.8, so staying beats quitting. With only two candidate policies you could just compare estimates. But these are estimates; can we compute them exactly?

### Policy Evaluation via Q-Values and Bootstrapping [42:27–1:09:13]
- Key idea: use a recurrence, as in search dynamic programming, now with probabilities.
- **Q-value** (non-standard three-argument form): $Q(s,a,V)=\sum_{s'}T(s,a,s')\,[R(s,a,s')+\gamma V(s')]$. It is evaluated at a chance node: weight each successor's reward plus discounted next value by its probability. Unlike sampling one successor, it looks at all of them, removing sampling noise.
- Initial values encode "just terminate": 0 for end states, $-100$ for others (meaning invalid or not yet figured out). Example: state 9, policy action `walk`, one successor to state 10 gives $Q=-1$.
- **Bootstrapping:** values after 0 steps = terminate; after 1 step = follow the policy one step then terminate; after $k$ steps = follow $k$ steps then terminate. Replace the values with the new values and repeat for all states.
- **Convergence:** stop when the maximum element-wise change (an $L_\infty$ distance) is below a tolerance such as $10^{-5}$. Max is used so that every state must be close. Unlike gradient descent's "run for 100 iterations", this is a principled stopping rule.
- The algorithm, per iteration: for each state, if end then 0, else take $a=\pi(s)$, get its successors, set the new value to the Q-value under the old values. Formally $V_\pi^{(t)}(s)=Q(s,\pi(s),V_\pi^{(t-1)})$.
- Walkthrough: after one step state 9 becomes $-1$, and state 5 becomes about $-42$ ($0.4\cdot(-100)+0.6\cdot(-2)$ with tram failure staying in place). Walk-only states converge fast. After 27 iterations the distance falls below $10^{-5}$ and the start value is about $-12$ (Monte Carlo had estimated $-11.7$).
- Convergence shape: the distance starts at 100 and is flat for a while, then decays exponentially. Phase 1 is reaching all states (a state that cannot yet reach the end stays near $-100$, e.g. $-106$); phase 2 refines values.
- Dice game with `always_stay`: converges to 12 (Monte Carlo gave about 12.8). Policy evaluation is exact in the limit.

### Value Iteration [1:09:13–1:18:12]
- Policy evaluation scores a given policy; **value iteration** computes the optimal value and constructs the optimal policy. Finding the optimum might seem much harder than evaluating (like computing $f(x)$ vs. $\min_x f(x)$), yet the two recurrences differ by one operator. Origin: Richard Bellman's dynamic programming work in the 1950s.
- Policy evaluation: $V_\pi(s)=\sum_{s'}T(s,\pi(s),s')[R+\gamma V_\pi(s')]$. Value iteration: $V^*(s)=\max_a\sum_{s'}T(s,a,s')[R+\gamma V^*(s')]=\max_a Q(s,a,V^*)$. Iteratively, $V^{(t)}(s)=\max_a Q(s,a,V^{(t-1)})$.
- Implementation per state: compute the Q-value of each action, take the max for the value and the argmax for $\pi(s)$. The outer loop, initialization (`0` / `-100`) and convergence check are unchanged.
- Flaky tram result: optimal value about $-7.3$, better than `tram_if_possible` ($-12$) and walking. The optimal policy is to walk until state 5, then try the tram. Intuition: early trams waste time on a flaky vehicle, but at 5 repeated tries (0.6 success) save a lot of time. The instructor stresses this is not obvious in general, which is why we have the algorithm. The convergence curve looks like policy evaluation's (high plateau, then exponential decay).
- Q&A: the optimal policy of an MDP can always be deterministic because it is a max (a stochastic policy can tie only when actions have equal value). For games next week, randomness does help.
- Earlier promise: no hybrid strategy ("stay three turns then quit") beats the better pure choice in the dice game; the answer to why was left to the max-over-actions argument above.

### Summary and Looking Ahead [1:18:12–1:20:12]
- MDPs generalize search (action gives a distribution over next states). The solution is a policy. MDP + policy gives a rollout, which gives utility; expected utility is the value. Policy evaluation computes a policy's value, value iteration the optimal value. Study the recurrences rather than memorizing the algorithms.
- Next lecture: reinforcement learning, finding policies when transitions and rewards are unknown.

## Notable Quotes
- "The deep difference is that in search problems each action has one next state and in MDPs each action has a distribution over next states." [17:28]
- "The agent importantly doesn't control whether the tram is going to succeed or not. That's up to chance." [11:28]
- "It's kind of like a length penalty is another way to think about it." [32:07]
- "Consider all possible futures weighted by the probability of that outcome, and then the reward of ending up in one of those successors." [50:41]
- "So how is it possible that for this problem, evaluating a policy and finding the optimal policy are actually not that different?" [1:10:19]

## Concepts Introduced
- [[Markov Decision Process]] — search problem generalized so actions yield a distribution over next states
- [[Chance Node]] — a (state, action) node whose outgoing edges are probabilistic outcomes
- [[Transition Probability]] — $T(s,a,s')$, summing to 1 over $s'$ for each $(s,a)$
- [[Policy]] — a function mapping every state to an action; the solution of an MDP
- [[Rollout]] — simulating a policy in an MDP to get a sequence of steps and a utility
- [[Discount Factor]] — $\gamma\in[0,1]$ weighting future rewards by $\gamma^i$
- [[Value Function]] — $V_\pi(s)$, the expected utility of following $\pi$ from $s$
- [[Monte Carlo Policy Evaluation]] — average utilities over many rollouts; error about $1/\sqrt{N}$
- [[Q-Function]] — $Q(s,a,V)$, expected reward plus discounted value over a chance node's successors
- [[Policy Evaluation]] — iterating the Q-value recurrence with $a=\pi(s)$ to get $V_\pi$
- [[Bootstrapping Value Estimates]] — computing new values from old values by a recurrence, repeatedly
- [[Convergence Tolerance]] — stop when the maximum change in values falls below a threshold
- [[Value Iteration]] — policy evaluation with a max over actions, giving $V^*$ and $\pi^*$

## Connections to Other Lectures
- **CS221 05 (Search I):** MDPs reuse the successor interface and the dynamic-programming recurrence idea (future cost); here the recurrence adds probabilities and expectations.
- **CS221 06 (Search II):** costs become negative rewards; uniform cost search and A* assume determinism and do not apply directly.
- **CS221 08 (Reinforcement Learning):** the next lecture drops the assumption that $T$ and $R$ are known and learns policies from experience.
- **CS221 09 (Policy Gradient):** optimizes a parameterized policy directly instead of computing values by dynamic programming.
- **CS221 10-11 (Games):** the max over actions generalizes to adversaries; unlike MDPs, randomized policies can help in games.
- **CS224R (Deep RL):** rollouts, value functions and discounting are the same objects, at scale with function approximation.
- **CS4756 (Robot Learning):** MDP formalism underlies its planning and RL material.

## Open Questions
- Why does the number of value-iteration sweeps scale as it does (the flat plateau then exponential decay), and what guarantees exponential convergence?
- How should $\gamma$ be chosen for an application where the horizon is unclear?
- When is the tabular approach feasible, given it must enumerate all states (the code traverses the graph to collect them)?
- How can transition probabilities be estimated when they are unknown (deferred to the next lecture)?
