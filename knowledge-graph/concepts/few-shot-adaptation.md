---
aliases: ["k-shot transfer"]
tags: [meta-learning, transfer]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["07:32", "09:05", "43:35"]
---
# Few-Shot Adaptation

Adapting to a new task from a small number of examples or trials, in contrast to zero-shot transfer (no new experience) and full fine-tuning. In meta-learning the model is trained as y_hat = f(x, D_train) so that a small dataset acts as the task descriptor. Examples are few-shot image classification, LLM prompting and the maze task.

## Key Points from Sources

- **cs224r Lecture 13**

## Related Concepts

- [[In-Context Learning]] (related to) — In-context learning is the prompting form of few-shot adaptation
- [[Meta-Reinforcement Learning]] (component of) — Few-shot adaptation is the target behavior
