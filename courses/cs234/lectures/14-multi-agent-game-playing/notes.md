---
type: Lecture Notes
title: "Multi-Agent Game Playing"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "14"
video: https://youtube.com/watch?v=UgANzoWc0nc
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture14post.pdf
tags: [reinforcement-learning, monte-carlo-tree-search, uct, alphago, alphazero, self-play, model-based, planning, games]
timestamp: 2024-05-20T00:00:00Z
---

# Multi-Agent Game Playing

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=UgANzoWc0nc)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture14post.pdf)

## TL;DR
The lecture (deck title: "Monte Carlo Tree Search") shifts from learning a policy for the whole state space to spending computation on the decision in the *current* state. With a known or learned model, it builds up from simple Monte Carlo rollout search (one step of policy improvement over a rollout policy), to exact expectimax trees (cost $(|S||A|)^H$), to Monte Carlo Tree Search, which samples next states instead of enumerating them. Upper Confidence Tree (UCT) search treats each tree node as a bandit to steer which actions get expanded. The second half covers AlphaGo / AlphaZero for Go: self-play, one network with policy and value heads, a modified UCT that uses the policy prior and the value head at leaves, a visit-count policy at the root, and supervised training of the network on the search results. The lecture closes with ablations showing that architecture and test-time MCTS each matter a great deal. The instructor frames the whole thing as "reinforcement learning for computation".

## Key Takeaways
- **Decide for now, not for everywhere.** Instead of computing $\pi$ or $Q$ over the whole state space, spend computation on the sub-MDP rooted at the current state $s_t$. This is justified in huge domains (Go, monetary policy) where most states will never be visited.
- **Rollout search is one step of policy improvement.** Simulate $K$ episodes per action under a simulation policy $\pi$ with a model, average the returns to get $Q(s_t,a)\to q_\pi(s_t,a)$, and act greedily. This beats $\pi$ but does not reach $Q^*$ unless $\pi$ is near-optimal.
- **Sampling breaks the branching in states, UCT addresses branching in actions.** An expectimax tree has size $(|S||A|)^H$. MCTS replaces the expectation over next states by a sample average, which concentrates quickly. It still must pick among actions, so UCT puts a UCB bandit at every node and grows an unbalanced, best-first tree.
- **MCTS suits long horizons with large state spaces and small action spaces.** For small, short problems, plain dynamic programming (about $S^2AH$) is better. Large action spaces are only partly solved by UCT, since every arm must be tried once before the bonus ranks them.
- **Self-play gives dense rewards and an automatic curriculum.** Against a copy of itself the agent wins about half the time even in a win/lose game with a single terminal reward, so there is signal for improvement. The opponent improves in lockstep, and only compute is the bottleneck.
- **AlphaZero = MCTS guided by a network, with the network trained on MCTS outputs.** A single network outputs $(p, v)$. The policy prior biases expansion, the value head replaces rollouts at leaves, the root visit counts give the move distribution, and the network is regressed onto root policies and the game outcome $z$.
- **Both the network and the search matter.** The same data trained into a dual-head ResNet gives a large Elo gain over separate-head CNNs. Dropping MCTS at evaluation time is far worse even after 40 days of training. The learned play also departs from human strategy.

## Detailed Notes

### Warm-up: UCB when the reward model is known [00:00–05:40]
The refresh poll asked about upper confidence bounds. UCB balances uncertainty from limited data against acquiring reward, and it applies to both bandits and MDPs. The third statement (if the reward model is known there is no benefit to UCB) is true only for bandits: with no state and no dynamics, knowing the reward means you simply pick the best arm (show the customer ad A if you know they prefer it). In an MDP it is generally false. Even with a known reward function you do not know the dynamics, so you cannot compute the value function, and driving users into states where they click or purchase is the hard part. Today UCB reappears inside tree search even though much of the world is known.

### Setup: computation for the current state [06:44–10:40]
Context: DeepMind's 2016-2019 results on Go arrived about a decade earlier than expected (chess and checkers were done much earlier). The instructor calls this "reinforcement learning for computation". So far the course computed a policy or $Q$ for all states. The new idea is local computation: if the state space is enormous, focus on the right action for the state you are in. The quiz and project logistics are skipped here.

**Simple Monte Carlo search.** Given a model $M_v$ (dynamics plus reward, true or estimated) and a simulation policy $\pi$, for each action $a$ simulate $K$ episodes from the real state $s_t$:
$$Q(s_t,a)=\frac1K\sum_{k=1}^K G_t^k \xrightarrow{P} q_\pi(s_t,a),\qquad a_t=\arg\max_a Q(s_t,a).$$
The tree is: root, one action, next state $s'$, then follow $\pi(s')$ to a terminal state. This is a single policy-evaluation per action followed by one step of policy improvement. A student asked whether it is optimal. It works for any $\pi$, but unless $\pi$ is near optimal you get a better policy than $\pi$, not $Q^*$. The rollouts also yield data that other RL methods could use (simulation-based search = simulate from now with the model, then apply model-free RL to the simulated episodes).

### Expectimax trees and why they blow up [13:40–19:00]
A forward-search (expectimax) tree is Bellman backups unrolled from the current state:
$$Q^*(s,a)=R(s,a)+\gamma\sum_{s'}P(s'|s,a)\max_{a'}Q^*(s',a').$$
State nodes become probability-weighted averages, action nodes become maxes, expanded until a terminal state or fixed horizon $H$ with rewards tracked along the way. It avoids solving the whole MDP, but the size is $(|S||A|)^H$, intractable for Go or Mountain Car with 100 to 1000 steps. A student asked about huge state spaces where the same board is rarely seen twice. This is handled by sampling, not by sharing states.

The key observation: an expectation over next states can be approximated by an average of a modest number of samples (100 samples approximate the mean well even with $10^{10}$ states), because averages concentrate quickly.

### Monte Carlo Tree Search [19:00–24:45]
MCTS builds a tree rooted at $s_t$, samples actions and next states, runs $K$ simulated episodes from the root, expands different parts of the tree rather than always following one $\pi$, and finally takes the real action $a_t=\arg\max_a Q(s_t,a)$ at the root. It works because it approximates expectations with averages.

The check-your-understanding on when to use MCTS (marked F, F or debatable, T on the slide):
- **Short horizon, small $S$ and $A$:** not a good fit. Use value iteration or Bellman backups, roughly $S^2AH$ with no exponential dependence.
- **Long horizon, large $S$, small $A$:** good fit, since sampling replaces the enumeration of $S$.
- **Long horizon, large $A$, small $S$:** debatable. Sampling fixes only the expectation over states. Plain MCTS still has to consider all actions for the max, so extra machinery is needed.

### Upper Confidence Tree (UCT) search [24:45–35:10]
UCT (around 2007-2008, used for Go from then on) is the first of the "use RL to optimize computation" ideas. Even though the MDP is known and Bellman backups would be exact, the point is to choose *where to fill in the tree*. Each tree node is its own multi-armed bandit (many bandits kept in memory), with a UCB over each arm. At node $i$:
$$Q(s,a,i)=\frac1{N(i,a)}\sum_{k=1}^{N(i,a)}G_k(i,a)+c\sqrt{\frac{\log N(i)}{N(i,a)}},\qquad a_i^k=\arg\max_a Q(s,a,i).$$
Here $N(i,a)$ is how many times action $a$ was taken at node $i$ and $G_k(i,a)$ is the $k$-th Monte Carlo return from there. The simulation policy therefore changes from episode to episode.

Caveat raised by the instructor: UCB's guarantee relied on unbiased reward samples of a fixed arm (Hoeffding). Here the returns from a node come from changing downstream behaviour, and downstream actions need not be optimal, so the average is only a loose approximation of $Q^*$. It is "slightly suspicious" that this works, but it is implementable and effective. Promising branches (+100, +100, +90 versus -10) get expanded more, producing unbalanced trees that fill in selectively. Large action sets remain a problem: with a million actions every arm looks optimistic until tried once, so each must be sampled once.

The slide lists the benefits: highly selective best-first search, dynamic state evaluation (unlike DP), sampling to break the curse of dimensionality, works with black-box (sample-only) models, anytime, parallelisable.

### Case study: Go and self-play [35:10–50:15]
Go: a 2500-year-old game, a grand challenge for AI. Black and white alternately place stones, surrounded stones are captured, more territory wins. Played on 19x19, with 9x9 used by early researchers (the instructor mentions David Silver's work around 2008-2009). A short DeepMind documentary clip about AlphaGo and Lee Sedol was shown (the video did not play reliably). The instructor stresses that its strategies differed from human play, and mentions recent work (Been Kim) on teaching grandmasters from AlphaGo-style strategies.

Why expectimax does not apply: Go is a two-player zero-sum game, so successor nodes are a minimax problem, not an expectation. The rules and dynamics are known, and everything is deterministic once moves are chosen. What is uncertain is the opponent's strategy and what the best play is. There is also no intermediate reward, only a single 0/1 reward at the end of the game, which makes credit assignment hard.

AlphaGo / AlphaZero features listed: self-play, strategic computation, highly selective best-first search, power of averaging, local computation, and learned and updated heuristics.

**Self-play.** Two copies of the same agent play, each computing its best move with the same algorithm, so no humans are needed. Poll: is reward density high or low? It is high. Against a much stronger or weaker opponent you nearly always lose (or win), so the reward is near zero (or saturated), which carries little signal. Against an equal-Elo opponent (yourself) you win about half the time, so a 0/1 game gives informative outcomes. It is effectively an automatic curriculum: both agents start terrible and improve together. If each round yields something like one step of policy improvement, the agent ratchets upward. Self-play also plugs the agent in as the simulator for the "dynamics" (the opponent). It does not apply when the opponent is nature, e.g. patient responses to treatment.

Q&A: if you only play yourself, will a novel opponent break you? Hopefully training converges towards a minimax policy, which is the point of getting to grandmaster level and beyond. Stochastic games like poker use different algorithms (Brown and Sandholm's poker agents, 2019).

### AlphaZero search for one move [50:15–1:03:30]
One network $f_\theta(s)=(p(s,\cdot),\,v(s))$ takes the board (a stack of recent positions, because Go rules restrict repeated positions) and outputs both a distribution over actions and a value estimate. Treat it as given for now. To pick one real move the agent runs a large simulation budget (the instructor recalls about 160,000 per move) from the root:
1. **Select.** At each node pick $\arg\max_a\,[Q(i,a)+U(i,a)]$. The bonus is $U(i,a)\propto \dfrac{p(s,a)}{1+N(i,a)}$ (the lecture presents it as proportional to the prior with a count-based decay). Compared with UCT: a learned prior $p$ biases which actions are tried, which helps with enormous action sets. It decays as $1/N$ rather than $1/\sqrt N$, i.e. much more aggressive shrinkage and less exploration of poor actions.
2. **Alternate players.** After a move the roles flip and the opponent selects its own $\arg\max Q+U$ with the same network parameters. The tree thus mimics a minimax tree, with each level maximizing for its player.
3. **Evaluate at a leaf.** Instead of rolling out to the end, plug in $v(s)$, which can also stand in for outcomes after about 700 moves. (This differs from UCT, which uses real returns.)
4. **Back up.** Update $Q(i,a)=\frac1{N(i,a)}\sum_{s'}v(s')$ over all leaf values reached through that edge, along all ancestors up to the root.

(The instructor flags uncertainty about whether counts and $Q$ are per node or per state: the same board can occur at different tree nodes in chess or checkers, and $p$ must be per state to generalize.)

**Move selection at the root.** After all simulations form a policy from visit counts, $\pi(a|s_{root})\propto N(s_{root},a)^{1/\tau}$, with temperature $\tau$ (on the slide the exponent is $1/\tau$; the instructor was unsure of the sign on the board). $\tau=1$ gives proportions of visits, smaller $\tau$ sharpens towards the argmax, larger $\tau$ spreads out the distribution. Sample a real move from it, then the opponent does the same, until the game ends with outcome $z$. Games are truncated if the outcome is clearly decided, and the process is fully automated, running billions of times.

### Training the network and the evaluation [1:03:30–1:12:30]
After a game, every visited state $s$ gives a supervised example: the target policy is the root visit-count policy computed at that state and the target value is the final outcome $z$ (same $z$ for every state in the game). The network is trained to predict both, with a shared representation (about 40 layers; the earlier AlphaGo used separate policy and value nets). Nothing forces the heads to agree, only the hope that shared features help. The loop runs for a very long time (the final version trained for 40 days on many TPUs). At test time MCTS is still run on top of the network.

Evaluation questions on the slides, with the Nature 2017 figures:
- **Architecture.** With the same data, a separate-head CNN versus a dual-head ResNet differed by roughly 3,000 to 4,500 Elo. Deep learning advances matter in RL.
- **Impact of MCTS.** The raw network without search (Elo for AlphaGo Zero, AlphaGo Master which beat Lee Sedol, and the original AlphaGo) is much worse. That last-mile local computation is essential even with an excellent network.
- **Human data.** AlphaGo Zero used no human data or supervised learning, only known game rules, and was worse at predicting human moves than earlier systems, evidence that it found non-human strategies. Training required enormous compute.

### Wrap-up: RL to prioritize computation [1:12:30–1:13:20]
The same idea of using RL to decide which computations to spend, in huge search spaces, shows up in DeepMind's AlphaTensor (searching for algorithms). The slide's last item asks why UCT is "slightly strange": there is no real exploration/exploitation problem inside simulated episodes, since simulation is free. UCB minimizes regret within the rollouts, but that is not really what you want (T, T but not a good idea on the check-your-understanding). This ties to metalevel reasoning (Hay, Russell, Tolpin, Shimony 2012).

## Notable Quotes
- "It's really reinforcement learning for computation." [07:42]
- "You can approximate an expectation by an average, and that tends to concentrate really quickly." [18:41]
- "Self-play means you're matched at the same level... you'd win about half the time, so that's really good density for something that is a zero-one game." [44:35]
- "It really is important to do this last mile of additional computation, even after you have these really, really good neural networks." [1:11:19]
- "These methods really are helping agents to discover strategies that are not necessarily the ones that are used by humans." [1:12:15]

## Concepts Introduced
- [[Simulation-Based Search]] — plan for the current state by simulating episodes with a model and applying model-free RL to them
- [[Simple Monte Carlo Search]] — roll out a simulation policy for each action and pick the best mean return (one step of policy improvement)
- [[Expectimax Tree]] — forward-search tree with averages at state nodes and maxes at action nodes; size $(|S||A|)^H$
- [[Monte Carlo Tree Search]] — build a search tree from the current state by sampling next states and expanding selectively
- [[Upper Confidence Trees]] — UCT, a UCB bandit at every tree node selecting which action to simulate
- [[Self-Play]] — the agent plays itself, giving dense reward and an automatic curriculum
- [[AlphaZero]] — a single policy and value network combined with MCTS and trained on its own search results
- [[Policy-Value Network]] — one network with two output heads for action probabilities and state value
- [[Policy Prior Exploration Bonus]] — AlphaZero's $Q+U$ rule with a bonus proportional to the prior and decaying as $1/N$
- [[Root Visit-Count Temperature]] — final move distribution $\propto N(s,a)^{1/\tau}$
- [[Curriculum Learning]] — training on tasks of matched difficulty, which self-play provides automatically
- [[Reward Density]] — how often a game yields informative outcomes; about half wins under self-play
- [[Zero-Sum Game]] — two-player win/lose game whose search tree is minimax rather than expectimax
- [[Minimax Equilibrium]] — optimal play when both players alternately maximize their own value
- [[Model-Based Planning]] — using a known or learned dynamics and reward model to compute decisions
- [[Rollout]] — a simulated episode from a state under a simulation policy

## Connections to Other Lectures
- **Lecture 02 (Tabular MDP Planning):** the expectimax tree is the Bellman backup unrolled, and for small problems value iteration at roughly $S^2AH$ beats search.
- **Lecture 03 (Policy Evaluation):** Monte Carlo rollout returns estimate $q_\pi$, and rollout search adds one step of policy improvement.
- **Lectures 11-13 (Exploration):** UCB reappears inside UCT as a bandit at each node, with the twist that simulation has no real exploration cost.
- **Lecture 15 and 16:** revisit MCTS and AlphaZero (visit-count temperature, self-play) and AlphaTensor.
- **cs224r:** lecture 11 (model-based RL) covers planning with learned models.
- **cs4756:** tree search and planning in robotics, with the model assumed available.

## Open Questions
- UCT's regret argument assumes stationary arms, but the returns at a node depend on changing downstream policies. When is the bandit analogy justified, and is regret the right objective when simulation is free?
- Self-play converges toward minimax only in zero-sum, deterministic, perfect-information games. How far do the ideas extend to stochastic or partially observed games (poker), or to non-game domains?
- How should the exploration-bonus decay ($1/N$ versus $1/\sqrt N$) and the temperature $\tau$ be chosen, and what is lost by exploring less?
- Plain MCTS does not solve the action-branching factor; how much of AlphaZero's gain comes from the policy prior versus the value head?
- What does it take to drop the known rules of the game (the later MuZero line the instructor mentions)?
