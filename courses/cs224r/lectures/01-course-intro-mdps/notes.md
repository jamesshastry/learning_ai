---
type: Lecture Notes
title: "Course Intro + MDPs"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "01"
video: https://youtube.com/watch?v=EvHRQhMX7_w
slide_url: https://cs224r.stanford.edu/spring_2025/slides/01_cs224r_intro_2025.pdf
tags: [reinforcement-learning, mdp, pomdp, markov-property, policy, trajectory, reward-function, value-function, course-intro]
timestamp: 2025-04-02T00:00:00Z
---

# Course Intro + MDPs

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=EvHRQhMX7_w)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/01_cs224r_intro_2025.pdf)

## TL;DR
Chelsea Finn opens CS224R by defining deep RL as sequential decision-making: a system observes, acts, observes again, and the goal is to learn a behavior $\pi(a \mid s)$ from indirect feedback rather than labeled $(x, y)$ pairs. She argues that RL goes beyond supervised learning because actions have consequences, supervision is often indirect, and learning from experience looks fundamental to intelligence. She motivates this with legged robots, Go (Move 37), LLM post-training, chip design and her own robot-learning videos. The technical half builds the formalism. It covers states and observations, actions, trajectories, reward functions, dynamics and the Markov property, policies as neural networks, rollouts, the objective of maximizing expected (optionally discounted) sum of rewards, and value and Q-functions. The lecture ends with a roadmap of algorithm families (imitation, policy gradients, actor-critic, value-based, model-based) and why no single one dominates. Everything together is an MDP, or a POMDP when only observations are available.

## Key Takeaways
- **RL differs from supervised learning in two ways.** There are no direct labels, only indirect feedback such as rewards. The data is also not i.i.d., because the policy's own actions influence which future observations it sees.
- **Behavior is data in the form of trajectories.** The ingredients are states $s$ (or observations $o$), actions $a$ and rewards $r(s,a)$. A dataset is a set of trajectories, not input-output pairs.
- **The Markov property is what makes the problem tractable.** $s_{t+1}$ depends only on $(s_t, a_t)$. With only observations this fails, so the policy needs memory (a history or a sequence model). This is the MDP vs POMDP distinction.
- **The objective is an expectation, because two things are random.** Both the dynamics and the policy are stochastic, so the sum of rewards varies across rollouts. $\pi$ never appears explicitly in the objective; it enters through the trajectory distribution $p_\theta(\tau)$.
- **Discounting trades near-term for long-term reward.** With $\gamma \in (0, 1]$, $\gamma = 1$ recovers the plain sum, and smaller $\gamma$ is greedier.
- **$V^\pi$ and $Q^\pi$ measure how good a policy is.** You cannot improve a policy without a way to evaluate it. Both are previewed here and used heavily from lecture 4 onward.
- **There are many algorithms because there is no RL equivalent of plain gradient descent.** The best choice depends on data cost, available supervision, stability versus sample efficiency, and action and dynamics properties.

## Detailed Notes

### Course framing and goals [00:00–01:48]
- Finn is an assistant professor at Stanford working on RL, robotics and language models. Logistics are kept short because they are online (the course website, Ed, Gradescope). The slides add guest lectures from Ashish Kumar (Tesla) and Archit Sharma (Google DeepMind) and the four-homework structure: imitation learning, online RL, offline RL, goal-conditioned and meta-RL. There is also a new default project that fine-tunes an LLM with RL.
- Learning goals for the day: what deep RL is, how to represent behavior so it can be optimized, and how to formulate an RL problem.
- "RL" here means decision-making problems, solved through imitation learning, model-free and model-based RL, offline and online RL, multi-task and meta-RL, with extra focus on RL for LLMs and RL for robots. The emphasis is on methods that scale with deep networks.

### How deep RL differs from other ML [01:49–05:11]
- **Supervised learning:** a labeled dataset $\{(x_i, y_i)\}$, learn $f(x) \approx y$. You are told what to output, and the inputs are i.i.d.
- **RL:** learn behavior $\pi(a \mid s)$ from experience and indirect feedback. Experience is drawn from the policy being learned, so the data distribution depends on $\pi$ and is not i.i.d.
- "Behavior" covers motor control, chatbots, games, driving and web agents.
- Course scope: core concepts rather than exhaustive coverage, implementation skills, and examples in robotics and LLMs that generalize. CS234 is suggested for more theory.

### Why study deep RL [05:11–16:19]
- **Consequences:** a Spotify recommendation changes what you should be recommended next. Predictions with downstream effects need a framework for optimizing over those effects.
- **Indirect supervision:** feedback on a coding assistant (Cursor, Copilot) is a thumbs up or down, not the correct output. Any objective, including non-differentiable ones, can be cast as RL.
- **Deployed systems:**
  - Legged robots and dancing humanoids trained in simulation and transferred to the real world.
  - Manipulation (laundry folding, origami), shown with imitation learning.
  - AlphaGo beating Lee Sedol, with Move 37 as an example of discovering a strategy humans had not considered. Finn connects this to discovery in domains that require experimentation.
  - Nearly all modern LLMs use RL in post-training, especially for reasoning.
  - Traffic control, RL fine-tuning of image generators for prompt adherence (the "dolphin riding a bike" example), and chip design for Google TPUs.
- **Fundamental to intelligence:** Finn recounts watching a robot learn toy-airplane assembly in her PhD lab, first blind and then with vision (insert a red block into a shape-sorting cube, reaching about 95-100% success). RL gives the ability to improve with practice.
- **Open problems:** learning what is good (reward representation), generalizing across scenarios, scaling with diverse data, long-horizon tasks (cooking, hard math), and autonomous practice. The hockey-puck video shows a human resetting the task more than the robot works, which motivates reset-free RL.
- Q&A on reward in those robot demos: reward was the negative distance between object and goal position. It was measured from arm pose or a mocap marker, which is task-specific and motivates reward learning (lecture 8).

### Representing experience as data [16:20–29:57]
- **State $s$** is the full world state. **Observation $o$** is what the agent actually sees and may omit information needed to decide. A chatbot sees only the latest message, so it needs the history.
- **Action $a$** is a decision. A **trajectory** is a sequence of states (or observations) and actions, optionally augmented with rewards. The dataset becomes trajectories, not $(x, y)$ pairs.
- **Reward function** $r(s, a)$ says how good a state-action pair is. It is often state-only (is the towel on the hook? did the user give a thumbs up?) but can depend on the action, for example a torque penalty so a humanoid does not exert too much energy.
- **Dynamics** $p(s_{t+1} \mid s_t, a_t)$. The Markov property says $s_{t+1} \perp s_{t-1} \mid s_t$, so you need not track earlier history.
- **With observations**, $o_t$ is a function of the latent state. Since the state is unobserved, $o_3$ depends on $o_1$ as well as $o_2$ (the graphical-model view). A tactile sensor shows why: contact, no contact, contact again makes the latest observation alone uninformative.
- **Worked examples:**
  - Robot: state = RGB images + joint positions + joint velocities. Action = commanded next joint position (say 90° to 92°). Time is discretized, for example 20 Hz. Reward = 1 if the towel is on the hook, plus an optional action-force penalty. The networks must accept inputs of different dimensionality.
  - Chatbot: observation = the user's latest message. Action = the next message (a sentence or paragraph, so very large). Trajectory = the conversation trace, with non-uniform timing. Reward = +1 for an upvote, -10 for a downvote, 0 otherwise.
  - Web agent (from the audience): state = HTML/URL, action = interaction, reward = task completion.
- **Audience Q&A on state vs observation:** the choice is often ambiguous. A LiDAR-only driving agent misses velocities, so a roughly 3-second history can form the state. You may approximate something as state even if it is occasionally wrong (sensor failures) when it makes algorithms simpler. The number of past observations needed is domain dependent, and tactile sensors are more partially observable than images.
- **Sparse reward Q&A:** with reward 1 only on success and 0 otherwise, the robot gets almost no learning signal. In the robot videos the authors demonstrated the task a few times to jump-start exploration.

### Policies and rollouts [33:44–38:26]
- A **policy** $\pi_\theta$ maps states, observations, or observation sequences to actions. It can be a CNN, transformer, MLP or linear function, with parameters $\theta$.
- Acting means a forward pass to sample an action, execute it, and observe the next state. The resulting trajectory is a **rollout** or **episode**. The name comes from sequentially applying policy, dynamics, policy, dynamics.
- With a true state, the policy needs no memory. With observations only, you must give it memory, for example a sequence model as in language models. Memory costs compute and GPU memory, so a good state representation is convenient.
- $T$ is the trajectory length and $t$ the time step. $T$ can vary.
- Another option is two-stage: infer the state, then predict the action.

### The RL objective [38:26–47:04]
- The goal is to maximize reward over the whole trajectory, $\sum_t r(s_t, a_t)$, not one step.
- This sum is random, for two reasons: **stochastic dynamics** (the world is a distribution, not a function) and a **stochastic policy**. Reward is usually modeled as a deterministic function. Uncertainty or goal changes can be pushed into the state without loss of generality, or modeled as a different decision process.
- Trajectory distribution:
$$p_\theta(\tau) = p(s_1)\prod_{t=1}^{T}\pi_\theta(a_t \mid s_t)\,p(s_{t+1}\mid s_t, a_t)$$
- Objective:
$$\theta^\star = \arg\max_\theta\; \mathbb{E}_{\tau \sim p_\theta(\tau)}\Big[\sum_{t=1}^{T} r(s_t, a_t)\Big]$$
- Finn notes $\pi$ appears only through the trajectory distribution, so optimizing it is nothing like a standard supervised loss, and much of the course is how to do this optimization.
- **Discounting:** use $\sum_t \gamma^{t} r(s_t,a_t)$ with $\gamma \in (0,1]$. $\gamma=1$ is the vanilla sum, and lower $\gamma$ is greedier, valuing near-term over far-term reward.

### Why stochastic policies [47:04–48:26]
- **Exploration:** like trying different tennis techniques. A stochastic policy tries several strategies and finds the best.
- **Modeling heterogeneous data:** demonstrations from many people use different strategies, so a multimodal distribution is needed.
- This links to generative models over actions given observations, not just a deterministic map.

### Value functions and Q-functions [48:27–50:00]
- $V^\pi(s)$ is the expected future (sum of) reward starting from $s$ and following $\pi$.
- $Q^\pi(s,a)$ is the same, but you take action $a$ first (which may differ from what $\pi$ would do) and then follow $\pi$.
- Needed to judge and improve a policy. Details come in later lectures.

### Algorithm families and the MDP recap [50:00–52:47]
- **Imitation learning** mimics a high-reward policy. **Policy gradients** directly differentiate the objective. **Actor-critic** estimates the current policy's value and uses it to improve the policy. **Value-based** methods estimate the optimal policy's value and back out a policy. **Model-based** methods learn dynamics, predict the future, and use that for planning or improvement.
- **Why so many algorithms:** trade-offs depend on data cost (simulator versus human interaction), kinds of supervision available (demonstrations, dense rewards), stability and ease of use versus data efficiency, and action properties (high-dimensional, continuous or discrete), and how easy the dynamics are to learn.
- **Recap:** states, observations, actions, rewards, initial state distribution and dynamics together form a **Markov decision process**. With only observations it is a **partially observed MDP (POMDP)**. Finn says the names matter little beyond being able to read the literature.

## Notable Quotes
- "Reinforcement learning enables this kind of ability to get better with practice that isn't present in other machine learning systems." [12:21]
- "S3 is going to be independent of S1 if you condition on S2. And this sort of independence property is called the Markov property." [22:08]
- "In supervised learning, we just have gradient descent. It works, it's great, it's simple. In reinforcement learning, things are less simple." [50:44]
- "Learning from experience... seems pretty fundamental to that. And it's fundamental to be able to actually make discoveries of new things rather than just mimicking the data." [06:49]

## Concepts Introduced
- [[Reinforcement Learning]] — learning behavior $\pi(a \mid s)$ for sequential decisions from experience and indirect feedback
- [[Markov Decision Process]] — states, actions, rewards, initial state distribution and dynamics
- [[Partially Observable Markov Decision Process]] — the MDP variant where the agent only sees observations
- [[Markov Assumption]] — next state depends only on the current state and action
- [[State vs Observation]] — the full world state versus the partial sensor view, and the memory this requires
- [[Trajectory]] — a sequence of states (or observations), actions and rewards, the unit of data in RL
- [[Rollout]] — one episode generated by running a policy against the environment
- [[Policy]] — a (stochastic) neural-network map from states to action distributions
- [[Reward Function]] — scalar feedback $r(s,a)$ defining the task
- [[Transition Dynamics]] — the distribution $p(s_{t+1}\mid s_t,a_t)$ governing how the world evolves
- [[Expected Return]] — the objective: the expected (discounted) sum of rewards under the trajectory distribution
- [[Discount Factor]] — $\gamma$ weighting of near versus far rewards
- [[Value Function]] — expected future reward from a state under a policy
- [[Q-Function]] — expected future reward after taking a given action first and then following the policy
- [[Imitation Learning]] — the first algorithm family: mimic a policy that achieves high reward

## Connections to Other Lectures
- **Lecture 02 (Imitation Learning):** the first algorithm family previewed here, which turns the trajectory dataset into supervised learning.
- **Lecture 03 (Policy Gradients):** differentiates the expected-return objective written here via the trajectory distribution.
- **Lectures 04-06 (Actor-Critic, Off-Policy Actor-Critic, Q-Learning):** build on $V^\pi$ and $Q^\pi$ introduced at the end.
- **Lecture 08 (Reward Learning):** answers the reward-specification problem raised in the Q&A.
- **Lecture 11 (Model-Based RL):** learns the dynamics function defined here. **Lecture 14 (Exploration)** returns to sparse reward and stochastic policies.
- **Lectures 09-10 (RL for LLMs):** the chatbot example is the same MDP framing, with tokens or messages as actions.
- **cs4756 (Cornell Robot Learning):** covers the same MDP and imitation formulation. **cme295 lecture 04** casts LLMs as policies in this framework. **cs336 lectures 15-16** cover SFT, RLHF and RLVR.

## Open Questions
- How much history does a POMDP policy really need, and when is it better to infer the state explicitly first?
- When rewards are only sparse success signals, how much demonstration data is needed to start learning?
- How should a stochastic or non-stationary reward be handled (folded into the state, or treated as a new decision process)?
- How should the same RL formalism handle huge action spaces such as whole chatbot messages?
- Which algorithm family should you pick given your data cost and stability constraints?
