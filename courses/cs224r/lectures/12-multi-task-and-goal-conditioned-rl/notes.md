---
type: Lecture Notes
title: "Multi-Task and Goal-Conditioned RL"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "12"
video: https://youtube.com/watch?v=qNdsI_4AQJw
slide_url: https://cs224r.stanford.edu/spring_2025/slides/12_cs224r_mtrl_gcrl_2025.pdf
tags: [reinforcement-learning, model-based-rl, multi-task-learning, goal-conditioned-rl, hindsight-relabeling, imitation-learning, task-conditioning, synthetic-data]
timestamp: 2025-05-09T00:00:00Z
---

# Multi-Task and Goal-Conditioned RL

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=qNdsI_4AQJw)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/12_cs224r_mtrl_gcrl_2025.pdf)

## TL;DR
Chelsea Finn finishes model-based RL and then moves to generalist policies. For model-based RL, the second way to use a learned model is to train a policy on short model-generated rollouts that start from every state in the real dataset (the MBPO recipe), instead of planning at test time. She then lists when a model is worth learning: it is data-efficient and reward-free, but it does not optimize for task performance and is sometimes harder to learn than the policy. The second half defines a task as an MDP, makes the task identifier (an index, a language prompt, a video or a goal state) part of the state, and shows that multi-task imitation and RL are mostly standard algorithms conditioned on that identifier. Stratified minibatches help with variance. The real gain over naive conditioning comes from hindsight relabeling: data collected for one task or goal is relabeled with another task's reward, or with a state actually reached as the goal. This requires a known reward, shared dynamics and an off-policy learner.

## Key Takeaways
- **Model-based policy optimization (MBPO) trains a policy on short synthetic rollouts.** Collect real data, fit $p_\psi(s'|s,a)$, roll the current policy a few steps inside the model from states sampled from the real buffer, and update the policy (and critic) on real plus synthetic data. Short rollouts avoid compounding model error, and starting from all real states keeps coverage.
- **Model-based RL trades real data for compute.** It can be far more data-efficient, it can train on reward-free data, and the model can transfer across rewards. The downsides are that the model is trained for prediction rather than task performance, it may be harder to learn than a policy (pouring water versus a maze), and it adds hyperparameters.
- **A task is just an MDP.** $\mathcal T_i = \{\mathcal S_i, \mathcal A_i, p_i(s_1), p_i(s'|s,a), r_i(s,a)\}$. Tasks can differ in reward, dynamics, initial states or even state and action spaces. Walking on grass versus flat ground can count as two tasks.
- **Task conditioning folds the task identifier into the state.** With $s=(\bar s, z_i)$ the multi-task problem is a single MDP, and any RL algorithm applies. The identifier $z_i$ can be a one-hot index, a language string, a video or a goal state. Goal-conditioned RL is the case $z_i=s_g$.
- **Multi-task imitation learning is behavior cloning with a conditioned policy.** The loss averages over tasks, and stratified sampling (a $1/n$ share of each minibatch per task) lowers gradient variance. Modern robot policies (BC-Z, OpenVLA, $\pi_{0.5}$) pass the task string as a prompt to a transformer.
- **Hindsight relabeling reuses data across tasks.** Experience collected for task $i$ is relabeled with task $j$'s identifier and reward $r_j(s_t)$ and added to the buffer. It needs a computable reward, the same dynamics across tasks and an off-policy algorithm.
- **Goal-conditioned RL with relabeling fixes sparse-reward exploration.** Relabeling a trajectory with its last state as the goal ($r'_t=-d(s_t,s_T)$) makes every trajectory a success for some goal. This is Kaelbling's goal-conditioned learning, made practical by Hindsight Experience Replay, and it is part of homework 4.

## Detailed Notes

### Recap: planning with a learned model [00:00–02:25]
- Last lecture: learn a model $p_\psi(s'|s,a)$ (deterministic or a distribution over next states), then choose actions on the fly by planning, with gradient-based or sampling-based optimization over a horizon $H$. The planning loop is: plan $a_1,\dots,a_H$, update the model with data collected by planning, and replan periodically to absorb model errors and environment changes.
- Pros: simple, and easy to plug in different goals or rewards, even at test time. Cons: heavy test-time compute, and only practical for short horizons or very shaped rewards. There are two reasons for the short horizons: planning cost grows with the horizon, and the model is inaccurate when applied repeatedly.
- Question for today: can a learned model be used to train a *policy*, so that no planning is needed at test time?

### Model-based policy optimization [02:26–15:00]
- Key idea: use the learned model as a simulator to augment the real dataset (which may include offline data). The class brainstormed how to do this.
  - Full rollouts from initial states: the model is inaccurate over long horizons, and a long rollout will not have good coverage of the states you actually care about.
  - Partial rollouts from initial states: short enough to be accurate, but no coverage of later states.
  - **Short rollouts from every state in the real data:** good coverage and short horizons. Finn says this picture (real trajectory in black, short synthetic branches in red) is what works well in practice.
- Algorithm:
  1. Collect data with the current policy $\pi_\theta$ and add it to $\mathcal D_{env}$.
  2. Fit the model $p_\psi(s'|s,a)$ on $\mathcal D_{env}$.
  3. Sample states $s\sim\mathcal D_{env}$, roll $\pi_\theta$ for a few steps inside the model, and add the transitions to $\mathcal D_{model}$.
  4. Update $\pi_\theta$ (and the critic $Q_\phi$) on $\mathcal D_{env}\cup\mathcal D_{model}$. Repeat.
- Step 4 can be any model-free method, including on-policy ones. For on-policy methods, $\pi_\theta$ must be the policy that generated the synthetic data inside the model. Some variants update only on model data.
- Rewards: use the known reward, a learned reward model, or have the same or a separate model regress the reward by supervised learning. Without a reward estimate you cannot update the policy on generated data.
- Compute: training costs more than model-free RL, because you trade environment samples for compute. That is often a good trade when real data is unsafe or expensive, for example physical equipment. Unlike planning, test-time cost is unchanged, because the final behavior is just the policy.
- Practical knobs: how much synthetic data to generate, how to mix it with real data (depends on model quality), and the rollout length. A poor model can degrade performance, but with a reasonably accurate model stability is usually fine. There are also fully offline versions with a fixed dataset.

### When to use model-based RL [16:15–27:12]
- **Upsides:** far less real data if the model is easy to learn. Reward-free data can train the model, so it can use more data than model-free methods. The model is somewhat task-agnostic and can transfer across rewards. Anticipating the consequences of actions also seems a fundamental capability.
- **Downsides:** the model does not optimize for task performance (for pixel observations it spends capacity on details such as the color of the sky). It is sometimes harder to learn than the policy. It is one more thing to train, with more hyperparameters (architecture, learning rate, epochs, regularization, rollout length, synthetic data volume).
- Domain examples: in a maze the dynamics are easy (go right unless there is a wall) but the policy is complicated, so a model helps. For pouring water into a bowl the policy may just rotate the wrist while the fluid dynamics are very hard, so skip the model.
- Robotics track record: strong with compact states (joint and object positions, blind legged walking, dexterous in-hand manipulation with known ball positions), weaker with high-dimensional images. Finn expects better video generative models to change this.
- Other models to learn (all can be trained without reward labels): an inverse model $p(a_t|s_t,s_{t+1})$, a multi-step inverse model $p(a_{t:t+n}|s_t,s_{t+n})$ (which looks like a policy that takes a future state as input), action-free future prediction $p(s_{t+1:t+n}|s_t)$, video interpolation, and a joint transition distribution $p(s_t,a_t,s_{t+1})$. Reward prediction is usually easier than state prediction, so with reward-free data the model can end up less accurate in reward than in state.

### Why multi-task RL, and what a task is [27:20–44:41]
- Goal: a generalist policy that does many things, rather than only pouring water. The examples are a generalist LLM assistant (travel booking, groceries), a legged robot (walk, run, dance, crouch), a mobile manipulator (hang a towel, unload a dishwasher), a personalized recommender, and a game player (Pokemon, Pinball, Flappy Bird). Tasks may differ in reward, dynamics and action space.
- **Motivation:** data efficiency has been the recurring bottleneck in the course. Training across tasks amortizes it because tasks share structure: grammar and websites for LLM agents, balance for locomotion, and similar users for recommenders. Empirically, generalist systems are often more reliable and performant than specialists.
- **Formal definition:** $\mathcal T_i\triangleq\{\mathcal S_i,\mathcal A_i,p_i(s_1),p_i(s'|s,a),r_i(s,a)\}$. This is broader than the English word "task": same reward with different dynamics counts as two tasks.
- Class exercise on what varies across tasks:
  - Character animation with different maneuvers (backflip, run, cartwheel): only the reward varies.
  - Different garments: initial state and dynamics vary.
  - Robot arms with 4, 6 or 7 degrees of freedom: states, actions and dynamics all vary.
  - Recommendation for different users: reward and dynamics (how often they listen) vary.
- **Task identifiers $z_i$:** an index (the fallback when nothing better exists), a language description, a video demonstration, or a goal state. A one-hot ID is common but not the only choice. Giving examples of what a person likes would be closer to in-context learning, which is next lecture's topic.
- **One aggregated MDP:** let $s=(\bar s,z_i)$, with $r(s,a)=r_i(\bar s,a)$ and dynamics $p(s'|\bar s,z_i,a)=p_i(\bar s'|\bar s,a)$ (the identifier is carried along). This is clean when tasks share state and action spaces. With different dimensionalities you must decide how to represent them.
- For goal-conditioned RL the identifier is $z_i=s_g$ and the reward is $r(\bar s,s_g)=-d(\bar s,s_g)$, with $d$ Euclidean, sparse 0/1, an embedding-space distance, or a 0/1 within an $\epsilon$-ball. Since this is still a standard MDP, standard RL applies, but exploiting task structure can do better.

### Multi-task imitation learning [44:41–57:38]
- With demonstrations $\mathcal D_i$ for tasks $i=1..n$, the single-task BC loss $-\mathbb E_{\mathcal D}[\log\pi_\theta(a|s)]$ becomes
$$\min_\theta \sum_{i=1}^{n}\mathcal L_i(\theta),\qquad \mathcal L_i=-\mathbb E_{(s,a)\sim\mathcal D_i}[\log\pi_\theta(a|s,z_i)].$$
- **Stratified sampling:** if one minibatch is mostly "go forward" and the next mostly "lie down", gradients swing between steps. Build each minibatch with $1/n$ of the data from each task (for a uniform task distribution) to get lower-variance gradients. Per-task normalization of states and actions also helps (this point was not on the slides).
- **Architectures:** the input is multimodal (state image plus task string, one-hot or video). The BC-Z example (Jang et al., CoRL 2021) uses a language encoder and a separate video encoder, whose embeddings modulate layers of the state backbone. It trains on a BC loss, sampling the descriptor from either encoder, and trains end to end.
- **Modern recipe:** treat the task string as the prompt. LLM SFT with different prompts is itself multi-task imitation. Robot policies such as OpenVLA (Kim et al., CoRL 2024) project pretrained image-encoder features into a language model's token space, add the instruction tokens, output actions and train end to end.
- Imitation versus RL trade-offs are as before. IL cannot exceed the data but is simple and scales. RL can improve beyond the data if you have reward information.
- Examples: $\pi_{0.5}$ (Pi Team, 2025) follows "flatten the towel", then a human switches the prompt to "hang the towel". A mobile manipulator follows 10+ strings ("put the plate in the drawer", "close the microwave", "drive base backward", "rotate base left"), at mixed levels of abstraction. A flat policy cannot do "clean the kitchen", and hierarchy (Lecture 15) addresses this.
- One shared policy versus one policy per task: separate weights get only that task's data, cost more memory and are slower to switch, so they usually do worse. Occasionally optimization conflicts make separate policies useful.

### Multi-task RL algorithms and hindsight relabeling [57:38–1:09:57]
- The basics: $\pi_\theta(a|\bar s)\to\pi_\theta(a|\bar s,z_i)$ and $Q_\phi(\bar s,a)\to Q_\phi(\bar s,a,z_i)$. With a discrete task set, keep a replay buffer per task to balance sampling.
- The RL-specific question is data sharing. Exploration data collected while conditioned on $z_1$ (say, a failed attempt to pick up a sponge) may be useful for task 2, but a per-task buffer will not use it. Sharing requires relabeling.
- **Hockey example:** you try to shoot a goal but accidentally make a good pass. Store the experience as usual, and also relabel it with the passing task's ID and reward, and store it in that buffer.
- **Algorithm (multi-task RL with relabeling):**
  1. Collect $\mathcal D_k=\{(s_{1:T},a_{1:T},z_i,r_{1:T})\}$ with a policy conditioned on $z_i$.
  2. $\mathcal D\leftarrow\mathcal D\cup\mathcal D_k$.
  3. Relabel for a task $j$: $\mathcal D_k'=\{(s_{1:T},a_{1:T},z_j,r'_{1:T})\}$ with $r'_t=r_j(s_t)$, and $\mathcal D\leftarrow\mathcal D\cup\mathcal D_k'$.
  4. Update the policy from $\mathcal D$.
- Which $j$? This is heuristic. Choose randomly, or choose tasks where the trajectory (not just a transition) gets high reward.
- **When it applies** (worked out with the class):
  - The reward function for task $j$ is known or has been learned, so $r_j$ can be evaluated.
  - The dynamics are consistent across tasks, because only rewards and identifiers are relabeled. A shared state and action space is needed for a single buffer, and similar initial-state distributions and reward scales help.
  - The reward functions differ (otherwise relabeling adds nothing).
  - The learner is **off-policy**: the action was taken under $z_i$, and the policy conditioned on $z_j$ might have acted differently. Finn corrects herself on importance weights: treat $z_j$ as the behavior context, so you need not store which policy collected the data.
- Origin: Kaelbling, *Learning to Achieve Goals* (IJCAI 1993). Modern form: Andrychowicz et al., *Hindsight Experience Replay* (NeurIPS 2017).

### Goal-conditioned RL with hindsight relabeling [1:09:57–1:10:12, plus slides 26–27]
- The same algorithm with goal $s_g$ as the task. Reward is the negative distance $-d(s_t,s_g)$: mean squared error, a distance in embedding space, or 0/1 within an $\epsilon$-ball.
- Relabel with the trajectory's last state as the goal: $\mathcal D_k'=\{(s_{1:T},a_{1:T},s_T,r'_{1:T})\}$ with $r'_t=-d(s_t,s_T)$. Any state in the trajectory could serve as the goal.
- Effect (slides): exploration challenges are alleviated. Even if the real goal is never reached, each trajectory is a successful demonstration of reaching where it ended up, so a sparse-reward problem becomes dense learning signal. The slides show a simulated manipulation example from HER.
- The transcript in the data ends at about 01:10; this section's final details come from the slides. Next time: fast adaptation to new tasks (in-context learning for RL).

## Notable Quotes
- "You're kind of trading data in the environment for compute and one of the reasons why that trade-off is often favorable is because collecting online data in the real environment might be unsafe or it might just be really expensive." [12:40]
- "Sometimes it's harder to learn a good model than it is to learn a good policy. In these cases, usually you don't want to learn models." [19:07]
- "We often find that generalist systems end up being more reliable and more performant than if we were to just train on one task." [31:32]
- "You can think of those as different tasks and it's very easy to just pass that into a transformer." [51:18]
- "If you did something good then in hindsight you can kind of then relabel that to be a different task." [1:04:19]

## Concepts Introduced
- [[Model-Based Policy Optimization]] — train a policy on short model rollouts started from real-buffer states
- [[Model-Based Reinforcement Learning]] — learned dynamics used for planning or synthetic data, with trade-offs on when it pays off
- [[Inverse Dynamics Model]] — predicts the action(s) linking a current state to a (future) state; reward-free
- [[Task as MDP]] — each task is a tuple of state/action spaces, initial distribution, dynamics and reward
- [[Task Identifier]] — index, language, video or goal that tells the policy which task to do
- [[Task Conditioning]] — feeding the identifier to the policy and critic, which makes multi-task RL a single MDP
- [[Multi-Task Reinforcement Learning]] — one conditioned policy and Q-function across many MDPs
- [[Multi-Task Learning]] — training one model across tasks to share structure and amortize data
- [[Multi-Task Imitation Learning]] — BC loss averaged over tasks, with a prompt-conditioned policy
- [[Stratified Task Sampling]] — minibatches with an equal share of each task for lower-variance gradients
- [[Per-Task Replay Buffer]] — separate buffers per task to balance sampling, which blocks data sharing without relabeling
- [[Hindsight Relabeling]] — relabel stored experience with another task's ID and reward
- [[Hindsight Experience Replay]] — relabeling with achieved states as goals in goal-conditioned RL
- [[Goal-Conditioned Reinforcement Learning]] — task identifier is a goal state, reward is negative distance
- [[Vision-Language-Action Model]] — transformer policies that take images and a task string and output actions

## Connections to Other Lectures
- **Lecture 11 (Model-Based RL):** this lecture completes it with the synthetic-data (MBPO) use of the model, versus planning.
- **Lecture 02 (Imitation Learning):** the multi-task BC loss is lecture 02's objective averaged over tasks.
- **Lectures 05-07 (off-policy AC, Q-learning, offline RL):** hindsight relabeling needs an off-policy learner and a replay buffer.
- **Lecture 08 (Reward Learning):** relabeling needs an evaluable (or learned) reward for the new task.
- **Lecture 13 (Meta-RL):** next lecture: adapting to new tasks quickly, where the task descriptor may contain data about the task (in-context learning).
- **Lecture 14 (Exploration):** HER is a way to relieve sparse-reward exploration.
- **Lecture 15 (Hierarchical RL and IL):** handles high-level tasks like "clean the kitchen".
- **cs4756:** overlap on multi-task and goal-conditioned imitation. **cs336 / cme295 lecture 04:** prompt-conditioned SFT as multi-task imitation.

## Open Questions
- How should one choose which tasks $j$ to relabel a trajectory with, beyond random or high-reward heuristics?
- Can relabeling work when dynamics differ between tasks (for example different robot embodiments)?
- How should the amount of synthetic versus real data be set as a function of model accuracy?
- When does one flat prompt-conditioned policy stop scaling to higher-level, longer-horizon tasks?
- Can video generative models make model-based RL work from image observations?
