---
aliases: ["Behavioral Cloning", "learning from demonstrations", "behavioral cloning", "Learning from Demonstrations", "learning from demonstration", "LfD", "IL", "BC", "imitation learning", "supervised imitation", "Behavior Cloning"]
tags: [imitation-learning, supervised-learning, reinforcement-learning, algorithms, imitation, algorithm, model-free, decision-making, robot-learning, manipulation]
type: concept
first_seen: cs221/09
sources:
  - course: cs221
    lecture: "09"
    timestamps: ["36:29", "37:47"]
  - course: cs224r
    lecture: "01"
    timestamps: ["50:00", "09:00"]
  - course: cs224r
    lecture: "02"
    timestamps: ["02:32", "04:04", "53:07"]
  - course: cs224r
    lecture: "02"
    timestamps: ["04:17", "47:08", "51:46"]
  - course: cs224r
    lecture: "03"
    timestamps: ["01:17", "21:42", "22:28"]
  - course: cs234
    lecture: "01"
    timestamps: ["06:33", "23:57", "24:23"]
  - course: cs234
    lecture: "07"
    timestamps: ["45:20", "48:29", "49:40"]
  - course: cs234
    lecture: "07"
    timestamps: ["49:40", "50:36", "52:07"]
  - course: cs234
    lecture: "08"
    timestamps: ["05:57", "07:20"]
  - course: cs234
    lecture: "08"
    timestamps: ["02:52", "07:25", "51:40"]
  - course: cs4756
    lecture: "01"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
  - course: config-2026
    lecture: "19"
    timestamps: ["10:55", "11:24"]
---
# Imitation Learning

A family of ML approaches that learn robot policies by imitating expert demonstrations rather than through trial-and-error reward optimization. Includes behavioral cloning (supervised regression from observation to action) and more advanced methods that address distribution shift (DAgger and variants). Particularly relevant for robot learning because it avoids the need to specify reward functions and can leverage human demonstrations collected via teleoperation. Covered in two lectures in the Model-Free Decision Making module.

## Key Points from Sources

- **cs221 Lecture 09**
- **cs224r Lecture 01**
- **cs224r Lecture 02**
- **cs224r Lecture 02**
- **cs224r Lecture 03**
- **cs234 Lecture 01**
- **cs234 Lecture 07**
- **cs234 Lecture 07**
- **cs234 Lecture 08**
- **cs234 Lecture 08**
- **cs4756 Lecture 01**
- **cs4756 Lecture 20**
- **config-2026 Lecture 19**

## Related Concepts

- [[REINFORCE]] (prerequisite for) — REINFORCE is imitation of own rollouts weighted by utility
- [[Policy Gradients]] (contrasts with) — Learns from experience rather than demonstrations
- [[DAgger]] (composes) — The online-intervention form of imitation
- [[Compounding Error]] (related to) — Its main failure mode at deployment
- [[DAgger]] (contrasts with) — DAgger adds online expert corrections
- [[Online Reinforcement Learning]] (prerequisite for) — Can initialize the policy before online RL
- [[RLHF]] (prerequisite for) — first stage of the ChatGPT pipeline
- [[Reinforcement Learning]] (contrasts with) — reduces RL to supervised learning
- [[Inverse Reinforcement Learning]] (composes) — Reward-recovery approach
- [[DAgger]] (prerequisite for) — DAgger is iterated behavior cloning with expert relabeling
- [[Distribution Shift]] (related to) — learner drifts to uncovered states
- [[Robot Learning]] (part of) — Imitation learning is a primary ML technique in robot learning
- [[Robot Control]] (enables) — IL produces control policies directly from demonstrations
- [[Teleoperation]] (uses) — VR teleop supplies the demonstrations
