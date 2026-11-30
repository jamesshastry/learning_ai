---
aliases: ["Pretrained Models", "Transfer Learning", "Model Adaptation", "network transfer learning", "fine-tuning", "pretrain-and-finetune", "knowledge transfer", "refinement", "fine tuning", "RL loop", "refinement tuning", "Reinforcement Learning Loop"]
tags: [training, application, optimization, transfer-learning, good-practice, supervised-learning, robotics, fine-tuning, deep-learning, foundation-models, large-language-models, reinforcement-learning, agentic-ai]
type: concept
first_seen: MIT15.773/04
sources:
  - course: MIT15.773
    lecture: "04"
    timestamps: ["01:00:31", "01:01:26"]
  - course: MIT15.773
    lecture: "08"
    timestamps: ["50:00"]
  - course: cs4756
    lecture: "19"
    timestamps: []
  - course: cs4756
    lecture: "22"
    timestamps: []
  - course: cs4756
    lecture: "22"
    timestamps: []
  - course: scientific-computing
    lecture: "116"
    timestamps: ["03:18", "05:05", "06:12", "07:05"]
  - course: scientific-computing
    lecture: "117"
    timestamps: ["11:38", "11:56", "12:13", "13:12"]
---
# Transfer Learning

Reusing a network trained on a large source task (e.g., ImageNet classification) for a new target task. The recipe: train on the source task; for a small target dataset, reinitialize and train only the final head while freezing the rest; for a bigger dataset, train more of the top layers while still freezing lower layers. When fine-tuning, use a lower learning rate — about 1/10 of the original learning rate is a good starting point.

## Key Points from Sources

- **MIT15.773 Lecture 04**
- **MIT15.773 Lecture 08**
- **cs4756 Lecture 19**
- **cs4756 Lecture 22**
- **cs4756 Lecture 22**
- **scientific-computing Lecture 116**
- **scientific-computing Lecture 117**

## Related Concepts

- [[ResNet]] (related to) — ResNet pretrained on ImageNet is commonly used for transfer learning
- [[Pre-training]] (related to) — Fine-tuning adapts self-supervised pretrained models to specific tasks
- [[BERT]] (related to) — BERT is commonly fine-tuned for classification, NER, and question answering
- [[Pre-Trained Visual Encoder]] (prerequisite for) — Pre-trained visual encoders are a specific application of transfer learning to control
- [[End-to-End Visuomotor Policy]] (related to) — Transfer learning is a good practice for training visuomotor policies
- [[Sim-to-Real Transfer]] (related to) — Domain adaptation is transfer learning with access to unlabeled target domain data during training.
- [[In-Context Learning]] (related to) — Meta-learning explicitly optimizes for transferability, whereas transfer learning hopes pre-trained weights generalize.
- [[Continual Learning]] (related to) — Continual learning extends the transfer setting to sequential multi-task scenarios.
- [[Multi-Task Learning]] (contrasts with) — Multi-task learning optimizes all tasks simultaneously; transfer learning is sequential with no source data at transfer time.
- [[Catastrophic Forgetting]] (related to) — Unconstrained fine-tuning on a new task may overwrite representations from the source task.
- [[MAML]] (contrasts with) — MAML explicitly optimizes the initialization for fast fine-tuning, rather than assuming generic pre-training transfers.
- [[Value, Key, and Query Matrices]] (composes) — Every strategy reduces to computing an update to these matrices.
- [[Selective Refinement]] (instance of) — One concrete refinement strategy.
- [[Additive Refinement]] (instance of) — One concrete refinement strategy.
- [[LoRA Fine-Tuning]] (instance of) — One concrete refinement strategy.
- [[Reward Model]] (enabled by) — RL works entirely on a reward-based hypothesis and needs a reward structure to optimize.
- [[Agentic AI]] (enables) — Correct embedding of RL is what gives the agent its reasoning capability.
