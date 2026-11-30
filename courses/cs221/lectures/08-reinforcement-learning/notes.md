---
type: Lecture Notes
title: "Reinforcement Learning"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "08"
video: https://youtube.com/watch?v=34Hk2v2kwg4
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=reinforcement_learning
tags: [reinforcement-learning, mdp, model-based-rl, model-free-rl, monte-carlo, sarsa, q-learning, on-policy, off-policy, exploration]
timestamp: 2025-10-15T00:00:00Z
---

# Reinforcement Learning

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=34Hk2v2kwg4)
**Lecture material:** [Executable lecture (reinforcement_learning)](https://stanford-cs221.github.io/autumn2025-lectures/?trace=reinforcement_learning)

## TL;DR
Reinforcement learning (RL) is "MDPs where you don't know the MDP." An agent interacts with an environment through two calls, `get_action` and `incorporate_feedback`, and must learn a good policy from the resulting stream of (state, action, reward, next state) tuples. The lecture builds four agents on the flaky tram MDP. (1) Model-based value iteration estimates transition counts and rewards, then runs value iteration on the estimated MDP. (2) Model-free Monte Carlo skips the model and averages observed utilities to estimate $Q_\pi$. (3) SARSA updates $Q_\pi$ during the rollout by bootstrapping from its own estimate of the future. (4) Q-learning changes one term in SARSA to estimate $Q^*$ off-policy.

## Key Takeaways
- **RL is MDPs with unknown transitions and rewards.** If the MDP were known, value iteration would give the optimal policy. In RL the agent has to try actions, observe outcomes and learn what is good, which is why the setting is called "a metaphor for life."
- **An agent is a dynamic policy.** A policy maps state to action and never changes. An agent (RL algorithm) also maps state to action via `get_action`, but `incorporate_feedback` lets it change over time.
- **Model-based RL estimates the world, then plans.** Count transitions, normalize them into probabilities, and run value iteration on the estimated MDP. The result is optimal for the estimate, and it improves as exploration covers more state-action pairs.
- **Model-free RL learns the Q-values directly.** $\pi(s)=\arg\max_a Q(s,a)$, so knowing $Q$ is enough to act. Monte Carlo averages full-rollout utilities. The utility recurrence $u_t = r_t + \gamma u_{t+1}$ makes this a backwards pass at episode end.
- **Bootstrapping removes the wait for episode end.** SARSA replaces the tail of the utility with $\gamma Q_\pi(s',a')$ and nudges $Q$ toward that target with a learning rate. It gets updates sooner but does not estimate a better policy.
- **On-policy vs off-policy is one line of code.** SARSA uses the action the agent will actually take next (`get_action`). Q-learning uses the greedy action (`pi`), i.e. $\max_{a'}Q(s',a')$. That gives $Q^*$ while still following an exploratory policy.
- **Exploration costs reward now.** The explore phase scored about $-9$ and the exploit phase about $-6.6$. Epsilon-greedy balances the two with a single knob.

## Detailed Notes

### Review: MDPs and the Recurrences [00:00–11:00]
- An MDP specifies a start state, successors (action, probability, reward, next state), an `is_end` test, and a discount $\gamma$. Running example: flaky tram, locations 1 to 10. Walking goes $i\to i+1$ at cost 1 (reward $-1$). The tram goes $i\to 2i$ at cost 2 but fails 40% of the time, leaving you in the same state.
- Graph view: state nodes (the agent decides) and chance nodes (nature decides). Rewards are collected on transitions.
- A solution is a policy (state to action), because transitions are random and a fixed action sequence is not enough. A rollout follows the policy and samples successors. Utility is the discounted sum of rewards. The value of a policy is its expected utility.
- Recurrences, restated as a visual:
  - $V_\pi(s)=Q_\pi(s,\pi(s))$ and $Q_\pi(s,a)=\sum_{s'}T(s,a,s')\,[R(s,a,s')+\gamma V_\pi(s')]$
  - $V^*(s)=\max_a Q^*(s,a)$, $Q^*$ defined the same way with $V^*$, and $\pi^*(s)=\arg\max_a Q^*(s,a)$.
- Q-value: the value of taking action $a$ in $s$ and then following the policy. Once you can write a crisp definition of a quantity, you can write it in terms of other quantities, and that is all policy evaluation and value iteration do in code.

### The RL Setting and the Agent Interface [11:00–29:00]
- Question: can we find the optimal policy if we do not know the MDP? Loop: the agent produces an action, the environment returns a reward and an observation. Good agents try actions, find the good ones and keep doing them (they are "reinforced").
- In an MDP you do not know the outcome of a die roll but you know the probabilities are 1/6. In RL you do not even know the probabilities.
- Simplification: the environment is backed by an MDP and the observation is the full state. Real life gives partial observations (POMDPs), which are out of scope, though the algorithms next time generalize.
- "Agent" here means an RL algorithm, not an LLM agent. Interface: `get_action(state)` and `incorporate_feedback(state, action, reward, next_state, is_end)`.
- `StaticAgent` wraps a fixed policy and ignores feedback. `simulate` runs the agent for several trials: ask for an action, sample a successor from the MDP, send feedback back. With tram-if-possible one rollout had utility $-10$.
- Policy vs agent: a policy is static, an agent is dynamic. Student questions: costs are negated rewards, and the goal transition is just another reward. Reward only at the end is a sparse-reward problem. The agent can be seen as "changing the policy dynamically" (confirmed).
- Four algorithms preview: model-based value iteration, model-free Monte Carlo, SARSA, Q-learning.

### Model-Based Value Iteration [24:35–45:30]
- Three stages: (1) explore with an exploration policy and estimate the MDP, (2) compute the optimal policy of the estimated MDP with value iteration, (3) exploit that policy.
- Exploration policy `walk_tram`: choose uniformly among valid actions (from state 6 the tram would overshoot 10, so only walk).
- `EstimatedMDP` starts empty and stores the start state, rewards keyed by $(s,a,s')$, transition counts $N(s,a,s')$, and a set of end states. `incorporate_feedback` records the start state, the reward, increments one count and adds to the end set if needed.
- Successors are computed lazily from counts: $\hat T(s,a,s')=N(s,a,s')/\sum_{s''}N(s,a,s'')$.
- Example after 10 rollouts: tram from state 2 went to 2 twice and to 4 five times, so $\hat T=2/7, 5/7$ rather than the true 0.4/0.6. Small samples give noisy estimates. The agent's internal MDP converges to the truth only if the exploration policy tries all valid actions.
- Value iteration on the estimate gave the optimal policy in the live run. With a different random seed it was wrong, so the result is stochastic. A policy that is optimal for a wrong MDP is wrong. Exploration scored about $-9$ and exploitation about $-6.6$.
- Practical notes: no need for strict phases (keep refining the MDP, re-run value iteration, shift gradually from exploration to exploitation). Unseen states at exploit time need a fallback (random action). States, transitions and rewards are discovered incrementally and not known up front.

### Model-Free Monte Carlo [45:30–1:06:00]
- Observation: the MDP was only a means to an end. $\pi^*=\arg\max_a Q^*$, so only $Q$ is needed. Model-free methods estimate the policy or $Q$ without estimating $T$ and $R$.
- Idea (same as policy evaluation by rollouts): roll out and average utilities. Per-step utility for a rollout (walk, tram, tram) with $\gamma=1$: $u_0=-1-2-2$, $u_1=-2-2$, $u_2=-2$.
- Recurrence: $u_t = r_t + \gamma\,u_{t+1}$, with $u_T=0$. This allows a backward pass over the stored rollout.
- Policy for rollouts: epsilon-greedy. With probability $\epsilon$ (say 0.1) take an exploration action, otherwise take the argmax of the current $Q$. Larger $\epsilon$ means more exploration.
- Data structures: `sum_utilities[s][a]`, `counts[s][a]` and the current rollout buffer. $Q(s,a)=\text{sum\_utilities}/\text{counts}$. Feedback arrives one step at a time, so the full sequence is needed before utilities can be computed. At episode end, walk backwards, add $u_i$ to each pair's sum, increment counts and reset.
- Q is not an MDP, but "a compiled version of it" that says what each action is worth. Model-free vs model-based: it may be easier to learn what to do than to predict everything that will happen (the tennis example). MDPs say what happens if you act, and recent interest in **world models** (with foundation models) is a push back toward model-based. The instructor calls this an ongoing debate.
- Caught by a student: Monte Carlo estimates $Q_\pi$ of the current policy, not $Q^*$. The instructor admits it. The $\arg\max$ of $Q_\pi$ gives one step of **policy improvement**, which can be iterated. Score about $-9$ for 20 trials.
- Limitation: "in life, you only get one rollout." Waiting until the episode ends is too late.

### SARSA and Bootstrapping [1:06:00–1:12:00]
- Update before the rollout ends. The utility needs the future, so combine the immediate reward with the model's own estimate of the future.
- Monte Carlo target: $u=r_0+\gamma r_1+\gamma^2 r_2+\dots$. Bootstrapped target: $u=r+\gamma Q_\pi(s',a')$.
- Update with learning rate $\eta$: $Q_\pi(s,a)\leftarrow Q_\pi(s,a)+\eta\,[\,r+\gamma Q_\pi(s',a')-Q_\pi(s,a)\,]$. If the target equals the estimate nothing moves, if it is larger the estimate moves up.
- Name: the update uses $(s,a,r,s',a')$. The agent samples $a'$ by calling `get_action` on $s'$, so it uses the epsilon-greedy policy that it actually follows.
- In the demo it scored about $-9.6$, similar to Monte Carlo. SARSA is on-policy and estimates $Q_\pi$, so it does not get a better policy, only earlier updates.

### Q-Learning and Off-Policy Learning [1:12:00–1:17:00]
- On-policy: the $Q$ you estimate belongs to the policy you follow. To estimate the optimal policy while exploring you need off-policy learning: estimate $Q^*$ without following the optimal policy, which is unknown.
- Q-learning differs from SARSA only in the target. SARSA uses $Q(s',a')$ for the sampled $a'$. Q-learning uses $\max_{a'}Q(s',a')$ (in code `self.pi` instead of `get_action`).
$$Q^*(s,a)\leftarrow Q^*(s,a)+\eta\,\big[r+\gamma\max_{a'}Q^*(s',a')-Q^*(s,a)\big]$$
- The Q-learning class overrides only `incorporate_feedback`. The instructor says he rushed this part and will review it next time.

### Summary and What's Next [1:17:00–1:18:08]
- Recap: RL learns the optimal policy by interacting with the environment instead of being given the MDP. The contract is an agent that acts and incorporates feedback. The four agents are model-based VI, model-free Monte Carlo, SARSA (bootstrapping) and Q-learning ($Q^*$).
- All of this uses tabular Q-values indexed by state. Next time: huge state spaces where you cannot see all states.

## Notable Quotes
- "Reinforcement learning really is the metaphor for life... in reinforcement learning, we don't even know what the probabilities will be." [13:10, 13:44]
- "The main difference between a policy... and an agent... is that the policy is something that's static... whereas an agent, in other words an RL algorithm... can change over time." [20:48]
- "In life, you only get one rollout... you're gonna be 100 years old and you're gonna look back across your life and you're gonna estimate the Q values and it'll be sort of too late." [01:05:53]
- "Q-learning and SARSA are basically the same algorithm... the only difference here is that now I'm using pi instead of getAction." [01:13:18, 01:13:54]

## Concepts Introduced
- [[Reinforcement Learning]] — learning a policy from interaction when the MDP is unknown
- [[RL Agent]] — object with `get_action` and `incorporate_feedback`; a dynamic policy
- [[Model-Based Reinforcement Learning]] — estimate the MDP from feedback, then plan
- [[Estimated MDP]] — MDP built from transition counts and observed rewards
- [[Value Iteration]] — compute $V^*$ and $\pi^*$ with a max over Q-values
- [[Q-Function]] — value of taking an action in a state and then following a policy
- [[Model-Free Monte Carlo]] — average rollout utilities to estimate $Q_\pi$
- [[Epsilon-Greedy]] — explore with probability $\epsilon$, otherwise act greedily on $Q$
- [[Exploration vs Exploitation]] — explore phase costs reward now, exploit phase collects it
- [[Bootstrapping in RL]] — target = reward + discounted current estimate of the future
- [[SARSA]] — on-policy bootstrapped update using $(s,a,r,s',a')$
- [[Q-Learning]] — off-policy update toward $r+\gamma\max_{a'}Q(s',a')$
- [[On-Policy vs Off-Policy]] — estimating the policy you follow vs a different policy
- [[Policy Improvement]] — take the argmax of $Q_\pi$ for a better policy
- [[World Model]] — an explicit model of environment dynamics, the modern model-based push

## Connections to Other Lectures
- **CS221 07 (Markov Decision Processes):** supplies the MDP, policy evaluation, value iteration and the Q/V recurrences that this lecture assumes are known.
- **CS221 09 (Policy Gradient):** next lecture, covers huge state spaces by learning policies directly.
- **CS221 11 (Games II):** reuses TD learning, the bootstrapped update seen here as SARSA and Q-learning.
- **CS221 05 (Search I):** dynamic programming recurrences are the model-based counterpart.
- **CS224R (Deep RL):** policy gradients, actor-critic and off-policy methods extend this tabular setup with function approximation.
- **CS4756 (Robot Learning):** model-based vs model-free trade-offs matter in robotics, where data is expensive.
- **CME295 / CS336:** RL-style training of language models builds on the same agent-environment loop.

## Open Questions
- How can the agent decide when to stop exploring, and how fast should $\epsilon$ decay?
- How much data does an estimated MDP need before its optimal policy matches the true one?
- Is model-free or model-based better when the state is complex? The instructor calls it an ongoing debate with world models.
- What does an agent do when it meets a state it never saw during exploration?
- How do these tabular methods scale to state spaces too large to enumerate (next lecture)?
