---
type: Lecture Notes
title: "Bayesian Networks and Learning"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "14"
video: https://youtube.com/watch?v=4d9V6Sxa6gU
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=bayes_learning
tags: [bayesian-networks, parameter-learning, maximum-likelihood, laplace-smoothing, parameter-sharing, hidden-markov-model, expectation-maximization, probabilistic-models]
timestamp: 2025-11-05T00:00:00Z
---

# Bayesian Networks and Learning

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=4d9V6Sxa6gU)
**Lecture material:** [Executable lecture (bayes_learning)](https://stanford-cs221.github.io/autumn2025-lectures/?trace=bayes_learning)

## TL;DR
The previous two lectures assumed the local probability tables of a Bayesian network were handed to us. This lecture asks where those numbers come from and answers with learning. In the fully observed setting (every training example assigns every variable), the algorithm is **count and normalize**: for each local conditional distribution, count how often each local configuration occurs, then normalize per parent assignment. This is exactly maximum likelihood estimation, which has a closed-form solution, so no gradient descent is needed. **Parameter sharing** lets several nodes (e.g. every time step of an HMM) write to one table. **Laplace smoothing** adds pseudocounts to avoid zero probabilities from small samples. When some variables are hidden, **Expectation-Maximization** alternates between guessing a distribution over the hidden variables (E-step, giving weighted full assignments) and count-and-normalize on those weighted data (M-step).

## Key Takeaways
- **Learning outputs parameters, not structure.** The parameters are the local conditional distributions (all the numbers in the tables). The graph is assumed known and fixed; structure learning is mentioned but not covered.
- **Count and normalize is the primitive.** For every local conditional distribution, ignore the other variables, count local assignments (parent values plus node value), and normalize once per parent-value combination. Everything else in the lecture is a variation on this theme.
- **Count-and-normalize is maximum likelihood.** Maximizing $\prod_x P(X=x;\theta)$ (equivalently the sum of log-probabilities) factorizes into independent per-table problems, each solved in closed form via a Lagrange multiplier for the sum-to-one constraint.
- **Parameters and variables are different things.** Parameter sharing means counts attach to parameters (tables), not nodes. Inference only reads tables, so sharing is invisible there, but learning writes to them, so it matters. It trades fewer parameters (less data needed) against flexibility.
- **Laplace smoothing guards against overfitting.** Adding $\lambda$ pseudocounts keeps unseen events from getting probability zero. $\lambda\to0$ recovers maximum likelihood, $\lambda\to\infty$ gives uniform, and enough data washes the pseudocounts out.
- **EM handles hidden variables via a chicken-and-egg bootstrap.** Known parameters give a posterior over hidden variables, and known hidden variables give parameters. Starting from a non-uniform initialization, EM raises the likelihood each iteration but only reaches a local maximum, and hidden labels are only identified up to permutation.

## Detailed Notes

### Review: Bayesian Networks, Inference, Conditional Independence [00:00–13:13]
- A Bayesian network defines a joint distribution, "like a database of facts about the world". Steps: choose random variables (burglary $B$, earthquake $E$, alarm $A$), define a DAG, give every node (not every edge) a local conditional distribution $p(x_i\mid x_{\text{parents}(i)})$, and multiply them: $P(X_1,\dots,X_n)=\prod_i p(x_i\mid x_{\text{parents}(i)})$.
- Each local table is a tensor. Conditional tables sum to 1 over the node's value for each parent assignment; the joint sums to 1 over all assignments.
- Probabilistic inference queries this "database" (e.g. $P(B\mid A=1)$). Three algorithms were covered: exact inference (select $A=1$, marginalize out $E$, divide by $P(A=1)$), rejection sampling (sample from the joint, discard samples with $A\ne1$), and Gibbs sampling (resample each unobserved variable given the rest; $A$ stays clamped).
- Conditional independence: $A \perp B \mid C$ iff every path from $A$ to $B$ is blocked. A path is blocked by $X\to C\to Y$ or $X\leftarrow C\to Y$ when $C$ is conditioned on, and by a v-structure $X\to Z\leftarrow Y$ unless $Z$ or a descendant of $Z$ is conditioned on.
- Contrasting pairs: $A\leftarrow C\to B$ is independent given $C$ but not marginally; $A\to C\leftarrow B$ is marginally independent but dependent given $C$ (explaining away, as with burglary/earthquake/alarm).
- Whiteboard game: adding a child of the collider makes $A,B$ dependent again if you condition on that descendant; unobserved leaves can be ignored.
- Practical payoff: conditioning can make variables independent so they can be handled separately, e.g. with a latent $Z$ and data points $X_1,X_2,\dots$, conditioning on $Z$ lets Gibbs sampling treat the $X$'s independently.

### Fully Observed Learning: Count and Normalize [13:13–26:41]
- Setup: input is a set of examples, each a full assignment to all variables; output is the parameters, i.e. the local conditional distributions. The instructor walks through examples first and states the principle afterward.
- One variable: rating $R\in\{1,\dots,5\}$, joint $=p_R(r)$, five parameters (four free, since they sum to 1). Data like $1,3,4,4,\dots$. Count each rating, then divide by the total.
- Two variables: genre $G\in\{\text{drama},\text{comedy}\}$ and $R$, with $P(G,R)=p_G(g)\,p_R(r\mid g)$. Count $G$ alone and $(G,R)$ pairs. With 3 dramas and 2 comedies, $p_G=(3/5,2/5)$; dramas rated 4,4,5 give $p_R(\cdot\mid\text{drama})=(2/3,1/3)$. Key point: to estimate one table, ignore the other variables.
- Three variables (v-structure): $G$ and award indicator $A\in\{0,1\}$ both point to $R$, so $P=p_G(g)\,p_A(a)\,p_R(r\mid g,a)$. Count $G$, $A$, and the triple $(G,A,R)$. Nothing special happens for v-structures in learning; the parents must be conditioned on jointly, "as a unit".
- The number of distributions normalized for a node equals the number of parent-value combinations (here four: drama/comedy x award 0/1).
- Bookkeeping has three levels: which local distribution, the parents' values, then the node's value mapping to a count.

### Inverted V and Parameter Sharing [26:41–37:44]
- Inverted V: genre $G$ with two users' ratings $R_1,R_2$ as children, $P=p_G(g)\,p_{R_1}(r_1\mid g)\,p_{R_2}(r_2\mid g)$. Counts for $(G,R_1)$ do not depend on $R_2$ and vice versa, giving five distributions to normalize (one for $G$ plus one per genre per user).
- Motivation for sharing: with 1000 users, a user who rated one movie gives almost no information about their own table. Instead use one $p_R$ for all users: $P=p_G(g)\,p_R(r_1\mid g)\,p_R(r_2\mid g)$.
- Mental image: local conditional tables "floating" separately, hooked up to nodes to "power" them. Before, two tables powered two nodes; now one table powers both.
- Counts are tied to **parameters, not variables**: both $(\text{drama},4)$ from $R_1$ and $(\text{drama},5)$ from $R_2$ increment the same $p_R$ counts, as if there were twice as many examples. Distributions to normalize drop from five to three.
- Student question (substantive): why not merge $R_1,R_2$ into one node? Because they are still two separate observations per example; a single node would have nowhere to record both users' ratings. Sharing is sensible when the users have similar $p(r\mid g)$.
- Read vs. write analogy: inference only reads tables, so it does not matter whether two nodes share one; learning writes to them, like passing an object by reference where a mutation in one place shows up in another.
- When to share: fewer parameters need fewer examples; more parameters give more flexibility. It is a modeling decision that depends on how similar the users are and how much data there is per user.

### Hidden Markov Models and the General Algorithm [37:44–52:00]
- HMM: hidden states $H_1,\dots,H_T$ (e.g. object position) and emissions $E_t$ (sensor readings). It is a Markov chain on hidden states; used historically in speech recognition and computational biology, and for tracking.
- Joint: $p_{\text{start}}(h_1)\,p_{\text{emit}}(e_1\mid h_1)\,\prod_{t\ge2}p_{\text{trans}}(h_t\mid h_{t-1})\,p_{\text{emit}}(e_t\mid h_t)$. Three parameter types ($p_{\text{start}},p_{\text{trans}},p_{\text{emit}}$) regardless of whether there are 3 or 100 steps.
- Training data (here still fully observed, hidden states included): for each sequence, increment start for $H_1$, emit for each $(H_t,E_t)$, trans for each $(H_{t-1},H_t)$, then normalize each table. After counting, normalization no longer looks at the graph.
- General formulation: let $D$ be a set of *types* of local conditional distributions (labels, not variables). Parameters $\theta=\{p_d: d\in D\}$. Each $X_i$ uses $p_{d_i}$, so $P(x)=\prod_i p_{d_i}(x_i\mid x_{\text{parents}(i)})$. Sharing means $d_3=d_7$ for different variables.
- The code encodes structure as a dict `variable -> (parameter name, parent names)` and counts into `counts[param][parent_values][value]`:

```python
for x in data:
    for var, value in x.items():
        name, parents = structure[var]
        pv = tuple(x[p] for p in parents)
        counts[name][pv][value] += 1      # pseudocounts can seed counts
theta[name][pv] = normalize(counts[name][pv])   # for every name, pv
```
- About 15 lines estimate any fixed-structure Bayesian network. The "supervised" label is really "fully observable", in contrast with the partially observed case that follows.

### Maximum Likelihood Principle [52:00–59:30]
- Count and normalize is not just plausible; it is **maximum likelihood estimation**: $\max_\theta \prod_{x\in D}P(X=x;\theta)=\max_\theta\sum_x\log P(X=x;\theta)$ (log is monotone).
- The instructor notes this is the same principle behind training LLMs: minimizing cross-entropy or perplexity is maximum likelihood; the log-likelihood is the negative cross-entropy.
- Closed form: normally optimization means gradients, step sizes, and convergence worries, but here there is no iterative optimization.
- One variable, data $R=1,5,5$: maximize $p_R(1)\,p_R(5)\,p_R(5)$ subject to $\sum_r p_R(r)=1$. Use a Lagrange multiplier, set the gradient to zero, and get $p_R(1)=1/3$, $p_R(5)=2/3$. Intuition: do not waste probability mass on unseen values.
- Two variables, data (drama,4), (drama,5), (comedy,5): the six factors regroup into $[p_G(d)p_G(d)p_G(c)]$, $[p_R(4\mid d)p_R(5\mid d)]$, $[p_R(5\mid c)]$. These are three independent optimization problems, each the one-variable case.

### Laplace Smoothing [59:30–1:04:52]
- Problem: data $R=1$ and $R=4$ give $p(1)=p(4)=0.5$ and $p(2)=0$. "Do we really believe that?" With few samples maximum likelihood overfits.
- Fix: add $\lambda$ **pseudocounts** to every count, as if each value had been seen $\lambda$ extra times. With $\lambda=1$ the counts become $(2,1,1,2,1)$ over total 7, so the probabilities are $2/7,1/7,1/7,2/7,1/7$.
- Properties: $\lambda\to0$ recovers the maximum likelihood estimate; $\lambda\to\infty$ (the demo uses 20) is nearly uniform; with many observations (1000 fours) the estimate approaches the empirical distribution regardless of $\lambda$.
- In practice $\lambda=1$ or even $0.1$ is typical; the instructor would not use 20. Pseudocounts act like an initialization of the counts. In code they simply seed the `counts` dictionary.

### Expectation-Maximization for Partially Observed Data [1:04:52–1:19:00]
- Setting: same model $G\to R_1, G\to R_2$, but the data lack $G$: e.g. $(R_1,R_2)=(1,1),(2,2)$. We cannot count $G$, so nothing can be estimated directly.
- Fall back on the principle: maximize the likelihood of the observed data, marginalizing out the hidden variable: $\max_\theta\sum_{r_1,r_2}\log\sum_g P(g,r_1,r_2;\theta)$. Observed: $R_1,R_2$; unobserved: $G$; unknown: $\theta$.
- Chicken and egg: with $\theta$ you can compute $P(g\mid r_1,r_2;\theta)$; with the hidden values you can count and normalize. So initialize $\theta$ randomly and iterate (Dempster et al. 1977 is cited on the slides):
  - **E-step:** for each data point, replicate it once per value of $g$ with weight $P(g\mid r_1,r_2;\theta)\propto p_G(g)\,p_R(r_1\mid g)\,p_R(r_2\mid g)$ (joint divided by evidence). The output looks like fully observed, weighted data.
  - **M-step:** count and normalize, but each example adds its weight instead of 1.
- Worked example: starting at $p(G)=(0.5,0.5)$, $p(R{=}1\mid\text{drama})=0.6$, $p(R{=}1\mid\text{comedy})=0.4$ (shared $p_R$), the first E-step gives $(1,1)$ weights of about 0.69 drama and 0.3 comedy (and the mirror for $(2,2)$). After one M-step the probabilities become about 0.69/0.3; after about four iterations they are near 1 and 0, i.e. drama always yields 1, comedy always yields 2, matching the supervised solution.
- Second dataset (many $(1,1)$ and $(2,2)$ plus some $(1,2),(2,1)$): EM converges to softer probabilities, roughly 0.9 for drama and 0.75 for comedy, reflecting the heterogeneous data.
- Caveats: likelihood increases every iteration and converges to a **local** maximum, not necessarily the global one; initialize non-uniformly to break symmetry (0.4/0.6, not 0.5/0.5); hidden variables are recovered only up to label permutation (swapping drama and comedy gives the same likelihood), so it suits clustering where labels carry no semantic meaning.

### Summary and Next Time [1:19:00–1:20:30]
- Learning = estimate local conditional distributions from data; parameter sharing can make tables fewer than variables; Laplace smoothing prevents overfitting; EM handles partial observation by guessing hidden variables, weighting the guesses, and doing count-and-normalize. Next: logic and quantifiers such as "every student has a TA".

## Notable Quotes
- "So it's count and normalize, but you just have to do some bookkeeping and make sure you're counting the right thing." [00:51:42]
- "In probabilistic inference we're only reading from the local conditional distributions... when you're learning the parameters, what we're doing is writing to the local conditional distributions." [00:35:33]
- "If you think about training a large language model, that's what you use. Minimizing cross entropy, minimizing perplexity is exactly the same as maximum likelihood." [00:53:11]
- "If you got two points ... putting zero probability on two seems a little bit closed minded, right?" [01:00:19]
- "It's a bit of a chicken and egg problem... whenever you have a chicken and egg problem, what you typically do is you just bootstrap up." [01:08:16]

## Concepts Introduced
- [[Bayesian Network]] — DAG plus local conditional tables defining a joint distribution as their product
- [[Local Conditional Distribution]] — per-node table $p(x_i\mid\text{parents})$; the parameters being learned
- [[Conditional Independence]] — blocked-path criterion, with chains, forks, and v-structures
- [[Explaining Away]] — conditioning on a collider (or its descendant) makes its parents dependent
- [[Count and Normalize]] — closed-form estimator: count local assignments, normalize per parent configuration
- [[Maximum Likelihood Estimation]] — choose $\theta$ maximizing the (log) likelihood of the data
- [[Parameter Sharing]] — one local table powering several nodes; counts attach to parameters
- [[Hidden Markov Model]] — hidden Markov chain with emissions; start, transition, and emission parameters
- [[Laplace Smoothing]] — add $\lambda$ pseudocounts to every count to avoid zeros
- [[Overfitting]] — fitting the few observed samples too closely (zero probability for unseen values)
- [[Expectation-Maximization]] — iterate E-step (posterior over hidden variables) and M-step (weighted count and normalize)
- [[Partially Observed Data]] — training examples with some variables hidden, requiring marginalization or imputation
- [[Rejection Sampling]] — approximate inference: sample from the joint and discard samples inconsistent with evidence

## Connections to Other Lectures
- **CS221 12 and 13 (Bayesian Networks I, and Gibbs Sampling):** this lecture reviews exact inference, rejection sampling, Gibbs sampling, and the conditional independence rules, and now supplies the parameters those lectures assumed.
- **CS221 02-04 (Learning I-III):** there learning meant minimizing a loss by gradient descent; here maximum likelihood has a closed form. The unifying view is "choose parameters that best explain the data".
- **CS221 07-08 (MDPs, Reinforcement Learning):** model-based RL estimates transition probabilities by counting, which is count-and-normalize on an MDP. The HMM also shares structure with a Markov chain.
- **CS221 15 (Logic I):** next lecture moves from probabilistic to symbolic reasoning, with quantifiers.
- **CS221 17 (Language Models):** training by cross-entropy is maximum likelihood, as noted in this lecture.
- **cme295 and cs336:** LLM pretraining minimizes cross-entropy/perplexity, the same principle.
- **cs224r (policy gradients):** the log-likelihood and its gradient reappear there, where an iterative method is required because no closed form exists.

## Open Questions
- How can the structure of a Bayesian network be learned, not just the parameters? The instructor says it is out of scope.
- How do we pick the smoothing strength $\lambda$ and decide when to share parameters, beyond rules of thumb?
- How should EM be initialized and how can we escape bad local maxima?
- The instructor did not prove why EM increases the likelihood ("you have to trust me on that"); what is the derivation?
- Real hidden-variable models (HMMs with unobserved states) need EM over sequences; how is the E-step computed efficiently there?
