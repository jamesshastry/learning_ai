---
type: Lecture Notes
title: "Bayesian Networks and Gibbs Sampling"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "13"
video: https://youtube.com/watch?v=Dk7Kqqehzjk
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=gibbs_sampling
tags: [bayesian-networks, probabilistic-inference, gibbs-sampling, rejection-sampling, mcmc, markov-blanket, conditional-independence, explaining-away]
timestamp: 2025-11-03T00:00:00Z
---

# Bayesian Networks and Gibbs Sampling

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=Dk7Kqqehzjk)
**Lecture material:** [Executable lecture: gibbs_sampling](https://stanford-cs221.github.io/autumn2025-lectures/?trace=gibbs_sampling)

## TL;DR
Exact inference in a Bayesian network (build the joint tensor, condition, marginalize, normalize) is exponential in the number of variables, and rejection sampling wastes work when the evidence is rare. This lecture introduces Gibbs sampling, a Markov chain Monte Carlo method that starts from an assignment consistent with the evidence and resamples one variable at a time from its conditional distribution given all the others. Only the variable's Markov blanket (parents and children) is needed to compute that conditional, which makes each step cheap. The lecture shows complementary failure modes: rejection sampling fails on rare evidence, Gibbs sampling fails on highly correlated variables. The second half connects graph structure to probability by working out when two variables are independent or conditionally independent, ending with a graph-reduction procedure.

## Key Takeaways
- **Exact inference is a pipeline of tensor operations but scales exponentially.** Condition (slice on evidence), marginalize (sum out nuisance variables), compute $P(\text{evidence})$, then divide. With 100 binary variables the joint has $2^{100}$ entries, so we turn to approximate inference.
- **Gibbs sampling replaces "sample from scratch and hope" with a random walk over assignments.** Start from any full assignment satisfying the evidence, then repeatedly pick a non-evidence variable, compute $P(X_i \mid x_{-i})$ by scoring each value with the joint, and resample it. Nothing is rejected, but consecutive samples are correlated.
- **Only the Markov blanket matters.** In a Bayesian network, factors that do not contain $X_i$ cancel between numerator and normalizer. Only the local conditionals of $X_i$ and its children are kept, which involves the parents, children and co-parents. Cost drops from the number of variables to the size of the blanket per evaluation, with exactly the same answer.
- **Rejection sampling and Gibbs sampling fail in opposite regimes.** Rejection sampling is hopeless when the evidence has tiny probability (e.g. keeping 1 in 10,000 samples). Gibbs sampling gets stuck when variables are strongly coupled (e.g. $B = A$ deterministically, chain frozen at $(0,0)$). In real problems both difficulties are usually present.
- **Marginal and conditional independence do not coincide.** In $A \to C \leftarrow B$ the parents are independent but become dependent once $C$ is observed (explaining away). In $A \leftarrow C \to B$ they are dependent but become independent given $C$.
- **Independence can be read from the graph.** Shade the evidence, recursively delete unshaded leaves, connect (marry) parents of each remaining node, then check whether a path from $A$ to $B$ avoids shaded nodes.

## Detailed Notes

### Review: Bayesian Networks and Exact Inference [00:00–10:08]
- A joint distribution is "like a database that specifies how the world works": each full assignment of the variables gets a probability. A Bayesian network defines one in four steps: (1) choose variables $X_1,\dots,X_n$, (2) define a DAG over them (the "bones"), (3) specify a local conditional distribution $p(x_i \mid \text{parents}(x_i))$ for each node (the "meat"), (4) define $P(X_1,\dots,X_n)=\prod_i p(x_i \mid \text{parents}(x_i))$.
- Running example: Burglary $B$, Earthquake $E$, Alarm $A$ with edges $B\to A$, $E\to A$. $p(b{=}1)=p(e{=}1)=0.05$ and $p(a\mid b,e)$ is deterministic: probability 1 if $a = (b \lor e)$, else 0. The joint is built with einsum over the three tensors (`b, e, b e a -> b e a`).
- Probabilistic inference is the analogue of SQL queries on this database. For $P(B \mid A{=}1)$: (a) condition by slicing the tensor at $A=1$, (b) marginalize out $E$ by summing, giving $P(B, A{=}1)$, (c) sum to get $P(A{=}1)$, (d) divide to obtain $P(B\mid A{=}1)\approx 0.51$ for burglary.
- Problem: forming the joint is exponential. With 100 binary variables there are $2^{100}$ assignments.

### Review: Probabilistic Programs and Rejection Sampling [10:08–15:37]
- A probabilistic program returns a sample from the joint distribution and thereby defines it. For the alarm network: sample $B$ and $E$ with probability 0.05 each, set $A = B \lor E$. Each node must be generated after its parents.
- Rejection sampling takes a `query` (extract $B$ from a sample) and an `evidence` test ($A==1$). Loop: draw a sample, keep it only if it passes the test, count the query value, then normalize by the number of kept samples (not the number drawn). With 300 draws the instructor's run gave about 0.44, "in the ballpark" of 0.51.
- Weakness: samples are generated without looking at the evidence. If the evidence has probability like $10^{-30}$, the algorithm "just sits around rejecting". It is still appealing as the simplest inference algorithm that provably converges.

### Gibbs Sampling: Idea and MCMC [15:37–18:44]
- Rejection sampling: samples are independent, but each starts from scratch and ignores what was learned from earlier samples and from the evidence.
- Gibbs sampling: start with an arbitrary full assignment that satisfies the evidence, then iteratively change one variable at a time conditioned on the others. Because the evidence is baked in from the start, nothing is rejected.
- It is a special case of Markov chain Monte Carlo (MCMC): a sequence of samples where each depends on the previous one. Con: correlated samples, so 10 Gibbs samples are worth less than 10 independent rejection samples.

### Gibbs Sampling on the Telephone Network [18:44–38:47]
- Telephone: $A \to B \to C$, one-bit message. $p(a)=0.5$; $p(b\mid a)$ and $p(c\mid b)$ keep the bit with probability 0.8 and flip it with 0.2. Query: $P(A \mid C{=}1)$. Intuitively $C{=}1$ raises $A{=}1$ but only weakly after two noisy hops. Rejection sampling with 100 samples estimated $P(A{=}1\mid C{=}1)\approx 0.65$.
- Algorithm: initialize (here $A=1,B=0,C=1$, with $C$ fixed as evidence), then round-robin over the non-evidence variables. For each, compute the conditional given all the others and sample from it. Initialization "generally doesn't matter too much" but can affect convergence speed.
- Conditional via the joint: $P(B{=}b\mid a,c)=\dfrac{P(a,b,c)}{\sum_{b'}P(a,b',c)}$, with $P(a,b,c)=p(a)\,p(b\mid a)\,p(c\mid b)$. The normalizer sums only over the domain of the variable being sampled. The full joint is never instantiated, only assignments that differ in one coordinate are scored.
- Worked step for $B$ at $(A,B,C)=(1,0,1)$: score $(1,0,1)=0.02$ and $(1,1,1)=0.32$ (the lecture shows normalizer 0.34), giving $P(B{=}0)\approx0.05$ and $P(B{=}1)\approx0.94$. $B$ is "pulled to 1" because $A=1$ and $C=1$ are best explained by the message being preserved, although with 5% probability it stays 0.
- General loop (the lecture's `gibbs_sampling`):
```python
for _ in range(num_iterations):
    for var in vars:                       # excludes evidence variables
        probs = {v: joint_prob(x, var, v) for v in [0, 1]}
        probs = normalize(probs)           # conditional of var given the rest
        x[var] = sample(probs)             # resample just this variable
        counts[query(x)] += 1              # record after each single update
estimate = normalize(counts)
```
- Over many iterations the estimate was $P(A{=}1\mid C{=}1)\approx 0.68$, in the same ballpark as the rejection estimate (both are random). The instructor sketched the chain as columns of full assignments in which exactly one non-evidence variable changes per step.
- Why one variable at a time: fixing everything else lets you enumerate all values of that one variable ("brute force that variable") and sample exactly from its conditional, which keeps each step tractable.
- Running time: $O(\#\text{iterations}\times\#\text{variables}\times|\text{domain}|\times\#\text{variables})$. The last factor appears because scoring an assignment touches every variable's local conditional.

### The Markov Blanket Optimization [38:47–49:24]
- Observation: when resampling $A$ in $A\to B\to C$, the term $p(c\mid b)$ does not depend on $A$, so it multiplies both candidate scores and the normalizer and cancels. Whether it is 0.1 or 0.2 does not matter.
- Rule: keep only local conditionals that involve the variable being sampled. Evaluating them needs that variable's parents and children (and, for each child, the child's other parents). This set is the **Markov blanket**, "all its children and parents" in the lecture's summary. The instructor explained co-parents are needed too: for a child $y$ with factor $p(y\mid x,z)$, "the parents always act as a unit".
- In the telephone chain: MarkovBlanket(A) = {B}, MarkovBlanket(B) = {A, C}, MarkovBlanket(C) = {B}. Sampling $A$ uses $p(a)p(b\mid a)$; sampling $B$ uses $p(b\mid a)p(c\mid b)$ and drops $p(a)$.
- This gives the same answer as the full-joint version up to floating point. Running time replaces the last factor by $|\text{Markov blanket}|$. It is efficient when blankets are small and "doesn't hurt either" when they are large. The instructor calls it an optimization that does not fix any fundamental issue.

### When Each Sampler Works: Alarm Network and Failure Modes [49:24–58:41]
- Gibbs on the alarm network (init $B=E=A=1$, sample $B$ and $E$, evidence $A=1$): 100 iterations gave $P(B{=}1\mid A{=}1)\approx0.6$ and 200 iterations gave 0.33, versus the exact 0.51. Takeaway: approximate samplers are noisy, so be aware of when each works.
- Hard for rejection sampling: low-probability evidence. Example $A\to B$ with $p(b{=}1\mid a)$ about $10^{-4}$ and query $P(A\mid B{=}1)$ (answer about 2/3 from the ratio of the two rows): rejection keeps roughly 1 in 10,000 samples and needs on the order of 100,000 or more draws. Gibbs conditions on $B=1$ immediately and returns the exact answer.
- Hard for Gibbs sampling: highly correlated variables. Example $A\to B$ with $B=A$ with probability 1, no evidence, query $P(A)$ (true value 0.5). Rejection sampling works perfectly (nothing to reject). Gibbs started at $(0,0)$ stays there: resampling $A$ given $B=0$ forces $A=0$ and vice versa, so it never explores $A=1$ and reports probability 1 on 0. The instructor likens this to a three-legged race. Even a 0.9999 correlation would be bad.
- "In most real world problems, both are true," so both samplers struggle, but knowing why helps.
- Further reading from the lecture: Metropolis-Hastings (a more general MCMC method using a proposal distribution), and mixing-time theory for how fast chains decorrelate. In practice Gibbs is common because it is simple and effective, but can be slow. Rejection sampling is simpler but rarely used since evidence is rarely likely.

### Independence in Bayesian Networks [58:41–1:10:11]
- A Bayesian network is both a probabilistic object (a distribution) and a combinatorial one (a graph). The goal is to connect graph properties to independence.
- $A$ and $B$ are independent iff $P(a,b)=P(a)P(b)$ for all $a,b$. Four structures:
  1. No edge, $P(a)P(b)$: independent. Disconnected nodes are independent.
  2. $A\to B$, $P(a)P(b\mid a)$: not independent.
  3. Collider $A\to C\leftarrow B$: $P(a,b)=\sum_c p(a)p(b)p(c\mid a,b)=p(a)p(b)\sum_c p(c\mid a,b)=p(a)p(b)$, since a local conditional sums to 1. So they are independent even though both connect to $C$. This is the one tricky special case beyond "connected means dependent".
  4. Common cause $A\leftarrow C\to B$: $P(a,b)=\sum_c p(c)p(a\mid c)p(b\mid c)$ does not factor. Sanity check: let $C$ be a coin flip with $A=C$ and $B=C$, then $A=B$. Directionality matters even though the pictures look alike.
- Conditional independence: $A \perp B \mid C{=}c$ iff $P(a,b\mid c)=P(a\mid c)P(b\mid c)$.
  - Common cause: $P(a,b\mid c)=p(c)p(a\mid c)p(b\mid c)/p(c)=p(a\mid c)p(b\mid c)$, so conditionally independent.
  - Collider: $P(a,b\mid c)\propto p(a)p(b)p(c\mid a,b)$ ties $A$, $B$, $C$ together, so not conditionally independent.
- Memorize the contrast: the collider is marginally independent but conditionally dependent, the common cause the reverse. Alarm example: $B$ and $E$ are independent but not conditionally independent given $A=1$, which is explaining away from last lecture.

### Graph Algorithm and Medical Example [1:10:11–1:15:46]
- Are $A$ and $B$ independent given $C$? (1) Shade the variables in $C$ (conditioning is like blocking a path). (2) Recursively remove unshaded leaves. (3) Connect parents to each other ("marrying the parents"). (4) Return independent iff there is no path from $A$ to $B$ avoiding shaded nodes.
- Medical network from last lecture: Cold $C$, Allergies $A$, Cough $H$ (child of $C$ and $A$), Itchy eyes $I$ (child of $A$). Cold and Allergies: independent (remove unshaded leaves $H$ and $I$, no path left). Cold and Itchy eyes: independent (remove $H$, no path between $C$ and the $A$-$I$ part). The lecture material lists $C \perp I$ given $A$ and given $\{A,H\}$ (shading $A$ blocks the only route). In the talk the instructor also said shading $H$ blocks the route. Under the marry-the-parents rule, shading only $H$ would link $C$ and $A$ and leave the path $C$-$A$-$I$ open, so treat that remark as imprecise (the edge structure is inferred from the examples, since the diagram is not in the transcript).
- Summary: exact inference (condition, marginalize, normalize) is exponential; rejection and Gibbs sampling are approximate with complementary strengths and weaknesses; conditional independence reduces to a graph property. Next lecture: learning the parameters (probability tables) of a Bayesian network.

## Notable Quotes
- "The nice thing about rejection sampling is that every sample is independent... but the cons are that every time I'm starting from scratch." [15:51]
- "I'm gonna work with a previous sample, which I'm gonna construct to always satisfy the evidence and then gradually modify it over time." [16:48]
- "It's kind of like doing a three-legged race with someone. You're attached to them and you can't really move until the other person moves." [56:44]
- "The bad news is that in most real world problems, both are true." [57:33]
- "A Bayesian network is simultaneously a probabilistic object... It is also a combinatorial object. It's a graph." [59:32]

## Concepts Introduced
- [[Bayesian Network]] — DAG plus local conditional distributions whose product defines a joint distribution
- [[Probabilistic Inference]] — answering queries by conditioning on evidence and marginalizing out other variables
- [[Probabilistic Program]] — program that returns samples from the joint and thereby defines it
- [[Rejection Sampling]] — sample from the joint, keep only samples matching the evidence
- [[Gibbs Sampling]] — resample one variable at a time from its conditional given all others
- [[Markov Chain Monte Carlo]] — correlated chain of samples, each depending on the previous one
- [[Markov Blanket]] — parents and children (with co-parents) needed to resample a node
- [[Independence]] — $P(a,b)=P(a)P(b)$ for all values
- [[Conditional Independence]] — independence once the conditioning variable's value is fixed
- [[Explaining Away]] — independent causes become dependent given their common effect
- [[Graph-Based Independence Test]] — shade, prune leaves, marry parents, check for unshaded path
- [[Metropolis-Hastings]] — more general MCMC using a proposal distribution
- [[Mixing Time]] — measure of how quickly a Markov chain's samples decorrelate

## Connections to Other Lectures
- **Lecture 12 (Bayesian Networks I):** introduces the network definition, rejection sampling and explaining away that this lecture builds on.
- **Lecture 14 (Bayesian Networks and Learning):** next lecture estimates the conditional probability tables from data.
- **Lecture 07 (Markov Decision Processes):** another model of a world with explicit probabilities, answered by dynamic programming rather than sampling.
- **Lecture 08 (Reinforcement Learning) and cs224r:** Monte Carlo sampling of trajectories is the same idea of approximating an expectation by samples when exact computation is infeasible.
- **Lectures 15-16 (Logic):** deterministic factors like $a=(b\lor e)$ are logical constraints encoded probabilistically.
- **cme295:** generating tokens from a language model is also sampling from a joint distribution built from local conditionals (autoregressive factorization).

## Open Questions
- How many Gibbs iterations are needed before estimates are reliable, and how can mixing be diagnosed? The lecture only points to mixing-time theory.
- The alarm runs gave 0.6 (100 iterations) and 0.33 (200 iterations) against an exact 0.51, so neither is close. How much of the error is variance and how much is correlated samples?
- How should initialization be chosen so chains avoid getting stuck, since the lecture says it can matter?
- Can strongly coupled variables be resampled jointly in blocks to escape the "three-legged race" failure?
- Why does shading a collider (or its descendant) open a path while shading other nodes blocks it? The instructor deferred more examples to next time.
