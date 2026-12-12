---
title: Algorithms for Decision Making
authors:
  - Mykel J. Kochenderfer
  - Tim A. Wheeler
  - Kyle H. Wray
publisher: The MIT Press
year: 2022
isbn: "9780262047012"
url: https://algorithmsbook.com
license: CC BY-NC-ND
tags:
  - decision-making-under-uncertainty
  - probabilistic-reasoning
  - bayesian-networks
  - markov-decision-processes
  - reinforcement-learning
  - pomdp
  - game-theory
  - multiagent-systems
---

# Algorithms for Decision Making — Summary

**Original:** [Book website (free PDF)](https://algorithmsbook.com)

A comprehensive, algorithm-focused introduction to decision making under
uncertainty. The book is organized around **four sources of uncertainty**
(outcome, model, state, interaction) and progresses through **five parts**:
probabilistic reasoning, sequential problems (MDPs), model uncertainty
(reinforcement learning), state uncertainty (POMDPs), and multiagent systems.

---

## Chapter 1: Introduction

### TL;DR
This chapter frames the book's central problem: building agents that make good decisions under uncertainty by choosing actions from observations to achieve objectives over time. It introduces the agent-environment observe-act loop, catalogs four sources of uncertainty (outcome, model, state, interaction), surveys the space of design methods and the contributing disciplines, and lays out the book's five-part structure. Real-world applications (collision avoidance, automated driving, wildfire surveillance, and others) motivate the computational, theory-grounded approach.

### Key Concepts
- Agent and environment: an *agent* acts based on observations of its environment via an *observe-act cycle*; at time t it receives observation o_t and chooses action a_t through a decision-making process, where actions may have nondeterministic effects.
- Observations are often incomplete or noisy (e.g., humans missing an approaching aircraft, radar missing a detection).
- Four sources of uncertainty (the book's organizing spine): **outcome uncertainty** (effects of actions are uncertain), **model uncertainty** (the problem model itself is uncertain), **state uncertainty** (the true environment state is uncertain), and **interaction uncertainty** (behavior of other agents is uncertain).
- Decision making under uncertainty is central to artificial intelligence and draws on many other fields; the goal is algorithms robust to uncertainty.
- Applications illustrating the framework: aircraft collision avoidance, automated driving, breast cancer screening, financial consumption/portfolio allocation, distributed wildfire surveillance, and Mars science exploration.
- Contributing disciplines: economics (utility theory, maximum expected utility, game theory), psychology (trial-and-error/reinforcement learning), neuroscience (neural networks/connectionism), computer science (symbolic AI vs. connectionism), engineering (perception, planning, control, state estimation, feedback control), mathematics (probability, Bayes' rule, Monte Carlo methods), and operations research (linear/dynamic programming, queuing theory).
- Societal impact: benefits in sustainability, medicine, urban infrastructure, and transportation, alongside challenges of data bias, adversarial manipulation, unintended consequences, and the need for moral/legal accountability.

### Notable Techniques/Frameworks
- Explicit programming: hand-code the agent's response to every anticipated scenario; simple but burdensome.
- Supervised learning / behavioral cloning: learn observation-to-action mappings from expert-provided examples; cannot generally exceed the human designer in novel situations.
- Optimization: specify a strategy space plus a performance measure and search for the optimal strategy via simulations, without using a model to guide the search.
- Planning: optimization that uses a model of the problem dynamics to guide the search (often deterministic; this book focuses on cases where uncertainty matters).
- Reinforcement learning: relax the known-model assumption and learn the decision strategy through interaction, given only a performance measure.
- Maximum expected utility principle: combines utility theory with rational decision making as the basis for autonomous agents.
- Core sequential/multiagent models named: Markov decision process (MDP), partially observable MDP (POMDP), Markov game (MG), partially observable Markov game (POMG), and decentralized POMDP (Dec-POMDP); plus decision networks (utility theory layered onto probabilistic graphical models).

### Key Takeaway
Intelligent decision making is fundamentally about acting to achieve objectives under uncertainty; the book organizes the field around four sources of uncertainty and a five-part progression: probabilistic reasoning (single decisions), sequential problems (MDPs), model uncertainty (reinforcement learning), state uncertainty (POMDPs), and multiagent systems.

---

# Part I — Probabilistic Reasoning

## Chapter 2: Representation

### TL;DR
This chapter establishes how to formally represent uncertainty as probability so that a computer can reason about it. Starting from qualitative comparisons of plausibility ("A is more plausible than B"), it shows that assumptions of universal comparability and transitivity, plus the basic axioms of probability, force plausibility to be a real-valued function P bounded in [0,1]. It then surveys ways to represent probability distributions over discrete and continuous variables (single, joint, and conditional), and introduces Bayesian networks as a graphical structure that exploits conditional independence to represent large joint distributions with far fewer parameters.

### Key Concepts
- **Degrees of belief and probability**: Plausibility is compared via a relation ≻ ("more plausible than"), with derived relations ≺, ∼ (equally plausible), ⪰, ⪯. Assuming *universal comparability* (exactly one of A≻B, A∼B, A≺B holds) and *transitivity* lets plausibility be captured by a real-valued function P where P(A)>P(B) iff A≻B and P(A)=P(B) iff A∼B. Additional axioms force P(A)=1 for certainty, P(A)=0 for impossibility, and 0 ≤ P(A) ≤ 1.
- **Discrete distributions**: Represented by a *probability mass function* over values; masses are nonnegative and sum to 1 (Σ P(X=i)=1). Binary variables use x⁰=false, x¹=true. A distribution over n outcomes needs only n−1 independent parameters.
- **Continuous distributions**: Represented by a *probability density function* p(x) that integrates to 1, a *cumulative distribution function* cdf_X(x)=P(X≤x), or a *quantile (inverse cdf) function*.
- **Joint distributions**: Distributions over multiple variables. A discrete joint over n binary variables needs 2ⁿ−1 independent parameters — exponential growth. *Marginalization* via the law of total probability P(x)=Σ_y P(x,y) recovers a distribution over a subset of variables.
- **Independence**: X⊥Y means P(x,y)=P(x)P(y); assuming n variables fully independent collapses parameters from 2ⁿ−1 to n, but is often too strong.
- **Conditional distributions**: P(x|y)=P(x,y)/P(y); yields the conditional form of total probability and *Bayes' rule* P(x|y)=P(y|x)P(x)/P(y).
- **Bayesian networks**: A joint distribution encoded as a *directed acyclic graph*; each node Xᵢ carries a conditional distribution P(Xᵢ | Pa(Xᵢ)). The *chain rule* reconstructs the joint as P(x₁:ₙ)=∏ᵢ P(xᵢ|pa(xᵢ)).
- **Conditional independence**: X and Y are conditionally independent given Z iff P(X,Y|Z)=P(X|Z)P(Y|Z); these assumptions, encoded in the graph, are the source of a Bayesian network's parameter savings.

### Notable Techniques/Frameworks
- **Uniform distribution U(a,b)**, **Gaussian (normal) N(μ,σ²)** and *truncated Gaussian*, **mixture models / Gaussian mixture models**, and **multivariate Gaussian N(μ,Σ)**.
- **Factors**: nonnegative functions over variable assignments — the computational workhorse for discrete models.
- **Decision trees**: compact representation of joint/conditional distributions with repeated values.
- **Conditional models for continuous variables**: conditional Gaussian, linear Gaussian, conditional linear Gaussian, sigmoid/logit model, and deterministic variables.
- **d-separation**: graphical criterion for reading conditional independence off a network (blocking at chains, forks, and v-structures/inverted forks).
- **Explaining away**: in a v-structure, observing one cause of an effect lowers belief in an alternative cause.
- **Markov blanket**: the minimal set (parents, children, and children's other parents) that renders a node conditionally independent of all others.

### Key Takeaway
Probability, justified by axioms about comparing plausibility, is the formal language for uncertainty; Bayesian networks make it tractable by using conditional independence (readable via d-separation) to factor a large joint distribution into small local conditional distributions, drastically reducing the number of independent parameters needed.

---

## Chapter 3: Inference

### TL;DR
Inference is the task of computing a posterior distribution over query variables given observed evidence variables, marginalizing out the remaining hidden variables. The chapter develops exact inference for Bayesian networks (via factor product, marginalization, and conditioning), the naive Bayes classifier, and the more efficient sum-product variable elimination and belief propagation algorithms. Because exact inference is NP-hard in general (reducible from 3SAT), it then covers approximate methods—direct, likelihood-weighted, and Gibbs sampling—and closes with exact closed-form inference in jointly Gaussian models.

### Key Concepts
- Inference partitions nodes into query, evidence (observed), and hidden variables; the goal is the posterior P(query | evidence).
- Exact inference reduces to conditional probability plus marginalization and the chain rule; the denominator is a normalization constant.
- Factors represent discrete multivariate distributions; exact inference is built from three factor operations—factor product, factor marginalization, and factor conditioning.
- The bottleneck of the naive "product-of-all-factors" approach is the size of the full factor product.
- Naive Bayes: class C is the single parent/query variable and features O_1:n are conditionally independent given C, giving P(c, o_1:n) = P(c)·∏ P(o_i | c).
- Sum-product variable elimination interleaves summations with products, marginalizing variables as early as possible; scales linearly for many networks but exponential in the worst case.
- Choosing the optimal elimination ordering is NP-hard.
- Inference in Bayesian networks is NP-hard (shown via a 3SAT construction where the formula is satisfiable iff P(y¹) > 0).
- Approximate inference via sampling: direct sampling (wasteful when evidence is unlikely); likelihood-weighted sampling (clamp evidence, weight samples); Gibbs sampling (MCMC resampling from Markov blankets, converging to the true joint with burn-in and thinning).
- Gaussian models allow exact analytic inference: marginals and conditionals of a jointly Gaussian distribution are themselves Gaussian.

### Notable Techniques/Frameworks
- Factor product / marginalization / conditioning — the three table operations composing exact inference.
- ExactInference, Naive Bayes classification, sum-product variable elimination.
- Belief propagation — message passing; exact and linear-time on trees; junction tree algorithm for cyclic networks, or loopy belief propagation for approximation.
- Direct sampling, likelihood-weighted sampling, Gibbs sampling (MCMC).
- Gaussian inference — conditional μ_{a|b} = μ_a + C B⁻¹(b − μ_b), Σ_{a|b} = A − C B⁻¹ Cᵀ.

### Key Takeaway
Exact inference in Bayesian networks is conceptually simple (marginalize the joint) but NP-hard in general, so practical inference relies on structure-exploiting exact methods (variable elimination, belief propagation, Gaussian closed forms) and, when those are intractable, on approximate sampling schemes—of which Gibbs sampling typically converges far more efficiently than direct or likelihood-weighted sampling when evidence is rare.

---

## Chapter 4: Parameter Learning

### TL;DR
This chapter covers how to learn (fit) the parameters of a probabilistic model from data, once its structure is known. It contrasts maximum likelihood estimation (point estimates that maximize the likelihood of the data) with the Bayesian approach (inferring a full posterior distribution over parameters), then extends both to nonparametric models that grow with the data and to the harder case of learning from missing/incomplete data via imputation and expectation-maximization.

### Key Concepts
- **Maximum likelihood estimation (MLE):** choose θ̂ = argmax P(D | θ), typically assuming i.i.d. samples; usually optimized as the log-likelihood for numerical stability.
- **MLE results:** categorical/Bernoulli → normalized counts; Gaussian → sample mean and variance; discrete Bayesian net → parent-conditioned normalized counts.
- **Limitations of MLE:** breaks down with sparse data — zero observed counts give degenerate estimates (0 probability, or NaN for never-seen parental configurations).
- **Bayesian parameter learning:** infer the posterior p(θ | D); summarize via posterior mean or MAP/mode.
- **Conjugate priors and pseudocounts:** Beta and Dirichlet priors are conjugate to binary and categorical likelihoods; prior parameters act as pseudocounts that regularize sparse data and vanish as data grows.
- **Nonparametric learning:** number of parameters scales with data.
- **Learning with missing data:** assumes data is *missing at random*; use marginalization, imputation, or EM.

### Notable Techniques/Frameworks
- **Beta distribution Beta(α, β):** conjugate prior for binary distributions; posterior Beta(α+n, β+m−n).
- **Dirichlet distribution Dir(α₁:ₙ):** multivariate generalization for categorical parameters; posterior via element-wise count addition.
- **Bayesian networks (Bayesian version):** posterior obtained by adding count matrix M to prior α (avoids MLE's NaN problem).
- **Kernel density estimation (KDE):** nonparametric density using a kernel (commonly Gaussian); bandwidth controls smoothness.
- **Data imputation:** marginal mode, nearest-neighbor imputation, or posterior mode/sample; then run MLE/MAP.
- **Expectation-maximization (EM):** iterate E-step (infer weighted completions) and M-step (re-estimate via MLE/MAP); converges to a local optimum (restart from multiple initializations); handles latent variables (e.g., fitting a Gaussian mixture).

### Key Takeaway
Parameter learning ranges from simple count-based maximum likelihood estimates to full Bayesian posteriors with conjugate priors (Beta/Dirichlet) that gracefully handle sparse data via pseudocounts; when data is incomplete or has latent variables, imputation and expectation-maximization let you still recover good parameter estimates.

---

## Chapter 5: Structure Learning

### TL;DR
This chapter covers learning the graphical structure of a Bayesian network from data rather than assuming it is known. The core tool is the Bayesian score, a maximum a posteriori objective P(G | D) that automatically balances model fit against complexity, favoring simpler graphs when data is scarce and richer graphs as data grows. Because the space of directed acyclic graphs (DAGs) grows superexponentially and structure learning is NP-hard, the chapter presents heuristic search strategies over both the space of DAGs and the smaller space of Markov equivalence classes (represented as partially directed graphs).

### Key Concepts
- Structure learning: choose G maximizing P(G | D) ∝ P(G) P(D | G), marginalizing over parameters θ.
- Bayesian score: computed in log space via log-gamma ratios over variables, parent instantiations, and values, using pseudocounts α_ijk and counts m_ijk; with a uniform graph prior the prior term drops.
- Automatic complexity control: the score inherently trades off capturing dependencies against overfitting — a simpler model can outperform the true model when samples are few.
- Superexponential search space: ~4.2×10¹⁸ DAGs for 10 nodes; finding the max-scoring structure is NP-hard.
- Markov equivalence: two graphs are equivalent iff they have the same undirected edges and the same immoral v-structures (X → Y ← Z with X, Z not adjacent).
- Score equivalence: with Dirichlet priors where κ is constant across variables, Markov-equivalent structures score identically (the uniform prior gives close but not identical scores).
- Partially directed (essential) graph: represents a Markov equivalence class by mixing directed and undirected edges.

### Notable Techniques/Frameworks
- K2 search: polynomial-time greedy method fixing a variable ordering; iteratively adds the best-scoring parent.
- Local search / hill climbing: move to the highest-scoring neighbor (add, remove, or reverse an edge); cyclic graphs score −∞.
- Escaping local optima: randomized restart, simulated annealing, genetic/memetic algorithms, tabu search.
- Bayesian score implementation (log-gamma-based) with uniform prior α_ijk = 1.
- Markov equivalence test: equal node/edge counts, identical undirected edges, matching v-structures.
- BDe / BDeu priors: score-equivalent Dirichlet priors.
- Partially directed graph search: local operations on directed/undirected edges over the smaller, often less-trapping space of equivalence classes.

### Key Takeaway
The Bayesian score turns structure learning into an optimization that self-regulates model complexity against available data, but since the DAG space is superexponential and the problem NP-hard, practitioners rely on heuristic searches — over DAGs (K2, hill climbing) or over the smaller space of Markov equivalence classes via partially directed graphs.

---

## Chapter 6: Simple Decisions

### TL;DR
This chapter frames single-shot decision making under uncertainty through utility theory: a small set of constraints on rational preferences (completeness, transitivity, continuity, independence) guarantees the existence of a real-valued utility function, unique up to positive affine transformation. Rational agents should follow the maximum expected utility principle. Decision problems are compactly represented as decision networks (influence diagrams), and the value of information quantifies how much observing an additional variable is expected to raise utility. The chapter closes by noting that real humans systematically violate these axioms.

### Key Concepts
- **Preferences over outcomes and lotteries.** A *lottery* [S₁:p₁; …; Sₙ:pₙ] extends preference comparison to uncertain results.
- **Four constraints on rational preferences (von Neumann–Morgenstern axioms):** completeness, transitivity, continuity, independence.
- **Utility function existence and uniqueness.** The constraints imply a real-valued U unique up to a positive affine transformation; the utility of a lottery is the probability-weighted sum.
- **Utility of money is nonlinear** (typically concave, giving diminishing marginal utility) — maximize expected *utility*, not expected wealth.
- **Risk attitudes:** risk-neutral (linear U), risk-seeking (convex U), risk-averse (concave U).
- **Maximum expected utility principle.** a* = argmax_a EU(a|o) — the central organizing principle of the book.
- **Decision networks** extend Bayesian networks with chance (circle), action (square), and utility (diamond) nodes and conditional/informational/functional edges.
- **Value of information (VOI)** measures expected utility gain from observing a variable; always ≥ 0, and 0 when the observation never changes the optimal action.
- **Irrationality.** Decision theory is normative, not descriptive; humans violate the axioms (certainty and framing effects).

### Notable Techniques/Frameworks
- **Utility elicitation:** set U(worst)=0, U(best)=1, then find probability p where S ~ [best:p; worst:1−p].
- **Parametric risk-aversion utility forms:** quadratic, exponential, power, logarithmic.
- **SimpleProblem solver:** treats a decision network as a Bayesian network; iterates over decision instantiations to maximize summed utility.
- **VOI computation** via optimal expected utility given an observation.
- **Node pruning** and **greedy myopic observation selection** (repeatedly observe the highest cost-adjusted VOI variable).
- **Prospect theory (Kahneman & Tversky)** — descriptive alternative to expected utility.

### Key Takeaway
A handful of intuitive rationality axioms force the existence of a utility function whose expectation a rational agent should maximize, and decision networks plus value-of-information give a computational toolkit for solving single decisions — but because solving them reduces to Bayesian-network inference (NP-hard) and humans predictably violate the axioms, both tractability and honest utility elicitation demand care.

---

# Part II — Sequential Problems

## Chapter 7: Exact Solution Methods

### TL;DR
This chapter formalizes sequential decision problems under uncertainty as Markov decision processes (MDPs) and presents dynamic-programming algorithms that compute optimal policies exactly. It covers how to evaluate a fixed policy (iteratively via the Bellman expectation equation or exactly via matrix inversion), how to extract policies from value functions, and the two workhorse solution methods—policy iteration and value iteration—plus their asynchronous variants, a linear-program formulation, and a closed-form solution for continuous linear-Gaussian systems with quadratic reward.

### Key Concepts
- **Markov decision process (MDP):** tuple (S, A, T, R, γ); the Markov assumption states the next state depends only on the current state and action.
- **Utility formulations:** finite-horizon return, infinite-horizon discounted return (finite when 0 ≤ γ < 1), or average reward. The book focuses on discounted return.
- **Policies:** an optimal deterministic stationary policy is guaranteed to exist for infinite-horizon stationary MDPs.
- **Value function U^π(s):** expected utility of executing π from s; π* maximizes U^π at every state.
- **Dynamic programming:** recursively breaks the problem into subproblems (Bellman backups).
- **Bellman expectation** and **Bellman optimality** equations characterize convergence.
- **Action value (Q), advantage (A = Q − U):** alternative policy representations; greedy actions have zero advantage.

### Notable Techniques/Frameworks
- **Iterative policy evaluation:** contraction mapping converging to U^π.
- **Exact policy evaluation:** U^π = (I − γT^π)⁻¹ R^π via matrix inversion, O(|S|³).
- **Greedy / value-function policy:** optimal when applied to U*.
- **Policy iteration:** alternates exact evaluation and greedy improvement; converges in finitely many iterations. Modified policy iteration uses a few evaluation steps.
- **Value iteration:** repeated Bellman backups; terminates on a Bellman residual threshold with error bounds; higher γ slows convergence.
- **Asynchronous / Gauss-Seidel value iteration:** updates a subset of states in place; backward induction is a special case.
- **Linear program formulation:** solvable in polynomial time (so MDPs are polynomial-time solvable).
- **Linear systems with quadratic reward (LQR):** optimal policy is linear in state, found via the Riccati equation; certainty equivalence holds.

### Key Takeaway
Discrete MDPs with bounded rewards can be solved exactly by dynamic programming—via policy iteration, value iteration (and its asynchronous variants), or a linear program—while continuous problems with linear dynamics and quadratic reward admit an exact closed-form (LQR) solution; these exact methods ground the approximation techniques needed for larger problems.

---

## Chapter 8: Approximate Value Functions

### TL;DR
When state spaces are large or continuous, a tabular value function becomes infeasible, so this chapter replaces it with a parametric approximation U_θ(s) (or Q_θ(s,a)) fit at a finite set of sample states. It presents approximate value iteration—alternating Bellman backups at the sample states with re-fitting the parametric model—and surveys the main representations, split into local approximations (nearest neighbor, kernel smoothing, linear/simplex interpolation) and global approximations (linear regression, neural network regression).

### Key Concepts
- Motivation: tables only work for small discrete problems; large/continuous MDPs require approximate dynamic programming.
- Approximate value iteration: pick a finite state set S (grid or biased sampling), then loop—compute Bellman backups at each s in S, then fit the parametric model U_θ.
- Two categories: local approximation (θ holds utilities at sample states; U_θ is a weighted sum) and global approximation (θ decoupled from S).
- Unifying linear form: U_θ(s) = θᵀβ(s). Local methods use nonnegative weights summing to 1; global methods use basis functions.
- Local vs. global trade-off: local methods interpolate from nearby known values; global methods generalize but can fit poorly if the basis is mismatched.

### Notable Techniques/Frameworks
- Nearest neighbor / k-NN: mean utility of the k closest states; piecewise-constant; kd-trees for efficiency.
- Kernel smoothing: weighted sum with inverse-distance or Gaussian kernels; yields smooth approximations.
- Linear interpolation: 1-D, bilinear (2-D), multilinear (2ᵈ vertices).
- Simplex interpolation: avoids 2ᵈ blow-up using d+1 vertices via Freudenthal–Kuhn triangulation.
- Linear regression: U_θ(s)=θᵀβ(s) solved in closed form via the Moore–Penrose pseudoinverse (SVD).
- Neural network regression: removes hand-designed basis functions but requires gradient descent.

### Key Takeaway
Approximate value iteration replaces the value table with a parametric model fit at sample states; choose local methods when you want interpolation from nearby known values, and global methods when you want broader generalization—accepting that global fits hinge on good basis functions or costlier gradient-based training.

---

## Chapter 9: Online Planning

### TL;DR
Online planning finds actions by reasoning only about the state space reachable from the current state, which is typically orders of magnitude smaller than the full state space. The chapter presents a family of receding-horizon algorithms that trade off depth, breadth, and sampling: forward search, branch and bound, sparse sampling, Monte Carlo tree search, heuristic and labeled heuristic search, and open-loop planning.

### Key Concepts
- **Online vs. offline planning**: offline computes a full policy in advance; online plans from the current state over the reachable state space.
- **Receding horizon planning**: plan to depth d, execute the first action, transition, then replan.
- **Generative model**: successor states drawn s′ ∼ T(s,a) rather than requiring an explicit distribution.
- **Reachable state space**: the core efficiency advantage of online methods.
- **Closed-loop vs. open-loop planning**: closed-loop accounts for future observations; open-loop optimizes a fixed action sequence.
- **Admissible heuristic**: a value-function upper bound used to guarantee convergence in heuristic search.

### Notable Techniques/Frameworks
- **Lookahead with rollouts**: act greedily w.r.t. values from a rollout policy; O(m·|A|·|S|·d).
- **Forward search**: expand all transitions to depth d; O((|S|·|A|)^d).
- **Branch and bound**: prune using lower/upper bounds; same result as forward search, often far fewer states.
- **Sparse sampling**: sample m next states per action; O((m·|A|)^d), independent of |S|.
- **Monte Carlo tree search (MCTS)**: track Q(s,a) and visit counts; UCB1 exploration; progressive widening for large/continuous spaces.
- **Heuristic search**: greedy simulations initialized to an admissible upper bound; converges to U*.
- **Labeled heuristic search (LRTDP-style)**: labels states "solved" via residual threshold to focus computation.
- **Open-loop planning / MPC**: deterministic MPC, robust (minimax) MPC, multiforecast/hindsight optimization.

### Key Takeaway
Online planners exploit the small reachable state space and replan each step, using pruning (branch and bound), sampling (sparse sampling, MCTS), and heuristic guidance to tame the exponential cost of lookahead; open-loop/MPC formulations gain further efficiency by giving up closed-loop reasoning, at the risk of suboptimality under stochasticity.

---

## Chapter 10: Policy Search

### TL;DR
Policy search optimizes the parameters θ of a parameterized policy π_θ directly, without computing a value function, exploiting the fact that policy space is often lower-dimensional than state space. The chapter first shows how to approximate a policy's expected discounted utility U(π) via Monte Carlo trajectory rollouts, then covers gradient-free optimization methods: local search (Hooke-Jeeves), genetic algorithms, the cross entropy method, and evolution strategies (including the isotropic special case).

### Key Concepts
- Policy search optimizes θ of a parameterized policy to maximize utility U(θ); policy space is often lower-dimensional and more efficiently searched than state/value space.
- Objective: U(π) = E_τ[R(τ)] over trajectories with trajectory reward R(τ).
- Approximate policy evaluation via Monte Carlo: U(π) ≈ average of m rollout rewards; variance decreases as 1/m.
- The chapter covers gradient-free ("derivative-free") optimization; local search risks local optima.
- Two families: refit a search distribution to elite samples (cross entropy) vs. gradient step on the distribution's parameters (evolution strategies).
- The log-derivative trick enables the search gradient ∇_ψ E[U(θ)] = E[U(θ) ∇_ψ log p(θ|ψ)].
- Rank shaping replaces raw utilities with rank-based weights to reduce outlier influence.

### Notable Techniques/Frameworks
- Monte Carlo Policy Evaluation: average trajectory rewards over m rollouts to depth d.
- Hooke-Jeeves method: local search stepping ±α in each coordinate; shrinks α when no improvement.
- Genetic algorithm: population of parameterizations; keep elites, perturb with isotropic Gaussian noise.
- Cross entropy method: maintain a search distribution, draw samples, refit to elites via MLE.
- Evolution strategies: ascend the estimated search gradient with rank-shaping weights (keep Σ positive definite via Σ = AᵀA).
- Isotropic evolution strategies: spherical Gaussian; mirrored sampling to cut variance.

### Key Takeaway
When a value function is hard to compute, policies can be optimized directly by treating expected utility as a black-box objective over parameters θ; gradient-free methods that maintain populations or search distributions (genetic algorithms, cross entropy, evolution strategies) are simple, parallelizable, and better at escaping local optima than plain local search.

---

## Chapter 11: Policy Gradient Estimation

### TL;DR
This chapter presents methods for estimating the gradient of expected utility U(θ) with respect to policy parameters θ from trajectory rollouts. It progresses from simple black-box perturbation methods (finite difference, regression gradient) to the analytical likelihood ratio (score function) estimator that avoids needing a transition model, then to two variance-reduction refinements—reward-to-go and baseline subtraction—that keep the estimator unbiased while sharply reducing its variance.

### Key Concepts
- **Goal:** estimate ∇U(θ) from simulated rollouts; variance of the estimate is the major difficulty.
- **Trajectory distribution:** U(θ) = ∫ p_θ(τ)R(τ)dτ, with p_θ(τ) factoring over the initial distribution, transitions, and policy.
- **Log-derivative trick:** converts the gradient of an integral into a sampleable expectation.
- **Parameterization sensitivity:** the gradient depends heavily on parameterization; finite differences suffer when parameters differ in scale.
- **Bias vs. variance:** want low bias and low variance; variance grows with rollout depth.
- **Variance-reduction seeds:** sharing random seeds across rollouts (PEGASUS) reduces variance.

### Notable Techniques/Frameworks
- **Finite Difference:** perturb each parameter; needs m(n+1) rollouts.
- **Regression Gradient:** random hypersphere perturbations solved via least squares (related to SPSA).
- **Likelihood Ratio (score function):** ∇U(θ) = E_τ[∇_θ log p_θ(τ) R(τ)]; for stochastic policies the transition model cancels (no model needed). Unbiased but high variance.
- **Reward-to-Go:** remove causality-violating terms; reduces variance without adding bias.
- **Baseline Subtraction:** subtract a state-dependent baseline; provably unbiased. Likelihood ratio + reward-to-go + baseline subtraction = **REINFORCE** (Williams 1992).
- **Advantage:** A(s,a) = Q(s,a) − U(s) gives an unbiased, lower-variance gradient.

### Key Takeaway
The likelihood ratio method gives a model-free, unbiased policy gradient for stochastic policies, but its variance is the binding constraint—reward-to-go and baseline subtraction (together forming REINFORCE) reduce that variance without introducing bias, which is what makes policy gradient optimization practical.

---

## Chapter 12: Policy Gradient Optimization

### TL;DR
This chapter covers how to use policy gradient estimates to actually update policy parameters θ toward an optimal policy. It progresses through five increasingly sophisticated iterated-ascent methods: plain gradient ascent, a restricted (trust-ball) step, the natural gradient, the trust region (TRPO) update, and the clamped surrogate objective (PPO). The central theme is controlling step size and direction so updates make reliable progress without overshooting.

### Key Concepts
- **Iterated ascent**: methods differ only in step direction and size; step choice is the major challenge.
- **Gradient scaling and clipping**: scaling caps the L2-norm (preserving direction); clipping clamps components elementwise (altering direction).
- **Restricted step / trust ball**: maximize a first-order Taylor approximation subject to a quadratic constraint (a ball around θ).
- **Sensitivity and parameter scaling**: the natural gradient makes the search direction invariant to parameter scaling.
- **KL divergence constraint**: constrain the change in the trajectory distribution via KL, approximated by the Fisher information matrix (an ellipsoidal region).
- **Surrogate objective and importance sampling**: using the discounted visitation distribution and importance weighting lets the objective be estimated from current-policy trajectories (no new rollouts).
- **Advantage / action value**: the surrogate uses the advantage A_θ(s,a).

### Notable Techniques/Frameworks
- **Gradient ascent update:** θ ← θ + α∇U(θ), optionally with decaying α.
- **Restricted gradient update:** analytic solution onto the boundary of an L2 trust ball.
- **Natural gradient update:** Fisher-matrix KL constraint; u = Fθ⁻¹∇U(θ) (Amari); conjugate gradient avoids explicit inversion.
- **Trust region update (TRPO):** natural-gradient candidate plus a rollout-free line search inside a KL trust region.
- **Clamped surrogate objective (PPO):** take the min of unclamped and ratio-clamped advantage; prevents large detrimental updates without a KL constraint or line search, allowing multiple gradient steps per batch.

### Key Takeaway
The chapter builds a ladder from naive gradient ascent to modern deep-RL methods: TRPO augments the natural gradient with a rollout-free line search inside a KL trust region, and PPO's clamped surrogate objective achieves nearly the same robust behavior far more simply—by clipping the importance-sampling ratio into a pessimistic lower bound.

---

## Chapter 13: Actor-Critic Methods

### TL;DR
Actor-critic methods pair a parameterized policy (the "actor," parameters θ) with a learned value function (the "critic," parameters φ) trained in parallel, using the critic to direct policy-gradient optimization. The chapter builds from a basic actor-critic that minimizes the squared temporal-difference (TD) residual, to generalized advantage estimation (GAE), to the deterministic policy gradient (DPG) for continuous actions, and finally to combining actor-critic with Monte Carlo tree search (AlphaGo Zero style).

### Key Concepts
- Actor vs. critic: the actor is π_θ; the critic estimates U_φ(s), Q_φ(s,a), or A_φ(s,a). Both trained simultaneously.
- Advantage estimation via the TD residual r + γU(s') − U(s).
- Critic loss: minimize squared error to U^{π_θ}, substituting reward-to-go as the target.
- Bias-variance tradeoff: TD residual is low-variance/biased; full rollouts are unbiased/high-variance. GAE interpolates.
- Instability from coupling: often update the policy more frequently than the value function.
- MCTS caveat: needs a discrete action/state space (or discretization).

### Notable Techniques/Frameworks
- Basic actor-critic: policy gradient for the actor, squared TD residual for the critic.
- Generalized Advantage Estimation (GAE, Schulman et al. 2016): exponentially weighted average of k-step advantages with parameter λ∈[0,1].
- Deterministic Policy Gradient (DPG, Silver et al. 2014): deterministic policy for continuous actions via the policy Jacobian and ∇_a Q_φ; needs exploration noise and experience replay.
- Actor-critic with MCTS (AlphaGo Zero, Silver et al. 2017): probabilistic UCB guided by π_θ; targets from MCTS visit counts and values, trained by cross-entropy and squared error.

### Key Takeaway
Actor-critic methods use a learned critic to guide policy-gradient optimization, and the central design lever across variants (basic AC, GAE, DPG, MCTS-guided) is how the advantage/value target is estimated to trade off bias, variance, computational cost, and applicability to continuous versus discrete action spaces.

---

## Chapter 14: Policy Validation

### TL;DR
Before deploying a decision-making policy, it should be validated in simulation. This chapter covers how to evaluate performance metrics (analytically and via sampling), estimate the probability of rare failure events efficiently with importance sampling, analyze robustness to modeling errors, trade off competing objectives, and use adversarial analysis to surface the most likely failure trajectory. The running example is aircraft collision avoidance.

### Key Concepts
- A performance metric f(π) is typically the expectation of a trajectory metric over the induced trajectory distribution.
- When the trajectory metric decomposes additively, evaluating it is equivalent to policy evaluation (a state value function).
- Metrics can summarize the output distribution: expectation, variance, percentile, or tail risk measures.
- Estimate quality is measured by standard error SE = σ̂/√n (confidence intervals or a Bayesian beta posterior).
- For rare events, the *relative* standard error matters more; direct Monte Carlo needs enormous sample counts.
- Planning models should be simple to avoid overfitting; evaluation models can be high-fidelity.
- A policy is Pareto optimal if no other policy dominates it on all metrics (the Pareto frontier).

### Notable Techniques/Frameworks
- Standard error / confidence intervals / relative standard error.
- Importance sampling: sample from a proposal biased toward failure trajectories, reweight for an unbiased estimate; optimal proposal P*(τ) ∝ |f_traj(τ)|·P(τ).
- Robustness analysis / stress testing on perturbed environments and edge cases.
- Robust dynamic programming: maximin Bellman update over a suite of transition/reward models.
- Trade analysis / Pareto curves comparing competing metrics.
- Adversarial analysis: an adversary picks the next state to minimize return while maximizing trajectory likelihood via a combined reward.
- Most likely failure trajectory: found via MCTS-style adaptive stress testing.

### Key Takeaway
Validation closes the gap between a model-optimal policy and safe real-world deployment: rigorously quantify metric uncertainty, use importance sampling for rare failures, test robustness to model mismatch, analyze objective trade-offs, and adversarially search for likely failures—then respond by changing the action space, reward, transition model, solver, or by declining to deploy.

---

# Part III — Model Uncertainty

## Chapter 15: Exploration and Exploitation

### TL;DR
Reinforcement learning agents must balance exploration (gathering information) against exploitation (using current knowledge to accumulate reward). The chapter frames this trade-off through the multiarmed bandit problem—a single-state MDP with stochastic, unknown rewards—and develops a Bayesian belief model using beta distributions. It surveys undirected strategies (epsilon-greedy, explore-then-commit), directed strategies (softmax, quantile, UCB1, posterior/Thompson sampling), and optimal strategies (DP over belief states, Gittins index), before generalizing to full multi-state MDPs.

### Key Concepts
- Exploration-exploitation trade-off: pure exploitation may miss better actions; pure exploration sacrifices reward.
- Multiarmed bandit: an h-step MDP with a single state, n actions, unknown stochastic rewards (focus on Bernoulli bandits).
- Bayesian model estimation: track each arm's win probability with a Beta distribution; posterior win probability ρ_a = (w_a+1)/(w_a+ℓ_a+2).
- Greedy action maximizes ρ_a; exploration deliberately deviates.
- Undirected vs. directed exploration: directed strategies use gathered information (posterior uncertainty) to guide exploration.
- Optimism under uncertainty naturally balances exploration and exploitation.
- Belief state (the 2n counts) can be solved by DP for an optimal policy.
- The bandit simulation loop generalizes directly to full MDPs.

### Notable Techniques/Frameworks
- Epsilon-greedy (with optional decay), explore-then-commit.
- Softmax exploration: probability ∝ exp(λρ_a); λ scaled up over time.
- Quantile exploration: highest α-quantile of the posterior (α>0.5 gives optimism).
- UCB1: argmax of ρ_a + c·√(log N / N(a)).
- Posterior sampling (Thompson sampling): sample from each posterior, pull the largest; no tuning.
- Optimal DP over belief states (O(h^{2n})).
- Gittins allocation index: precomputed scalar index per arm for the infinite-horizon discounted bandit.

### Key Takeaway
The bandit problem distills the exploration-exploitation dilemma into a single-state MDP where a Beta-distribution belief over payoffs enables a spectrum of strategies—from simple undirected heuristics to information-driven directed methods to DP/Gittins-index optimal policies that are principled but computationally expensive. The same simulation structure extends unchanged to multi-state reinforcement learning.

---

## Chapter 16: Model-Based Methods

### TL;DR
This chapter covers reinforcement learning approaches that explicitly learn the underlying MDP dynamics (transition and reward functions) through interaction, then plan against the learned model. It contrasts maximum likelihood estimation (count-based, paired with heuristic exploration) with Bayesian methods that maintain a posterior over model parameters. It develops the Bayes-adaptive MDP as the formally optimal—but generally intractable—formulation of the exploration/exploitation tradeoff, and presents posterior sampling as a practical approximation.

### Key Concepts
- **Maximum likelihood model estimation**: estimate T and R from transition counts and reward sums; default to uniform when unseen.
- **Planning against a continuously updated model**: convert the learned model to an MDP and solve it (LP, value iteration).
- **Update schemes** trade computation vs. plan currency: full, randomized, and prioritized-sweeping updates.
- **Exploration is required**: bolted on (ε-greedy) or baked in via optimistic initialization (R-MAX).
- **Bayesian RL**: maintain a posterior over model parameters (a dynamic decision network with hidden parameter nodes).
- **Dirichlet posterior over transitions**: one Dirichlet per (s,a); counts act as pseudocounts.
- **Bayes-adaptive MDP (BAMDP)**: recasts acting under model uncertainty as a higher-dimensional MDP whose state is (base state, belief over θ); related to POMDPs, intractable to solve exactly.

### Notable Techniques/Frameworks
- **Full / randomized (Dyna-style) / prioritized-sweeping updates** (Moore & Atkeson 1993).
- **ε-greedy exploration.**
- **R-MAX**: optimistic-under-uncertainty; assigns r_max to under-tried (s,a); polynomial-time near-optimality bounds.
- **Bayesian update (Dirichlet):** increment α on each transition; posterior predictive from normalized counts.
- **Posterior sampling (Thompson-style):** draw a model from the belief, solve that MDP, act, update, resample (Strens 2000).

### Key Takeaway
Model-based RL learns an MDP from experience and plans against it; maximum likelihood estimation is simple but needs an explicit exploration strategy (ε-greedy or R-MAX), while Bayesian methods reason principally about uncertainty—optimal action selection is captured by the intractable Bayes-adaptive MDP, which posterior sampling approximates cheaply by solving a single MDP drawn from the belief.

---

## Chapter 17: Model-Free Methods

### TL;DR
Model-free reinforcement learning learns the action value function Q(s,a) directly from sampled experience, without ever building explicit transition or reward models. The chapter builds up from incremental estimation of a mean, to the core temporal-difference algorithms Q-learning and Sarsa, then addresses two practical weaknesses: slow credit propagation under sparse rewards (eligibility traces, reward shaping) and scaling to large/continuous spaces (action value function approximation, stabilized with experience replay).

### Key Concepts
- **Incremental mean estimation**: x̂ ← x̂ + α(x − x̂); convergence requires Σα=∞ and Σα²<∞. A constant α tracks nonstationary targets but never fully converges.
- **Temporal difference (TD) error**: update magnitude ∝ new sample minus current estimate; related to stochastic gradient descent.
- **Bootstrapping off the Bellman equation**: Q-learning samples the Bellman expectation equation, avoiding T and R.
- **On-policy vs. off-policy**: Sarsa is on-policy; Q-learning is off-policy.
- **Exploration requirement**: an exploration policy (ε-greedy or softmax) is needed.
- **Sparse-reward problem**: plain methods propagate value very slowly.
- **Catastrophic forgetting**: global function approximation can overwrite learned avoidance behavior.

### Notable Techniques/Frameworks
- **Q-learning**: off-policy update with a max (introduces maximization bias → double Q-learning).
- **Sarsa**: on-policy update using the actual next action (s,a,r,s',a').
- **Eligibility traces (Sarsa(λ), Q(λ))**: decaying visit counts spread the TD error to recently visited states.
- **Reward shaping**: potential-based F(s,a,s') = γβ(s') − β(s) preserves optimality.
- **Action value function approximation**: Q_θ(s,a) (linear or neural net) via gradient descent.
- **Experience replay**: sample random batches from a replay memory to improve data efficiency, decorrelate samples, and stabilize training.

### Key Takeaway
Model-free methods learn Q(s,a) directly from experience using incremental TD updates; the same update template scales from tabular Q-learning/Sarsa to deep RL once you add eligibility traces or reward shaping for sparse rewards and function approximation with experience replay for large state spaces.

---

## Chapter 18: Imitation Learning

### TL;DR
Imitation learning derives desired behavior directly from expert demonstrations rather than from a known or hand-specified reward function. The chapter progresses from the simplest supervised approach (behavioral cloning) through interactive methods that correct compounding errors (DAgger, SMILe), to inverse RL methods that recover a reward function (maximum margin, maximum entropy), and finally to adversarial policy learning (GAIL).

### Key Concepts
- **Imitation learning setting**: learn from expert state-action pairs without observing rewards.
- **Cascading errors**: small policy inaccuracies compound, driving the agent into poorly-covered states — the core failure mode of behavioral cloning.
- **Distribution mismatch / coverage**: demonstrations cover only part of the state space.
- **Inverse reinforcement learning (IRL)**: infer the reward the expert is optimizing (often linear R_φ = φᵀβ), then solve for a policy.
- **Feature expectations** μ_π: expected discounted accumulated features; matching μ_E is the IRL objective.
- **Principle of maximum entropy**: among distributions matching expert feature expectations, prefer the least-informative.
- **Sequential interactive demonstration**: query the expert on states the agent actually visits.

### Notable Techniques/Frameworks
- **Behavioral cloning (BC)**: supervised max-likelihood of expert actions; simple but prone to cascading errors.
- **Dataset aggregation (DAgger)**: roll out the policy, expert-label visited states, aggregate, retrain; works well but not guaranteed to converge.
- **Stochastic mixing iterative learning (SMILe)**: mix newly cloned component policies with the expert via a decaying mixing scalar; converges.
- **Maximum margin IRL**: iteratively solve a QP for reward weights maximizing the expert's margin, then match feature expectations via mixture weights.
- **Maximum entropy IRL**: max-likelihood over a max-entropy trajectory distribution P_φ(τ) ∝ exp(R_φ(τ)); gradient uses state-visitation frequencies.
- **Generative adversarial imitation learning (GAIL)**: a discriminator distinguishes learned vs. expert pairs; policy and discriminator play a saddle-point game, with the discriminator supplying a reward-like signal.

### Key Takeaway
When a reward function is hard to specify but demonstrations are available, imitation learning offers a spectrum trading simplicity for robustness: behavioral cloning is easy but breaks under distribution shift, interactive methods (DAgger, SMILe) fix cascading errors by querying the expert on encountered states, and inverse-RL and adversarial methods (max margin, max entropy, GAIL) recover a reward signal or discriminator that generalizes the expert's intent beyond the demonstrated states.

---

# Part IV — State Uncertainty

## Chapter 19: Beliefs

### TL;DR
In a POMDP the agent never sees the true state, only imperfect observations, so it must maintain a *belief*—a probability distribution over the underlying state—updated recursively via Bayesian estimation after each action and observation. This chapter presents belief representations (parametric distributions vs. nonparametric particles) and the algorithms that update them: the discrete state filter for finite spaces, the Kalman filter and its extended/unscented variants for continuous Gaussian problems, and particle filters (with rejection and injection) for general nonlinear/multimodal problems.

### Key Concepts
- **Belief b(s)**: probability distribution over states; lives in a continuous belief space/simplex even when S is discrete.
- **Recursive Bayesian estimation**: b′(s′) ∝ O(o|a,s′) Σₛ T(s′|s,a) b(s) — combines a predict term with an observation-likelihood weighting.
- **Parametric vs. nonparametric representations**: fixed distribution families (categorical, Gaussian) vs. particles.
- **Belief initialization**: prefer diffuse priors; overconfident initial beliefs yield poor estimates.
- **Model quality matters**: inaccurate O/T models cause brittleness; a zero belief vector arises when an observation is deemed impossible (reset to uniform).

### Notable Techniques/Frameworks
- **Discrete state filter**: exact categorical belief-vector update for finite S and O.
- **Kalman filter**: exact update for linear-Gaussian dynamics; predict step then correction via the Kalman gain.
- **Extended Kalman filter (EKF)**: linearizes nonlinear dynamics via Jacobians; fast but only approximate and unimodal.
- **Unscented Kalman filter (UKF)**: derivative-free; propagates sigma points through the nonlinearity (unscented transform); often more accurate than EKF.
- **Particle filter**: nonparametric; propagate, weight, resample; captures multimodal distributions but risks particle deprivation.
- **Particle filter with rejection**: keep only observation-consistent particles (discrete observations only).
- **Particle injection / adaptive injection**: inject broad-distribution particles when weights drop, guarding against deprivation (recommended α_fast=0.1, α_slow=0.001, ν=2).

### Key Takeaway
The right belief-update algorithm depends on the problem's structure: use exact discrete filtering for finite spaces, the Kalman filter for linear-Gaussian systems, EKF/UKF for nonlinear-Gaussian systems, and particle filters (augmented with rejection or injection) for large, nonlinear, or multimodal problems where deprivation and overconfidence are the main practical hazards.

---

## Chapter 20: Exact Belief State Planning

### TL;DR
In a POMDP the true state is hidden, so the agent must act on a belief. This chapter shows how to solve such problems exactly by treating the POMDP as a belief-state MDP and representing policies either as conditional plans (trees) or as sets of alpha vectors that make the value function piecewise-linear and convex. Because the number of conditional plans grows doubly-exponentially in the horizon, the key ideas are pruning dominated plans and POMDP value iteration; the chapter closes with the linear Gaussian / quadratic reward (LQG) case, which admits an exact closed-form linear policy.

### Key Concepts
- **Belief-state MDP:** any POMDP is equivalent to an MDP whose states are beliefs, with reward R(b,a) = Σ_s R(s,a)b(s) and a belief transition built from the transition, observation, and belief-update functions.
- **Conditional plan:** a policy as a tree (nodes = actions, edges = observations); the number of h-step plans is intractable to enumerate.
- **Alpha vectors:** for a plan π, α_π has one entry per state giving U^π(s), so U^π(b) = α_π^⊤ b; U*(b) = max_π α_π^⊤ b makes the optimal value function piecewise-linear and convex.
- **Alpha-vector policy:** a set Γ; execute by taking the action of the dominating alpha vector at the current belief.
- **One-step lookahead:** choose actions via Q(b,a) without storing per-vector actions.
- **Pruning / domination:** an alpha vector is dominated if no belief exists where it wins; found via an LP.

### Notable Techniques/Frameworks
- **Belief-state MDP reduction** and dynamic programming over beliefs.
- **Conditional-plan evaluation** (recursive alpha-vector computation).
- **Domination LP + prune** (JuMP/GLPK) to keep only dominating alpha vectors.
- **POMDP value iteration**: start with one-step plans, prune, expand to (k+1)-step plans, prune again, reusing subplan alpha vectors.
- **LookaheadAlphaVectorPolicy**: executable one-step-lookahead policy over Γ.
- **Linear Quadratic Gaussian (LQG)**: linear policy applied to the Kalman-filtered mean — an instance of certainty equivalence.

### Key Takeaway
Exact POMDP solutions are generally feasible only for finite-horizon discrete problems, where the optimal value function is piecewise-linear and convex and can be represented compactly by pruned sets of alpha vectors computed via value iteration; the notable exception is linear Gaussian dynamics with quadratic reward, which yields an exact closed-form linear policy.

---

## Chapter 21: Offline Belief State Planning

### TL;DR
Exact POMDP solutions are intractable (finite-horizon is PSPACE-complete, infinite-horizon uncomputable), so this chapter surveys offline approximation methods that precompute a policy, representing the value function as alpha vectors or interpolated belief-utility pairs. It presents cheap upper bounds (QMDP, fast informed bound), cheap lower bounds (best-action worst-state, blind), and iterative refinement methods (point-based value iteration and its randomized variant, the sawtooth upper bound, sawtooth heuristic search, and triangulated value functions). A recurring theme is bracketing the optimal value function between a lower bound (alpha vectors) and an upper bound (sawtooth/triangulation) and focusing computation on the reachable belief space.

### Key Concepts
- POMDPs recast as belief-state MDPs; the value function is approximated over continuous beliefs.
- Two dual representations: alpha-vector sets (convex, lower bounds) and belief-utility pairs (interpolated, upper bounds).
- Upper vs. lower bounds: QMDP and FIB over-estimate; best-action worst-state, blind, and point-based value iteration under-estimate. Bracketing bounds the optimality gap.
- QMDP assumes full observability after the first step, so it poorly values information-gathering actions.
- The backup operation stays a valid lower bound if Γ is a lower bound.
- Belief-point selection matters: B should cover the reachable belief space and be spread out.
- The sawtooth upper bound is piecewise linear but NOT convex.

### Notable Techniques/Frameworks
- **QMDP**: one alpha vector per action; upper bound at convergence.
- **Fast Informed Bound (FIB)**: one α per action accounting for the observation model; tighter upper bound than QMDP.
- **Best-action worst-state (BAWS)** and **blind** lower bounds (single/per-action alpha vectors).
- **Point-based value iteration (PBVI)**: back up alpha vectors at a fixed belief set; monotonically raising a lower bound.
- **Randomized PBVI / Perseus**: back up randomly chosen beliefs, keeping improvements.
- **Sawtooth upper bound** and **SawtoothIteration**: interpolate belief-utility pairs via minimum ratios.
- **Point selection**: randstep, random belief expansion, exploratory (farthest L₁) expansion (SARSOP-related).
- **Sawtooth heuristic search (HSVI-style)**: maintain both bounds, explore reachable beliefs by gap.
- **Triangulated value functions**: Freudenthal triangulation; interpolation guarantees an upper bound.

### Key Takeaway
Offline POMDP planning trades exactness for tractability by approximating the belief-space value function and bracketing the optimum between an alpha-vector lower bound and an interpolation-based upper bound; the effectiveness of methods like point-based value iteration and sawtooth heuristic search hinges on focusing computation on the reachable belief space through good belief-point selection.

---

## Chapter 22: Online Belief State Planning

### TL;DR
Online POMDP methods compute actions by planning forward from the current belief state rather than solving for a global policy offline, exploiting the fact that the reachable belief space is far smaller than the full belief simplex. The chapter adapts a family of tree-based search strategies from the fully observable setting to POMDPs by branching on actions and observations, using belief updates (or particle representations) at each node and an approximate value function at the leaves.

### Key Concepts
- Online planning replans from the current belief every step; more per-step computation but scales better to high dimensions.
- Generative models can replace explicit transition/observation/reward models.
- Forward search value recursion: Q_d(b,a) = R(b,a) + γ Σ_o P(o|b,a) U_{d-1}(Update(b,a,o)); leaf values from QMDP, alpha vectors, or rollouts.
- Forward search complexity is O(|A|^d |O|^d), so branching must be curbed over actions and/or observations.
- Recurring theme: reduce branching over actions (branch and bound, MCTS, gap heuristic) and observations (sparse sampling, determinized sparse tree search, gap heuristic).

### Notable Techniques/Frameworks
- **Lookahead with rollouts** and **forward search** (belief-space versions).
- **Branch and bound**: prune actions using FIB (upper) and PBVI (lower) bounds.
- **Sparse sampling**: average over m sampled observation/reward pairs; O(|A|^d m^d), independent of |O|.
- **Monte Carlo tree search (POMCP)**: keys visit counts and values on histories; UCB exploration; anytime, reusable tree.
- **Determinized sparse tree search (DESPOT)**: sparse tree over m fixed scenarios via a determinizing matrix; particle beliefs; O(|A|^d m).
- **Gap heuristic search**: maintain upper/lower bounds, expand beliefs with the largest gap, stop when the gap < δ.

### Key Takeaway
Online belief-state planning trades offline policy computation for repeated local search from the current belief, and the practical art is choosing how to contain the exponential action/observation branching—via bounds, sampling, history-based Monte Carlo estimates, scenario determinization, or gap-guided exploration—while relying on an approximate value function at the search leaves.

---

## Chapter 23: Controller Abstractions

### TL;DR
This chapter presents finite state controllers as a policy representation for POMDPs that maintains its own internal state (a finite set of nodes) rather than tracking or enumerating belief points. A controller selects actions from an action distribution ψ(a|x) tied to the active node and advances via η(x'|x,a,o), giving compact, cyclic representations that execute indefinitely without belief updates. Three construction algorithms are covered: policy iteration, nonlinear programming, and gradient ascent.

### Key Concepts
- A controller is a directed graph of nodes X; nodes are abstract representations of reachable beliefs, avoiding explicit belief maintenance.
- Two governing distributions: action selection ψ(a|x) and successor selection η(x'|x,a,o); both may be stochastic.
- Controllers generalize conditional plans: compact directed graphs allowing cycles and stochastic transitions capture infinite-horizon policies a finite-depth tree cannot.
- Advantages: node count need not grow exponentially with horizon; far fewer parameters; no belief maintenance (no divide-by-zero on impossible observations).
- Policy evaluation builds a product MDP over X × S; each node's utility U(x,·) is an alpha vector; the initial node is x* = argmaxₓ bᵀαₓ.
- The fixed-size optimization objective is not necessarily convex, so gradient methods may reach local optima.

### Notable Techniques/Frameworks
- **Finite state controller (ControllerPolicy)**: nodes plus ψ and η; execution samples an action then updates the node.
- **Policy iteration (Hansen 1998)**: adds new deterministic nodes each iteration, then prunes; optimal in the limit but not compact/stochastic.
- **Pruning**: removes nodes dominated by (U(x,s) ≤ U(x',s) for all s) existing nodes, rerouting transitions and enabling loops.
- **Nonlinear programming (Amato et al. 2010)**: optimizes ψ and η for a fixed node count as a QCLP (Ipopt).
- **Controller gradient ascent (Meuleau et al. 1999)**: climbs the value gradient via uθ = Z⁻¹rθ; projects onto the simplex; the Z⁻¹ inversion dominates cost.

### Key Takeaway
Finite state controllers represent POMDP policies as compact, internally-stateful graphs that sidestep belief maintenance and exponential plan growth, and they can be optimized either by node-adding policy iteration (optimal in the limit) or, for a fixed memory budget, by nonlinear programming or gradient ascent to directly maximize the initial-belief value.

---

# Part V — Multiagent Systems

## Chapter 24: Multiagent Reasoning

### TL;DR
This chapter extends single-agent decision making to multiple interacting agents using game theory, centered on the simple game model (agents, joint action space, joint reward function, discount factor) with no states or transitions. It develops response models (best response, softmax response) and the core solution concepts—dominant strategy equilibrium, Nash equilibrium, and correlated equilibrium—then presents iterative/learning algorithms (iterated best response, hierarchical softmax, fictitious play, gradient ascent). A recurring theme is that "optimality" is ambiguous with multiple agents, and many methods cycle rather than converge.

### Key Concepts
- **Simple game**: tuple (γ, agents I, joint action space A, joint reward R); no states or transitions. Shown as payoff tables (prisoner's dilemma, rock-paper-scissors).
- **Policies**: joint policy decomposes into individual policies; deterministic = pure strategy, stochastic = mixed strategy.
- **Zero-sum game**: rewards sum to zero across agents.
- **Notation −i**: all agents except i.
- Optimality is not straightforward—multiple competing solution concepts exist.

### Notable Techniques/Frameworks
- **Best response**: no incentive to deviate given fixed others; deterministic = argmax utility.
- **Softmax (quantal/logit) response**: πⁱ(aⁱ) ∝ exp(λUⁱ); models bounded rationality (λ learnable).
- **Dominant strategy equilibrium**: every agent best-responds against all others' policies (many games lack one).
- **Nash equilibrium**: every agent best-responds; always exists (may need mixed strategies); computing it is PPAD-complete.
- **Correlated equilibrium**: a single correlated joint policy; generalizes Nash; computable via LP with objectives (utilitarian, egalitarian, etc.).
- **Iterated best response**: fast but only converges for certain classes (potential games); often cycles.
- **Hierarchical softmax (quantal level-k)**: models depth of rationality; level-0 uniform, level-k softmax-responds to level k−1.
- **Fictitious play**: MLE counts of others' actions, best-respond; not guaranteed to converge.
- **Gradient ascent (GIGA)**: ascend ∂Uⁱ/∂πⁱ, project onto the simplex; learning rate 1/√t.

### Key Takeaway
Multiagent reasoning replaces a single optimum with a family of equilibrium concepts (dominant strategy, Nash, correlated) and learning dynamics; correlated equilibria strictly generalize Nash equilibria by permitting coordinated joint distributions, while iterative methods like iterated best response, fictitious play, and gradient ascent can approximate equilibria but frequently cycle rather than converge.

---

## Chapter 25: Sequential Problems (Multiagent)

### TL;DR
A Markov game (MG), also called a stochastic game, extends the single-agent MDP to multiple self-interested agents by adding a shared state whose transitions depend on the joint action, with each agent maximizing its own state-dependent reward. The chapter generalizes the simple-game solution concepts to this sequential setting: response models, the Nash equilibrium (posed as a nonlinear program), and three learning-based methods—fictitious play, gradient ascent, and Nash Q-learning. Policies are assumed stationary and Markov, so the equilibria studied are stationary Markov perfect equilibria.

### Key Concepts
- Markov game (MG): tuple (γ, agents I, S, joint A, T, joint R); generalizes both MDPs (one agent) and simple games (one state).
- Joint policy specifies per-agent stochastic action distributions conditioned only on the current state.
- Policy evaluation: marginalizing the joint policy gives per-agent reward/transition, so utility solves exactly via matrix inversion.
- Response model: fixing others' policies reduces agent i's problem to an MDP — what all methods exploit.
- Nash equilibrium: all finite discounted MGs have a stationary Markov perfect equilibrium; stochastic responses may be needed at equilibrium.
- Estimating utilities is harder than in simple games because each opponent-model change induces a different MDP.

### Notable Techniques/Frameworks
- **Best response**: fold fixed opponent policies into an MDP and solve exactly.
- **Softmax response**: extract Q via lookahead, set πⁱ ∝ exp(λQ).
- **Nash equilibrium via nonlinear program**: minimize Σ(Uⁱ − Qⁱ) subject to best-response and distribution constraints (Ipopt).
- **Fictitious play**: MLE opponent models from state-dependent counts, best-respond; requires a known transition function.
- **Gradient ascent**: ascend along Q^{π,i}, project onto the simplex; model-free, Q via Q-learning with α_t = 1/√t and ε-greedy.
- **Nash Q-learning**: maintain a joint action value; build a simple game from successor values, solve its Nash equilibrium, update Q.

### Key Takeaway
Markov games unify MDPs and simple games so that competing agents can be handled sequentially; solving them means either computing a (stationary Markov perfect) Nash equilibrium directly via nonlinear optimization or learning policies through simulation-based methods (fictitious play, gradient ascent, Nash Q-learning), which trade off requiring a known model against greater computational cost per update.

---

## Chapter 26: State Uncertainty (Multiagent)

### TL;DR
This chapter introduces the partially observable Markov game (POMG, a.k.a. partially observable stochastic game), which extends Markov games to partial observability and POMDPs to multiple agents, thereby generalizing every other problem class in the book. Because agents cannot maintain belief states (joint actions and observations are unobserved, forcing infinite-regress reasoning about other agents), policies are represented as belief-free conditional plans (trees) or finite-state controllers (graphs). Solution methods evaluate these joint policies and compute Nash equilibria either by brute-force conversion to a simple game or, more efficiently, via dynamic programming that alternates plan expansion with pruning of dominated plans.

### Key Concepts
- POMG definition: agents each pick actions from local observations of a shared, partially observed state; joint action drives the transition and per-agent reward, and a joint observation is split into individual observations.
- Generality: a POMG reduces to a POMDP (one agent) and to an MG (observations reveal the state); it subsumes all earlier models.
- No belief states: agents cannot update beliefs (joint actions/observations aren't observed); inferring others' actions requires infinite-regress reasoning. The Interactive POMDP (I-POMDP) attempts to capture this but is very expensive.
- Belief-free policy representations: tree-based conditional plans and graph-based stochastic controllers.
- Nash equilibrium: extremely hard to compute for POMGs.
- Running example: multicaregiver crying baby problem — matching actions halve the cost, creating tension between cooperating and greedily choosing a cheaper action.

### Notable Techniques/Frameworks
- **Conditional plan evaluation**: recursive joint utility over states, transitions, and joint observations.
- **Stochastic controller evaluation**: solve a linear system or iterate policy evaluation over ψⁱ and ηⁱ.
- **Nash-via-simple-game**: enumerate d-step joint conditional plans, build a one-shot game with those plans as actions, solve its Nash equilibrium; combinatorially explosive.
- **Dynamic programming**: POMDP-style value iteration analogue — construct, prune, expand, prune to horizon d.
- **Domination pruning via LP**: a single LP checks whether any belief over other agents' policies and states makes a policy strictly better (feasibility ⇒ not dominated); related to alpha-vector pruning.

### Key Takeaway
POMGs are the most general decision model in the book, but the impossibility of maintaining belief states forces reliance on conditional-plan or controller policies whose Nash equilibria are found by reducing to a simple game — with dynamic programming plus LP-based pruning of dominated plans providing a more tractable, though still worst-case-expensive, path.
