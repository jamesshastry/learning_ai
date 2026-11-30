---
type: Lecture Notes
title: "Games II"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "11"
video: https://youtube.com/watch?v=9CKRoKFdS5Y
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=td_learning
tags: [games, temporal-difference-learning, self-play, reinforcement-learning, simultaneous-games, minimax-theorem, nash-equilibrium, game-theory]
timestamp: 2025-10-27T00:00:00Z
---

# Games II

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=9CKRoKFdS5Y)
**Lecture material:** [Executable lecture: TD learning](https://stanford-cs221.github.io/autumn2025-lectures/?trace=td_learning)

## TL;DR
The lecture has two halves. First, it replaces the hand-coded evaluation functions of last lecture with a learned one. TD learning estimates $V_\pi(s)$ from experience $(s,a,r,s')$ by bootstrapping. In games the successor function is known, so a value function is enough to read out a policy. The agent takes the argmax and the opponent the argmin, both using the same function (self-play). Examples are Samuel's checkers, TD-Gammon and AlphaGo Zero. Second, it moves from turn-based to simultaneous games, where the game tree breaks down. For zero-sum games, von Neumann's minimax theorem says that with mixed strategies it does not matter who moves first, so revealing your optimal mixed strategy costs nothing. For non-zero-sum games, such as the prisoner's dilemma, only Nash equilibria (stable, not necessarily optimal) are guaranteed to exist.

## Key Takeaways
- **TD learning is to $V_\pi$ as SARSA is to $Q_\pi$.** The update uses the target $r+\gamma V(s';w)$, a squared loss and a gradient step. It is on-policy (no max over actions) and bootstraps (the target contains the model itself).
- **Knowing the MDP changes why we use RL.** In games $T$ and $R$ are known, so the policy is $\arg\max_a V_\pi(\text{Succ}(s,a))$ and no $Q$-values are needed. RL is used because the state space is exponential and value iteration is infeasible. Function approximation is what shrinks the problem.
- **Self-play handles two players with one function.** The agent maximizes $V_\pi(\text{Succ}(s,a))$ and the opponent minimizes it. Once you know what is good and bad, you can play either side.
- **More compute means less feature engineering.** Samuel's checkers (1959) used smart features, a linear function and intermediate rewards. TD-Gammon (1992) used simple features, a neural net and no intermediate rewards. AlphaGo Zero used raw stone positions, a deep net and Monte Carlo Tree Search.
- **Simultaneous games need mixed strategies.** With pure strategies, going second is never worse: $\max_a\min_b V\le\min_b\max_a V$. In two-finger Morra it is $-3$ versus $2$.
- **Minimax theorem (von Neumann, 1928).** For finite zero-sum simultaneous games, $\max_{\pi_A}\min_{\pi_B}V=\min_{\pi_B}\max_{\pi_A}V$ over mixed strategies. The proof is LP duality, and the optimal strategies can be computed by linear programming.
- **Non-zero-sum games give Nash equilibria.** No player gains by deviating alone. Nash's theorem (1950) guarantees at least one in any finite game. There can be several, with different values, and none need be optimal. In the prisoner's dilemma the unique equilibrium (both testify) is worse for both players than mutual refusal.

## Detailed Notes

### Review of Games I and the Motivation [00:00–03:05]
- Minimax: at max nodes the agent maximizes, at min nodes the opponent minimizes. The example tree has value 1.
- Speed-ups from last time. Alpha-beta pruning is exact and keeps lower and upper bounds, so a subtree can be skipped once the intervals do not overlap (the "15" leaf is never visited). Evaluation functions are approximate and bring in domain knowledge, for example the chess heuristic combining material, mobility and center control.
- Those were manual heuristics. Today's question is whether the evaluation function can be learned, using reinforcement learning (TD learning).

### Refresher: $V_\pi$, $Q_\pi$, SARSA and Policy Read-out [03:05–13:25]
- $V_\pi(s)$ is the expected utility of following $\pi$ from $s$. $Q_\pi(s,a)$ takes action $a$ first and then follows $\pi$.
- SARSA is on-policy, because it estimates $Q_\pi$ rather than the optimal $Q$. It bootstraps: the target is the immediate reward plus an estimate of future reward, not the full rollout return. The $Q$ estimate is nudged toward the target by a learning rate. The tram demo runs the RL interface `get_action` / `incorporate_feedback`.
- From $Q_\pi$ you can read out a policy with $\pi_{\text{new}}(s)=\arg\max_a Q_\pi(s,a)$. This is one step of policy improvement, a myopic optimization over the next action.
- From $V_\pi$ alone you can compute $Q_\pi(s,a)=\sum_{s'}T(s,a,s')(R(s,a,s')+\gamma V_\pi(s'))$ and then argmax. This needs the MDP. In general, state values do not say which action leads where, and this is why the general RL treatment used SARSA and Q-learning.
- In games the rules are known and (for chess and Go) the transitions are deterministic and fully observed. The sum collapses, and the reward is zero until the end, so $\pi_{\text{new}}(s)=\arg\max_a V_\pi(\text{Succ}(s,a))$.
- Objection: if we know the MDP, why not do value iteration? Because for any game bigger than tic-tac-toe the number of states is exponential. So RL is used not because the MDP is unknown, but because function approximation reduces the effective number of states.

### TD Learning [13:25–24:10]
- Slogan: TD learning is to $V_\pi$ as SARSA is to $Q_\pi$. $V$ only needs a state argument, which simplifies things because the action-to-successor map is known.
- Use function approximation $V(s;w)$. In deep RL this is called a **value network**.
- For each experience $(s,a,r,s')$: prediction $V(s;w)$, target $r+\gamma V(s';w)$, loss $L(w)=(V(s;w)-(r+\gamma V(s';w)))^2$, update $w\leftarrow w-\alpha\nabla_wL(w)$.
- The target also depends on $w$, but it is treated as a constant (detached, as in the computation-graph lecture). The gradient is the difference times $\nabla_wV(s;w)$.
- Code (`TDLearning` on the flaky tram MDP): with probability $\epsilon$ explore, otherwise act on `pi`, which computes $Q$ from $V$ using the MDP's transitions. This is the only place the MDP is used. The tabular update is `V[s] += lr * (target - predicted)`. Predicted 0 and target $-1$ with rate 0.1 moves $V(1)$ to $-0.1$.
- Rule of thumb: a max over actions suggests off-policy or Q-learning. Without one it is probably on-policy. A target containing the model itself signals bootstrapping.

### Adapting TD Learning to Games and Self-Play [24:10–33:00]
- The deterministic transition and the end-of-game reward are special cases. The real difference is two players.
- **Self-play:** both players share one $V_\pi$. $\pi_{\text{agent}}(s)=\arg\max_aV_\pi(\text{Succ}(s,a))$ and $\pi_{\text{opp}}(s)=\arg\min_aV_\pi(\text{Succ}(s,a))$.
- Backgammon: pieces move around the board and off it. Dice set the move distances. Landing on a single opposing piece sends it to the bar, and you cannot land on a point holding more than one opposing piece. Stacking pieces keeps them safe.
- Dice add randomness. The rollout is $\pi_{\text{dice}}\to\pi_{\text{agent}}\to\pi_{\text{dice}}\to\pi_{\text{opp}}\to\cdots$. TD learning learns agent and opponent together, while $\pi_{\text{dice}}$ is fixed. The dice come before each move because the move depends on the roll.
- The state is turned into a feature vector, for example "number of O's in column 0 equals 1", "O's on the bar", "fraction of O's removed" and "whose turn". Then use a linear value function $V(s;w)=\phi(s)\cdot w$ or an MLP on $\phi(s)$, and apply TD learning.

### Historical Examples [33:00–37:50]
- **Checkers, Arthur Samuel, 1959:** one of the earliest uses of self-play. Compute was limited (an IBM 701 with 9 KB of memory), so it needed engineered features, a linear value function and intermediate rewards, to avoid the delayed-reward problem. It also used alpha-beta pruning with domain heuristics, and reached amateur level. (The transcript says "chess" at one point, but the lecture material and the context say checkers.)
- **TD-Gammon, Gerald Tesauro, 1992:** self-play for about a million games, fairly simple features, a neural network, no intermediate rewards. It reached human expert level and gave new insights into opening moves.
- **AlphaGo Zero:** self-play for about five million games, raw stone positions, a deep network, no intermediate rewards, plus Monte Carlo Tree Search (a less greedy policy than one-step lookahead). It beat the 2016 AlphaGo that had beaten Lee Sedol and also provided new insights.
- Trend: with more data and compute, you engineer features less.

### Simultaneous Games and Single-Move Payoff Matrices [37:50–49:15]
- Rock-paper-scissors: players move at once, so a game tree cannot say who maxes and who mins. Poll: can you play optimally while revealing your strategy? The answer depends on which strategies are allowed.
- **Two-finger Morra:** A and B each show one or two fingers. Both show 1: B pays A $2. Both show 2: B pays A $4. Otherwise A pays B $3. A wants matching, especially on 2, but always playing 2 invites B to play 1.
- **Single-move simultaneous game:** no state, two players, and a payoff matrix $V(a,b)$ giving A's utility, with B's being $-V(a,b)$. Here $V(1,1)=2$, $V(1,2)=V(2,1)=-3$, $V(2,2)=4$.
- A **pure strategy** is a single action (a deterministic policy). A **mixed strategy** is a distribution $\pi(a)$ over actions. Game value: $V(\pi_A,\pi_B)=\sum_a\sum_b\pi_A(a)\pi_B(b)V(a,b)$, since the choices are independent.
- Worked values: both uniform gives 0. A always 1 against uniform B gives $-0.5$. A always 2 against uniform B gives $+0.5$. Uniform A against B always 1 gives $-0.5$. Uniform A against B always 2 gives $+0.5$.
- Students tried to play a few rounds. The instructor notes that an iterated game would have state (history), so it is a different game.

### Solving Zero-Sum Simultaneous Games: the Minimax Theorem [49:15–1:05:55]
- A maximizes and B minimizes the same $V$ at the same time. To break the jam, let someone go first.
- **Pure strategies:** if A goes first, B counters and the value is $-3$. If B goes first, A matches and B then picks 1, so the value is 2. Going second is no worse: $\max_a\min_bV\le\min_b\max_aV$ ($-3\le 2$). The second mover gets information, and there is no state, so nothing is lost by waiting.
- **Mixed strategies:** A announces a distribution, not the realized coin flip. Against uniform A, B's payoff for playing 1 is $-0.5$ and for playing 2 is $+0.5$, so B (the minimizer) plays 1. The lecturer briefly muddled which action this is, then corrected it. In general the second player can always respond with a pure strategy, since the payoff is a weighted average and the best response is the smaller entry.
- Let A go first with $\pi_A=[p,1-p]$. Against B's pure action 1 the value is $5p-3$. Against 2 it is $-7p+4$. A maximizes over $p$ the min of these. Setting them equal gives $5p-3=-7p+4$, so $p=7/12$ and the value is $-1/12$. This favors B, since B moves second.
- Letting B go first gives the same result: $7/12$ on action 1 for B and value $-1/12$. This is not a coincidence.
- **Minimax theorem (von Neumann, 1928):** for any finite two-player zero-sum simultaneous game, $\max_{\pi_A}\min_{\pi_B}V=\min_{\pi_B}\max_{\pi_A}V$. It needs mixed strategies and fails for pure ones. The proof is linear programming duality, and the optimal mixed strategies are computed by LP for any payoff matrix.
- Upshot: **revealing your optimal mixed strategy does not hurt you.** The optimal strategy for both A and B in Morra is $[7/12,5/12]$. If the opponent deviates, you can only do better. If you deviate, you can only do worse. If you know the opponent always plays 2, you can do better by also playing 2, but minimax guards against a large downside.

### Non-Zero-Sum Games and Nash Equilibria [1:05:55–1:13:25]
- Competitive games (zero-sum) use minimax. Cooperative games (all utilities equal) are plain maximization, i.e. search. Real life is in between.
- **Prisoner's dilemma:** both testify, 5 years each. Both refuse, 1 year each. If only one testifies, that one goes free and the other gets 10 years. With utility $=-$years, the matrix has $(-5,-5)$, $(-1,-1)$, $(0,-10)$ and $(-10,0)$. The payoff is now $V_p(\pi_A,\pi_B)$ per player.
- The minimax theorem no longer applies. A **Nash equilibrium** is a pair $(\pi_A^*,\pi_B^*)$ where neither player gains by changing its own strategy. **Nash's existence theorem (1950):** a finite-player, finite-action game has at least one Nash equilibrium.
- Examples: the zero-sum Morra minimax strategy is also a Nash equilibrium. In fully cooperative Morra both-1 and both-2 are equilibria (local optima are Nash equilibria in search problems). In the prisoner's dilemma the equilibrium is both testify. Both refusing is better for both, but it is unstable because each wants to defect. Selfish agents can end up somewhere suboptimal.
- Contrast: zero-sum has one game value and possibly several minimax strategies. Non-zero-sum can have multiple equilibria with multiple game values. Equilibria are locally stable, not "optimal". With different utilities, optimality is multi-objective. The next unit is Bayesian networks.

## Notable Quotes
- "TD learning is as to V pi as Sarsa is to Q pi." [14:31]
- "It's not because we don't know the MDP. We actually know the MDP quite well. But it's because the number of states is exponential." [13:06]
- "If you know what's good and what's bad, you can choose to do the good thing or you can do the bad thing." [26:47]
- "Revealing your optimal mix strategy doesn't hurt you." [1:03:59]
- "Nash equilibria are just stable... it's not really about optimality in the same way that we've been pursuing in the rest of this class." [1:12:19]

## Concepts Introduced
- [[Temporal Difference Learning]] — learns $V_\pi$ by moving $V(s;w)$ toward the bootstrapped target $r+\gamma V(s';w)$
- [[SARSA]] — on-policy, bootstrapped $Q_\pi$ estimation, reviewed as the template for TD learning
- [[Bootstrapping]] — using the model's own estimate of the future in the update target
- [[On-Policy Learning]] — estimating the value of the policy being followed, with no max over actions
- [[Policy Improvement]] — reading out a better policy by argmax over $Q$ (or over successor values)
- [[Self-Play]] — both players share one value function, the agent maximizing and the opponent minimizing
- [[TD-Gammon]] — Tesauro's 1992 backgammon player, trained by TD learning and self-play
- [[Simultaneous Games]] — games where players move at once, so no game tree exists
- [[Payoff Matrix]] — table of $V(a,b)$ for each action pair, as a utility per player
- [[Pure Strategy]] — a deterministic policy, i.e. a single action
- [[Mixed Strategy]] — a stochastic policy, i.e. a distribution over actions
- [[Minimax Theorem]] — von Neumann's result that going first or second is equal under mixed strategies
- [[Linear Programming]] — the tool that proves the theorem and computes optimal mixed strategies
- [[Nash Equilibrium]] — strategy profile with no profitable unilateral deviation
- [[Prisoner's Dilemma]] — the classic game whose only equilibrium is worse for both players than cooperation

## Connections to Other Lectures
- **Lecture 10 (Games I):** minimax, expectimax, alpha-beta pruning and hand-designed evaluation functions. This lecture learns the evaluation function.
- **Lectures 07 and 08 (MDPs, RL):** $V_\pi$, $Q_\pi$, policy evaluation, SARSA, bootstrapping, epsilon-greedy and function approximation are all reused.
- **Lectures 02 to 04 (Learning):** the squared loss, gradient step, detached target, feature vectors and linear/MLP models carry over directly.
- **Lecture 09 (Policy Gradient):** the other route to learning a policy. TD learning learns values and derives the policy.
- **cs224r (deep RL):** value networks, TD targets and self-play at scale.
- **Lectures 12 to 14 (Bayesian networks):** the next unit moves from state-based models to probabilistic reasoning.

## Open Questions
- When function approximation is used with a bootstrapped target that is not differentiated through, what guarantees (if any) remain that TD learning converges?
- If the dice were adversarial, how would the learned value function change? The lecture only says that would be a harder game.
- How should one choose among multiple Nash equilibria, which can have different values?
- How do these ideas extend to games with more than two players or with repeated play, where state (history) matters?
- Monte Carlo Tree Search was only mentioned. How exactly does it improve on one-step greedy play?
