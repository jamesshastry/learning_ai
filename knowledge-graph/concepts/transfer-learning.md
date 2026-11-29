---
aliases: ["Pretrained Models", "Transfer Learning", "Model Adaptation", "network transfer learning", "fine-tuning", "pretrain-and-finetune", "knowledge transfer"]
tags: [training, application, optimization, transfer-learning, good-practice, supervised-learning, robotics]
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
---
# Transfer Learning

Reusing a network trained on a large source task (e.g., ImageNet classification) for a new target task. The recipe: train on the source task; for a small target dataset, reinitialize and train only the final head while freezing the rest; for a bigger dataset, train more of the top layers while still freezing lower layers. When fine-tuning, use a lower learning rate — about 1/10 of the original learning rate is a good starting point.

## Key Points from Sources

- **MIT15.773 Lecture 04**
- **MIT15.773 Lecture 08**
- **cs4756 Lecture 19**
- **cs4756 Lecture 22**

## Related Concepts

- [[Fine-Tuning]] (related to) — Fine-tuning unfreezes some pretrained layers for further task-specific training
- [[ResNet]] (related to) — ResNet pretrained on ImageNet is commonly used for transfer learning
- [[Self-Supervised Learning]] (related to) — Fine-tuning adapts self-supervised pretrained models to specific tasks
- [[BERT]] (related to) — BERT is commonly fine-tuned for classification, NER, and question answering
- [[Pre-Trained Visual Encoder]] (prerequisite for) — Pre-trained visual encoders are a specific application of transfer learning to control
- [[End-to-End Visuomotor Policy]] (related to) — Transfer learning is a good practice for training visuomotor policies
- [[Fine-Tuning]] (enables) — Fine-tuning is the most common mechanism for transfer learning.
- [[Domain Adaptation]] (related to) — Domain adaptation is transfer learning with access to unlabeled target domain data during training.
- [[Meta-Learning]] (related to) — Meta-learning explicitly optimizes for transferability, whereas transfer learning hopes pre-trained weights generalize.
- [[Continual Learning]] (related to) — Continual learning extends the transfer setting to sequential multi-task scenarios.
- [[Multi-Task Learning]] (contrasts with) — Multi-task learning optimizes all tasks simultaneously; transfer learning is sequential with no source data at transfer time.
