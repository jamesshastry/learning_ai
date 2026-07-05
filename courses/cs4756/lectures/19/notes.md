---
type: Lecture Notes
title: "End-to-End Visuomotor Policy Learning"
course: CS 4756 Robot Learning
university: Cornell
lecture_id: "19"
slide_url: https://drive.google.com/file/d/1TieFfby9IMy52rAKKLQ-dnKiUiIQuvm4/view?usp=sharing
tags: [visuomotor-policy, end-to-end-learning, multimodal-fusion, pomdp, pretrained-encoders, policy-distillation, data-augmentation]
timestamp: 2026-01-20T00:00:00Z
---

# End-to-End Visuomotor Policy Learning

**Course:** CS 4756/5756 Robot Learning
**Slides:** [Google Drive](https://drive.google.com/file/d/1TieFfby9IMy52rAKKLQ-dnKiUiIQuvm4/view?usp=sharing)

## TL;DR

An **end-to-end visuomotor policy** maps raw sensory observations (e.g., images) directly to actions through a single learned network `π_θ(a|o)`, replacing the classical pipeline of state estimation → modeling & prediction → planning → control. This is deceptively hard because one network must simultaneously solve perception, state estimation, and control under partial observability, multimodal high-dimensional inputs, and unstable training. Because observations are partial, the problem is really a **POMDP**, so the optimal policy depends on the full history `h_t = (o_0, a_0, ..., o_t)`; in practice imitation learning and policy gradients let us approximate this with `π(a_t|o_t)` (or a short observation window). Real inputs are **multimodal** — third-person images, wrist-camera images, proprioception, goal images, segmentation masks, depth — so the lecture develops fusion strategies: **early fusion** (concatenate raw inputs/feature maps, forces joint processing but high learning burden), **late fusion** (encode each modality separately, then concatenate feature vectors at the semantic level), and **tiling** to fuse vector modalities (proprioception, actions) with spatial feature maps. Finally, the lecture covers good practices for making these policies work: transfer learning and **pre-trained visual encoders**, **policy distillation** (state-based teacher → vision-based student), leveraging invariance/equivariance, and **data augmentation** applied carefully (computer vision vs. robotics).

## Key Takeaways

1. An end-to-end visuomotor policy `π_θ(a|o)` collapses the classical State Estimation → Modeling & Prediction → Planning → Control pipeline into a single network trained from image to action.
2. End-to-end learning is hard because it jointly solves perception, state estimation, and control while facing partial observability, multimodal inputs, high-dimensional input, unstable training, and higher variations.
3. Robot observations are partial, making the problem a **POMDP** `⟨S, Ω, A, P, O, R⟩`; the optimal policy depends on history `π(a_t|o_0, a_0, ..., o_t)`, but for imitation learning and policy gradient we can directly use `π(a_t|o_t)` because the derivation does not rely on the Markov assumption.
4. Visuomotor inputs are multimodal (image, proprioception, wrist camera, goal image, segmentation mask, depth), each with different shapes and modalities that must be fused.
5. **Late fusion** encodes each input separately and concatenates feature *vectors* at the semantic level; **early fusion** concatenates raw inputs or early feature *maps* and forces the model to process everything jointly (higher learning burden). Early fusion of feature maps only makes sense when features are spatially aligned (e.g., images sharing camera parameters).
6. Vector modalities (proprioception, motor commands) are fused with spatial feature maps by **tiling** — repeating the feature at each spatial location — or by concatenating feature vectors after flattening.
7. **Observation history** turns `π(a_t|o_0)` into `π(a_t|o_{t-H_o+1:t})`; larger history `H_o` gives richer context but is harder to train.
8. Good practices to make policies work: **transfer learning** / **pre-trained visual encoders** (freeze CNN, train the head), **policy distillation** (RL state-based teacher → imitated vision-based student), exploiting **invariance & equivariance**, and **data augmentation** — but be careful because valid augmentations differ between computer vision and robotics.

## Detailed Notes

### Motivation: The Bitter Lesson [Slide 1]

The lecture opens with Richard Sutton's *The Bitter Lesson* (2019): "Researchers seek to leverage their human knowledge of the domain, but the only thing that matters in the long run is the leveraging of computation." This frames the case for learning general-purpose, end-to-end policies rather than hand-engineering domain structure.

**Plan for today [Slide 2]:** (1) End-to-End Visuomotor Policy, (2) Multimodal Fusion, (3) Good Practice.

### Recap: Partially Observable MDP (POMDP) [Slide 3]

A **POMDP** is defined by a tuple `M = ⟨S, Ω, A, P, O, R⟩`:

- `S`: state space (`s_t ∈ S`)
- `Ω`: **observation space** (`o_t ∈ Ω`)
- `A`: action space (`a_t ∈ A`)
- `P`: transition probability `s_{t+1} ∼ P(·|s_t, a_t)`
- `O`: **observation probability** `o_t ∼ O(·|s_t)`
- `R`: reward function `r_t = R(s_t, a_t, s_{t+1})`

Unlike a fully observed MDP, the robot never sees the true state `s_t` directly — it only receives an observation `o_t` generated from the state through `O`.

### Recap: Visuomotor Control [Slide 4]

The classical visuomotor pipeline maps an **Image** through four stages to an **Action**:

**Image → State Estimation → Modeling & Prediction → Planning → Control → Action**

Each stage is a separate, often hand-designed module.

### End-to-End Visuomotor Policy Learning [Slide 5]

The end-to-end approach replaces the entire pipeline with a single neural network — a stack of convolutional layers (feature maps) followed by fully connected layers — that maps the **Image** directly to an **Action**. This whole network is the **policy** `π_θ(a|o)`.

### Why End-to-End RL Can Be Hard [Slide 6]

End-to-end "sounds simple, but it's actually solving perception, state estimation, and control simultaneously." Key difficulties:

- Partial observability
- Multimodal inputs
- High-dimensional input
- Unstable training
- Higher variations

### How Decision-Making Changes for POMDPs [Slides 7–10]

Because observations are partial, the optimal policy should depend on the **history** `h_t = (o_0, a_0, ..., o_t)`:

> `π(a_t | o_0, a_0, ..., o_t)`

The graphical model shows latent states `s_{t-1}, s_t, s_{t+1}` emitting observations `o_{t-1}, o_t, o_{t+1}`, with each action depending on the accumulated history of observations (and actions).

- **Full history policy [Slides 7–8]:** the action `a_{t+1}` conditions on all past observations.
- **Approximation [Slide 9]:** we can approximate the history-dependent policy with the memoryless `π(a_t | o_t)`.
- **Why the approximation is justified [Slide 10]:** for **imitation learning and policy gradient**, we can directly use `π(a_t | o_t)` because the derivation does not use the Markov assumption.

### Multimodal Fusion in Robot Learning [Slide 11]

Inputs to a visuomotor policy can be **multimodal**. Examples and their shapes:

| Modality | Shape |
|---|---|
| Image (third-person) | `[W, H, 3]` |
| Proprioception | `[D_proprio]` |
| Wrist Camera Image | `[W, H, 3]` |
| Goal Image | `[W, H, 3]` |
| Segmentation Mask | `[W, H, K]` |
| Depth Image | `[W, H]` |

Core question: **how to fuse inputs of different shapes and modalities?**

### Multimodal Fusion of Images: Single Encoder [Slide 12]

A single image `[W, H, 3]` passes through conv layers producing a **Feature Map** `[W', H', C']`, then Flatten + FC Layer yields a **Feature Vector** `[D]`, then the action. Key observation: **images sharing the same camera parameters have the property that the same pixel coordinate corresponds to the same 3D point**, which matters when deciding how to fuse multiple images.

### Late Fusion [Slide 13]

Two images (e.g., current **Image** and **Goal Image**) are each passed through their *own* encoder (conv → flatten + FC → feature vector), and the resulting feature vectors are **concatenated** before producing the action.

- Each encoder extracts meaningful structure.
- **Fusion happens at the semantic level.**

### Early Fusion [Slides 14–15]

Alternatively, the two images are **concatenated early** — either as raw inputs / early tensors [Slide 14] or after a couple of conv layers as concatenated feature maps [Slide 15] — and then jointly processed by the remaining conv + FC layers.

- **Forces the model to process everything jointly.**
- **High burden on learning.**

### Multi-Camera Setup [Slide 16]

"Gotta catch 'em all": **third-person cameras vs. egocentric cameras** — what are the pros and cons of egocentric (wrist) cameras?

- Hsu et al. (ICLR 2022) report success rates comparing observation configurations: `π ∘ O_{h+p}` achieves mean 52.0 / median 52.5 / IQM 53.3, versus `π ∘ O_{3+p}` at mean 20.0 / median 12.5 / IQM 15.8 — the richer observation set performs much better.
- Khazatsky et al. (ICRA 2024, the DROID setup) illustrate a real teleoperation rig: adjustable Zed 2 stereo cameras, a Zed Mini wrist stereo camera, a Franka Panda 7-DoF arm with a Robotiq 2F-85 gripper, an Oculus Quest 2 headset for teleop, and a portable standing desk.

### Fusing Images from Different Views [Slides 17–18]

When fusing a third-person **Image** with a **Wrist Camera Image**:

- **Early fusion caveat [Slide 17]:** concatenating feature maps "might not be meaningful if features are not spatially aligned." Different camera views do not share pixel-to-3D correspondence.
- **Late fusion for different views [Slide 18]:** because the views are not spatially aligned, **late fusion** (separate encoders, concatenate feature vectors) is the appropriate choice for images from different views.

### Fusing Images, States, and Actions [Slides 19–20]

To fuse a spatial feature map (from an image) with a **vector** modality such as **proprioception** `[D_proprio]`:

- **Option A — concatenate feature vectors [Slide 19]:** flatten the image feature map to a vector and concatenate the proprioception feature vector, then FC → action. Question posed: how to fuse feature *maps* and feature *vectors*?
- **Option B — tiling [Slide 20]:** **repeat (tile) the proprioception feature at each spatial location** of the feature map and concatenate along the channel dimension, keeping the spatial structure intact before further conv layers.

### Utilizing Observation History [Slide 21]

Instead of a single frame, stack a history of images `[H_o, W, H, 3]` and proprioception `[H_o, D_proprio]`. This moves the policy from `π(a_t | o_0)` to:

> `π(a_t | o_{t-H_o+1:t})`

Trade-off: **large `H_o` gives richer context but is harder to train.**

### Example 1: Deep Visuomotor Policies [Slide 22]

Levine and Finn et al., *End-to-End Training of Deep Visuomotor Policies* (JMLR 2020), on tasks (hanger, cube, hammer, bottle). Architecture: RGB image (240×240×3) → conv1 (64 filters, 7×7 stride 2, ReLU) → conv2 (32 filters, 5×5, ReLU) → conv3 (32 filters, 5×5, ReLU) → **spatial softmax** (32 distributions → expected 2D feature points) → concatenate with **robot configuration** (39) → FC (ReLU) → FC (ReLU) → FC (linear) → motor torques (7).

- **Fuse the proprioception (robot configuration) information through vector concatenation.**
- **Perform a spatial softmax to reduce the feature dimension before the FC layers.**

### Example 2: Learning Hand-Eye Coordination for Grasping [Slide 23]

Levine et al., *Learning Hand-Eye Coordination for Robotic Grasping with Deep Learning and Large-Scale Data Collection* (ISER 2020). Takes initial image `I_0` and current image `I_t` (both 472×472×3) through a deep conv stack to predict a **grasp success probability**.

- **Learning to evaluate a grasp instead of predicting actions.**
- **Early fusion of the initial and current images.**
- **Fuse the action (motor command `v_t`) information through a tiled vector** (motor command → FC 64 units → spatial tiling → concatenated with feature maps).

### Example 3: Target-Driven Visual Navigation [Slide 24]

Zhu et al., *Target-driven Visual Navigation in Indoor Scenes using Deep Reinforcement Learning* (ICCV 2016). A **Deep RL** policy takes the current **observation** and a **target** image and outputs an action (e.g., "turn left"), enabling target-driven navigation toward multiple goal targets in a scene. This is an instance of goal-conditioned visuomotor control (goal specified as an image).

### Multimodal Fusion with Advanced Architectures [Slide 25]

**Transformers** have become a more capable tool for multimodal learning, and the **principles and practices developed for CNNs can still be largely applied to transformers.** Illustrated with **RT-2**: co-fine-tuning on internet-scale VQA data + robot action data, using a ViT + Large Language Model backbone that outputs tokenized robot actions (de-tokenized into ΔTranslation and ΔRotation) for closed-loop robot control (e.g., "put the strawberry into the correct bowl").

### Good Practice: Transfer Learning with Deep Neural Networks [Slide 26]

Standard transfer-learning recipe:

1. **Train on ImageNet** (full network, FC-1000 head).
2. **Small dataset (C classes):** reinitialize and train only the final FC-C head; **freeze** the rest.
3. **Bigger dataset:** train more layers (the top few FC layers), still freeze the lower conv layers. Use a **lower learning rate when fine-tuning — 1/10 of the original LR is a good starting point.**

### Good Practice: Pre-Trained Visual Encoders [Slides 27–28]

Low-level features trained for vision tasks are often useful for visuomotor control.

1. **Pre-train on vision tasks** (e.g., image classification: CNN → MLP → bird/dog/cat/... labels).
2. **Fine-tune on robotics tasks:** **freeze** the CNN encoder, **stop gradients** into it, and **train** only the MLP head that maps features to actions.

Empirical evidence [Slide 28]: Parisi, Rajeswaran, Purushwalkam & Gupta, *The (Un)Surprising Effectiveness of Pre-Trained Vision Models for Control.* A frozen pre-trained visual representation (PVR) model feeding a policy matches ground-truth-state performance and far exceeds training from scratch across Habitat (86/88/69), Adroit (92/85/52), DMC (80/77/42), and Kitchen (71/87/30) — comparing Ground-Truth vs. PVR vs. From Scratch success rates.

### Good Practice: Policy Distillation [Slides 29–30]

**First train a teacher policy via RL, then train the student policy to imitate the teacher policy.**

- **Teacher policy (state-based):** an MLP that maps privileged/full state directly to actions.
- **Student policy (vision-based):** a CNN + MLP that maps images to actions, trained to imitate the teacher.

Example [Slide 30]: legged-locomotion over challenging terrain (hills, steps, stairs). **Step 1** trains a teacher with privileged information (contact states, contact forces, terrain profile, friction coefficients, disturbances) via policy gradient. **Step 2** trains a student that only has a **proprioceptive history** (through a TCN encoder) to imitate the teacher's latent and actions. An **automatic terrain curriculum** (particle-based, based on terrain traversability) progressively increases difficulty; the deployed control architecture runs a neural network policy at 50 Hz driving a foot trajectory generator, inverse kinematics, and a joint PD controller at 400 Hz.

### Good Practice: Invariance & Equivariance [Slides 31–32]

- **Invariance [Slide 31]:** the prediction should remain the same under certain transformations of the input. Translating or scaling a cat image still predicts "Cat."
- **Equivariance [Slide 32]:** when the input changes, the representation changes in a corresponding way. Translating (or scaling) the input translates (or scales) the predicted bounding box correspondingly.

Choosing the right invariances/equivariances is a way to inject prior knowledge into the policy.

### Good Practice: Data Augmentation [Slide 33]

**Data augmentation is essentially incorporating prior knowledge about the problem.** Common image augmentations: horizontal/vertical flips, ±45° rotation, blur, brightness (brighter/darker), added noise, grayscale, and crop.

**Be careful with what you augment: computer vision vs. robotics.** An augmentation that is label-preserving for classification (e.g., vertical flip or rotation) may destroy the action-relevant geometry in a robotics task, so augmentations must respect the physical/spatial meaning of the observation.

### Course Logistics: Prelim [Slides 34–37]

**Prelim [Slide 34]:** 20% of the grade; in-class on **April 9**; closed book; a cheat sheet of **one single-sided letter-size (8.5in × 11in)** page is allowed. Tentative structure: 15 multiple-choice questions, 2 short questions, 3 long questions (similar to written questions in assignments).

**Prelim coverage [Slide 35]** — lectures up to 03/26: Fundamentals of Robotic Control; Markov Decision Processes; Imitation Learning; Model-Free RL; Model-Based RL & Inverse RL; Perception (camera models, grasp detection, visuomotor learning).

**Prelim preparation [Slides 36–37]:** review written assignments; prelim review lecture (4/7). Be familiar with problem formulations; pseudocodes (BC, DP, model-free RLs, MPC, etc.); how to derive key results; important hyperparameters and their effects; and in particular the derivation and pseudocode of imitation learning and model-free RL.
