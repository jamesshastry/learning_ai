---
type: Lecture Notes
title: "RL for Robots: Autonomous Learning"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "16"
video: https://youtube.com/watch?v=rbaWQQLrzl0
slide_url: https://cs224r.stanford.edu/spring_2025/slides/16_cs224r_autonomy_2025.pdf
tags: [reinforcement-learning, robotics, autonomous-rl, reset-free-learning, forward-backward-rl, single-life-rl, reward-learning, vision-language-models]
timestamp: 2025-05-23T00:00:00Z
---

# RL for Robots: Autonomous Learning

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=rbaWQQLrzl0)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/16_cs224r_autonomy_2025.pdf)

## TL;DR
Standard RL quietly assumes an `env.reset()` between episodes, which exists only in simulation. On a physical robot, a human has to put the mug, door or towel back every time, so even trial-and-error learning is not autonomous. Chelsea Finn (slides adapted from Archit Sharma) defines autonomous RL: initialize once, then learn with no resets, or only rare ones. It can be judged by lifetime reward (a Mars rover) or by the quality of the final deployed policy (a robot chef). Simply lengthening episodes with SAC fails for two reasons, drift away from good states and collapse of the state distribution. The lecture then covers three remedies. Forward-backward RL learns a reset policy. MEDAL has the backward policy return to the demonstration state distribution. Task-cycle methods practice whichever task makes sense from the current state, with a VLM optionally proposing tasks. The last part covers single-life RL, where an agent with prior data must adapt within one test-time episode, by being pulled back toward familiar states or by adapting in a pre-trained skill space.

## Key Takeaways
- **The reset is the hidden human in "autonomous" RL.** RL needs thousands of trials, and each one requires someone to restore the initial state distribution. Examples shown include a hockey-puck robot, a door-closing robot and a towel-folding robot. Eliminating this supervision lets robots train with minimal human help and collect more data, which may in turn help reliability and generalization.
- **Two evaluation notions.** Deployed policy evaluation is $J(\pi)=\mathbb{E}_{s_1\sim p(s_1),a_t\sim\pi}[\sum_t r(s_t,a_t)]$, the quality of the learned policy. Continuing policy evaluation is the average reward over the lifetime, $\lim_{H\to\infty}\mathbb{E}[\frac1H\sum_{t=1}^H r(s_t,a_t)]$, with the expectation taken over the learning process itself. The first suits a robot chef and the second a Mars rover.
- **Just increasing $H$ does not work.** SAC on a simple fish-navigation task learns well at 1k-step episodes and degrades as episodes grow to 2k, 10k, 50k and 100k steps. The two causes are (1) exploration drifting the agent far from good states and (2) the replay buffer's state distribution collapsing around the goal, so the policy never sees states along the optimal path.
- **Forward-backward RL: learn to undo the task.** Alternate a forward policy $\pi_f$ (reward $r_f$) with a backward policy $\pi_b$ (reward $r_b$ for reaching $\rho_0$) with no resets. At test time, discard $\pi_b$. It is simple, but the backward policy is ultimately thrown away.
- **MEDAL changes the backward target.** A discriminator is trained to separate demo states from policy states and serves as $r_b$. The backward policy therefore returns to the expert state distribution, not just the start state. This tackles both challenges and gives the forward policy diverse start states.
- **Task cycles generalize forward-backward.** A task-conditioned policy $\pi(\cdot|s,z)$ practices whichever task $z$ is feasible from the current state (for example, if you dropped the cup, practice picking it up). Choosing tasks is an open problem. One option is to ask a VLM, as in SOAR.
- **Single-life RL targets deployment-time failure.** With prior data, the agent has one episode in a novel out-of-distribution scenario. Vanilla test-time fine-tuning gets stuck in unrecoverable states. Helpful ideas are to steer RL toward familiar states and to adapt in a high-level skill space (or via LLM or VLM reasoning) rather than in raw action or weight space.

## Detailed Notes

### Motivation: Why Aren't Robots Autonomous Already? [00:00–07:57]
- Imitation learning mimics expert demonstrations. RL practices by trial and error, which sounds autonomous because the agent learns from its own experience, but it is not fully autonomous on real robots.
- Setup: learn a policy $\pi$ to go from the initial state distribution $\rho_0$ to a goal region $\rho_g$. The loop is to execute actions from $\pi$, observe data, update $\pi$ and repeat, with each trajectory of length $H$.
- The open question is how to get from the end of one trajectory to the start of the next. In simulation you run 1,000 steps and call `env.reset()`, a "friendly utility" that cannot be applied to the physical world.
- Examples: a mobile robot or autonomous vehicle that makes a wrong turn on the way to the basketball court and must get back; a manipulator that knocks the mug out of reach while learning to grasp it; a mobile manipulator shelving books.
- RL needs many attempts (the slides say "several thousands of trials"), so each trial implies a human or other intervention. Shown videos: a robot hitting a hockey puck into a goal while a researcher resets it, a person closing doors so a robot can learn to open them, and Archit Sharma resetting a towel-folding robot. The cited papers include Yahya et al. 2016, Chebotar et al. 2017 and Sharma et al. 2023.

### Defining Autonomous RL and Evaluation [07:57–16:03]
- One tempting fix is to increase $H$, so there are fewer resets and less human supervision, while using the same RL algorithms.
- **Autonomous RL:** initialize the environment once, then let the agent interact with no resets. The constraint can be relaxed to occasional, low-frequency resets (for example when $H$ is very large).
- Two things we might care about:
  - **Deployed policy evaluation** (quality of the learned policy): $J(\pi)=\mathbb{E}_{s_1\sim p(s_1),a_t\sim\pi}[\sum_t r(s_t,a_t)]$. Sample a start state from $\rho_0$, follow $\pi$ and sum (possibly discounted) rewards. Example: a robot chef trained, then deployed repeatedly for customers.
  - **Continuing policy evaluation** (reward accumulated over a lifetime, also called average-reward RL): $\lim_{H\to\infty}\mathbb{E}\big[\frac{1}{H}\sum_{t=1}^{H} r(s_t,a_t)\big]$. The expectation is over the learning process itself, not a single fixed policy. Example: a Mars rover collecting scientific data, where behavior during learning is what matters.
- Q&A on the expectation: a single lifetime could just be run and measured, but runs vary with the environment and with batch sampling. To judge the algorithm, you average over multiple runs.
- Why it matters: robots should operate and train with minimal supervision. RL on real robots is a promising path to high success rates and reliability compared with imitation learning, and autonomy unlocks more data, which may unlock greater generalization.

### Why Standard RL Fails Without Resets [16:03–22:19]
- Experiment: run SAC with longer and longer training episodes on a simple fish-control task (navigate to a position). The y-axis is deployed-policy reward after training. At 1,000-step episodes it learns. At 2x length it does worse, at 10x it does worse again, and at 50k and 100k steps it barely learns.
- **Challenge 1, exploration drift.** One mistake can send the agent to a part of state space that is hard to recover from, far from the optimal state distribution $\rho^*$ (the states visited by a good start-to-goal policy). In episodic learning you can always retry from $\rho_0$, but in non-episodic learning you continue from where you left off.
- **Challenge 2, state distribution collapse.** Even if the agent reaches the goal and gets reward, it may stay there. The replay buffer then concentrates around the goal and holds no data from the states that lead to it, so the agent never learns what to do along the path from start to goal and never gets a good policy.
- With frequent resets from $\rho_0$, learning succeeds.

### Forward-Backward RL [22:19–28:00]
- Key idea: learn a policy to reset. A **forward policy** $\pi_f$ does the task and a **backward policy** $\pi_b$ undoes it.
- Algorithm (FBRL, Han et al. 2015; Eysenbach et al., "Leave No Trace"):
  1. Initialize $\pi_f$ and $\pi_b$, and sample an initial state once.
  2. Repeat: roll out $\pi_f$ for $H$ steps, update $\pi_f$ with $r_f(s,a)$ (the task reward). Then roll out $\pi_b$ for $H$ steps and update $\pi_b$ with $r_b(s,a)$, which rewards reaching $\rho_0$.
  3. No resets, or very infrequent ones, as insurance against truly stuck states.
- Any RL algorithm can do the updates. At test time, discard $\pi_b$ and deploy $\pi_f$.
- Design notes: the simplest choice is a fixed $H$ per phase. One could run longer at first, because the backward policy has nothing to do until the forward policy moves anywhere. If the process is autonomous the step count matters less, since "you can go to sleep while your robot is trying to learn".
- Q&A: sharing between the policies is limited in practice. You can share an image encoder or relabel replay data, but the two policies learn quite different things.
- Pros and cons: simple, but the backward policy is ultimately useless, which is somewhat wasteful. Three alternatives follow: (1) reset to the expert state distribution, (2) practice a cycle of tasks, (3) set up a task that can be repeated indefinitely.

### MEDAL: Resetting to the Expert State Distribution [28:00–42:18]
- Motivation: going back all the way to $\rho_0$ each time is limiting. The agent also needs to act well along the whole expert state distribution, and starting from a wider set of states can improve sample efficiency even in episodic settings (the slides cite Kakade and Langford 2002).
- **MEDAL (Matching Expert Distributions for Autonomous Learning)** makes two changes to FBRL:
  - It is given a small set of demonstrations (step 0).
  - $r_b(s,a)$ is a learned reward for matching the demonstration state distribution. A discriminator is trained to tell demo states from policy states, as in the reward-learning lecture, and $\pi_b$ is trained to fool it. Step 6 is to update the learned reward each iteration.
- The backward policy avoids the state-distribution collapse (challenge 2) and keeps the agent from drifting (challenge 1). Demos can also be added to the replay buffers of both policies.
- Q&A: why doesn't $\pi_b$ just stay at the goal, which is in the demos? The reward is a state-distribution matching objective, a divergence between the backward policy's state distribution and the demo distribution. If $\pi_b$ only visits the goal, the discriminator learns that goal-only states come from the policy, and the reward drops.
- **EARL benchmark** (Sharma*, Xu* et al., ICLR 2022): the agent gets a reset only every 200k steps, and evaluation measures performance from $\rho_0$. Compared methods: SAC non-episodic with no backward policy (poor), an oracle SAC with frequent resets (good), R3L (state-novelty perturbation), VaPRL (goal curriculum), FBRL and MEDAL. The takeaway is that algorithms designed for the reset-free setting beat ones that are not. On the simple cup-grab task they perform similarly, while on harder tasks such as door closing FBRL and MEDAL do best, and novelty or goal-curriculum methods lag.
- Demos come from teleoperation on real robots (puppeteering rigs, VR controller, 3D mouse or keyboard) or from scripted or pre-trained RL policies in simulation.
- Terminology: "episodic" is the usual RL setting of try, reset, try again. "Non-episodic" or "reset-free" is one long learning process.
- Difficulty mismatch: in door closing the forward task is to close the door and the backward task is to open it. Depending on where the arm starts, the backward task can be much harder, so the two policies learn at different rates. A backflip is similar, since standing up is easier than flipping. Real-robot time-lapses show vanilla FBRL (demo-initialized, VLM-provided rewards) and MEDAL (demo-initialized, learned rewards). If the forward policy misses, the backward policy has little to do.
- Real-world rewards also have to be automatic, hence VLM or learned rewards, so a run can go overnight. If neither policy is good, bootstrapping is hard. One mitigation is demonstrations for both the forward and backward tasks. These methods are still in the research stage and not used by robot companies today.

### Autonomous RL with Task Cycles [42:18–53:30]
- Generalize from forward and backward to a graph of tasks. Coffee example: Task 1 is to put the cup in the machine, and if it is dropped, Task 2 is to pick the cup up. On success, advance to Task 3 (replace the cup), then Task 4 (clean up a spill), and so on. Which tasks are feasible depends on the current state.
- Algorithm:
  1. Initialize a task-conditioned policy $\pi(\cdot|s,z)$.
  2. Repeat: propose a task $z_i$ to practice from the state $s$, roll out $\pi(\cdot|s,z_i)$ for $H$ steps, and update $\pi$ with $r(s,a,z)$. An on-policy method updates for the practiced task, while an off-policy method can update for any task.
  3. No or very infrequent resets. At test time, deploy the multi-task policy.
- This requires a reward function for every task. Examples:
  - Gupta et al. 2021 (reset-free dexterous manipulation via multi-task learning): practice picking up an object from the hand, then flipping and rotating it, depending on the state.
  - Smith et al. 2021 (legged robots that keep learning): practice walking forward, walking backward and getting back up.
  - A 7-stage wrench-screwing task, which also runs the "put the wrench back" task.
- It helps with imbalance, since you keep practicing something sensible when the forward policy has not yet changed the state.
- **Selecting tasks** is an open research question. One approach is to hand-define the tasks and the task graph. Another is to ask a VLM what can be done in the scene (open the toy microwave, pick up the banana, but not "pick up the carrot" if it is absent). This is **SOAR** (Zhou, Atreya et al.), which uses a hierarchical method. It generates a goal image with an image-editing diffusion model and trains the policy to reach that image. Image goals make reward definition easier, since the reward can be closeness to the goal image.
- Q&A on hierarchical RL: the task proposer resembles a high-level policy but has a different purpose. It proposes many things worth practicing to learn broadly, whereas a high-level policy picks the next subtask toward a long-term objective.
- Option 3 is to set up a repeatable task (the slides show napkin folding for businesses) and has seen little research. All of the above aim for a good final policy, as opposed to the Mars rover case where lifetime reward matters.

### Single-Life Reinforcement Learning [53:30–01:02:40]
- Motivation: after deployment, things go wrong despite preparation. Humans adapt in a split second (a clip shows a person fixing a misaligned key in a door lock).
- Comparison of settings: episodic RL trains from $\rho_0$ repeatedly and deploys once. Reset-free RL practices without resets and then deploys. **Single-life RL (SLRL)** gives prior training data from a train environment, then one "life" to autonomously finish the task in a novel, out-of-distribution test scenario (Chen, Sharma, Levine, Finn, "You Only Live Once", NeurIPS 2022). Example: train on flat ground, then meet an unseen obstacle.
- Naive baseline: keep fine-tuning with TD updates or policy gradient at test time. The policy gets over the first obstacle, then flips onto its back and stays stuck, since it cannot reach unseen states without intervention.
- **Idea 1, guide toward familiar states.** When stuck, run RL updates to return to good states from prior data rather than toward the goal. In the demo the agent eventually gets back on its feet and reaches the goal.
- **Idea 2, leverage pre-training.** Adapting weights or low-level actions has limited reach. Adapting in a space of pre-trained skills (for example "walk forward" and "get up") means trying different strategies rather than different actions. Pre-trained LLMs or VLMs might supply common-sense reasoning about what to try.
  - Low-level adaptation: RMA (Kumar, Fu, Pathak, Malik, RSS 2021), a policy adapted from recent history, which handles small shifts such as new terrains.
  - High-level adaptation: Chen et al., "Commonsense Reasoning for Legged Robot Adaptation with Vision-Language Models" (ICRA 2025). With context and different strategies (move left, back up), a legged robot navigates obstacles it has never seen. A policy that just repeats "go forward" would never escape.
- Q&A on safety: autonomous learning can cause safety-critical failures (falls that damage a legged robot, dropped glasses, hard impacts). Options are to learn a notion of risk and a recovery policy that returns to safer states, or to constrain the controller directly (torque or temperature limits, a bounding box). Learning safety requires examples of failure, which makes it tricky. A VLM could also supply common-sense behavior around people, such as waiting instead of walking into them.

### Summary [01:02:40–01:05:35]
- Standard RL does not give robots autonomy because of resets. Autonomous RL has two instances (lifetime reward and final policy quality). The algorithms covered are the backward policy, the task graph and single-life RL. Next lecture is a guest lecture by Ashish Kumar (Tesla Optimus) on sim-to-real. Homework 4 and the project milestone were also due.

## Notable Quotes
- "We can't kind of reset the physical world to our own will." [05:14]
- "He's probably doing more work than the robot is right now as it attempts to do this." [07:31]
- "You can go to sleep while your robot is trying to learn." [26:51]
- "Even though it's running reinforcement learning... it isn't able to recover from these kinds of states that it hasn't seen before without interventions." [57:32]
- "These works are still certainly in the research stages... This is not something that robot companies are using today." [41:56]

## Concepts Introduced
- [[Autonomous Reinforcement Learning]] — learning with a single initialization and no (or rare) environment resets
- [[Reset-Free Reinforcement Learning]] — non-episodic training in one long learning process
- [[Deployed Policy Evaluation]] — judging the learned policy by its return from the initial state distribution
- [[Continuing Policy Evaluation]] — average reward accumulated over the agent's lifetime
- [[State Distribution Collapse]] — replay data concentrating near the goal and missing states along the path
- [[Forward-Backward Reinforcement Learning]] — alternating a task policy with a learned reset policy
- [[Matching Expert Distributions for Autonomous Learning]] — MEDAL, a backward policy rewarded for matching demo states
- [[EARL Benchmark]] — autonomous RL benchmark with resets only every 200k steps
- [[Task-Cycle Autonomous Learning]] — practicing a state-appropriate task from a graph of tasks
- [[Task Proposer]] — a model or VLM that suggests which task to practice next
- [[Single-Life Reinforcement Learning]] — adapting within one test-time episode using prior data
- [[Adaptation in Skill Space]] — switching among pre-trained skills rather than retuning actions
- [[Rapid Motor Adaptation]] — low-level adaptation to new conditions from recent history
- [[Recovery Policy]] — a learned policy that returns to safer or familiar states
- [[Soft Actor-Critic]] — the off-policy RL algorithm used as the base learner in these experiments

## Connections to Other Lectures
- **Lecture 02 (Imitation Learning):** MEDAL uses a small set of demonstrations (often teleoperated) as the target state distribution.
- **Lectures 04-06 (Actor-Critic, Off-Policy AC, Q-Learning):** SAC and replay buffers are the base learners, and their data distribution is what collapses without resets.
- **Lecture 08 (Reward Learning):** The MEDAL backward reward is a discriminator trained against policy states, and VLM-provided rewards make real-world runs autonomous.
- **Lecture 12 (Multi-Task and Goal-Conditioned RL):** Task cycles use a task-conditioned policy and goal-image rewards.
- **Lecture 14 (Exploration):** Drift is exploration's downside in non-episodic settings, and novelty-seeking (R3L) is a baseline.
- **Lecture 15 (Hierarchical RL):** The task proposer is similar to but distinct from a high-level policy.
- **Lecture 17 (Ashish Kumar, sim-to-real):** The next lecture, where simulation provides the resets this lecture does without.
- **cs4756 (Cornell Robot Learning):** overlap on real-robot RL and imitation learning. **cs329a:** VLM and LLM reasoning used for task proposal.

## Open Questions
- How should a robot choose which task to practice at a given state, and can a VLM proposer be reliable without a hand-defined graph?
- How can forward and backward policies be balanced when one task is much harder than its reverse (door closing versus opening, backflip versus standing)?
- How can safety be learned without examples of failure, and how much constraint can be put in the controller instead?
- Can single-life adaptation scale beyond locomotion to long-horizon manipulation with reliable LLM or VLM reasoning?
- When will these research-stage methods be practical enough for deployed robot systems?
