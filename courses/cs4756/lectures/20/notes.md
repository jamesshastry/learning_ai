---
type: Lecture Notes
title: "Review for Prelim"
course: CS 4756 Robot Learning
university: Cornell
lecture_id: "20"
slide_url: https://drive.google.com/file/d/1-LTzmVwV9hMXqVgZpByaBhlcMScnHnC5/view?usp=sharing
tags: [prelim-review, mdp, imitation-learning, reinforcement-learning, policy-gradient, q-learning, model-predictive-control, perception]
timestamp: 2026-01-20T00:00:00Z
---

# Review for Prelim

**Course:** CS 4756/5756 Robot Learning
**Slides:** [Google Drive](https://drive.google.com/file/d/1-LTzmVwV9hMXqVgZpByaBhlcMScnHnC5/view?usp=sharing)

## TL;DR

This session consolidates the first half of the course ahead of the in-class prelim (April 9, Gates G01, 70 min, closed book with one double-sided letter-size cheat sheet, 20% of the grade). Coverage spans lectures up to 03/26: **Fundamentals** (degrees of freedom, MDP/POMDP, distribution shift), **Model-Free Decision Making** (behavior cloning and its O(εT²) bound, DAgger, RL basics with value/Q/advantage functions and Bellman equations, policy gradients via the log-derivative trick with causality and baselines, Q-learning, DDPG, actor-critic, SAC), **Model-Based Decision Making** (open- vs closed-loop control, MPC with planning/control horizons, cross-entropy optimization, potential-based reward shaping), and **Perception** (camera intrinsics/extrinsics, projection ambiguity, point clouds vs voxels/mesh, PointNet++, multimodal fusion, transfer learning). Students should master problem formulations, pseudocode (BC, DP, model-free RL, MPC), key derivations, and important hyperparameters and their effects.

## Key Takeaways

1. An **MDP** is the tuple ⟨S, A, P, R⟩; a **POMDP** adds an observation space Ω and observation model O when the true state is not directly observable. The Markov assumption: given sₜ and aₜ, the reward rₜ and next state sₜ₊₁ are independent of the past.
2. **Distribution shift** comes in three flavors distinguished by which factorization stays fixed: **covariate shift** (P(x) changes, P(y|x) fixed), **label shift** (P(y) changes, P(x|y) fixed), and **concept shift** (P(y|x) changes, P(x) fixed).
3. **Behavior cloning** maximizes demonstration log-likelihood but compounds errors, giving a worst-case cost bound of **O(εT²)** over horizon T; **DAgger** fixes distribution shift by iteratively rolling out the learner, querying the expert on visited states, and aggregating data.
4. **Value/Q/advantage functions** and the **Bellman consistency/optimality equations** are the backbone of RL. Value iteration tracks only V; policy iteration alternates policy evaluation and improvement, tracking both π and V.
5. The **policy gradient** follows from the log-derivative trick: ∇J(θ) = E[∇log p_θ(τ) R(τ)]. **Causality** (reward-to-go) and **baselines** reduce variance without introducing bias.
6. Algorithm taxonomy: **Q-Learning** and **DDPG** are off-policy with deterministic policies; **REINFORCE** is on-policy stochastic; **Actor-Critic** can be either; **SAC** is off-policy stochastic with entropy-maximizing exploration. Off-policy learners reuse data from a different behavior policy; a **target network** with Polyak averaging (φ_targ ← ρφ_targ + (1−ρ)φ) stabilizes bootstrapped targets.
7. **MPC** repeatedly plans over a planning horizon H_p and executes over a control horizon H_c (H_c ≤ H_p ≤ T); closed-loop replans with feedback while open-loop plans once. **Cross-entropy optimization** iteratively refits a sampling distribution to elite action sequences.
8. **Potential-based reward shaping** F(s,a,s') = γΦ(s') − Φ(s) is the only shaping form guaranteed to preserve the optimal policy π*.
9. **Perception:** the camera matrix M = K[R|T] has 5 (intrinsic) + 3 (rotation) + 3 (translation) = 11 DoFs. RGB gives a ray with unknown depth d (projection ambiguity); depth/point clouds resolve 3D location. **Point clouds** are unordered sets requiring permutation-invariant models (PointNet++).

## Detailed Notes

### Prelim Logistics [Slides 1–6]

- **Time:** April 9 at 10:10 am, in-class, 70 minutes. **Location:** Gates G01 (the classroom).
- **Weight:** 20% of the grade. **Format:** closed book; one double-sided letter-size (8.5 × 11 in) cheat sheet allowed.
- **Structure:** 10 multiple-choice questions, 2 short questions, 3 long questions (similar to written questions in assignments).
- **Coverage:** lectures up to 03/26 — Fundamentals of Robotic Control, Markov Decision Processes, Imitation Learning, Model-Free RL, Model-Based RL & Inverse RL, and Perception (camera models, grasp detection, visuomotor learning).
- **Preparation:** understand problem formulations, pseudocodes (BC, DP, model-free RLs, MPC), how to derive key results, and important hyperparameters and their effects. Practice questions were run live via PollEv.

### Fundamentals — Degrees of Freedom & Control [Slides 7–10]

- **Degrees of Freedom (DoF):** the number of independent parameters that define a mechanical system's configuration/state. A 2D point has 2 DoFs, a 2D line segment has 3 DoFs, a 3D rigid body has 6 DoFs (translation + roll/pitch/yaw). DoF is counted from joint types and kinematic structure (e.g., Franka Emika Panda, UR3 arms; end effectors: parallel-jaw gripper, suction cup, dexterous hand).
- **Control pipeline:** Sensors → State Estimation → Modeling & Prediction → Planning → Control → Actuators. **Control objectives:** position control, velocity control, torque control.

### Fundamentals — Distribution Shift & Generalization [Slides 11–13]

Three types of distribution shift, each defined by which conditional/marginal stays fixed:

| Type | Fixed | Changes |
|---|---|---|
| **Covariate Shift** | P(y\|x) equal train/test | P(x) differs (e.g., daytime vs nighttime driving) |
| **Label Shift** | P(x\|y) equal train/test | P(y) differs (e.g., sparse crosswalk vs crowded intersection) |
| **Concept Shift** | P(x) equal train/test | P(y\|x) differs (e.g., same image, different correct label) |

### Fundamentals — MDP and POMDP [Slides 14–16]

- **Markov Assumption:** conditioned on sₜ and aₜ, the reward rₜ and next state sₜ₊₁ are independent of the past. The state summarizes all past information sufficient to predict the future.
- **MDP:** tuple M = ⟨S, A, P, R⟩ — state space S, action space A, transition probability sₜ₊₁ ~ P(·|sₜ,aₜ), reward function rₜ = R(sₜ, aₜ, sₜ₊₁).
- **POMDP:** tuple M = ⟨S, Ω, A, P, O, R⟩ — adds observation space Ω and observation probability oₜ ~ O(·|sₜ) when the robot cannot directly observe the true state.

### Fundamentals — Simulation Representations [Slides 17–18]

- **Visual Mesh vs Collision Mesh:** the visual mesh is detailed and used for rendering; the collision mesh is simplified and used for physics.
- **URDF (Unified Robot Description Format):** widely used for control and simulation. Describes each link with visual, collision, and inertial elements, and joints connecting parent/child frames (joint axis in the joint frame, joint origin relative to the parent frame).

### Model-Free Decision Making — Imitation Learning [Slides 19–23]

- **Behavior Cloning (BC):** given expert dataset D = {(sᵢ, aᵢ)}, train π_θ(aₜ|sₜ) to maximize likelihood: θ* = argmax_θ Σ_{(s,a)∈D} log π_θ(a|s).
- **Analysis / O(εT²) bound:** with cost c(sₜ,aₜ) = 0 if aₜ = π*(sₜ) else 1, and assuming π(a ≠ π*(s)|s) ≤ ε for all s in D_train, the expected trajectory cost is bounded by εT + (1−ε)ε(T−1) + (1−ε)²ε(T−2) + ⋯ — T terms each O(εT), giving a total **O(εT²)**. Errors compound because a mistake takes the agent off the training distribution.
- **DAgger (Dataset Aggregation):** initialize with a (possibly BC) policy π₁ and empty buffer D. For i = 1…N: roll out πᵢ in the real world to collect a rollout Dᵢ = {s₀,a₀,s₁,a₁,…}, query the expert for optimal actions on learner states Dᵢ = {s₀,π*(s₀),s₁,π*(s₁),…}, aggregate D ← D ∪ Dᵢ, train π_{i+1} ← Train(D). Select the best policy in π_{1:N+1}. This directly addresses BC's distribution shift.

### Model-Free RL — Value, Q, and Advantage Functions [Slides 24–28]

- **Definitions (discounted return):** V^π(s) = E[Σ γᵗ R(sₜ,aₜ) | s₀ = s, P, π]; Q^π(s,a) = E[Σ γᵗ R(sₜ,aₜ) | s₀ = s, a₀ = a, P, π].
- **Bellman Consistency (translate V^π ↔ Q^π):** V^π(s) = E_{a~π(·|s)}[Q^π(s,a)]; Q^π(s,a) = R(s,a) + γ E_{s'~P(·|s,a)}[V^π(s')].
- **Bellman Optimality (translate V* ↔ Q*):** V*(s) = max_a Q*(s,a); Q*(s,a) = R(s,a) + γ E_{s'~P(·|s,a)}[V*(s')].
- **Advantage function:** A^π(s,a) = Q^π(s,a) − V^π(s) — how much better a specific action a is in state s than average; used as the multiplier in the policy gradient.
- **Value Iteration vs Policy Iteration:** value iteration initializes V₀, repeatedly computes V_{i+1} via the Bellman equation, then extracts a policy — it **tracks only the value function**. Policy iteration initializes π₀, alternates policy evaluation (compute V^{π_i}) and policy improvement (compute π_{i+1}) — it **tracks both policy and value function**.

### Model-Free RL — Policy Gradients [Slides 29–33]

- **Direct policy differentiation:** objective J(θ) = E_{τ~p_θ(τ)}[R(τ)] = ∫ p_θ(τ)R(τ)dτ. Using the **log-derivative trick** ∇_θ log p_θ(τ) = ∇_θ p_θ(τ)/p_θ(τ), the **Policy Gradient Theorem** gives ∇_θ J(θ) = E_{τ~p_θ(τ)}[∇_θ log p_θ(τ) R(τ)].
- **REINFORCE:** initialize π_θ; while not converged, collect N rollouts under π_θ, compute the gradient ∇̂J(θ) = (1/N) Σᵢ [(Σₜ ∇_θ log π_θ(aᵢ,ₜ|sᵢ,ₜ))(Σₜ R(sᵢ,ₜ,aᵢ,ₜ))], update θ ← θ + α ∇̂J(θ).
- **Causality (reward-to-go):** the policy at t' cannot affect reward at time t when t < t', so the inner reward sum starts at t' = t (reward-to-go), reducing variance.
- **Baselines for variance reduction:** subtract a baseline bᵢ,ₜ constant with respect to the action aᵢ,ₜ from the reward-to-go; this reduces variance without adding bias.

### Model-Free RL — Q-Learning, DDPG, Actor-Critic, SAC [Slides 34–44]

- **Fitted Q-Value Iteration:** given dataset D = {(sᵢ,aᵢ,s'ᵢ,rᵢ)}, set targets yᵢ = R(sᵢ,aᵢ) + γ max_{a'} Q_θ(s'ᵢ,a') and fit θ = argmin_θ ½ Σ (Q_θ(sᵢ,aᵢ) − yᵢ)². Because the transition to s'ᵢ is independent of π given (sᵢ,aᵢ), this is an **off-policy learner**.
- **Online Fitted Q / UTD ratio:** interleave collecting N_data samples into the replay buffer and training for N_update steps. The **Update-to-Data (UTD) ratio** = N_update / N_data.
- **Exploration with Q-values:** greedy final policy takes argmax_a Q_θ(s,a). **Softmax (Boltzmann)** action selection π_e(a|s) = exp(Q_θ(s,a)/λ) / Σ_{a'} exp(Q_θ(s,a')/λ), with temperature λ. As λ → 0 it approaches greedy/deterministic; as λ → ∞ it approaches uniform random exploration. Q-Learning pseudocode uses π_e to collect data and updates θ on minibatches from D.
- **On-policy vs Off-policy:** an on-policy learner learns the value of the policy it carries out; an off-policy learner can learn using data generated by a different behavior policy.
- **Target Value Network:** a separate target network Q_{φ_targ} computes bootstrap targets and is "slowly" updated via **Polyak averaging** φ_targ ← ρφ_targ + (1−ρ)φ (ρ close to 1). Stabilizes training.
- **DDPG:** off-policy actor-critic with a **deterministic** policy. Collect with exploration policy π_e; set yᵢ = R(sᵢ,aᵢ) + γ Q_{φ_targ}(s'ᵢ, π_{θ_targ}(s'ᵢ)); update φ (critic) by regression to y; update θ (actor) by maximizing Q_φ(sᵢ, π_θ(sᵢ)) (the value is differentiable w.r.t. the action); update both target networks by Polyak averaging. It is off-policy because it approximates the argmax in Q-learning with the learned π_θ / π_{θ_targ}.
- **Off-Policy Actor-Critic:** collect under π_θ into replay buffer; fit Q̂^π_φ to yᵢ = R(sᵢ,aᵢ) + γ Q̂^π_φ(s'ᵢ, a'ᵢ) with a'ᵢ ~ π_θ(·|s'ᵢ); estimate ∇̂J(θ) = (1/N) Σ ∇_θ log π_θ(aᵢ^π|sᵢ) Q̂^π_φ(sᵢ, aᵢ^π); update θ.
- **Soft Actor-Critic (SAC):** adds a bonus reward proportional to policy entropy, changing the objective to π* = argmax_π E[Σ γᵗ (R(sₜ,aₜ) + αH(π(·|sₜ)))], with trade-off coefficient α > 0 encouraging more exploration. Soft value functions: V^π(s) = E_π[Q^π(s,a)] + αH(π(·|s)); Q^π(s,a) = E_π[R(s,a) + γV^π(s')].
- **Summary table:**

| Algorithm | Type | Policy | Hyperparameters | Exploration |
|---|---|---|---|---|
| Q-Learning | Off-policy | Deterministic | Sensitive | Epsilon-greedy / Softmax |
| DDPG | Off-policy | Deterministic | Sensitive | Noise-based |
| REINFORCE | On-policy | Stochastic | Stable | Implicit |
| Actor-Critic | Off/On-policy | Stochastic | Medium | Implicit |
| SAC | Off-policy | Stochastic | Medium | Entropy Maximization |

### Model-Based Decision Making — MPC [Slides 45–49]

- **Closed-Loop vs Open-Loop Control:** closed-loop replans N× using feedback (state sₜ) from the environment; open-loop plans once and only receives information at t = 0 (executing a₀:T−1 blindly).
- **MPC objective:** max over a_{t:t+H_p−1} of E[Σ_{t'=t}^{t+H_p−1} R(s_{t'},a_{t'}) | sₜ, a_{t:t+H_p−1}], with predicted transitions factorized as ∏ P(s_{t'+1}|s_{t'},a_{t'}). Uses a **planning horizon H_p** and a **control horizon H_c** with H_c ≤ H_p ≤ T. Longer horizons are "less uncertain, less greedy."
- **MPC loop:** at each t, observe sₜ, sample N action sequences, predict states with P_θ, evaluate returns R(τⁱ), select the best sequence a* = argmax R(τⁱ), execute over the control horizon a*_{t:min(t+H_c−1, T−1)}, advance t ← t + H_c.
- **Cross-Entropy Optimization for MPC:** initialize sampling distribution p₀(a_{0:T−1}) (uniform or Gaussian). For k = 0…K (usually K ≤ 3 suffices): sample N action sequences from p_k, predict/evaluate returns, rank them, pick the M elites (M < N) with highest values, and refit p_{k+1} to the elites. Return the top action sequence.

### Model-Based Decision Making — Reward Shaping [Slide 50]

- **Sparse vs dense rewards** and **potential-based reward shaping** (Ng, Harada, Russell 1999). Shaping adds F to the reward: R'(s,a,s') = R(s,a,s') + F(s,a,s'). A shaping function that **does not change π*** must have the form F(s,a,s') = γΦ(s') − Φ(s), where Φ(s) is a potential function (e.g., a "gravity potential" Φ(s) = 1/‖g − s‖²).

### Perception — Camera Models [Slides 51–54]

- **Camera intrinsic and extrinsic parameters:** a 3D world point maps to a 2D image point via the camera matrix M: P' = K[R | T][x y z 1]ᵀ. Intrinsics K and extrinsics (rotation R, translation T). **DoF count:** 5 (intrinsic) + 3 (rotation) + 3 (translation) = **11**.
- **Camera calibration examples:** static camera with onboard checkerboard, or onboard camera with static checkerboard. Chains of known transforms (robot base → wrist → checkerboard via kinematics) let you estimate K, R, T between the 3D point and 2D pixel.

### Perception — 2D/3D Representations [Slides 55–62]

- **Invariance vs Equivariance:** invariance means the prediction stays the same under a transformation of the input ("Cat" stays "Cat" under translate/scale); equivariance means the representation changes in a corresponding way (a bounding box translates/scales with the object).
- **Image-based 4-DoF Grasp Detection:** propose regions → crop → predict grasp angle/score per candidate → select high-scoring [x', y', γ] → combine with camera parameters and table distance z_table to recover the 4-DoF grasp [x, y, z, γ] → plan.
- **RGB vs Depth Image (projection ambiguity):** a pixel corresponds to a ray in 3D: [x y z]ᵀ = d K⁻¹ [x' y' 1]ᵀ. In an RGB image the distance d is unknown, so the 3D location is ambiguous; a depth image supplies d directly.
- **Point Cloud:** a set of 3D points in Euclidean space (no grid, no connectivity). Advantages: directly matches raw sensor signals, no discretization artifacts, memory efficient vs voxels, easier to fuse multiple views vs depth. Sourced from LiDAR or depth sensors; alternatives are depth images, meshes, voxels.
- **Understanding Point Clouds with Neural Networks:** key challenges are the **unordered point set** (model must be permutation invariant) and **invariance under geometric transformations** (rotations should not alter classification).
- **CNN vs PointNet++:**

| | CNN | PointNet++ |
|---|---|---|
| Inputs | Pixels on a 2D grid | Unordered points |
| Feature format | Feature maps (grid) | Point features (set) |
| Feature extraction | Shared convolution kernel | Shared MLP |
| Neighborhood | Kernel size | Radius |
| Downsampling | Stride / Pooling | Farthest point sampling |
| Building block | Convolutional layer block | Set abstraction layers |

### Perception — Visuomotor Learning [Slides 63–67]

- **Multimodal Fusion of Images:** an image [W,H,3] passes through conv layers → feature map [W',H',C'] → flatten + FC → feature vector [D] → action. Other modalities include goal image, segmentation mask [W,H,K], depth image [W,H]. Images sharing camera parameters map the same pixel to the same 3D point.
  - **Late Fusion:** each modality gets its own encoder, then concatenate feature vectors — each encoder extracts meaningful structure, fusion happens at the semantic level.
  - **Early Fusion:** concatenate raw modalities up front and process jointly — forces the model to process everything together, placing a high burden on learning.
- **Transfer Learning with Deep Neural Networks:** train on ImageNet, then for a small dataset (C classes) reinitialize and train only the final FC-C layer while freezing earlier layers; with a bigger dataset, train more layers. Use a **lower learning rate when finetuning** — about 1/10 of the original LR is a good starting point.
- **Pre-Trained Visual Encoders:** low-level features trained for vision tasks are often useful for visuomotor control. Pre-train a CNN on vision tasks, then **freeze** it (stop gradients) and train only the downstream MLP on robotics tasks.
