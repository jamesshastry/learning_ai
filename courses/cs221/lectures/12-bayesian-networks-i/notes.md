---
type: Lecture Notes
title: "Bayesian Networks I"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "12"
video: https://youtube.com/watch?v=ec2rCf4iIqU
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=bayes
tags: [bayesian-networks, probabilistic-inference, joint-distribution, explaining-away, einsum, probabilistic-programming, rejection-sampling, model-based]
timestamp: 2025-10-29T00:00:00Z
---

# Bayesian Networks I

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=ec2rCf4iIqU)
**Lecture material:** [Executable lecture (bayes)](https://stanford-cs221.github.io/autumn2025-lectures/?trace=bayes)

## TL;DR
The course switches from state-based planning models (search, MDPs, games) to the question of how to represent the state of the world under uncertainty. The lecture reviews joint distributions, marginalization and conditioning, and notes that probability tables are tensors, so `einsum` expresses all of it. A Bayesian network defines a joint distribution in four steps: variables, a directed acyclic graph, one local conditional distribution per node, and their product. Probabilistic inference then answers queries of the form $P(Q \mid E=e)$ against that joint, like SQL queries against a database. The alarm and medical-diagnosis examples show explaining away: observing one cause lowers belief in another even when the causes are independent. The lecture ends with probabilistic programs and rejection sampling, a generic but slow approximate inference method.

## Key Takeaways
- **Model-based needs a representation of the world.** Model-free methods (classification, Q-learning, TD) are direct and cheap. Model-based methods (search, value iteration, minimax) are more flexible, for example you can change the reward without relearning transitions. Bayesian networks address how to represent and reason about world state under uncertainty.
- **The joint distribution is the source of truth.** Every assignment to the random variables gets a probability. Marginalization collapses assignments that differ only in the marginalized variables. Conditioning means select by evidence, compute $P(e)$, then divide.
- **Probability tables are tensors.** Marginalization, selection by evidence and multiplying local distributions are each one `einsum` line, so the laws of probability are covered by the same tool as earlier in the course.
- **A Bayesian network is a recipe for building a joint.** Define variables, draw a DAG, write one local conditional $p(x_i \mid \text{parents}(x_i))$ per node, and set $P(X_1,\dots,X_n)=\prod_i p(x_i \mid \text{parents}(x_i))$. It is much easier than writing out the full table.
- **Explaining away is a qualitative pattern that falls out of the math.** Two independent causes of a common effect become dependent once the effect is observed, so $P(B{=}1 \mid A{=}1, E{=}1) < P(B{=}1 \mid A{=}1)$. It also appears indirectly in the medical example through itchy eyes.
- **Probabilistic programs define the same joint.** A short program that samples each variable given its parents represents a Bayesian network, and rejection sampling gives approximate inference for any such program. It converges to the true answer but is inefficient when the evidence is rare.
- **Many things are secretly Bayesian networks.** An autoregressive language model is one, and inference in the reverse direction (response to prompt) is possible but expensive.

## Detailed Notes

### Motivation: from planning to world models [00:00–04:50]
- The ingredients of intelligence are perceive, reason, act and learn. The course started with machine learning (percepts to actions) and then moved to state-based reasoning: search problems (deterministic outcomes), MDPs (stochastic outcomes with a known distribution) and games (an adversary or unknown opponent strategy).
- Model-free approaches (classification, regression, SARSA, Q-learning, TD learning) only learn what action to take and the resulting utility. Model-based approaches (search, value iteration, minimax) understand how the world works and so can plan.
- Trade-off: model-free is more direct and cheaper, which is why practical applications often use it. A Q-value compiles rewards and transitions together, so it cannot tell whether an action is good because the outcome is likely or because it is valuable. A model lets you change the reward on the fly with the same transitions.
- The open question for a model-based view is how to represent the state of the world. Bayesian networks are the answer for representing and reasoning about the world under uncertainty.

### Review: random variables, joint distribution, marginalization [04:50–12:35]
- Represent the world by random variables, for example sunshine $S\in\{0,1\}$ and rain $R\in\{0,1\}$. An assignment such as $\{S=1,R=0\}$ is one possible state of the world.
- A joint distribution gives every assignment a probability: $P(0,0)=0.20$, $P(0,1)=0.08$, $P(1,0)=0.70$, $P(1,1)=0.02$ (sunny and not rainy is high "because we're in California"). It is stored in a `ProbTable` wrapping a NumPy array, with one axis per variable. With four variables the instructor "rolls out" the tensor into a table with one row per assignment.
- Marginalization ignores a variable by collapsing assignments that differ only in it and adding their probabilities: $P(S=s)=\sum_r P(S=s,R=r)$, giving $P(S{=}0)=0.28$ and $P(S{=}1)=0.72$.
- In `einsum` this is `"s r -> s"`: variables that do not appear on the right-hand side are summed out.
- For continuous variables marginalization becomes integrals, and conditioning gets delicate because you can condition on probability-zero events. This class uses discrete variables only.

### Review: conditioning with einsum [12:35–21:00]
- Conditioning on evidence ($R=1$) means selecting only matching assignments, computing the probability of the evidence, and renormalizing:
  $$P(S=s\mid R=1)=\frac{P(S=s,R=1)}{P(R=1)}$$
  With the numbers above, $P(R{=}1)=0.08+0.02=0.1$, so $P(S\mid R{=}1)=(0.8,\,0.2)$.
- Renormalization blows up small probabilities so they sum to one. Selection alone does not give a distribution.
- Selection in `einsum` uses an indicator tensor $R1=[0,1]$: `einsum(P_SR, R1, "s r, r -> s")`. The evidence probability is `einsum(P_SR1, "s ->")` (no output axes, so sum everything). Then divide.
- Summary of intuitions: the joint is the source of truth, marginalization collapses, conditioning selects and divides, and tables are tensors.

### Probabilistic inference as querying a database [21:00–24:10]
- Example with four variables: sunshine $S$, rain $R$, traffic $T$, autumn $A$ and joint $P(S,R,T,A)$. The question "probability of rain given traffic and autumn" is $P(R\mid T{=}1,A{=}1)$.
- Probabilistic inference answers questions of the form query given evidence. Any variable in neither evidence nor query (here $S$) is marginalized out.
- Mental model: the joint is a SQL database and inference is running SQL queries on it.

### Alarm example: constructing the joint in four steps [24:10–35:00]
- Setup: burglary $B$ and earthquake $E$ are independent, each with probability $\epsilon=0.05$. The alarm $A$ goes off if either occurs, and it does not say which. Question: after seeing the alarm, does also learning there was an earthquake make a burglary more likely, less likely, or the same? It looks paradoxical because $B$ and $E$ are independent.
- Formal question: compare $P(B{=}1\mid A{=}1)$ with $P(B{=}1\mid A{=}1,E{=}1)$.
- Four-step recipe:
  1. Define variables $B,E,A$.
  2. Connect with directed edges $B\to A$, $E\to A$, which suggest direct influence. They are not automatically causal ("causality is a pretty tricky topic"), though causal intuition can help.
  3. Write a local conditional for each node: $p(b)$, $p(e)$ and $p(a\mid b,e)$.
  4. Multiply: $P(b,e,a)=p(b)\,p(e)\,p(a\mid b,e)$.
- $p(a\mid b,e)$ is deterministic and written as a function: probability 1 if $a=(b\lor e)$, else 0. In code, `p_a_given_be = ProbTable("A | B E", lambda b,e,a: a == (b or e), shape=(2,2,2))`.
- Step 4 as one line: `einsum(p_b, p_e, p_a_given_be, "b, e, b e a -> b e a")`. As a sanity check, the probability that nothing happens is about 0.9.

### Alarm example: inference and explaining away [35:00–47:30]
- $P(B)$ is the joint with $E,A$ marginalized out. It equals the local $p(b)$, giving $0.05$.
- Notation point: lowercase $p$ is a local conditional, defined by hand. Uppercase $P$ is a marginal or conditional derived from the joint. They are mathematically different objects that happen to coincide here.
- $P(B\mid A{=}1)$: multiply by the selection tensor $A1$ and drop $E$ and $A$ in the same einsum, which selects and marginalizes at once. The probability of the evidence is $0.09$ and dividing gives a bit over $0.5$, so a burglary is now likely.
- $P(B\mid A{=}1,E{=}1)$: select with $A1$ and $E1$, sum, divide. The result drops back to $0.05$.
- **Explaining away:** the earthquake explains the alarm, taking the pressure off the burglary. $B$ and $E$ are independent unless you observe $A$. Observing a downstream node makes its independent upstream parents dependent.
- General statement: two causes positively influence an effect. Conditioning on the effect and then on one cause reduces the probability of the other cause, even if the causes are independent. Older heuristic approaches to uncertainty were inconsistent. Probabilistic clarity resolves them.
- Notation recap: uppercase names are random variables, lowercase names are values. $P(E)$ is a whole table and $P(E=e)$ is a number.

### Medical diagnosis example [47:30–58:05]
- Variables: cold $C$, allergies $A$, cough $H$, itchy eyes $I$ (a toy model, "not medical advice"). Edges: $C\to H$, $A\to H$, $A\to I$. Cold and allergies are independent.
- Local distributions: $p(c{=}1)=0.1$, $p(a{=}1)=0.2$, $p(h\mid c,a)=0.9$ if $h=(c\lor a)$ else $0.1$, and $p(i\mid a)=0.9$ if $i=a$ else $0.1$.
- Joint: `einsum(p_c, p_a, p_h_given_ca, p_i_given_a, "c, a, c a h, a i -> c a h i")` (conditioning variables listed first, the variable itself last). The probability that nothing happens is about 0.6%.
- $P(C{=}1\mid H{=}1)\approx 0.28$ (the instructor also reads it as 0.27). Adding itchy eyes gives $P(C{=}1\mid H{=}1,I{=}1)\approx 0.13$, nearly halving it.
- This is explaining away again. $I$ is not a cause of $H$, but it is linked to $A$. Observing itchy eyes raises $P(A)$, which explains away the cough and lowers the probability of a cold.
- In a network with 100 variables and 17 observed, evidence propagates through the graph in complicated ways, and exact inference is in general NP-hard.

### The general definition, and language models [58:05–01:04:10]
- General Bayesian network: variables $X_1,\dots,X_n$, any directed acyclic graph, local conditionals $p(x_i\mid\text{parents}(x_i))$ and
  $$P(X_1,\dots,X_n)=\prod_i p(x_i\mid \text{parents}(x_i)).$$
- Reminders: one local conditional per node, not per edge (do not omit $p(c)$ because it has no incoming edge). Each conditional depends on all parents at once, so write $p(h\mid c,a)$, not $p(h\mid c)\,p(h\mid a)$. The instructor notes that in the literature parents are said to be "married".
- Inference takes the network, evidence $E=e$ with $E\subseteq X$ (for example $X_3,X_7$ set to $0,1$) and query variables $Q$ (for example $X_2,X_4$). Everything else is marginalized out. The output is the table $P(Q\mid E=e)$.
- **Language models:** an autoregressive LM is a Bayesian network. Variables are tokens $X_1..X_T$, there are edges from all previous tokens to each token, the local conditional is the transformer's $p(x_t\mid x_{<t})$, and the joint is their product. Normal use samples forward from a prompt.
- Probabilistic inference lets you reason in any direction, for example from response $X_4,X_5,X_6$ back to the prompt that likely produced it. One application mentioned is jailbreaking, which means finding prompts that lead to a harmful response. This is exponentially hard in general. The referenced paper uses variational inference to speed it up.

### Probabilistic programs and rejection sampling [01:04:10–01:15:00]
- A Bayesian network can also be defined as a program that samples one joint assignment. For alarm:
```python
def alarm():
    B = Bernoulli(0.05)
    E = Bernoulli(0.05)
    A = B or E
    return {"B": B, "E": E, "A": A}
```
- The medical network is the same pattern in four lines: `H = Bernoulli(0.9 if C or A else 0.1)` and `I = Bernoulli(0.9 if A else 0.1)`.
- **Rejection sampling:** draw many samples, keep those satisfying the evidence, and histogram the query. Evidence and query are generalized to functions of a sample, `evidence = lambda s: s["A"]==1` and `query = lambda s: s["B"]`.
```python
for _ in range(num_samples):
    s = program()
    if evidence(s): counts[query(s)] += 1
# normalize counts
```
- Results: with 1000 samples $P(B{=}1\mid A{=}1)\approx 0.56$ against the true value of about 0.51. For the medical network, $P(C{=}1\mid H{=}1)\approx 0.26$ with 200 samples.
- It is a black-box method that converges to the true probability as samples go to infinity. It is inefficient when the evidence is rare, since you are sampling from the prior (an event with probability 0.001 wastes most draws).
- **Hidden Markov model for tracking:** hidden positions $H_t = H_{t-1} + \text{Bernoulli}(0.5)$ and noisy sensor readings $E_t = H_t + \text{Bernoulli}(0.5)$ over five steps. Rejection sampling estimates the position at time 3 given a sensor reading of 2 at time 5. The object was most likely at position 1, perhaps 0.

### Discussion: a shift in mindset [01:15:00–01:17:30]
- A classifier maps input (cough) to output (cold). In a Bayesian network you model how the thing of interest (cold, hidden variables) generates what you observe, then use inference to go backward.
- Advantages: it handles heterogeneously missing information (for example an unrecorded itchy-eyes value), it lets you encode prior knowledge directly (such as how your alarm works) instead of learning it, every intermediate variable is interpretable, and it is a route to causal questions (beyond the scope of the class).
- Next lecture: better inference algorithms.

## Notable Quotes
- "The joint distribution is like a SQL database. And probabilistic inference is essentially doing SQL queries on that database." [21:54]
- "If you don't observe A, these are independent. But when you observe variables that are downstream of things that are independent... that makes the variables upstream not independent anymore." [43:20]
- "You have one local conditional distribution per node, not edge. And also the local conditional distribution depends on all the parents at once." [58:58]
- "Once you define a joint distribution, you can mathematically go in any order you want." [01:03:39]
- "It is not a very efficient algorithm, but mathematically I think it's very clean." [01:10:25]

## Concepts Introduced
- [[Bayesian Network]] — a directed acyclic graph of random variables with one local conditional distribution per node that defines a joint
- [[Random Variable]] — an attribute of the world whose assignments are the possible states
- [[Joint Distribution]] — a probability for every assignment, the source of truth for all queries
- [[Marginalization]] — collapsing assignments that differ only in ignored variables by summing
- [[Conditional Probability]] — select by evidence, compute the probability of the evidence, then divide
- [[Probabilistic Inference]] — answering $P(Q\mid E=e)$ queries on a joint distribution
- [[Einsum for Probability Tables]] — expressing marginalization, selection and products of tables as einsum calls
- [[Local Conditional Distribution]] — $p(x_i\mid\text{parents}(x_i))$, defined by hand at each node
- [[Explaining Away]] — observing one cause lowers belief in another cause of an observed effect
- [[Autoregressive Language Model as Bayesian Network]] — tokens as variables with edges from all previous tokens
- [[Probabilistic Programming]] — representing a joint distribution as a sampling program
- [[Rejection Sampling]] — approximate inference by keeping samples that match the evidence
- [[Hidden Markov Model]] — hidden positions with noisy sensor readings, used for object tracking

## Connections to Other Lectures
- **Lectures 05–08 (search, MDPs, RL) and 10–11 (games):** the model-free vs model-based contrast motivates this lecture. Value iteration, minimax and expectimax rely on a model of the world.
- **Lecture 01:** tensors and einops return here as the language for probability tables.
- **Lecture 13 (Bayesian Networks and Gibbs Sampling):** improves on rejection sampling for inference.
- **Lecture 14 (Bayesian Networks and Learning):** learning the local conditional distributions from data.
- **Lecture 17 (Language Models):** the autoregressive factorization seen here.
- **cme295 and cs336:** transformers and language models supply the local conditional $p(x_t\mid x_{<t})$.
- **cs224r:** sampling-based estimates (Monte Carlo policy evaluation) share the idea of approximating expectations by samples.

## Open Questions
- How can exact inference be made efficient for structured networks, given that it is NP-hard in general? (the lecture only says next time will cover better inference)
- How should rejection sampling cope with rare evidence?
- When can the edges of a Bayesian network be given a causal reading, and when can interventions and counterfactuals be answered?
- Can reverse inference in language models (response to prompt) be made practical?
