---
type: Lecture Notes
title: "Advancing Robot Intelligence with Reinforcement Learning"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "17"
video: https://youtube.com/watch?v=Hp1WBWghrak
slide_url: https://cs224r.stanford.edu/spring_2025/slides/17_rl_for_robotics.pdf
tags: [reinforcement-learning, robotics, sim-to-real, legged-locomotion, rapid-motor-adaptation, teacher-student, dagger, domain-randomization, dexterous-manipulation]
timestamp: 2025-05-28T00:00:00Z
---

# Advancing Robot Intelligence with Reinforcement Learning

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=Hp1WBWghrak)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/17_rl_for_robotics.pdf)

## TL;DR
Guest lecture by Ashish Kumar (the course website lists the topic as "RL for Robots: Sim-to-Real Transfer"). He first contrasts imitation learning (off-policy data, generalists) with the on-policy RL that has actually worked (specialists). RL's big wins (AlphaGo, LLM reasoning, robot dexterity) share two ingredients: well-specified rewards and scalable policy evaluation. In robotics, simulation is the closest stand-in for both. The core of the talk is two papers, both PPO in simulation followed by teacher-student distillation with DAgger. **Rapid Motor Adaptation (RMA)** gives blind quadrupeds a learned estimate of the environment ("extrinsics") from proprioceptive history, so one policy walks zero-shot on sand, oil, stairs and mud. **Egocentric-depth locomotion** couples depth vision directly to control with no terrain map and no predefined gait, and beats map-based methods on hard terrain. He then shows the same recipe on in-hand object rotation and drone flight, and on Tesla humanoids. He closes with what is still unsolved (manipulation needs better simulation and per-task rewards) and the hope of robots that exceed human ability, as AlphaGo did.

## Key Takeaways
- **Successful RL = on-policy data + good rewards + scale.** Imitation learning trains on cleaned human or off-policy data and yields generalists. RL learns from its own rollouts, positive and negative, and yields specialists. The three famous RL successes all had a programmatically checkable reward and could be rolled out and evaluated at massive scale.
- **Simulation turns robotics into those two ingredients.** With full simulator state, rewards are computable, and policy evaluation scales with compute. The remaining problem is sim-to-real: train in simulation, deploy on hardware zero-shot.
- **Give the policy the environment parameters in sim, then estimate them online.** Phase 1 trains a base policy with PPO that sees privileged "extrinsics" (mass, COM, friction, motor strength, terrain height) encoded into a latent $z_t$, under heavy randomization. Phase 2 trains an adaptation module to regress $z_t$ from the last 50 steps of states and actions.
- **DAgger-style distillation trains the student on its own distribution.** The student rolls out and the privileged teacher labels every step with the right latent, using plain supervised regression. This avoids rendering vision or estimating history during RL, which would be far slower.
- **Skip the explicit map.** A noisy metric terrain map destroys information the policy could have used. Feeding depth directly to a recurrent policy gave average distance 18.83 vs 1.09 (map-based) on stepping stones and 31.24 vs 6.74 on stairs.
- **No gait prior, so behaviors emerge.** The small robot learns hip abduction (sideways leg swing) to climb stairs, and learns footstep planning that steps only when needed.
- **Manipulation lags locomotion for two reasons.** Simulators cannot yet model deformables and rich contact quickly, and rewards must be hand-written per task. His bets are more compute for simulation (the Bitter Lesson) and, worst case, human-labeled rewards.

## Detailed Notes

### Imitation Learning vs the RL That Works [00:00–03:10]
- Framing: compare imitation learning that works with RL that works. This does not claim RL algorithms without these traits fail to exist.
- **Imitation learning** is used for pretraining vision-language models, video generation and image segmentation. It relies heavily on off-policy data, meaning data from humans or other sources unrelated to the policy being improved. It learns from curated good examples and gives generalists.
- **RL** delivered the best results in game playing (Go, simulated games), LLM reasoning beyond what imitation pretraining reaches, and robotics. The successful variants are on-policy. The policy being improved generates the data, and every rollout sample, good or bad, is usable. Negative data gives very precise behaviors. RL yields specialists, or specializes pretrained generalists.
- Not either/or. AlphaGo used imitation learning to warm-start self-play RL and search. LLMs use imitation pretraining before RL reasoning training.

### What RL Achieved and What Enabled It [03:10–06:00]
- AlphaGo exceeded the best human by finding behaviors humans had not seen. Reasoning RL (DeepSeek-R1) gives coherent, precise reasoning over long horizons. Robotics shows dexterity and reliability (rest of the talk).
- Two common ingredients for on-policy RL:
  1. **Well-specified rewards.** Go has a sparse, unambiguous win signal. R1 uses a rule-based reward that can be automated cleanly at scale.
  2. **Scalable policy evaluation.** Go rules can be put in simulation, which "scales beautifully with compute", converting compute into data. LLMs are rolled out on a cluster and scored automatically.
- These successes span roughly eight years yet share the same two ingredients.

### Zooming into Robotics: Simulation and the Sim-to-Real Gap [06:00–07:10]
- Simulation is the closest approximation to those ingredients. Full world state lets you compute rewards programmatically, and a physical problem becomes a digital one that scales with compute.
- Solving robotics in simulation is not solving it in the real world, so the focus is the sim-to-real challenge: train in sim, move to hardware. The results shown are three to four years old.
- Preview of results (RSS 2021): a blind quadruped on rocks, hidden stairs, grass, a slope, a construction site, mud and sand. All use the exact same weights, zero-shot, running on board.

### RMA Phase 1: Learning to Walk with Privileged Extrinsics [08:45–11:00]
- Paper: *RMA: Rapid Motor Adaptation for Legged Robots* (Kumar, Fu, Pathak, Malik).
- Treat simulation as the real world: everything is accessible. Train a base policy $\pi(a_t \mid x_t, a_{t-1}, z_t)$ in physics simulation.
- Instead of tuning to one scenario, **randomize** physical parameters (mass, COM, friction, terrain height, motor strength) and let the policy see them. An **environmental factor encoder** compresses the vector $e_t$ into a low-dimensional latent:
$$z_t = \mu(e_t), \qquad a_t = \pi(x_t, a_{t-1}, z_t)$$
  The policy is not blind to the environment: it knows what it is dealing with, and the whole system is trained end-to-end. The latent is called the **extrinsics** (about 8 dimensions vs 17–18 raw parameters, per the Q&A at [26:04]).
- Trained with **PPO** (about a billion samples) in simulation (Isaac Gym).
- Reward: ten terms. Forward and lateral velocity tracking specifies the task. Several energetics terms minimize work and ground impact. Stability and "hardware damage" terms are added because simulation has no notion of damage. These inject the biases needed for transfer. He admits this is "not very elegant".
- Reward balancing (Q&A [26:28]): no good method. In practice add one term at a time, see what is lacking and tune only the new coefficient. The result is probably not optimal.

### RMA Phase 2: Adaptation Module and Deployment [11:00–13:40]
- At deployment $e_t$ is unknown, and measuring it in a living room would not cover sand or mulch.
- **Key insight:** estimate extrinsics online from the history of states and actions. If a leg slips more than commanded, the gap between expected and measured motion reveals it. The adaptation module takes $(x_{t-50},a_{t-50}),\dots,(x_{t-1},a_{t-1})$ and outputs $\hat z_t$.
- Training the module: go back to simulation (ground truth and history are both available). Regress it onto the teacher's latent:
$$\mathcal{L} = \lVert \hat z_t - z_t \rVert^2$$
  The base policy is frozen, with weights copied over.
- This uses **DAgger**: the student's own rollouts produce the data distribution, and the teacher labels every step. DAgger recap from the Q&A [28:17]: initialize the module with random weights, roll out the phase-2 policy (early data is bad), supervise each step with the teacher's latent by supervised learning, roll out again, aggregate and repeat.
- Deployment asynchrony: the base policy runs at 100 Hz and the adaptation module at 10 Hz, because of onboard compute. Training ran both at 100 Hz in lockstep, yet performance did not drop.

### RMA Results and Analysis of the Adaptation Module [13:40–21:15]
- Indoor tests (all blind, proprioception history only): an oiled plastic tarp with plastic-wrapped feet, a 5 kg payload thrown on a 12 kg robot (the rated payload was about 3 kg), loose planks with moving footholds, foam, mattress, steps.
- **Ablation, adaptation off:** extrinsics estimated once at step 0 and frozen. With an 8 kg payload the robot tilts forward and fails to apply more torque or raise its clearance. On foam it fails to recover once stuck.
- **Inspecting the module:** plotting a gait diagram, front-right knee torque, and two latent dimensions ($z_1,z_5$ and $z_2,z_7$ for the payload event). When the foot slips or the payload lands, the gait shuffles, torque spikes, and the latent shifts. After the payload event the torque settles higher than before to balance the extra weight. The latents are not directly interpretable, but they clearly signal that something changed.
- Baselines:
  - **Robust policy (domain randomization without telling the policy):** a single blind policy trained for all conditions. More conservative, lower success, higher torque and jerk, since it must be aggressive everywhere.
  - **System identification:** predict physical parameters (friction, mass) explicitly. This is hard, and unnecessary for walking robustly. It does worse than RMA, and even below the robust policy.
  - **Real-world fine-tuning at test time:** roll out and improve on hardware. RMA instead behaves like **in-context learning**: the history is the context and "learning happens in the feed-forward pass", in fractions of a second.
  - **RMA without adaptation:** performance falls. The small gap between the privileged expert and the distilled RMA policy is the cost of deployability.
- Q&A highlights:
  - Continual real-world improvement forever is an open problem. A simpler path is to compress longer contexts so the policy remembers how it fixed a mistake.
  - Most successful sim-to-real policies use no history at all, only current state, since more information in sim lets the policy exploit the simulator, physics or reward. Example: with periodic pushes and a long context the robot becomes robust only when it expects the push, so you must randomize the push timing too.
  - Previous action as input matters: it carries the last command, giving smoothness and correction ("the next action needs to be higher"). Removing it would probably hurt.
  - Training phase 2 end-to-end with RL is possible with more compute but riskier for sim-to-real.

### Adding Vision: Egocentric Depth Without Terrain Maps [21:15–29:10, 29:10–38:20]
- Paper (CoRL 2022): *Legged Locomotion in Challenging Terrains using Egocentric Vision* (Agarwal*, Kumar*, Malik, Pathak).
- Why vision when blind works? Gaps, stepping stones and jumps need vision, and colliding with every stair is inelegant and wears hardware.
- **Typical approach:** a perception module builds an explicit elevation map that feeds a controller. The flaw is that you solve a hard problem (mapping), maps are noisy under non-rigid objects and pose drift, and the information lost cannot be recovered downstream. Training with injected noise is fine for slopes but fails when you must place a foot precisely at a gap.
- **Hypothesis:** tightly couple vision and control, with no explicit map.
- **Phase 1 (privileged):** the policy sees noise-free terrain height via scan dots $m_t$, plus proprioception $o_t$ and extrinsics $e_t$, through RNN encoders to latents, then an MLP head. PPO in Isaac Gym, reward = track velocity + minimize energy. Terrains: stairs, slopes, rough flat, gaps, stepping stones, discrete obstacles. Training is fast since no rendering is needed.
- **Phase 2 (egocentric depth):** render depth in simulation, and train a depth encoder (plus recurrent module) to regress phase-1 latents $\hat\gamma_t,\hat z_t$ with DAgger-style teacher supervision. The action head $\pi_1$ is copied and frozen. Doing this directly with RL would be an order of magnitude slower because depth rendering is expensive.
- **Deployment policy:** egocentric depth from an onboard camera, plus full proprioceptive history, through **RNNs** (a longer context than a feed-forward net, though RNNs are weak at very long horizons, hence the field's move to transformers; he did not ablate a transformer).
- **Emergent behavior:** stairs are 17–26 cm against a very short robot. With no gait or foot-trajectory prior, the robot learns to swing legs sideways (hip abduction). Footstep planning is also emergent and sparse, stepping only when needed.
- Demos: stepping stones in a living room, hiking trails, debris, slippery ground. Failed attempts retry with better strategies, which is again learning in context. Live demos at CoRL 2022 and CVPR 2022 (one with a padded foot dislodged, and it kept going).
- **Average distance traveled** (blind / map-based / ours): slopes 34.72 / 36.14 / 43.98, stepping stones 1.02 / 1.09 / 18.83, stairs 16.64 / 6.74 / 31.24, discrete obstacles 32.41 / 29.08 / 40.13. The gap grows on harder terrain. A noisy map is nearly as bad as blind, and on stairs worse than blind.

### Same Recipe, Other Embodiments: Hands and Drones [38:20–42:00]
- **In-hand object rotation** (Qi et al., CoRL 2022, "via Rapid Motor Adaptation"): one policy trained in sim and deployed zero-shot on objects from 5 g to 198 g, varying friction (ice ball to kiwi), COM above or below the finger, and shape (cube, cup, even an orange peel and an unseen adapter). Hypothesis: proprioceptive history acts as **contact detection**. When a finger is in contact the joint position fails to match the commanded action, which allows inference of object shape and size.
- **Drone flight:** one set of weights controls drones that differ by 4x in mass and 3x in arm length, estimating morphology online. It controls motor velocities directly, and stays stable after a tennis ball hits a propeller.

### What Is Left: Humanoids, Manipulation and the Road Ahead [42:00–49:40]
- Tesla humanoid progress: biped walking on hills and dancing (sim-trained, zero-shot, real-time and onboard). Getting the tenth behavior working is fast once the pipeline exists. Language-conditioned manipulation learned largely from egocentric human videos plus a little robot data. It is decent but not reliable.
- Why locomotion works and manipulation lags:
  1. **Simulation technology:** rigid-body contact is good enough for locomotion, but chopping vegetables or handling dough needs fast deformable simulation.
  2. **Rewards:** "track velocity" fully specifies locomotion and generalizes by randomizing terrain. A manipulation reward is per task (slice thickness for cutting, a different one for flour on dough), manual and non-scaling.
- Speculative bets: (a) simulation can improve with compute ("bet on compute", Sutton's Bitter Lesson: "general methods that leverage computation are ultimately the most effective, and by a large margin"). (b) A general reward model from a large understanding model could work, but RL exploits weaknesses (RLHF drifting out of distribution, R1 avoiding non-rule-based rewards). Worst case, humans label rewards, which scales because there are billions of them.
- Beyond human parity: electric actuators and silicon could enable abilities humans cannot reach. AlphaGo (sparse reward + lots of search/RL) already found behaviors beyond humans. Can robots exceed human capability?

## Notable Quotes
- "RL either gives you specialists or it helps you specialize pre-trained general models." [02:36]
- "The key idea that we will use here is we will estimate this online in fractions of a second at runtime." [11:18]
- "The RMA style is closer to in-context learning where you take the history of everything and then the learning happens in the feed forward pass itself." [20:28]
- "Most successful sim-to-real policies are actually the ones which don't have a history." [24:36]
- "If we are to learn from the bitter lesson, then compute would be the right bet to take." [46:46]

## Concepts Introduced
- [[Rapid Motor Adaptation]] — two-phase sim-to-real method that estimates environment latents online from state-action history
- [[Extrinsics Vector]] — compressed latent of privileged environment parameters (mass, friction, terrain) fed to the base policy
- [[Adaptation Module]] — history encoder that regresses the extrinsics at deployment
- [[Privileged Teacher-Student Distillation]] — train a teacher with simulator-only information, then distill into a deployable student
- [[DAgger]] — student rollouts labeled by the teacher at every step, aggregated for supervised learning
- [[Sim-to-Real Transfer]] — train in simulation, deploy zero-shot on hardware
- [[Domain Randomization]] — randomize physics and terrain so one policy covers many conditions
- [[System Identification]] — explicit estimation of physical parameters, shown to be unnecessary and weaker than learned extrinsics
- [[Proprioception]] — joint and contact history used as the main signal for adaptation and contact detection
- [[Map-Free Perceptive Locomotion]] — feed depth directly to the controller instead of a metric terrain map
- [[Emergent Gait and Footstep Planning]] — behaviors learned without a predefined gait, such as hip abduction on stairs
- [[Locomotion Reward Design]] — velocity tracking plus energetics and stability terms to bias toward transferable gaits
- [[Enabling Ingredients for On-Policy RL]] — well-specified rewards and scalable policy evaluation
- [[In-Hand Object Rotation]] — dexterous manipulation transferred zero-shot via the same RMA recipe
- [[Bitter Lesson]] — bet on general methods and compute, here applied to better simulation

## Connections to Other Lectures
- **Lecture 02 (Imitation Learning):** DAgger returns here as the student-training algorithm, and the opening IL vs RL contrast refers back to it.
- **Lectures 03–05 (Policy Gradients, Actor-Critic, Off-Policy AC):** PPO is the RL engine of both phase-1 policies.
- **Lecture 08 (Reward Learning) and 09/10 (RL for LLMs):** rule-based rewards in DeepSeek-R1, RLHF reward exploitation and the case for a learned general reward model.
- **Lecture 13 (Meta-RL):** RMA's history-conditioned adaptation is a form of in-context adaptation without gradient updates.
- **Lecture 16 (RL for Robots: Autonomous Learning):** real-world RL and reset-free learning contrast with the sim-only recipe here.
- **cs4756 (Cornell Robot Learning):** teacher-student distillation and DAgger overlap with its IL and sim-to-real material.
- **cme295 lecture 04 and cs336 lectures 15–16:** verifiable rewards and reward hacking parallel the reward discussion.

## Open Questions
- Can a policy keep improving online in the real world, beyond fixed-context in-context adaptation?
- How much would a transformer, or longer history, help over the RNN, given the exploitation risk in simulation?
- How should many reward terms be balanced beyond adding one at a time?
- Can simulators model deformables and contact fast enough for manipulation transfer?
- Can a general learned reward model resist exploitation, or must humans label rewards?
- Can robots exceed human capability using sparse rewards and search, as AlphaGo did?
