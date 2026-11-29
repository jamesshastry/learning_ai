---
aliases: ["RM", "preference model", "reward model", "regression reward", "learned reward function", "scalar reward"]
tags: [alignment, reward, training, evaluation, reward-learning, supervised-learning, neural-network, reward-model, human-in-the-loop, reinforcement-learning]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["51:48", "56:56", "01:00:07"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["01:10:53"]
  - course: cs336
    lecture: "15"
    timestamps: ["15:00"]
  - course: cs4756
    lecture: "13"
    timestamps: []
  - course: scientific-computing
    lecture: "117"
    timestamps: ["10:58", "11:23", "11:31"]
---
# Supervised Reward Learning

Learning a parameterized reward model R_theta(s,a,s') from a labeled dataset D = {(s_i, a_i, s_i', r_i)} using regression loss: theta* = argmin sum||R_theta(s_i, a_i, s_i') - r_i||^2. The model is typically a neural network (CNN for image inputs). Useful when scalar reward labels are available from human annotators or simulators.

## Key Points from Sources

- **cme295 Lecture 03**
- **cs294-agentic-f25 Lecture 01**
- **cs336 Lecture 15**
- **cs4756 Lecture 13**
- **scientific-computing Lecture 117**

## Related Concepts

- [[Reinforcement Learning from Human Feedback]] (component of) — Stage 1 of RLHF
- [[Reward Hacking]] (related to) — Its imperfections are what the policy exploits
- [[Transformer]] (related to) — Foundational concept in modern LLM development
- [[Success Classifier Reward]] (related to) — Success classifier is the binary-label variant of supervised reward learning
- [[Inverse Reinforcement Learning]] (contrasts with) — IRL infers reward from demonstrations without explicit reward labels
- [[Human Performance Evaluation]] (enabled by) — It is trained from human scores of many probabilistic outputs.
- [[Reinforcement Learning Loop]] (enables) — RL works on a reward-based hypothesis, so the reward model supplies its required signal.
