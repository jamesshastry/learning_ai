---
type: Lecture Notes
title: "Exploration"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "14"
video: https://youtube.com/watch?v=4tlSKdi8teU
slide_url: https://cs224r.stanford.edu/spring_2025/slides/14_cs224r_exploration_2025.pdf
tags: [reinforcement-learning, exploration, bandits, regret, ucb, posterior-sampling, meta-rl, dream, information-bottleneck, cs-education]
timestamp: 2025-05-16T00:00:00Z
---

# Exploration

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=4tlSKdi8teU)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/14_cs224r_exploration_2025.pdf)

## TL;DR
Exploration is hard because sparse, temporally extended rewards (Montezuma's Revenge) give no signal until a long chain of individually unrewarding actions succeeds, and because deciding between "try something new" and "do what already works" has no easy optimal answer. The lecture formalizes this in multi-armed bandits (regret, UCB, posterior sampling), argues that from-scratch exploration in huge MDPs (LLMs, robots) is intractable and is instead bootstrapped from demonstrations, pretrained models, and shaped rewards, and then returns to meta-RL to present DREAM, which decouples learning to explore from learning to execute and avoids the end-to-end coupling problem.

## Key Takeaways
- **Exploration has two faces that are one problem.** Discovering high-reward behaviors that need long chains of unrewarded steps, and deciding whether to try new behavior or exploit the best known one, are the same trade-off: exploitation acts on what you know, exploration seeks what you have not tried.
- **Bandits make optimality measurable via regret.** Regret after $T$ episodes is the gap between the best action's expected reward times $T$ and the reward actually collected. Linear regret means the algorithm is not learning; sublinear, flattening regret means exploration pays off. It is an analysis tool, not a training objective, since it needs the true bandit.
- **Two classic bandit strategies.** UCB is optimistic under uncertainty (add a variance bonus to the mean estimate, "unknown means good"); posterior sampling samples a plausible model from a belief and acts optimally for it. Both are used in industry for recommenders and ad placement. Greedy degrades; epsilon-greedy wins early but loses later.
- **Exploration from scratch in large MDPs is intractable.** Novelty bonuses and model-based posterior sampling exist, but a randomly initialized LLM trained on upvotes or a robot flailing its arm will not get anywhere. In practice exploration comes from demonstrations or pretrained base models, plus shaped or preference-derived dense rewards.
- **End-to-end meta-exploration has a coupling problem.** Exploration needs a good execution policy to be rewarded, and execution needs good exploration to be learnable, giving poor local optima and sample inefficiency.
- **DREAM decouples them with a task-identifier bottleneck.** Train an execution policy conditioned on a compressed task representation $z$ (variational information bottleneck), then train an exploration policy with a per-step information-gain reward for recovering $z$. It is consistent with end-to-end optimization and provably more sample-efficient on a bandit-like example ($O(|A|\log|A|)$ vs. $\Omega(|A|^2\log|A|)$ for RL$^2$).
- **Meta-exploration has real applications.** The same algorithm learns to play student programs to expose bugs, giving 44% faster and 6% more accurate grading in Stanford CS106A.

## Detailed Notes

### Why Exploration Is Hard [00:00–04:12]
- Breakout (reward = score) is solved well by RL; Montezuma's Revenge is nearly impossible for the same algorithms. In Montezuma, getting a key and opening a door give reward, dying to the skull gives nothing (the agent cannot tell if it is bad), and finishing the game correlates only weakly with those rare events.
- Humans do well because they understand what the sprites mean. The "Mao" card game analogy (slides): you are told only one rule, are penalized for breaking unknown rules, and must find rules by trial and error. Difficulty grows with task length and how little you know of the rules; imagine your life goal being to win 50 games of Mao without being told that in advance.
- This is the sparse-reward regime: discrete, rare rewarding events that only weakly track the final objective.

### Two Views of Exploration and Examples [04:12–08:09]
- View 1: discover high-reward strategies that require temporally extended sequences of actions that are individually not rewarding.
- View 2: decide between attempting new behavior and continuing with the best known behavior. Exploitation is acting greedily on, e.g., the Q-function; exploration is doing things not done before in hope of higher reward. Maximizing summed reward requires balancing both.
- Examples: restaurant choice (favorite vs. new), ad placement (most successful ad vs. a random one), oil drilling (best known site vs. a new site).
- The problems form a tractability spectrum: multi-armed bandits (1-step, stateless) $\to$ contextual bandits (1-step RL) $\to$ small tabular MDPs $\to$ large MDPs with known low-rank features $\to$ large MDPs without known structure. The left end is theoretically tractable; the right end, where most of this course lives, is not.

### Bandits and Regret [08:09–20:00]
- A bandit is RL with a one-step horizon, no state, and a stochastic reward (the same restaurant is not equally good every visit). The whole RL process, exploration followed by exploitation, is evaluated, not a single episode.
- Regret after $T$ episodes:
$$\text{Reg}(T) = T\,\mathbb{E}[r(a^\star)] - \sum_{t=1}^{T} r(a_t)$$
  The first term is an oracle upper bound (the best you could hope for in expectation with knowledge of the bandit); the second is the reward of the actions actually taken. The gap is an optimality gap.
- Shapes of regret vs. number of episodes: optimal is about zero (unachievable in practice since the first action is a random guess); always picking a suboptimal arm, or random actions, gives linearly growing regret, meaning no improvement from exploration; a smart algorithm gives sublinear regret that starts roughly linear (exploration phase) then flattens (exploitation phase).
- Clarifications from Q&A: the plotted curves are single runs and would be noisy; with an expectation over runs the curve is monotone; regret is for analysis because it cannot be computed without knowing the true arm rewards.
- Many simple strategies have regret guarantees, some optimal up to a constant factor, but empirical performance can still vary.

### UCB and Posterior Sampling [20:00–25:10]
- **Optimism in the face of uncertainty (UCB).** Track mean reward $\bar r_a$ per arm. Exploit with $\arg\max_a \bar r_a$; explore with
$$a = \arg\max_a\; \bar r_a + C\,\sigma_a$$
  where $\sigma_a$ is an uncertainty (variance) estimate. Unseen arms have effectively infinite uncertainty, so each is tried at least once; as an arm is sampled its bonus shrinks and its mean converges, so bad arms stop being chosen. Guarantees can be derived.
- **Probability matching / posterior sampling (Thompson sampling).** Assume each arm has reward distribution $r(a_i)\sim p_{\psi_i}(r)$, which defines a POMDP with state $s=[\psi_1,\dots,\psi_n]$. Loop: (1) form a belief $\hat p(\psi_1,\dots,\psi_n)$ from data, (2) sample an MDP $\psi\sim\hat p$, (3) act optimally assuming the sample is correct, then update. It iteratively improves the model of the bandit while acting on one plausible model. General guarantees are hard, but it often works well (the previous lecture's PEARL uses it for meta-RL).
- Both are widely used in industry for recommenders and ad placement.

### Interactive Demo: Drug Trials [25:10–32:10]
- The class acts as head of drug development: about 5,000 patients, 10 drugs, patient lives or dies; maximize cumulative lives saved while learning drug efficacy. The class tried several drugs, then settled on drug 9 (true best), with drug 7 also good.
- Algorithm comparison on the demo: greedy (best so far) gets steadily worse relative to others; posterior sampling is by far the best; epsilon-greedy beats UCB with few patients because it is greedier, but UCB wins in the long run because it keeps exploring uncertain arms. A constant epsilon keeps prescribing random drugs long after the answer is known, so epsilon is usually annealed; its tuning strongly affects performance.
- Why posterior sampling beats the others is hard to derive in general; here it is plausibly analyzable but the instructor did not go into the math.

### Exploration in Robotics and LLMs [32:10–36:10]
- The instructor is "somewhat pessimistic". Much research ports these ideas to large MDPs (novelty reward bonuses for new states or actions, posterior sampling via models of dynamics), but exploration from scratch in a very large MDP is generally intractable.
- Examples: training a randomly initialized transformer from upvotes will not work, since the token space is vastly too large relative to user patience; a robot learning to pour water from scratch just waves its arm randomly.
- What works instead: rely on demonstrations or base models pretrained on them (RL succeeds on LLMs when a strong base model already writes coherent text and roughly knows how to approach problems; in robotics, demonstrations are an excellent RL initialization), and use shaped rewards where feasible (hand-coded dense rewards in simulation, single-step rewards from preferences for LLMs). These can be combined, but initialization biases the agent toward high-reward regions of an enormous state/action space.

### Meta-RL Revisited: Why Exploration at Test Time [36:10–38:56]
- Even with a good pretrained policy, you may need to explore at deployment: finding ingredients in an unfamiliar kitchen (open drawers before cooking) or testing candidate strategies in LLM reasoning before writing the solution.
- Memory-based (black-box) meta-RL policies can in principle explore and exploit, but end-to-end optimization has the **coupling problem**: without good exploration the agent never finds ingredients, so reward is low; without a good execution policy, any exploration yields low reward. This leads to poor local optima and sample inefficiency. Alternatives from last lecture (posterior sampling as in PEARL, intrinsic rewards as in MAME, task dynamics and reward prediction as in MetaCURE) are easier to optimize but can be suboptimal.
- Model-based exploration (fit dynamics and reward models for each task, explore to make them accurate) learns efficient exploration but breaks with distractors: an agent will stare at every picture on the wall to model the environment.

### DREAM: Decoupled Reward-free ExplorAtion and Execution [38:56–1:04:44]
- **Idea 3.0: task IDs.** Label each training task with an identifier $\mu$ (one-hot index, language description, or continuous vector). Train an exploration policy $\pi^{exp}(a\mid s)$ and a task-identification model $q(\mu\mid\tau^{exp})$ so the collected experience allows accurate prediction; the exploration policy's reward is the (negative) error of that model. Separately train an ID-conditioned execution policy $\pi^{exec}(a\mid s,\mu)$ with ordinary multi-task RL on reward, which does not depend on exploration quality. At test time: explore, infer $\hat\mu$, execute with $\pi^{exec}(a\mid s,\hat\mu)$. Upside: no need to model dynamics or rewards. Downside: a one-hot $\mu$ does not generalize; tasks 1 and 4 (similar goals) look unrelated, and it carries irrelevant detail.
- **Compress it.** Learn a bottlenecked representation $z_i$ that retains only task-relevant information (ingredient locations), dropping wall color or decorations. Exploration then recovers $z$ rather than $\mu$, so the agent does not waste effort exploring irrelevant factors, and $z$ generalizes better to new tasks.
- **How to bottleneck.** V0: add Gaussian noise $\bar z = z+\epsilon$, $\epsilon\sim\mathcal N(0,I)$. At test time only it discards useful information; during training the network simply scales up $\|z\|$ so the noise is negligible. V1 (**variational information bottleneck**, Alemi et al. 2017): add the noise but also penalize the magnitude, $L_{tr}+\|z\|^2$, which is equivalent to $D_{KL}(F(z\mid\mu_i)\,\|\,\mathcal N(0,1))$ for a Gaussian with mean $z_i$. The stochastic encoder is what truly limits information (a deterministic continuous scalar can carry unbounded information). The noise is resampled each pass and enters the loss only through the KL term. If the task representation is already compact (e.g., goal coordinates or a language string), the step can be skipped.
- **Execution objective.** Train encoder $F(z\mid\mu_i)$ and policy $\pi^{exec}(a\mid s,z)$ to maximize reward while minimizing the KL to the unit Gaussian:
$$\max_{\pi^{exec},F}\;\mathbb E\Big[\sum_t r_t\Big] - \beta\,D_{KL}\big(F(z\mid\mu_i)\,\|\,\mathcal N(0,I)\big)$$
- **Exploration reward.** Train a model $q(z_i\mid\tau^{exp}_{1:t})$ to predict $z_i$ from the experience so far. A terminal reward of negative prediction error is sparse, so use per-step **information gain**:
$$r_t = \|\hat z_{t-1}-z_i\| - \|\hat z_t-z_i\|$$
  i.e. prediction error from $\tau_{1:t-1}$ minus error from $\tau_{1:t}$. Both parts can be trained simultaneously; the name is DREAM (Liu, Raghunathan, Liang, Finn, ICML 2021), and it is implemented in homework 4. At test time $z_i$ is not given: the exploration policy gathers data, $q$ predicts $\hat z$, and the execution policy uses it.
- **Theory (informal).** (1) Under mild assumptions the DREAM objective is consistent with end-to-end optimization, so it can in principle recover the optimal exploration strategy. (2) In a bandit-like problem with $|A|$ arms where in MDP $i$ arm $i$ pays and arm 0 reveals which arm pays, RL$^2$ needs $\Omega(|A|^2\log|A|)$ samples for meta-optimization, DREAM needs $O(|A|\log|A|)$ (assuming Q-learning with uniform outer-loop exploration). The sample-complexity plot shows DREAM far below as $|A|$ grows.

### DREAM Empirics and the Strategy Comparison [1:04:44–1:09:47]
- Task: sparse-reward 3D visual navigation from 80x60 RGB pixels; a sign on the wall states the color of the target (key, block, or ball); the agent starts behind a barrier, must walk around to read the sign, then go to the right object (explore, then exploit).
- End-to-end methods (RL$^2$, IMPORT, VariBAD) perform poorly due to coupling. PEARL-UB, an upper bound on PEARL (optimal policy plus Thompson-sampling exploration), still does not learn the optimal exploration strategy. DREAM achieves near-optimal reward, visibly reading the sign in the exploration episode then reaching the correct key.
- Limitation raised in Q&A: DREAM does a clean explore-then-exploit split; tasks needing interleaved exploration and execution need extensions (the lab has related work that trains a single policy with a reward for identifying the task plus the task reward).
- Summary: end-to-end is optimal in principle but hard to optimize when exploration is hard; alternative strategies are easy and principled but can be suboptimal by arbitrarily large amounts; decoupled is optimal in principle and easy to optimize in practice, but needs a task identifier (you must be able to enumerate tasks and know which one you are in during training).

### Application: Meta-Exploration for Student Programs [1:09:47–1:12:34]
- Giving feedback on interactive student programs (code.org Bounce, a Pong-like game; CS106A Breakout) is slow because graders must play each game to find bugs. Treat each student program as a task; meta-RL (DREAM) learns to explore the program to reveal distinguishing behaviors (what happens when the ball hits the goal, the floor, the wall). A buggy Breakout example lets the paddle skewer the ball; another spawns many balls when the ball hits the wall (Liu, Stephan et al., NeurIPS 2022).
- In a Spring 2023 CS106A experiment, the autograder pre-populated the rubric and showed videos for TAs to verify, giving 44% faster and 6% more accurate grading (SIGCSE 2024); TAs liked it and it was reused in a later quarter.

## Notable Quotes
- "Whenever you get like a linear regret increasing linearly that means that your algorithm is not actually improving. It's not actually using the exploration to get better rewards." [14:55]
- "But at the end of the day, when you're in a very large MDP, exploration from scratch is generally intractable." [32:53]
- "Generally these models are providing an initialization that's really excellent for exploration and seeking out potential things." [34:36]
- "We're able to decouple the objective for execution so it doesn't rely on exploration and have an exploration objective just based on identifying the task that isn't dependent on how well you do the task." [42:05]

## Concepts Introduced
- [[Exploration vs Exploitation]] — the trade-off between acting on known good behavior and trying new behavior
- [[Exploration in Deep RL]] — why novelty bonuses and model-based exploration struggle in large MDPs, and what is used instead
- [[Meta-Reinforcement Learning]] — policies with memory that adapt to new tasks, including exploring at test time
- [[Multi-Armed Bandit]] — one-step, stateless RL with stochastic rewards, the tractable testbed for exploration
- [[Cumulative Regret]] — gap between the optimal expected return and the return actually obtained over $T$ episodes
- [[Upper Confidence Bound]] — optimism under uncertainty: mean estimate plus an uncertainty bonus
- [[Posterior Sampling]] — sample a plausible model from the belief, act optimally for it, update (Thompson sampling)
- [[Epsilon-Greedy Exploration]] — greedy action with probability $1-\epsilon$, random otherwise; epsilon is usually annealed
- [[Exploration-Execution Coupling Problem]] — end-to-end meta-RL cannot learn exploration and execution independently
- [[Task Identifier Conditioning]] — conditioning an execution policy on a task ID so it does not rely on exploration
- [[Latent Task Representation]] — compressed vector $z$ keeping only task-relevant information
- [[Variational Information Bottleneck]] — noise plus a magnitude/KL penalty that forces the representation to discard information
- [[Information Gain Reward]] — per-step reduction in task-prediction error as a dense exploration reward
- [[DREAM]] — Decoupled Reward-free ExplorAtion and Execution in Meta-RL
- [[Meta-Exploration for Student Program Feedback]] — using DREAM-style exploration to find bugs in student programs

## Connections to Other Lectures
- **Lecture 13 (Meta-RL):** direct continuation; this lecture resolves the coupling problem and the alternatives (PEARL, MAME, MetaCURE) set up there.
- **Lecture 08 (Reward Learning) and 02 (Imitation Learning):** demonstrations and shaped or learned rewards are the practical substitute for from-scratch exploration.
- **Lectures 09-10 (RL for LLMs):** RL works on LLMs because the base model supplies the exploration prior; test-time exploration of reasoning strategies connects to RLVR.
- **Lecture 11 (Model-Based RL) and 12 (Multi-Task RL):** the model-fitting exploration baseline and the task-conditioned execution policy are multi-task and model-based ideas.
- **Lecture 15 (Hierarchical RL):** the next lecture addresses long-horizon tasks, another route around hard exploration.
- **Other courses:** cme295 lecture 04 (RL with LLMs) and cs336 lectures 15-16 (RLVR) on pretrained-model exploration priors; cs4756 overlaps on exploration and meta-learning.

## Open Questions
- How can DREAM-style decoupling work when no task identifier is available, or tasks cannot be enumerated at training time?
- How should exploration and execution be interleaved when information must be gathered repeatedly during a task?
- Can bandit-style optimism or posterior sampling be made practical on top of pretrained LLMs and robot policies rather than only on small problems?
- Why does posterior sampling empirically beat UCB and epsilon-greedy, and when does that fail?
- How should the bottleneck strength be set so that relevant task information is not discarded?
