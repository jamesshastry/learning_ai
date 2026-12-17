---
aliases: ["RM", "preference model", "critic model", "verifier model", "LLM as a judge", "learned reward function", "Learned Reward Model", "scoring model", "Preference Model", "reward model", "regression reward", "scalar reward", "Supervised Reward Learning"]
tags: [alignment, reward, search, reranking, evaluation, language-models, rlhf, reward-learning, preference-learning, training, rewards, reward-model, selection, verification, supervised-learning, neural-network, human-in-the-loop, reinforcement-learning]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["51:48", "56:56", "01:00:07"]
  - course: cmu-agents-f26
    lecture: "20"
    timestamps: ["14:38", "15:50", "17:02"]
  - course: cs221
    lecture: "17"
    timestamps: ["57:59", "58:10"]
  - course: cs224r
    lecture: "08"
    timestamps: ["58:31", "01:00:00"]
  - course: cs224r
    lecture: "09"
    timestamps: ["21:46", "26:01", "33:57"]
  - course: cs234
    lecture: "08"
    timestamps: ["1:08:14", "1:09:25", "1:12:19"]
  - course: cs234
    lecture: "09"
    timestamps: ["08:04", "16:55", "22:16"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["01:10:53"]
  - course: cs312
    lecture: "19"
    timestamps: []
  - course: cs329a
    lecture: "08"
    timestamps: ["25:59", "28:33", "29:47"]
  - course: cs329z
    lecture: "15"
    timestamps: ["47:31", "48:26", "49:21"]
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
# Reward Model

A learned R_phi that predicts the true reward when verification is scarce or expensive, trained with squared error in the slide's form. RLHF is the language model version, with supervised fine-tuning, a reward model from human preferences, and PPO against it. Because R_phi may not equal the true reward, limited evaluation reduces to reward misspecification.

## Key Points from Sources

- **cme295 Lecture 03**
- **cmu-agents-f26 Lecture 20**
- **cs221 Lecture 17**
- **cs224r Lecture 08**
- **cs224r Lecture 09**
- **cs234 Lecture 08**
- **cs234 Lecture 09**
- **cs294-agentic-f25 Lecture 01**
- **cs312 Lecture 19**
- **cs329a Lecture 08**
- **cs329z Lecture 15**
- **cs336 Lecture 15**
- **cs4756 Lecture 13**
- **scientific-computing Lecture 117**

## Related Concepts

- [[RLHF]] (component of) — Stage 1 of RLHF
- [[Reward Hacking]] (related to) — Its imperfections are what the policy exploits
- [[Horizontal Scaling (Best-of-N)]] (enables) — Its scores decide which candidate best of N returns.
- [[RLHF]] (part of) — Stage 3b of the pipeline
- [[Preference-Based Reward Learning]] (example of) — LLM instance of pairwise reward learning
- [[Bradley-Terry / Elo Rating]] (uses) — Trained with the Bradley-Terry loss
- [[Reward Model Over-Optimization]] (related to) — Imperfect proxy gets exploited
- [[PPO]] (enables) — optimizer applied to the learned reward
- [[Reward Hacking]] (enables) — The policy can exploit the model
- [[AlphaCode 2]] (component of) — Selection stage of the pipeline
- [[Solution Clustering]] (contrasts with) — Learned vs heuristic selection
- [[LLM-as-Judge]] (related to) — Same judge can evaluate or reward
- [[Human Graders]] (related to) — Learns to mimic them
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[Success Classifier Reward]] (related to) — Success classifier is the binary-label variant of supervised reward learning
- [[Inverse Reinforcement Learning]] (contrasts with) — IRL infers reward from demonstrations without explicit reward labels
- [[Human Performance Evaluation]] (enabled by) — It is trained from human scores of many probabilistic outputs.
- [[Transfer Learning]] (enables) — RL works on a reward-based hypothesis, so the reward model supplies its required signal.
