---
type: Lecture Notes
title: "Search II"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "06"
video: https://youtube.com/watch?v=4Iu4KPVbnAY
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=ucs_astar
tags: [search, uniform-cost-search, dijkstra, a-star, heuristics, consistency, relaxation, shortest-path]
timestamp: 2025-10-08T00:00:00Z
---

# Search II

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=4Iu4KPVbnAY)
**Lecture material:** [Executable lecture (ucs_astar)](https://stanford-cs221.github.io/autumn2025-lectures/?trace=ucs_astar)

## TL;DR
Dynamic programming from Search I needs an acyclic state graph, because the future cost of a state depends on its successors. This lecture removes that restriction, at the price of requiring non-negative costs. Uniform cost search (UCS, Dijkstra) computes past costs and processes states in order of increasing past cost, using a priority queue over a frontier. A short induction proof shows the priority of a popped state equals its true past cost. A* is then "UCS in disguise": run UCS on modified costs $\text{Cost}(s,a)+h(s')-h(s)$ for a heuristic $h$. It stays exact when $h$ is consistent, meaning the modified costs are non-negative and $h(\text{end})=0$. Consistent heuristics come for free as the future cost of a relaxed problem: remove walls, make the tram free, or let puzzle tiles overlap.

## Key Takeaways
- **Order of computation is the central design choice.** DP orders states topologically (by future cost, end to start). With cycles no topological order exists, so UCS orders states by increasing *past* cost instead.
- **UCS needs a frontier and a priority queue.** States are split into explored (optimal cost known), frontier (seen, cost may still improve) and unexplored. Pop the minimum-priority frontier state, relax its successors, and keep back pointers to rebuild the solution.
- **Non-negative costs make UCS correct.** The proof shows any alternative path must cross from explored to frontier and can only get more expensive afterward. With negative costs one could go far out and come back cheaper, which UCS cannot detect.
- **A* is just UCS on re-weighted edges.** The modified cost adds a penalty for moving away from the end (as estimated by $h$). Path sums telescope to $\text{cost}-h(\text{start})$, a constant offset, so the optimum is unchanged.
- **Consistency is the right condition.** Non-negative modified costs are necessary and sufficient for A* to work. It implies admissibility ($h\le$ future cost) but is stronger and is what graph search needs.
- **Heuristics should be future costs of relaxed problems.** Relaxation means lowering costs (infinity to finite) in a structured way. This automatically yields consistency, and the structure (closed form, fewer states, independent subproblems) makes the heuristic cheap.
- **Heuristics compose.** The max of two consistent heuristics is consistent, so you never have to choose one.

## Detailed Notes

### Recap and Motivation: Past Cost vs Future Cost [00:00–05:00]
Search I defined a search problem: a start state, successors (actions with a cost and a next state), and an `is_end` test. The objective is a solution minimizing total action cost. Four algorithms were covered: exhaustive search and dynamic programming (exact; DP is exhaustive search with caching), and best-of-n and beam search (approximate). Today's goal is exact algorithms for problems *with cycles*.

Two idealized quantities:
- **Future cost** $\text{FutureCost}(s)$: min cost from $s$ to an end state.
- **Past cost** $\text{PastCost}(s)$: min cost from the start to $s$.

Their sum is the cost of the best solution through $s$. In DP, $\text{FutureCost}(s)$ depends on its successors, so the cache fills from the end state back to the start, much like backpropagation. With a cycle ($s \leftrightarrow s'$) the recurrence is undefined and the code loops forever. On the four-node undirected example there is no sensible choice between "A, B, C, D" and "A, C, B, D".

### Uniform Cost Search: Strategy [05:00–09:30]
UCS is Dijkstra's algorithm (1950s). The instructor notes Bellman-Ford handles negative edges plus cycles but is out of scope. Two differences from DP:
1. Compute **past costs**, not future costs.
2. Process states in **increasing past cost**, not topological order.

States fall into three buckets: **explored** (minimum-cost path found, done), **frontier** (seen but the best way is not yet certain) and **unexplored**. Start with the start state explored, expand into the frontier, and stop when an end state is explored.

### Walkthrough on the Diamond Graph [09:30–19:45]
Graph (undirected): A–B 1, A–C 100, B–C 1, B–D 100, C–D 1. The frontier is a priority queue of (state, priority) pairs, where priority is the cheapest cost found so far; each entry also stores a back pointer.
```
frontier = {A: 0}
loop:
  s = pop min-priority state from frontier; mark explored
  if is_end(s): rebuild path via back pointers; return
  for each successor s' with cost c:
    if s' explored: skip
    if priority(s) + c < priority(s'):   # new or better
        priority(s') = priority(s) + c; backptr(s') = (s, action)
```
Trace: pop A (0) and push B=1, C=100. Pop B (1): A is explored and skipped; C improves from 100 to 2 (back pointer moves from A to B); D enters at 101. Pop C (2): D improves from 101 to 3 via C. Pop D (3), an end state. Following back pointers gives A→B→C→D with cost 3. The instructor stresses that "priority" is an algorithmic quantity and "past cost" is a mathematical one; the theorem links them.

Other examples: a 5x5 grid with walls (up/down/left/right, each cost 1) where UCS returns cost 14, and a pixel-level video where UCS expands in a uniform blob around the start, since it has no knowledge of where the end is.

### Correctness of UCS [21:50–29:15]
**Theorem.** If UCS moves $s$ from the frontier to explored (all costs non-negative), then $\text{priority}(s)=\text{PastCost}(s)$.

Proof by induction. Base case: $\text{priority}(\text{start})=\text{PastCost}(\text{start})=0$. Inductive step: let the "blue path" be the one found by UCS (cost $\text{priority}(s)$). Take any alternative "red path" to $s$; since start is explored and $s$ is not, it crosses from explored $t$ to frontier $u$. Then:
$$\text{cost(red)} \ge \text{PastCost}(t)+\text{Cost}(t,u) = \text{priority}(t)+\text{Cost}(t,u) \ge \text{priority}(u) \ge \text{priority}(s) = \text{cost(blue)}$$
Step 1 drops the non-negative remainder $u\to s$ and uses that past cost is the minimum. Step 2 is the inductive hypothesis. Step 3 holds because when $t$ was explored it updated $u$. Step 4 holds because $s$ was the frontier minimum. Hence UCS is correct with cycles. Summary: past costs come out in non-decreasing order, found efficiently with a priority queue.

### Why A*: UCS Wastes Effort [29:15–34:30]
UCS guarantees the optimum but explores uniformly, including states obviously away from the end. The A* video heads toward the goal, hits a barrier, and goes around. Ad hoc hacks (extra weights) lose guarantees; A* is described as "the right way" because it keeps the optimality guarantee while using a heuristic. Ideal order: $\text{PastCost}(s)+\text{FutureCost}(s)$, which would only visit states on optimal paths, but $\text{FutureCost}(\text{start})$ is the whole problem. So approximate future cost with a **heuristic** $h(s)$.

### The A* Algorithm and a Line Example [34:30–44:00]
Run UCS with modified costs
$$\text{Cost}'(s,a)=\text{Cost}(s,a)+h(\text{Succ}(s,a))-h(s).$$
Intuition: a penalty for actions that move away from the end (negative when you move closer). Example: states are integers, start 0, end 2, actions left/right each cost 1. UCS fans out in both directions. With $h(s)=2-s$, modified cost of going right from 0 is $1+1-2=0$ and going left is $1+3-2=2$, so the problem is tilted rightward. Implementation is a wrapper that builds a modified `SearchProblem` (same states and actions, new costs), then calls UCS: "a two-line implementation". A bookkeeping step undoes the modification to report the original cost. The heuristic here was made up and is domain-specific.

### Consistency and A* Correctness [44:00–53:10]
Not every heuristic works. A deliberately bad $h$ (e.g. $h(C)=1000$ off the optimal route) produces a modified cost of $-999$, which UCS cannot handle. A heuristic is **consistent** when
$$\text{Cost}(s,a)+h(\text{Succ}(s,a))-h(s)\ge 0 \quad\text{and}\quad h(\text{end})=0.$$
Easiest memory aid: modified edge costs are non-negative. The $h(\text{end})=0$ clause is a triviality since future cost at an end state is zero.

*Correctness.* For a path $s_1\to s_2\to s_3\to s_4$ with costs $c_1,c_2,c_3$, the modified costs sum to $c_1+c_2+c_3+h(s_4)-h(s_1)$ because intermediate $h$ terms cancel (telescoping) and $h(s_4)=0$. So every start-to-end path's modified cost equals its original cost minus the constant $h(\text{start})$; minimizing one minimizes the other.

### Efficiency, Admissibility [53:10–56:30]
UCS explores all states with $\text{PastCost}(s)\le\text{PastCost}(\text{end})$. A* explores those with $\text{PastCost}(s)\le\text{PastCost}(\text{end})-h(s)$, a stricter condition, so larger $h$ means fewer states. $h=0$ recovers UCS; $h=\text{FutureCost}$ explores only states on the optimal path but is as hard as the original problem. The goal is the largest $h$ that is still cheap to compute. **Admissibility** ($h(s)\le\text{FutureCost}(s)$) is mentioned for completeness: consistency implies it, admissibility suffices for tree search, and graph search needs consistency.

### Relaxation: Constructing Heuristics [56:30–01:14:10]
Checking consistency directly is hard, so use **relaxation**: drop constraints, compute future cost in the relaxed problem, and use it as $h$.
- **Closed form (grid):** remove walls; future cost is Manhattan ($L_1$) distance to the end (8 from (0,0) to (4,4)). It is imperfect (a cell next to the end may need a detour) but favors states near the end.
- **Fewer states (limited tram):** the original state is (location, tickets), costing locations x tickets states. Make the tram free so the state is just location, solve it with DP, and project each original state down to a location. With 10 locations, UCS explored 23 states and A* explored 8; adding the 10 states of the relaxed solve gives 18, still better. The instructor adds that this comparison must include the relaxed solve cost, and that whether it pays off is an empirical question.
- **Reversed problem (when cycles block DP):** reverse every edge; past costs in the reversed relaxed problem equal future costs in the relaxed one, so UCS on the reverse yields the heuristic. UCS/DP produce by-products (past/future costs at every state) that A* reuses.
- **Independent subproblems (8-puzzle):** let tiles overlap; the problem splits into eight independent per-tile problems, each with a closed-form distance, summed for $h$.

### Why Relaxation Gives Consistency; Combining Heuristics [01:14:10–01:19:30]
Constraints equal infinite costs (a wall costs infinity to enter). A relaxation keeps states, actions and successors but lowers costs (infinity to finite, or finite to smaller). Setting $h$ to the relaxed future cost is consistent by a triangle-inequality argument: $h(s)\le \text{Cost}_{\text{relaxed}}(s,a)+h(s')\le \text{Cost}(s,a)+h(s')$. Relaxing arbitrarily need not make things easier; costs must be reduced in a structured way (the three principles above). If you have two consistent heuristics, $\max(h_1,h_2)$ is also consistent. Summary: UCS/A* are exact, allow cycles, need non-negative costs, and order states by (modified) past cost; "you can't do better than UCS" in general, while A* injects domain knowledge. Next: non-deterministic actions (dice), Markov decision processes and policies.

## Notable Quotes
- "UCS works... what's not to like about it? ... it's uniform which means that it's exploring everything kind of without regards for where you're going." [30:17]
- "There are many ways you can hack UCS. It turns out A star is the right way to do it." [31:56]
- "If you can interpret it as solving an easier problem, then you get consistency for free and you don't have to do math." [01:01:38]
- "The game is always choosing the heuristic that gives you most bang for your buck... as large as possible, but still efficient to compute." [55:22]

## Concepts Introduced
- [[Uniform Cost Search]] — Dijkstra-style exact search that handles cycles by expanding states in increasing past cost
- [[Past Cost]] — minimum cost from the start state to a given state
- [[Future Cost]] — minimum cost from a state to an end state, the quantity DP computes
- [[Frontier and Explored Set]] — the explored/frontier/unexplored partition that drives UCS
- [[Priority Queue]] — data structure giving the frontier's minimum-priority state efficiently
- [[Dynamic Programming]] — caching of future costs; requires an acyclic graph
- [[A* Search]] — UCS run on heuristic-modified costs
- [[Heuristic Function]] — function $h(s)$ approximating future cost
- [[Modified Edge Costs]] — $\text{Cost}+h(s')-h(s)$, whose path sums telescope
- [[Consistent Heuristic]] — heuristic with non-negative modified costs and $h(\text{end})=0$
- [[Admissible Heuristic]] — heuristic that never overestimates future cost
- [[Problem Relaxation]] — lowering action costs in a structured way to get an easier problem
- [[Reversed Relaxed Problem]] — edge-reversed problem whose past costs give relaxed future costs
- [[Manhattan Distance Heuristic]] — closed-form grid heuristic from removing walls

## Connections to Other Lectures
- **Lecture 05 (Search I):** defines the search problem, future cost and DP; this lecture generalizes to cycles.
- **Lecture 02 (Learning I):** DP's end-to-start computation order parallels backpropagation.
- **Lecture 07 (Markov Decision Processes):** extends search to stochastic outcomes, replacing solutions with policies.
- **Lecture 10 (Games I):** adversarial search builds on the same state-space formulation.
- **cs224r / cs4756:** planning with shortest-path search appears as a baseline for robot and RL planning.

## Open Questions
- How can one cheaply verify or bound the quality of a heuristic before running A* (the lecture says it is an empirical question)?
- How much does the cost of solving the relaxed problem (e.g. 10 extra states) eat into A*'s savings on larger problems?
- What is the practical difference between tree-search admissibility and graph-search consistency?
- How should costs be relaxed when no structure (closed form, fewer states, independent parts) is obvious?
