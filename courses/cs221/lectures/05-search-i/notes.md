---
type: Lecture Notes
title: "Search I"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "05"
video: https://youtube.com/watch?v=fPESauMaJYA
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=search
tags: [search, search-problem, dynamic-programming, exhaustive-search, best-of-n, beam-search, test-time-compute, planning]
timestamp: 2025-10-06T00:00:00Z
---

# Search I

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=fPESauMaJYA)
**Lecture material:** [Executable lecture: search](https://stanford-cs221.github.io/autumn2025-lectures/?trace=search)

## TL;DR
Search is reasoning for deterministic worlds. You first model a problem formally as a search problem (start state, successors with actions and costs, end test), then find the minimum-cost sequence of actions. Exhaustive search uses the `future_cost` recurrence and takes exponential time. Dynamic programming adds caching and cuts the work to the number of states. When the state space is too large, approximate methods (best-of-n and beam search) trade guarantees for tractability, and they carry over directly to test-time compute in language models.

## Key Takeaways
- **Modeling before solving.** A search problem is defined by `start_state()`, `successors(state)` (action, cost, next state) and `is_end(state)`. The goal is to write the problem down correctly and let a general algorithm solve it. A wrong formalization lets the algorithm "cheat" (reward hacking).
- **State is what you need to evaluate the future.** It must hold everything required to determine legal actions, costs and successors (location, tickets left, whether the last move was a tram). It should not hold more, because dynamic programming scales with the number of states.
- **Future cost gives the recurrence.** $\text{FutureCost}(s)=\min_{\text{succ}}\big(\text{cost}+\text{FutureCost}(s')\big)$, with $0$ at an end state. Exhaustive search implements it directly, but re-explores states and is exponential in time (memory is linear in solution length).
- **Dynamic programming = exhaustive search + caching.** Three added lines (cache, check, store) turn exponential work into work proportional to the number of states. It requires the states to fit in memory and pays off when many paths reach the same state. It assumes no cycles.
- **Approximate search gives up exactness.** Best-of-n (random rollouts under a policy, keep the best) and beam search (keep the `beam_width` cheapest partial solutions) look at only a subset of actions. They may miss the optimum but scale to huge state spaces.
- **Search plus learning.** Costs can be learned (language-model log-probabilities), and search finds the best solution under those costs. This ties to the Bitter Lesson: search and learning are the two methods that scale with compute.

## Detailed Notes

### Motivation: reasoning, the Bitter Lesson, test-time compute [00:00–05:00]
- Recap: a learning algorithm maps training pairs to a predictor. A predictor reflexively maps percepts to actions (even a deep net is a fast feed-forward pass). Many problems (hard math, big programming tasks, Rubik's cube, shortest route) need reasoning, planning or problem solving. This week's form is **search**, for a deterministic world.
- Why bother in 2025, given that 1950s symbolic AI was built on search (checkers, general problem solving) and "didn't pan out"? The instructor quotes Rich Sutton's essay *The Bitter Lesson*: general methods that leverage computation are ultimately the most effective, by a large margin, and the two methods that scale arbitrarily are **search and learning**.
- Search matters increasingly (e.g. test-time compute for language models: spend compute at inference and organize it). Search alone was not enough in the 1950s. The last decade supplied powerful learned models, and coupling them with search is a strong combination.

### The search problem abstraction [05:15–10:55]
- Example 1 (travel): blocks $1,\dots,n$. Walking $i\to i+1$ costs 1 minute. A magic tram goes $i\to 2i$ and costs 2 minutes. Get from 1 to $n$ in the least time.
- Mindset: do not solve it in your head. Convert the natural-language description to code so a general method can solve any problem of this type.
- Components of a `SearchProblem` (parameterized by `num_locs`):
  - `start_state()` returns the initial state (here 1).
  - `successors(state)` returns a list of `Step(action, cost, state)`. Walk is allowed if `state+1 <= n`. Tram is allowed if `2*state <= n`.
  - `is_end(state)` returns whether `state == n`.
- **Objective**: find a **solution**, a sequence of actions, that minimizes total cost. For $n=10$, walk, tram, walk, tram (1+2+1+2) costs 6. Walking all the way costs 10. A show of hands was split on whether 6 is optimal.

### States and modeling constraints [11:15–25:00]
- Limited travel: the tram needs tickets. The state becomes `TravelState(loc, tickets)`. Walking keeps tickets. Tram decrements tickets by one and is allowed only if `tickets > 0`. Forgetting that check lets tickets go negative and the algorithm exploits it.
- `is_end` ignores tickets, so there are several end states (location $n$ with 0, 1, 2, ... tickets). States may be composite objects or strings. In the implementation they are any hashable object.
- General definition: the **state** contains any information needed to evaluate future actions, costs and successors. "No tram twice in a row" requires adding a Boolean for "last action was tram".
- Why not put the whole history in the state? Dynamic programming scales with the number of states (a million, or exponentially many, is slow), so keep the state small.
- Modeling is lossy. Real problems arrive as vague descriptions with idealized constraints, and algorithms need a formal object. Once formalized you can pass off a hard version (1 to 100, three tickets, no consecutive trams) to an algorithm without solving it by hand.

### Exhaustive search and the future-cost recurrence [20:41–37:20]
- Goal: the exact minimum-cost solution. Exhaustive search tries all action sequences, using a formulation that generalizes to dynamic programming, MDPs, RL and games.
- **Future cost** of a state $s$ is the cost of the minimum-cost solution from $s$ to an end state. Applied to the start state it solves the problem. Take a first step to successor $s'$ with cost $c(s,a)$, then treat the rest as "someone else's problem":
$$\text{FutureCost}(s)=\begin{cases}0 & s \text{ is an end state}\\ \min_{(a,c,s')\in\text{succ}(s)} \big[c+\text{FutureCost}(s')\big] & \text{otherwise}\end{cases}$$
- Implementation: a helper `future_solution(state)` returns a full `Solution` (steps plus cost) rather than a number, because we need the action sequence. It counts `num_explored` as a proxy for time. For each successor it recurses, prepends the first step and takes `min` by cost.
- For $n=4$ the best solution is walk, walk, walk (cost 3), with 9 states explored. That is more than the 4 states, so states are visited repeatedly.
- For $n=10$ the optimum has cost 6 (walk, tram, walk, tram). It is not unique: walk x4 then tram also costs 6. The minimum cost is unique, the minimizing solution need not be.
- $n=17$ shows exploration growing exponentially in the number of locations, so worst-case **time is exponential** and $n=100$ will not finish. **Memory is linear** in solution length (the recursion stack holds the current path).
- **No cycles assumed.** With A to B to C to A the recurrence never terminates and is not well defined. The value-iteration treatment in MDPs allows cycles, and Wednesday's lecture will show how uniform cost search does. Workarounds: add the step count to the state (a repeated location is now a different state), make `is_end` true past a step threshold, and give infinite cost to entering over-threshold states.
- Q&A on the threshold: no general rule. With positive costs the number of states is a loose upper bound. With negative costs, a negative cycle drives cost to minus infinity (degenerate). Infinite cost for bad states works because we minimize, so another solution wins if it exists.

### Dynamic programming [37:22–49:44]
- Term from Richard Bellman in the 1950s (he also defined MDPs): *dynamic* means sequential decision making over time, *programming* means optimization (not Python).
- **Dynamic programming = exhaustive search + caching** (memoization). Three changes: create `cache: state -> solution`, return from the cache if the state is present, and store the best solution before returning. The `min` over successors is inherited from exhaustive search. It could be written as a `@memoize` decorator, but was kept explicit.
- The cache holds the best future solution from every state, not just the start. For $n=10$ the cost from 1 is 6 and from 2 is 5, and from 6 onward it is just walking to avoid overshoot.
- Results: $n=10$ explores 10 states, equal to the number of states. $n=17$ matches too. $n=100$ is solved quickly. The $n=100$ solution (walk, walk, tram, tram, tram, walk, tram, tram) shows non-obvious planning: line up to hop by powers of two without overshooting.
- Caveats: memory is more precious than time (you can run longer but not allocate more), so DP applies only when the number of states fits in memory (a trillion does not).
- When it helps: when many paths reach the same state. Independent branches (every action goes to a new state) mean cache misses every time, so use exhaustive search. A lattice has linearly many states but exponentially many paths. Language-model generation looks like the independent case, since every sequence is unique.
- Q&A: memory is the solution length for exhaustive search and the number of states for DP. If both are linear, prefer DP, since DP is linear to quadratic in time and exhaustive search can still be exponential.

### From exact to approximate search [49:47–51:20]
- Exact search costs at least the number of states. If the state is a set of visited locations or a sequence of words generated so far, there are too many states to enumerate.
- Approximate search heuristically looks at only a subset of actions. It might miss something and offers no guarantees, but often works in practice.

### Best-of-n, policies and rollouts [51:30–59:00]
- Best-of-n: pick random actions until the end, repeat $n$ times, keep the cheapest solution.
- A **policy** maps a state to an action (deterministic or random). Policies are an RL notion, but search is a special case of MDPs. The **uniform policy** picks a successor uniformly at random. A **rollout** applies a policy from the start state until an end state (with a `max_steps` cap against loops), producing a solution.
- Sample rollouts for $n=10$ cost 8, 6 (lucky, optimal) and 9. `best_of_n` with 10 candidates returned cost 6.
- Guarantee: as $n\to\infty$ it converges to the minimum-cost solution, provided the policy gives positive probability to every action. It may need exponentially many samples.
- Advantages: **embarrassingly parallel**. Workers need no communication or synchronization (a worker that finishes early just starts another rollout). It is simple, and with an informed policy (a language model) it is a strong baseline.

### Beam search [59:00–1:11:30]
- Keep a **beam** of `beam_width` partial solutions from the start state. At each step expand every candidate with all its successors, sort by cost so far, and keep the best `beam_width`. The analogy is driving at night: you only see what the beam lights up, whereas exhaustive search is daytime.
- Walkthrough (width 2): the start has three actions, one is dropped. The next step has six candidates, the best two survive, and so on. In the code, a candidate that already reached an end state is carried forward unexpanded and competes with the others (it may still be worse). `max_steps` bounds cycles.
- For $n=10$: after step one, two candidates. Next, four candidates with costs 2, 3, 3, 4 are pruned to two. At the end the surviving finishers had costs 6 and 9, so it returns 6. Side benefit: an approximate second, third, ... best solution.
- Notes: width 1 is **greedy search**. Width to infinity is exhaustive search (and exponential memory, "terrible idea"). Beam search is deterministic, whereas best-of-n is stochastic. The stochastic analogue is **particle filtering** (not planned for the course). Best-of-n uses a policy as a prior and beam search uses costs directly. Best-of-n is simpler and more parallelizable.
- Pruning on a finished path with cost lower than a partial path is only safe if costs are non-negative. Good width depends on problem and budget: anywhere from 2 to 1000, with about 10 reasonable in language settings and thousands of particles in tracking.

### Test-time compute in language models [1:11:37–1:19:59]
- A language model is a multi-class probabilistic classifier (prompt to a distribution over the next token, about 100,000 classes) as in last week's softmax classification. A **verifier** takes a prompt and response and returns whether it is correct (e.g. a math problem and a solution). Goal: a response that passes the verifier and is likely under the model.
- **Test-time compute**: instead of sampling one answer, spend more compute for a better one. It was popularized by OpenAI's o1 series. Chain of thought is one approach and best-of-n sampling is another. The "Large Language Monkeys" paper shows a small model with many best-of-n samples can be competitive with a much larger model.
- Casting it as a search problem: state is the prompt plus the response prefix, action is the next token, cost is $-\log p(\text{token}\mid\text{state})$ (minimizing summed cost maximizes probability), and a verifier success gives an extra $-100$ cost bonus. A demo with Qwen3 0.6B on the prompt `(3 + 7 *` takes the top-5 tokens as successors, samples a successor via softmax over negative costs (`lm_policy`), and runs best-of-n. The best completion was `(3 + 7 * 2)`. Real inference would use many speed optimizations.

### Summary and synergy [1:20:00–1:21:37]
- Recap: search problems define states, actions and costs. Exhaustive search is exact but exponential. DP caches for exponential speedups if states fit in memory. Best-of-n ("throwing n darts in parallel") and beam search are heuristics that can fail.
- Synergy: costs are learned from data (LM probabilities), and search finds the best solution under those costs. Next time: cycles, with Wednesday's lecture. This time cycles were handled by capping steps.

## Notable Quotes
- "The point of a search problem is to formalize, convert this natural language description into code so that you can have a general method that can solve these problems." [06:19]
- "If you don't [get the formulation right], then the algorithm is gonna find a way to cheat, sort of game your system. You can call this reward hacking." [14:34]
- "I think about [dynamic programming] as just exhaustive search plus caching." [39:21]
- "One fact about life is that memory is more precious than time... You can always run a program for longer, but memory doesn't grow." [45:09]
- "You might have heard best of n somewhere and it's like, oh, what is that fancy algorithm? No, that's it." [51:41]

## Concepts Introduced
- [[Search Problem]] — formal specification: start state, successors (action, cost, next state) and an end test.
- [[State (Search)]] — the information needed to evaluate future actions, costs and successors.
- [[Future Cost]] — minimum cost of a solution from a state to an end state, defined by a min-recurrence.
- [[Exhaustive Search]] — recursively tries all action sequences, exponential time and linear memory.
- [[Dynamic Programming]] — exhaustive search plus caching, work proportional to the number of states.
- [[Memoization]] — caching a function's result per input so repeated sub-problems are computed once.
- [[Policy]] — a function from state to action, possibly random.
- [[Rollout]] — applying a policy from the start state until an end state to get one solution.
- [[Best-of-N Search]] — sample $n$ rollouts and keep the lowest-cost one, embarrassingly parallel.
- [[Beam Search]] — keep the `beam_width` cheapest partial solutions at each step.
- [[Greedy Search]] — beam search with width one.
- [[Test-Time Compute]] — spending extra inference compute (e.g. many samples) to get a better answer.
- [[Verifier]] — a function that checks whether a response is correct.
- [[Bitter Lesson]] — Sutton's argument that search and learning scale with compute.

## Connections to Other Lectures
- **Lecture 06 (Search II):** handles cycles with uniform cost search and speeds up search with A*, building on the recurrence and DP here.
- **Lecture 07 (Markov Decision Processes):** search is a special case of an MDP (deterministic transitions). Value iteration allows cycles and policies and rollouts reappear.
- **Lecture 08-09 (Reinforcement Learning, Policy Gradient):** uses policies and rollouts. See also cs224r, which covers policy gradients in depth.
- **Lectures 10-11 (Games):** the future-cost recurrence is generalized with a min/max over adversaries.
- **Lectures 02-04 (Learning):** the language-model successors reuse softmax classification, and learned costs plug into search.
- **Lecture 17 (Language Models)** and cme295 / cs336: test-time compute, sampling and decoding in LLMs.

## Open Questions
- How should a step threshold be chosen so that the optimal solution is not cut off in a cyclic problem?
- How can you decide whether the state includes too much (slow DP) or too little (invalid constraints)?
- How big does $n$ have to be for best-of-n to match the optimum, and how does it depend on policy quality?
- Is there a principled way to choose beam width, and when is it better than best-of-n when a good policy exists?
- How do you design verifiers and cost bonuses (like $-100$) without inviting reward hacking?
