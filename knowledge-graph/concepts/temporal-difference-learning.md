---
aliases: ["TD learning", "TD backup", "TD Learning", "TD(0)", "One-Step TD", "TD Update"]
tags: [reinforcement-learning, games, value-estimation, value-learning, bootstrapping, theory]
type: concept
first_seen: cs221/11
sources:
  - course: cs221
    lecture: "11"
    timestamps: ["14:31", "16:08", "22:14"]
  - course: cs224r
    lecture: "04"
    timestamps: ["41:11", "47:38"]
  - course: cs224r
    lecture: "T1"
    timestamps: ["23:45", "25:32", "26:03", "38:19"]
  - course: cs234
    lecture: "03"
    timestamps: ["37:54", "38:48", "41:03", "48:29", "59:15"]
  - course: cs4756
    lecture: "07"
    timestamps: []
---
# Temporal Difference Learning

A class of RL methods that update value estimates by bootstrapping from future value estimates rather than waiting for episode completion. The TD error for Q-learning is: δ = r + γ max_{a'} Q(s', a') - Q(s, a). The classic Q-learning update applies: Q(s,a) ← Q(s,a) + α · δ. TD methods combine the tractability of DP (bootstrapping) with the model-free property of Monte Carlo (sampled transitions).

## Key Points from Sources

- **cs221 Lecture 11**
- **cs224r Lecture 04**
- **cs224r Lecture T1**
- **cs234 Lecture 03**
- **cs4756 Lecture 07**

## Related Concepts

- [[SARSA]] (related to) — TD learning estimates V_pi as SARSA estimates Q_pi
- [[Bootstrapping in RL]] (uses) — The target contains the model's own estimate of the next state
- [[Self-Play]] (enables) — TD learning on a shared value function drives both players
- [[Bootstrapped Value Targets]] (uses) — The target contains the model's own estimate
- [[N-Step Return]] (prerequisite for) — N-step is the multi-step generalization
- [[Monte Carlo Policy Evaluation]] (contrasts with) — Bootstraps instead of summing full returns
- [[TD Error]] (uses) — The update is proportional to the TD error
- [[N-Step Return]] (related to) — Longer targets interpolate toward MC
- [[Q-Learning]] (prerequisite for) — Q-learning is the control version
- [[Q-Learning]] (related to) — Q-learning uses the TD error as the training signal
- [[Bellman Equation]] (related to) — The TD target r + γ max Q(s', a') is a one-step Bellman estimate
