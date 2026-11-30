---
type: Lecture Notes
title: "Games I"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "10"
video: https://youtube.com/watch?v=SMOD_GiRzb8
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=games
tags: [games, minimax, expectimax, alpha-beta-pruning, game-trees, evaluation-functions, adversarial-search, zero-sum-games]
timestamp: 2025-10-22T00:00:00Z
---

# Games I

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=SMOD_GiRzb8)
**Lecture material:** [Executable lecture (games)](https://stanford-cs221.github.io/autumn2025-lectures/?trace=games)

## TL;DR
Games complete the tour of state-based models (search, MDPs, games). As in an MDP the agent maximizes utility, but now an opponent controls some nodes and the opponent's strategy is unknown. The lecture models a two-player zero-sum game as a game tree (start state, `is_end`, `player`, `successors`, utility only at leaves), then builds a family of recurrences over it. Game evaluation computes the value of fixed policies. Expectimax finds the best agent policy against a fixed opponent. Minimax assumes the worst-case opponent. Expectiminimax adds chance nodes. A "face-off" argument orders the values of these policies and shows minimax is a lower bound against any opponent. Two speedups follow: alpha-beta pruning (exact, branch and bound) and depth-limited search with an evaluation function (approximate).

## Key Takeaways
- **Games differ from MDPs by the unknown opponent.** In an MDP the agent only maxes and averages. In a game some nodes are controlled by an opponent whose policy is unknown, so "optimal" has no meaning until you say optimal against what.
- **A game is a game tree with a player function.** The interface is a start state, `is_end(s)`, `player(s)` (agent or opponent), `successors(s)` (action to state) and a utility defined at end states. Every root-to-leaf path is a rollout. Utility only at the end is a sparse-reward setting.
- **One recurrence template covers everything.** Base case: utility at an end state. Recursive case: sum, max, or min over successors depending on whose turn it is. Evaluation (expectation for both players), expectimax (max for agent, expectation for opponent), minimax (max and min), and expectiminimax (max, min, and chance average) differ only in the operator at each node type.
- **Minimax is both an optimal policy and a guarantee.** $\pi_{\max}$ is optimal against $\pi_{\min}$, and the minimax value is a lower bound on what the agent gets against any opponent. A value of $+1$ in a win/lose game means a guaranteed win.
- **You can beat minimax if you know the opponent.** Expectimax against a known (weak) opponent policy earns at least as much as minimax does against that same opponent. The price is that it can do worse against a strong one.
- **Alpha-beta pruning is exact.** Keep lower bounds at max nodes and upper bounds at min nodes, and prune any node whose bounds do not overlap with all its ancestors' bounds. Savings depend on child ordering, and worst-case time is still exponential.
- **Evaluation functions trade exactness for speed.** Search to depth $d$, then guess the value with a hand-designed (or later learned) evaluation function. Deeper search makes you less sensitive to a bad evaluation function.

## Detailed Notes

### Motivation: game 1 and the unknown opponent [00:00–02:58]
The instructor opens with "game 1": there are three bins A, B, C. The agent picks a bin and the opponent (the instructor) then picks a number from it. The agent wants to maximize the number. Polling the class gave mostly C, some A and a few B. The point is that the problem is ill-posed until you know what the opponent will do. If you pick A the opponent might be lenient and give 50 or be adversarial and give $-50$.
- MDPs: the agent maximizes utility against a random environment. If the environment is unknown, use RL to learn it.
- Games: the agent maximizes utility, but there is an opponent and its strategy is unknown.
- Roadmap: modeling, game evaluation, the recurrences (expectimax, minimax, expectiminimax), then speedups (exact and approximate).

### Modeling a game [02:58–11:04]
The central object is the game tree. The root is the start state and edges are actions. For game 1 the agent chooses A, B or C and the opponent then picks among leaves. A's leaves are $-50, 50$, B's are $1, 3$ and C's are $-5, 15$. Every root-to-leaf path is one rollout (trajectory, game outcome).
- **Two-player zero-sum:** two players (agent and opponent) and $u_{\text{agent}} = -u_{\text{opp}}$, so utilities sum to zero. If the agent gets $+1$ the opponent gets $-1$.
- **Formal interface:** `start_state()`, `is_end(s)`, `player(s)` returning `agent` or `opp` (the turn is part of the state), `successors(s)` as a map action to state, and `utility(s)` at end states.
- **What is special:** utility arrives only at the end. Points along the way may exist but what matters is who wins, so a player can look far ahead and still lose. In RL terms this is a sparse-reward problem. Control also alternates: there are agent nodes, opponent nodes, and (as in MDPs) chance nodes.
- **Policies:** deterministic $\pi_p(s)$ gives the action player $p$ takes. A stochastic policy $\pi_p(a\mid s)$ gives the probability, and the lecture code always returns a dict from action to probability.
- **Halving game:** start with $n$ (e.g. 11). Players alternate, each either decrementing $n$ or replacing it with $\lfloor n/2\rfloor$. Whoever is left with 0 wins. The state is $(n,\text{player})$ and the optimal strategy is not obvious without running the recurrence.
- **Discounting:** not needed, since all utility is a single number at the end.

### Game evaluation [11:04–20:40]
Given a game and a policy for each player, the value of the game is the expected utility to the agent over all rollouts.
- **Simulation (Monte Carlo):** from the start state, while not `is_end`, look up the current player's policy, sample an action, move to `successors(s)[a]`, and record the utility. With the agent always choosing A and the opponent choosing 1 or 2 with probability 0.5, 20 rollouts gave an average of 15. This is sampling error. The true value is 0 (half the time $-50$, half the time $+50$).
- **Exact recurrence** $V_{\text{eval}}(s)$:
  - end state: $\text{Utility}(s)$
  - player $p$ to move: $\sum_a \pi_p(a\mid s)\,V_{\text{eval}}(\text{Succ}(s,a))$
- On game 1 the opponent nodes evaluate to $0.5(-50)+0.5(50)=0$, $0.5(1)+0.5(3)=2$ and $0.5(-5)+0.5(15)=5$. The agent node with $\pi=$ "always A" gives $1\cdot0+0\cdot2+0\cdot5=0$.
- **Cost:** exact but exponential. Two actions per node over 100 steps is $2^{100}$.
- **Analogy:** policy evaluation in MDPs. Simulation is usually preferable for evaluation, though the lecture notes that sampling will not always work (see expectimax).

### Expectimax: best agent against a fixed opponent [20:40–25:40]
Now find the optimal agent policy while the opponent still follows a fixed known policy (a circle node for the fixed policy, a triangle for a max node).
- **Recurrence:** the same as game evaluation except that at agent nodes the sum becomes a max: $V_{\text{exptmax}}(s)=\max_a V_{\text{exptmax}}(\text{Succ}(s,a))$. At opponent nodes it is still $\sum_a\pi_{\text{opp}}(a\mid s)V(\text{Succ}(s,a))$.
- **Game 1 with a random opponent:** values are $0, 2, 5$ for A, B, C, so the agent picks C (value 5). The people who chose C were implicitly assuming a coin-flipping opponent.
- **No naive Monte Carlo:** a sum can be sampled for an unbiased estimate, but a max cannot.
- **Analogy:** game evaluation is policy evaluation and expectimax is value iteration. So far this is "essentially all MDPs described in game language."

### Minimax: assume the worst-case opponent [25:40–35:15]
The whole point of games is that the opponent's policy is unknown, so follow the **minimax principle**: assume the opponent plays its best strategy and minimizes your utility.
- **Recurrence:** end: utility. Agent: $\max_a V_{\min\max}(\text{Succ}(s,a))$. Opponent: $\min_a V_{\min\max}(\text{Succ}(s,a))$. The code returns the value and the associated action, so the recurrence also yields policies $\pi_{\max}$ and $\pi_{\min}$ (the argmax and argmin).
- **Game 1:** the min values are $-50, 1, -5$ and the agent maxes to get 1 by choosing B. Those who picked B were "running minimax in their head."
- **Halving game, $n=11$:** the minimax policy (value $+1$, first action decrement) won all 10 rollouts against a random opponent. A value of $+1$ means the agent wins whatever the opponent does. A value of $-1$ means the opponent wins if it plays optimally, but a weaker opponent may still lose.
- **Perfect play and solved games:** both players optimal is perfect play. A game is solved when its outcome under perfect play is known (the minimax value of the root). Strongly solved (every state): tic-tac-toe, Nim, Connect Four. Weakly solved (from the initial position): checkers and Othello per the lecture material (the spoken transcript only defines the term). Unsolved: chess and Go. Computers beat humans there, but the minimax value and optimal policy are unknown.
- **No MDP analogue:** MDPs only max and average. Min is unique to games.

### The face-off: relating the values [35:15–46:30]
The recurrences give four policies: $\pi_{\max}$, $\pi_{\min}$ (from minimax), $\pi_{\text{exptmax}(7)}$ (expectimax against an arbitrary fixed $\pi_7$), and $\pi_7$ itself. Let $V(\pi_{\text{agent}},\pi_{\text{opp}})$ be the value when they play each other. Always ask "optimal with respect to what?"
1. **$\pi_{\max}$ is best against $\pi_{\min}$:** $V(\pi_{\text{exptmax}(7)},\pi_{\min})\le V(\pi_{\max},\pi_{\min})$. Swapping in any other agent can only lower the value.
2. **$\pi_{\min}$ is best against $\pi_{\max}$:** $V(\pi_{\max},\pi_{\min})\le V(\pi_{\max},\pi_7)$. So the minimax value is a lower bound against any opponent. If it is 1, the agent is guaranteed to win.
3. **$\pi_{\text{exptmax}(7)}$ is best against $\pi_7$:** $V(\pi_{\max},\pi_7)\le V(\pi_{\text{exptmax}(7)},\pi_7)$. You can do better than minimax if you know your opponent.
- **Game 1 numbers:** expectimax-vs-min is $-5$, minimax value is $1$, minimax-vs-random is $2$, expectimax-vs-random is $5$. So $-5\le 1\le 2\le 5$.
- **Interpretation:** minimax is the optimal policy against the worst opponent, but the instructor prefers reading it as a guarantee against an unknown opponent, since the absolute worst opponent is rare.

### Expectiminimax and extensions [46:30–52:00]
Game 2 adds randomness: after the agent chooses a bin, a coin flip decides whether the opponent draws from that bin or from the bin one to the left (wrapping around). The tree has a "coin" policy with probability 0.5 each, drawn as a circle.
- **Recurrence with three cases:** agent: max. Opponent: min. Coin: $\sum_a \pi_{\text{coin}}(a\mid s)V(\text{Succ}(s,a))$.
- **Generalizations:** more than two players (Pac-Man with several ghosts in the assignment), extra turns, choosing who moves next, losing a turn. All of these are state transitions with the player baked into the state, so you just define the recurrence.
- **Not covered by game trees:** imperfect information (poker, most card games), because all information must pass through the state. Also non-zero-sum games (Prisoner's Dilemma), collaborative games, and simultaneous games (rock-paper-scissors).

### Alpha-beta pruning [52:00–1:06:40]
Minimax is linear in the number of nodes but the tree is exponential in depth. Alpha-beta prunes subtrees that provably cannot change the answer.
- **Branch and bound intuition:** if A is in $[3,5]$ and B is in $[5,100]$, choose B without knowing exact values.
- **Simple case:** root is $\max(3,\min(2,X))=3$ for any $X$, so after seeing a 2 under the second min node, skip the rest.
- **General principle:** maintain a lower bound $\alpha$ at each max node and an upper bound $\beta$ at each min node, because a max can only grow and a min can only shrink. The minimax value comes from some leaf along the optimal path, which must lie within every ancestor's interval. Prune a node whose interval does not overlap with every ancestor's. Example: a node with bound $>6$ under an ancestor with bound $\le5$ is pruned.
- **Board example:** leaves $9$, then $7$ give the first min node 7, so the root is at least 7. The next min node sees a 6 and is at most 6, so its remaining children are pruned. The third sees an 8 (at most 8, still overlapping), so it must explore a 3 and then the root settles at 7. A pruned subtree can be large.
- **Move ordering:** the order of children decides how much is pruned. With leaves $3,5,2,10$ the 10 is pruned. With $2,10,3,5$ nothing is. Visit likely-large children first at max nodes (decreasing) and likely-small first at min nodes (increasing), using a heuristic evaluation function to order them.
- **Guarantees:** exact, regardless of ordering. Speedup depends on ordering and problem, and worst-case time is still exponential. A bad heuristic only costs speed, as with A*.
- **Q&A:** pruning does not carry over directly to expectimax, because expectations need all outcomes. It might work with known utility bounds, which the instructor said they would have to think through.

### Evaluation functions and depth-limited search [1:06:40–1:12:25]
For an approximate speedup, replace deep search with a guess of how good a state is.
- **Idea:** only the final winner matters, but experts can judge a chess position by looking at it. An evaluation function encodes this prior knowledge, typically a weighted sum of feature-like terms. Chess examples: material (queens worth 9, rooks 5, kings essential), mobility, king safety, control of the center.
- **Greedy use:** picking the action with the best evaluation is probably too greedy and plays poorly.
- **Depth-limited search:** minimax with a depth budget $d$. At $d=0$ return $\text{Eval}(s)$. Otherwise recurse as before, decrementing $d$ only after the opponent moves, so one unit of depth equals one agent move and one opponent move.
- **Trade-off:** no optimality guarantee. The deeper the search, the less sensitive it is to a bad evaluation function, while a shallow search needs a good one. The analogue is `FutureCost` in search problems.
- **Preview:** an evaluation function resembles a value or Q-value from RL, so it can be learned from supervised data or RL. That is the topic of the next lecture (TD learning).

## Notable Quotes
- "The challenge in games is that you don't know what the opponent's going to do. So how do you guard against that?" [01:46]
- "You have to be very careful when you talk about optimal policy. You always have to ask optimal with respect to what?" [36:47]
- "You can actually do better than minimax if you know your opponent. If you know you're playing a weak opponent, you can do all sorts of things that you wouldn't dare do if you're playing a really strong opponent." [44:22]
- "If your heuristic is good... you are very fast. And if your heuristic is bad, then you're not so fast, but you're still correct." [1:06:02]
- "I'm just going to, you know, vibe check and just give me a number." [1:09:34]

## Concepts Introduced
- [[Two-Player Zero-Sum Game]] — two players whose utilities sum to zero; the lecture's setting
- [[Game Tree]] — root is the start state, edges are actions, leaves hold utilities, each node has a player
- [[Game Evaluation]] — expected utility of a game under fixed policies for both players
- [[Policy Evaluation]] — MDP analogue of game evaluation (reused index name)
- [[Expectimax]] — max at agent nodes, expectation over a fixed opponent policy
- [[Minimax]] — max at agent nodes, min at opponent nodes; worst-case opponent assumption
- [[Perfect Play]] — both players optimal; a game is solved if its outcome under perfect play is known
- [[Expectiminimax]] — minimax extended with chance nodes averaged by a fixed policy
- [[Alpha-Beta Pruning]] — exact speedup of minimax using lower/upper bounds at max/min nodes
- [[Branch and Bound]] — prune options whose value interval is dominated by another
- [[Move Ordering]] — visit likely-best children first to maximize pruning
- [[Evaluation Function]] — fast heuristic estimate of state value encoding prior knowledge
- [[Depth-Limited Search]] — minimax to depth $d$, then evaluation function at the cutoff
- [[Value Iteration]] — MDP counterpart of expectimax (max over actions, expectation over transitions)

## Connections to Other Lectures
- **Lecture 05 (Search I) and 06 (Search II):** the game tree generalizes the search tree. Depth-limited search with an evaluation function mirrors `FutureCost`, and good heuristics speed A* the way good ordering speeds alpha-beta without affecting correctness.
- **Lecture 07 (MDPs):** game evaluation is policy evaluation, expectimax is value iteration, and agent/chance nodes are reused. Games add the opponent's min node.
- **Lecture 08 (RL) and 09 (Policy Gradient):** utility only at the end is a sparse-reward problem. The evaluation function is the same kind of object as a value or Q-function.
- **Lecture 11 (Games II):** learns the evaluation function with TD learning and covers simultaneous games (which this lecture's turn-based trees exclude).
- **cs224r:** self-play and learned value functions in deep RL build on these ideas.

## Open Questions
- Can alpha-beta style pruning be adapted to expectimax or expectiminimax when utilities are bounded? The instructor left this unresolved.
- How should an agent balance minimax's safety against expectimax's upside when the opponent model is only partly known?
- What makes a good evaluation function, and how deep must search be to compensate for a poor one?
- How can games with imperfect information, such as poker, fit into a recurrence-based framework when the state does not hold all information?
