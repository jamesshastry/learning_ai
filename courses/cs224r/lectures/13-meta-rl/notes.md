---
type: Lecture Notes
title: "Meta-RL"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "13"
video: https://youtube.com/watch?v=wSiyEpvoGkA
slide_url: https://cs224r.stanford.edu/spring_2025/slides/13_cs224r_metarl_2025.pdf
tags: [reinforcement-learning, meta-learning, meta-rl, in-context-learning, black-box-meta-rl, exploration, posterior-sampling, pomdp, test-time-compute]
timestamp: 2025-05-14T00:00:00Z
---

# Meta-RL

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=wSiyEpvoGkA)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/13_cs224r_metarl_2025.pdf)

## TL;DR
Meta-RL asks whether an agent can use experience on a distribution of training tasks (MDPs) to learn a new task from only a handful of episodes or timesteps, the way a person who has used other espresso machines picks up a new one in minutes. The lecture frames this as few-shot learning where the "training set" is the agent's own experience in the new MDP, so unlike supervised few-shot learning the agent must also *explore* to collect that data. The method covered is black-box meta-RL: a sequence model (RNN, attention, or deep set) that takes states, rewards (and optionally actions) across several episodes as input, is trained with an ordinary RL algorithm across many MDPs, and thereby learns exploration and exploitation end to end. The lecture also shows maze navigation and test-time-compute applications. It gives two other views of the setting: experience as a task identifier, and a POMDP in which only the task is hidden. It ends on the main weakness of end-to-end training, a coupling problem between exploration and exploitation, and previews fixes such as posterior sampling (PEARL), intrinsic rewards and model-based exploration.

## Key Takeaways
- **Meta-RL = few-shot adaptation optimized during training.** Multi-task RL transfers zero-shot through a task descriptor (prompt, index or goal). Meta-RL explicitly trains for k-shot adaptation, so the "task descriptor" becomes a dataset of experience $\mathcal{D}^{tr}$ from the new MDP. Unlike fine-tuning, it optimizes for transferability and needs a *distribution* of training tasks.
- **Exploration is the unique ingredient.** In supervised few-shot learning the support set is given. In meta-RL the agent builds its own $\mathcal{D}^{tr}$ through exploration, so it must trade off exploring versus exploiting, and the right trade-off depends on the episode budget $N$.
- **Black-box meta-RL is simple in concept.** Train a policy $\pi(a \mid s, \mathcal{D}^{tr})$ implemented as a memory model. Sample a task, roll out $N$ episodes while carrying memory across them, store in a replay buffer, and maximize the discounted return summed over tasks. At test time, roll out on a new MDP for up to $N$ episodes.
- **It differs from "RL with a recurrent policy" in three ways.** Reward is an input (so reward is needed at test time), the model is trained across many MDPs with different states, dynamics and rewards, and memory spans episodes.
- **Sample efficiency is inherited from the outer RL algorithm.** On-policy bases (RL2 with TRPO/A3C-style updates, SNAIL) need far more meta-training data than an off-policy SAC base with a replay buffer (PEARL). Adaptation speed at test time is similar.
- **Two equivalent views.** Experience works as the task identifier in a multi-task policy, or the problem is a POMDP whose only hidden variable is the task. The agent explores to infer the latent task $z$, then acts on its belief about $z$. No aggregate MDP exists, because $z_i$ is not in the state.
- **End-to-end exploration is optimal in principle but hard in practice.** Exploring and exploiting must succeed together to produce reward (the chicken-and-egg problem in the hallway and kitchen examples). Alternatives (posterior sampling, intrinsic rewards, reward/dynamics prediction) are easier to optimize but can be arbitrarily suboptimal.

## Detailed Notes

### Recap and Motivation [00:00–05:50]
- Recap of Lecture 12. Multi-task RL builds an aggregated MDP with state $s = (\bar{s}, z_i)$, where $z_i$ is a prompt, a goal or an index. Sample a task, run the policy, repeat. Goal-conditioned RL is the special case $z_i = s_g$, with rewards such as $r(s,a,s_g) = \delta(s = s_g)$ (or $\delta(\lVert s - s_g\rVert \le \epsilon)$ for continuous states). It is self-supervised since states themselves serve as tasks, but can be hard to train. Homework 3 uses a simple goal-conditioned setting.
- Today's plan: (1) the meta-RL problem statement, (2) black-box meta-RL methods (part of HW4). Next lecture covers exploration and learning to explore.
- Motivation: a robot learning to make espresso on a new machine with PPO would need very many attempts (long sequence of steps, sparse reward). A human with some instruction or prior coffee experience learns in minutes. The gap exists because **people do not start from scratch**: they have motor skills, experience with similar machines and semantic knowledge.
- The same holds for robot deployment in new environments and for solving a new hard math problem using strategies from earlier ones. The guiding question: can RL leverage experience from previous tasks to learn a new one with less data?

### Transfer Learning Settings and Few-Shot Learning [05:57–14:15]
- Three framings of transfer:
  1. **Forward transfer / fine-tuning:** train on a source task, fine-tune a Q-function or policy on the target. This only works when tasks are very similar.
  2. **Multi-task transfer:** train on many tasks, transfer to a new one. With structured prompts ("pick up a water bottle / phone / pen") this can work **zero-shot**. With unstructured indices (task 1, 2, 3) it is harder.
  3. **Meta-learning:** targets **few-shot** transfer, adapting with a few examples or trials. The difference from multi-task learning is that it accounts for small-data adaptation *during the original training process*. The task descriptor becomes a dataset, which is in-context learning.
- Trade-off: settings 2 and 3 do not need near-identical source and target tasks, but the new tasks must lie *within the training task distribution*, and you need a number of training tasks, not one.
- Few-shot learning outside RL:
  - **Few-shot image classification** (Braque vs. Cezanne with six images). Training from scratch on six high-dimensional images is hopeless. Meta-learning constructs many similar classification tasks and trains $\hat{y} = f(x, \mathcal{D}^{train})$, with each few-shot problem treated as a data point.
  - **In-context learning in LLMs** (e.g. GPT-3 base model rewriting poor English from three or four input-output examples). The dataset sits in the prompt. This capability emerges from internet data statistics without explicitly constructing such a training set.
- Student question: is meta-RL also done by prompting? Mostly yes, and that is the focus. Gradient-update-based and nearest-neighbor-like variants exist, but prompting-style methods have been the most successful.

### The Meta-RL Problem Statement [14:14–22:20]
- Maze example: the agent sees only first-person views. It collects a small dataset (one or a few episodes) by exploring to find the goal, then should solve the maze using that experience. This is nearly impossible from scratch, so meta-RL builds a set of related training environments that make fast adaptation learnable.
- Unlike supervised few-shot learning, the agent *constructs* its own training set via exploration, so exploration versus exploitation is a core part of the problem.
- **Meta-training:** learn to explore efficiently and solve many related MDPs. **Meta-test:** collect a small amount of experience in a new MDP, then solve it. Key assumption: the new MDP comes from the same task distribution (but it can differ from any single training task, and the lecture shows extrapolation).
- Other examples: a legged robot adapting to terrain and slope (including simulation as training environments and the real world as another environment), object-manipulation tasks, and LLMs adapting to a user's preferences from in-context examples of desired responses.
- Why this is not just transfer learning: meta-learning *explicitly optimizes for transferability* with a small dataset, which gives much more efficient transfer than fine-tuning. The price is many training tasks.
- Formalization:
  - Supervised meta-learning: given $\mathcal{D}_1,\dots,\mathcal{D}_n$, quickly solve a new task. Meta-RL is meta-learning with RL tasks.
  - An RL task is $\mathcal{T}_i \triangleq \{\mathcal{S}_i, \mathcal{A}_i, p_i(s_1), p_i(s'\mid s,a), r_i(s,a)\}$: state space, action space, initial-state distribution, dynamics and reward. Different tasks may differ in all of these.
  - Given training MDPs $\mathcal{T}_1..\mathcal{T}_n$, quickly solve a new $\mathcal{T}_{test}$.
- Two variants of the input $\mathcal{D}^{tr}$:
  - **Episodic:** $k$ rollouts from an exploration policy $\pi^{exp}$.
  - **Online:** $1..k$ timesteps from $\pi^{exp}$ (adapt within an episode). There is a continuum between them, with a growing dataset.
  - Output: actions $a \sim \pi^{task}(\cdot \mid s, \mathcal{D}^{tr})$. $\pi^{exp}$ and $\pi^{task}$ may be separate networks or share parameters. Viewing $\mathcal{D}^{tr}$ as a task identifier $z_i$ makes this look like multi-task learning.

### Black-Box Meta-RL: Architecture and Algorithm [20:22–32:35]
- Idea: a **sequence model with memory** (Transformer, RNN) whose input is all experience so far in the current MDP (states, rewards, optionally actions). It outputs actions, and the model is trained across the training MDPs. Conceptually simple and general, but optimization is hard.
- Question for the class: how does this differ from using a recurrent policy in standard RL? Answers:
  1. **Reward is passed as input.** The policy uses the current MDP's reward to improve, which also means reward is available at test time (often not assumed in RL deployment).
  2. **Actions may be passed too.** For a near-deterministic policy, past actions are recoverable from memory. For a stochastic one, the sampling randomness is not, so feed actions in.
  3. **Trained across MDPs** with different states, actions, dynamics and rewards.
  4. **Memory spans multiple episodes**, not just one.
- **Meta-training loop:**
  1. Sample a task $\mathcal{T}_i$.
  2. Roll out $\pi(a \mid s, \mathcal{D}^{tr}_i)$ for $N$ episodes under that MDP's dynamics and reward, keeping memory across the $N$ episodes.
  3. (Optional, off-policy) store the sequence in a per-task replay buffer. Buffers hold *full trajectories*, because the model needs the whole history as memory input.
  4. Update $\pi$ to maximize $\sum_{i \in \text{minibatch}} \mathbb{E}_\pi\!\left[\sum_t \gamma^t r_i(s_t,a_t)\right]$, the usual RL objective summed over tasks.
- **Meta-test:** sample a new task $\mathcal{T}_j$ and roll out for up to $N$ episodes. Beyond about 10 episodes "all bets are off", though training with a variable number of episodes can handle variable budgets.
- Memory is cut when switching to a new MDP. Each episode redraws $s_1$ from the initial-state distribution. The model can tell a new episode began from the state discontinuity, a position encoding or an explicit token. $N$ is kept small because thousands of episodes would not fit in context.
- The policy learns the exploration-exploitation trade-off by itself. With $N=2$ it explores as quickly as possible to profit in episode two. A bigger $N$ gives more exploration budget. Because everything is optimized end to end for return, exploration emerges, since there is no reward without finding out which task you are in.
- Architectures and base optimizers (slides):
  - Vanilla **RNN** with TRPO/A3C-style updates: Duan et al. (**RL2**, 2017) and Wang et al. (Learning to Reinforcement Learn, 2017).
  - **Attention + 1D convolutions** with TRPO: Mishra et al., SNAIL (ICLR 2018). It takes actions as input too.
  - **Feedforward network with averaged embeddings (a deep set)** with SAC and a replay buffer: Rakelly et al., PEARL (ICML 2019). It is fast because it parallelizes, and surprisingly expressive.

### Example 1: Visual Maze Navigation (SNAIL) [32:59–39:00]
- Setup: trained on 1,000 small mazes, tested on held-out small *and large* mazes (extrapolation outside the training distribution). Input is first-person images; the model sees all frames, actions and rewards so far, across episodes. Training used $N=2$.
- Behavior: in episode 1 the agent explores to find the goal (in a large maze it recognizes a dead end and does not re-explore). In episode 2 it goes **straight to the goal** using memory.
- Quantitative: average time to find the goal in episode 1 and episode 2 vs. a random policy and an LSTM. Self-attention beats LSTM, both beat random, and episode-2 times are much shorter than episode-1 times.
- Why it exploits quickly: the reward is for reaching the goal with discounting ($\gamma$ near 0.95 or 0.99), so earlier success scores higher.
- Student Q: could we do ordinary RL plus test-time training? An LLM with memory that adapts to its prompt is already doing something like meta-RL, and test-time compute (letting it think) is part of that.

### Example 2: Optimizing Test-Time Compute via Meta-RL [39:11–42:11]
- Tasks are different math problems (an inequality-proof example, possibly the one from Aviral's lecture). Solving one is like an MDP: unknown which strategy (guess-and-check, eliminate terms, ...) will work. Ideal behavior is to explore strategies, then answer with the best one.
- DeepSeek R1 thinks a long time on hard problems, then cuts off. It also "thinks" on trivial ones (2+2), which is wasteful.
- Qu et al., *Optimizing Test-Time Compute via Meta Reinforcement Finetuning*: bring test-time compute into training so the model uses its budget efficiently, answering fast on easy problems and exploring more on hard ones. Result on Math 500: higher accuracy at the same number of tokens, or **the same accuracy with 1.6x fewer tokens**.

### Relationship to Multi-Task, Goal-Conditioned and POMDP Views [42:11–53:00]
- **Experience as task identifier:** $\pi_\theta(a \mid s, z_i)$ with $z_i$ = stack location or walking direction becomes a multi-task policy whose identifier is experience. The analogy is imperfect because the data changes within a task.
- **Versus goal-conditioned RL:** rewards strictly generalize goals. Meta-RL adapts to new tasks (k-shot) rather than generalizing to new goals (0-shot).
- **Inference view:** when $z_i$ is not in the state, the MDP identity is ambiguous, so the policy must infer a latent task descriptor from experience. Meta-RL is "explore to infer the unknown task, then perform it". Learning a continuous $z$ beats raw task indices, because an unseen "task 100" cannot be handled by an index but can be inferred from states and rewards.
- **No aggregate MDP exists.** Without $z_i$ in the state it is a special **POMDP**: the hidden state is (observation, task identifier), so the only unobservable is the task. Inferring $z$ from experience solves it. PEARL explicitly outputs a *distribution* over $z$ (a prior at the start, sharpening as data arrives).
- **Meta-training efficiency (PEARL experiments, continuous control with varying directions, velocities and dynamics such as friction and inertia).** On-policy bases (RL2, PROMP-style) are far less data efficient than the off-policy SAC-based method with a replay buffer. Adaptation speed at test time is comparable, but meta-training cost is inherited from the base optimizer.
- **Summary of black-box meta-RL:** general and expressive, many architecture choices, hard to optimize (the model must work out which inputs matter, such as video frames), and sample efficiency inherited from the outer RL algorithm. Vanilla policy gradient is very inefficient, PPO more stable but still inefficient, and SAC much more efficient but needing more tuning.

### Learning to Explore: End-to-End and Its Coupling Problem [53:59–01:02:24]
- **Solution 1: optimize exploration and exploitation end to end w.r.t. task reward** (Duan 2016, Wang 2016, Mishra 2017, Stadie 2018, Zintgraf 2019, Kamienny 2020). Pros: simple, and in principle gives the optimal trade-off. Con: hard optimization when exploration is hard.
- **Hallway example.** A robot faces $N$ hallways, with the task being to reach the end of one. A sign near the start says which. Three kinds of meta-training episode:
  1. Gets lucky, goes straight to the correct hallway. Reward is positive, but the context looks the same as for any other task, so nothing is learned about exploring.
  2. Wrong hallway then correct hallway. Gives signal about a working but suboptimal exploration strategy.
  3. Reads the sign and stops. Useful behavior that earns no reward unless followed by exploitation in the same episode.
  - Signal appears only when the agent *both* explores properly and exploits, which means a sample-complexity problem of getting lucky at both.
- **Kitchen example:** meta-trained on cooking in previous kitchens, then must cook in a new one. Without finding ingredients (exploration) you cannot cook, and without knowing how to cook, exploring earns no reward. This **coupling problem** (Liu, Raghunathan, Liang, Finn, *Decoupling Exploration and Exploitation for Meta-RL without Sacrifices*) can cause poor local optima and poor sample efficiency.
- Student Q: is sparse reward the issue? Dense reward would help since explicit exploration actions would be unnecessary. The real problem is *hard exploration*: if exploration is easy, only exploitation needs to be learned.

### Alternative Exploration Strategies [01:02:24–01:09:00]
- **2a. Posterior sampling (Thompson sampling), PEARL.** Learn a distribution over latent task $p(z)$ and posterior $q(z \mid \mathcal{D}^{tr})$ plus task policies $\pi(a \mid s, z)$. Sample $z \sim q$ and act with $\pi(a \mid s, z)$ as if it were the true task. Each episode eliminates hypotheses, and the posterior narrows (e.g. sparse-reward circles, where reaching one rules out others). This decouples exploration from execution.
  - **Failure mode:** it explores by *executing task policies*, so in the hallway problem it walks down each hallway rather than reading the sign. This is terrible if hallways take days to traverse, but fine if no sign exists.
  - Student guesses: out-of-distribution $z$, or exploiting too early on a lesser reward. The latter is mostly handled by the posterior.
- **2b. Intrinsic rewards** (MAME, Gurumurthy, Kumar, Sycara, CoRL 2019): reward visiting new states or those that distinguish tasks' dynamics and rewards.
- **2c. Task dynamics and reward prediction** (MetaCURE): train a model $f(s', r \mid s, a, \mathcal{D}^{tr})$ and collect $\mathcal{D}^{tr}$ so the model is accurate. This can fail with many distractors or complex high-dimensional dynamics.
- Overall: these are easier to optimize and often principled, but can be **suboptimal by an arbitrarily large amount** in some environments. Lecture 14 continues with exploration and learning to explore.

## Notable Quotes
- "People aren't starting from scratch." [04:22]
- "The good news is that there's a very conceptually simple way to address this... The bad news is that it can be challenging to optimize in practice." [22:26]
- "Meta-RL is trying to explore to infer this unknown task and then perform the task." [44:56]
- "It's hard to learn how to explore and exploit at the same time." [01:00:26]
- "You have this chicken and egg problem between learning how to explore and learning how to solve the task using that information." [01:01:07]

## Concepts Introduced
- [[Meta-Reinforcement Learning]] — meta-learning with RL tasks: use training MDPs to adapt quickly to a new MDP from little experience
- [[Few-Shot Adaptation]] — adapting from a small dataset or few trials, as opposed to zero-shot transfer or full fine-tuning
- [[Black-Box Meta-RL]] — a memory-based sequence model conditioned on experience and trained end to end across MDPs
- [[RL2]] — RNN-based black-box meta-RL (Duan et al., Wang et al.) trained with a policy-gradient base
- [[Deep Sets]] — permutation-invariant context encoder (feedforward plus averaging) used by PEARL
- [[Task Distribution]] — the distribution of MDPs that training tasks and the test task are drawn from
- [[Latent Task Representation]] — latent variable $z$ inferred from experience that identifies the task
- [[Meta-RL as POMDP]] — meta-RL viewed as a POMDP whose only hidden variable is the task identifier
- [[Exploration-Execution Coupling Problem]] — exploration and execution each need the other to get a reward signal, causing poor local optima
- [[Posterior Sampling]] — Thompson sampling: sample a task hypothesis from the posterior and act as if it were true
- [[PEARL]] — off-policy meta-RL with a probabilistic latent context and SAC
- [[Meta Reinforcement Finetuning]] — meta-RL applied to LLM reasoning to use test-time compute efficiently
- [[Intrinsic Reward Exploration]] — adding exploration bonuses (visit new states, distinguish tasks) to the reward
- [[Multi-Task Learning]] — zero-shot task-conditioned transfer that meta-RL contrasts with and generalizes
- [[In-Context Learning]] — conditioning a model on a dataset in its input to adapt without gradient updates

## Connections to Other Lectures
- **CS224R 12 (Multi-Task and Goal-Conditioned RL):** the immediate prerequisite. Meta-RL replaces the task descriptor $z_i$ with experience and generalizes goal-conditioning.
- **CS224R 14 (Exploration):** the continuation. Learning to explore, intrinsic rewards and posterior sampling are developed further.
- **CS224R 11 (Model-Based RL) and 05-06 (off-policy actor-critic, Q-learning):** the replay buffer and SAC base optimizer determine meta-training efficiency (PEARL).
- **CS224R 10 (RL for LLMs: Reasoning):** the test-time compute example (meta RL fine-tuning) ties directly to R1-style reasoning.
- **CS224R 03-04 (Policy Gradients, Actor-Critic):** the on-policy base algorithms behind RL2 and SNAIL.
- **cs4756 (Cornell Robot Learning):** overlaps on POMDPs, recurrent and history-conditioned policies, and domain adaptation.
- **cme295 lecture 04 and cs336 lectures 15-16:** LLM in-context learning and RLVR-style reasoning are the LLM-side analogues of in-context adaptation.

## Open Questions
- Can end-to-end meta-RL scale beyond roughly 10 in-context episodes, given context length limits, without behaving erratically?
- How can exploration and exploitation be decoupled without giving up the optimality of end-to-end training (the question the following lecture pursues)?
- Is an LLM with a long context window plus test-time compute already a meta-RL system, and how should training explicitly reward efficient use of that compute?
- How well does adaptation extrapolate to tasks outside the training distribution, beyond the large-maze result?
- Posterior sampling wastes effort when information-gathering actions (reading the sign) beat executing task policies. What exploration principle covers both?
