---
type: Lecture Notes
title: "Introduction to Reinforcement Learning"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "01"
video: https://youtube.com/watch?v=WsvFL-LjA6U
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture1post.pdf
tags: [reinforcement-learning, sequential-decision-making, markov-decision-process, markov-assumption, reward-hacking, imitation-learning, rlhf, markov-reward-process]
timestamp: 2024-04-01T00:00:00Z
---

# Introduction to Reinforcement Learning

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=WsvFL-LjA6U)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture1post.pdf)

## TL;DR
Emma Brunskill opens the course by defining RL as an automated agent learning through experience to make good decisions under uncertainty. She motivates it with successes (Go, fusion plasma control, COVID border testing, ChatGPT) and with Yann LeCun's "cherry on the cake" skepticism. RL is characterized by four ingredients: optimization, delayed consequences, exploration and generalization. Those ingredients separate it from AI planning, supervised, unsupervised and imitation learning. A refresher exercise (an AI tutor for addition and subtraction) shows how to pick states, actions and rewards, and exposes reward hacking. The lecture then formalizes the agent-world loop, histories, the Markov assumption, MDPs, policies, and the build-up Markov process, Markov reward process, return, value function and discount factor, using a 7-state Mars rover as the running example. Logistics get one line: three homeworks, an exam, a quiz and a final project.

## Key Takeaways
- **RL = learning from experience to make good decisions under uncertainty.** It is an essential part of intelligence and has practical wins, and it descends from Bellman's work in the 1950s.
- **Four defining ingredients.** Optimization (an explicit utility), delayed consequences (planning and temporal credit assignment), exploration (data is censored: you only see what you try) and generalization (policies must scale beyond tables).
- **RL sits between other paradigms.** Planning has a model but no learning. Supervised learning has labels, unsupervised has none, and imitation learning has expert demonstrations, which reduces RL to supervised learning and drops exploration. RL has all five properties.
- **RL shines where imitation cannot.** It helps when there are no examples of desired behavior (beyond-human performance, no prior data) and when there is a huge search problem with delayed outcomes (AlphaGo, AlphaTensor).
- **Reward specification is hard.** A tutor rewarded for correctness or speed learns to give trivially easy problems; a dish-clearing robot rewarded for a clear counter could push everything off. This is reward hacking.
- **State should be a sufficient statistic of history.** The Markov assumption says $p(s_{t+1}\mid s_t,a_t)=p(s_{t+1}\mid h_t,a_t)$. It is popular and tractable, but state design trades expressiveness against learning speed.
- **Evaluation vs control, and the MP -> MRP -> MDP ladder.** Evaluation estimates a fixed policy's expected return; control finds the best policy. Evaluation in an MDP reduces to an MRP, which is a Markov chain plus rewards and a discount factor $\gamma$.

## Detailed Notes

### Why Study RL: Successes and ChatGPT [00:00–09:26]
- Definition: "an automated agent learning through experience to make good decisions." Perceptual ML (recognize faces, cats) has advanced enormously, but intelligence also requires deciding, and deciding well under uncertainty and limited data. Bellman (1950s) is the intellectual root; the Bellman equation arrives next lecture.
- Two motivations: it is part of any general AI agenda, and it solves practical problems with unprecedented results.
- Examples: Go (RL plus Monte Carlo tree search beat the best humans years earlier than expected); fusion science (deep RL commanding coil controllers to shape plasma, Nature 2022); COVID border testing in Greece (RL allocated scarce tests under a changing epidemic, deployed in practice, Bastani et al. Nature 2021); ChatGPT.
- ChatGPT as a map of the course:
  1. **Imitation learning / behavior cloning**: supervised learning from (prompt, response) pairs.
  2. **Reward learning**: collect human preference rankings over outputs and fit a preference/reward model (tied to model-based RL; new to this year's course).
  3. **RLHF**: run RL against the learned reward. The idea predates ChatGPT by about four to five years in simulated robotics, but ChatGPT showed the performance gap.
- Student question: IL versus RLHF. IL assumes internet answers are good and trains on them; RLHF asks people which of two responses they prefer and optimizes toward the better policy.

### Interest, Skeptics and the Cake Analogy [09:26–12:32]
- Henderson et al. (2018): RL papers per year were flat through the 2000s, then rose steeply after Atari agents learned from pixels and after AlphaGo.
- Yann LeCun's 2016 NeurIPS talk: unsupervised learning is the cake, supervised learning the icing, RL the cherry. The instructor takes the tension seriously and asks where each technique matters most. (Slide: "huge increase in interest, but also contentious.")
- Poll 1 (why take this class) is skipped here beyond one line: motivations raised map onto topics later in the course (theory, MCTS, RLHF, multi-agent, current research).

### The Four Ingredients of RL [16:22–23:24]
- **Optimization**: find the best decision; needs an explicit utility so solutions can be ranked (shortest route between two cities).
- **Delayed consequences**: decisions now affect outcomes much later (saving for retirement, picking up a key in Montezuma's Revenge). Two difficulties:
  - *Planning*: even with known rules (chess) reasoning about long-term effects is hard.
  - *Learning*: **temporal credit assignment**. Which earlier action caused a later good or bad result? Analogy: why you got into Stanford.
- **Exploration**: the agent is a scientist who learns only by trying, as in learning to ride a bike. Information is censored: you never observe the counterfactual (MIT instead of Stanford, a promotion given or withheld to a customer). This links to causal inference.
- **Generalization**: a policy maps experience to a decision. Pre-programming fails at scale. A $300\times400$ image with 256 colors has at least $256^{300\cdot400}$ possible inputs, so a table is impossible and a deep network (function approximation) is needed.

### RL vs Other AI/ML Paradigms [22:24–30:09]
- Slide matrix over optimization, learning from experience, generalization, delayed consequences and exploration:
  - AI planning: optimization, generalization, delayed consequences; assumes a known model of how actions affect the world.
  - Supervised learning: learns from experience and generalizes; has correct labels.
  - Unsupervised learning: learns and generalizes; no labels.
  - RL: all five.
  - Imitation learning: all except exploration (it takes expert demonstrations as input).
- **Imitation learning reduces RL to supervised learning.** Reductions are a core CS idea (like reducing to SAT) and are common in RL theory. Example: record a good driver's steering and mimic it. The simplest form ignores delayed consequences and exploration; recovering a reward from demonstrations needs other tools.
- Student Q&A: IL has loss functions but usually no utility (cat/not-cat is a 0-1 loss, while decisions have real-valued quality). Whether IL beats RL "will depend on your RL algorithm"; in principle RL should equal or exceed IL performance.

### Where RL Is Particularly Powerful [30:09–33:22]
1. **No examples of desired behavior**: going beyond human performance (healthcare, education) or having no prior data. Prompted by a student noting AlphaGo found strategies humans never used; imitation would cap performance at the human level.
2. **Enormous search or optimization problems with delayed outcomes**: AlphaTensor (Fawzi et al. 2022) learned faster matrix-multiplication algorithms with exact, verifiable results; similar work on sorting. Here RL acts as a reduction in the other direction: a hard planning or adversarial search problem is recast as learning to explore the search space efficiently.

### Course Content and Logistics [33:22–40:30]
- Outline: MDPs and planning; model-free policy evaluation; model-free control; policy search (PPO, REINFORCE); offline RL including RLHF and DPO (new this year); exploration; advanced topics (MCTS, multi-agent).
- Learning goals: define RL's key features; formulate an application as RL and judge whether RL is appropriate; implement common algorithms; evaluate algorithms theoretically and empirically.
- Logistics in one line: live lectures, three homeworks, one exam, one multiple-choice quiz, a final project and optional problem sessions. She cites a MOOC study (Koedinger et al.) finding about six times more learning benefit from active practice than from watching or reading, and urges students to practice rather than rewatch lectures.
- The course has somewhat more theory than typical ML classes but needs no proof background. Model-based approaches return in the MDP definition and in offline RL.

### Refresher Exercise: AI Tutor as a Decision Process [40:35–55:52]
- Poll 2: a tutor can give addition (easier) or subtraction (harder) problems; reward $+1$ if correct, $-1$ if wrong. Define state, action, reward and dynamics, and say what the reward-maximizing policy does.
- Student answers: (a) a pair of mastery levels, e.g. $(0.9,0.4)$, which is hidden/latent (effectively a hidden Markov model over knowledge); (b) the history of questions and answers. These can be isomorphic when the mastery vector is a sufficient statistic of history, but histories grow unboundedly, so summarize (e.g., via an LSTM). Actions: give an addition or subtraction problem. Reward: $+1/-1$.
- **Dynamics model** here: how the student's knowledge state (or history) changes after a question. A reasonable curriculum should make the student more likely to have mastered the topic.
- **Reward hacking**: a reward-maximizing agent gives only easy questions. In the paper that inspired the example, reward was based on time to solve, so the agent gave trivially fast problems. The specified reward need not produce the intended behavior, and subtler cases are harder to spot.

### Sequential Decision Making and the Markov Assumption [55:54–01:05:00]
- Goal: choose actions to maximize total expected future reward, balancing immediate and long-term reward. Examples: web advertising (observe clicks, purchases), robot unloading a dishwasher (reward $+1$ for no dishes on the counter is hackable, since the robot could sweep them off; better to reward clean dishes in the dishwasher), blood-pressure control (reward in a healthy range, sloped penalty outside).
- Discrete time loop: agent takes $a_t$; world updates and emits $o_t, r_t$; agent receives them. Continuous time is out of scope.
- **History** $h_t=(a_1,o_1,r_1,\dots,a_t,o_t,r_t)$. **State** is a function of history, $s_t=f(h_t)$.
- **Markov assumption**: $s_t$ is Markov iff
$$p(s_{t+1}\mid s_t,a_t)=p(s_{t+1}\mid h_t,a_t),$$
  i.e. the future is independent of the past given the present. It holds trivially if $s_t=h_t$, but usually we project onto a much smaller state (e.g., blood pressure over the last two hours).
- Common practice: $s_t=o_t$. Atari agents use the last four frames, which gives velocity and acceleration. State design affects computational cost, data needs and final performance, with a bias-variance flavor: small states learn fast but may cap performance.
- Student question on credit assignment: the Markov property does not remove it. Training for a marathon yields $+100$ only on race day, and you still cannot tell whether diet, sleep or training mattered.

### Types of Decision Processes, MDP Model, Policies [01:03:19–01:13:00]
- Axes of variation: Is the state Markov, or is the world partially observable (POMDP)? Deterministic or stochastic dynamics (a Go move is nearly deterministic, a coin flip is not)? Do actions affect only the immediate reward (a **bandit**: ad shown to one visitor does not change the next visitor) or also the next state? POMDPs are mostly out of scope. Example: laser rangefinder readings can look identical across rooms, so state cannot be uniquely identified.
- **Mars rover MDP**: seven states $s_1,\dots,s_7$ (locations), actions TryLeft and TryRight, reward $+1$ in $s_1$, $+10$ in $s_7$, $0$ elsewhere.
- **MDP model**: dynamics $p(s_{t+1}=s'\mid s_t=s,a_t=a)$ and reward $r(s,a)=\mathbb{E}[r_t\mid s_t=s,a_t=a]$. Reward conventions vary ($r(s)$, $r(s,a)$ or $r(s,a,s')$); $r(s,a)$ is most common.
- The slide's stochastic rover: the agent's model says TryRight from $s_1$ gives $0.5$ for staying and $0.5$ for $s_2$, and similarly in later states, with estimated reward 0 everywhere. This is the agent's model and may be wrong; the world's true rewards are $+1$ and $+10$.
- **Policy** $\pi:S\to A$: deterministic $\pi(s)=a$, or stochastic $\pi(a\mid s)=\Pr(a_t=a\mid s_t=s)$. Example policy: TryRight in every state (deterministic). Stochastic policies are common, e.g. showing an ad with 90/10 probabilities.
- **Evaluation** (given a fixed policy, estimate its expected reward) and **control** (find the best policy). Evaluation is often a subroutine of control. The course builds in complexity: evaluation then control, tabular then function approximation, planning (model given) then learning (must gather information).

### Markov Processes, MRPs, Return and Discount [01:13:09–01:19:00]
- Ladder: Markov process, then Markov reward process (MRP), then MDP. Policy evaluation in an MDP reduces to an MRP.
- **Markov process / chain**: memoryless random process with finite state set $S$ and transition model $P$ ($N\times N$ matrix with $P_{ij}=P(s_j\mid s_i)$); no rewards or actions. Rows sum to one; columns summing to one in the example was a coincidence of the symmetric chain. Mars rover chain (slides): $0.6$ stay at $s_1$ and $s_7$ ends, $0.4$ moves to the neighbor, interior states stay with $0.2$ and move to each neighbor with $0.4$. Sample episodes from $s_4$ include $s_4,s_5,s_6,s_7,s_7,\dots$ and $s_4,s_3,s_2,s_1,\dots$.
- **MRP** = Markov chain + reward function $R(s)=\mathbb{E}[r_t\mid s_t=s]$ (a vector) + discount $\gamma\in[0,1]$; still no actions. Mars rover MRP: reward $+1$ at $s_1$, $+10$ at $s_7$.
- **Horizon** $H$: steps per episode, possibly infinite.
- **Return**: $G_t=r_t+\gamma r_{t+1}+\gamma^2 r_{t+2}+\cdots+\gamma^{H-1}r_{t+H-1}$.
- **State value function**: $V(s)=\mathbb{E}[G_t\mid s_t=s]$; it differs from realized return unless the process is deterministic.
- **Discount factor**: mathematically convenient (keeps infinite sums bounded; infinite returns cannot be compared), and humans and organizations act as if $\gamma<1$. $\gamma=0$ cares only about the immediate reward; $\gamma=1$ values future reward equally and is fine for finite horizons. Computing MRP values and linking to decisions is next lecture.

## Notable Quotes
- "Reinforcement learning ... [is] the idea of an automated agent learning through experience to make good decisions." [00:26]
- "The idea of reductions is incredibly powerful ... we will try often to reduce reinforcement learning to other problems." [24:32]
- "Information is censored in that you only get to learn about what you try." [19:58]
- "The reward that we specify does not necessarily provide the behavior that we really hope to achieve." [55:29]
- "The future is independent of the past given the present." [01:01:06]

## Concepts Introduced
- [[Reinforcement Learning]] — an agent learning through experience to make good decisions under uncertainty
- [[Sequential Decision Making]] — choosing actions over time to maximize total expected future reward
- [[Delayed Consequences]] — decisions now affecting outcomes much later, making planning and learning harder
- [[Temporal Credit Assignment]] — determining which earlier decisions caused a later reward
- [[Exploration vs Exploitation]] — only observing the outcome of tried actions (censored information)
- [[Imitation Learning]] — reducing RL to supervised learning using expert demonstrations
- [[RLHF]] — RL against a reward learned from human preference comparisons (ChatGPT pipeline)
- [[Reward Hacking]] — a specified reward yielding unintended behavior (easy tutor questions, pushing dishes off)
- [[Markov Assumption]] — state as a sufficient statistic of history
- [[Partially Observable Markov Decision Process]] — latent state with noisy observations
- [[Markov Decision Process]] — states, actions, dynamics, rewards (and discount)
- [[Policy]] — mapping from states to actions, deterministic or stochastic
- [[Markov Process]] — memoryless random process with transition matrix $P$
- [[Markov Reward Process]] — a Markov chain plus rewards and a discount factor
- [[Discounted Return]] — the discounted sum of rewards $G_t$ whose expectation is the value function
- [[Discount Factor]] — $\gamma$ weighting later rewards less
- [[Mars Rover MDP]] — the seven-state running example

## Connections to Other Lectures
- **CS234 02 (Tabular MDP Planning)** and **03 (Policy Evaluation)** pick up the MP/MRP/MDP definitions, value functions and the Mars rover example, with evaluation via analytic solution, MC and TD.
- **CS234 08-09** return to imitation learning, RLHF and DPO previewed through ChatGPT; **11-13** develop exploration; **14** develops MCTS and the Go example; **15-16** cover reward design and value alignment, the formal version of reward hacking.
- **cs224r**: lecture 03 policy gradients and 06 Q-learning for the algorithms, 08 reward learning and 09 preference optimization for RLHF/DPO, 14 for exploration.
- **cme295 lecture 04** and **cs336** cover RL with language models, the ChatGPT pipeline sketched here.
- **cs4756**: imitation learning as reduction to supervised learning and its compounding-error limits.

## Open Questions
- When is imitation learning enough, and how large is the gap to RL given imperfect demonstrations?
- How should reward be specified (correctness, speed, long-term learning gains) so a tutor-like agent optimizes the real objective?
- How to build a sufficient-statistic state (frames, belief over mastery, learned summary) without making learning too slow?
- Is the ChatGPT-style pipeline (behavior cloning, preference model, RL) the right decomposition, and how does reward-model error propagate?
