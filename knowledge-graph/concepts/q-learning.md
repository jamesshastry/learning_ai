---
aliases: ["Q learning", "Q-learning algorithm", "Q Learning", "Deep Q-Learning", "Online Q-Learning", "fitted Q-value iteration", "deep Q-learning", "off-policy value learning"]
tags: [reinforcement-learning, off-policy, value-based, value-based-rl, td-control, algorithm, model-free]
type: concept
first_seen: cs221/08
sources:
  - course: cs221
    lecture: "08"
    timestamps: ["01:12:51", "01:13:54", "01:15:15"]
  - course: cs221
    lecture: "09"
    timestamps: ["13:05", "26:09", "27:12"]
  - course: cs224r
    lecture: "06"
    timestamps: ["03:54", "20:56", "25:53"]
  - course: cs224r
    lecture: "T1"
    timestamps: ["06:05", "27:21", "33:22"]
  - course: cs234
    lecture: "04"
    timestamps: ["46:49", "47:39", "49:57"]
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# Q-Learning

An off-policy value-based RL method. Fitted Q-value iteration sets bootstrap targets y_i = R(s_i,a_i) + γ max_{a'} Q_θ(s'_i, a') from a dataset of transitions and fits θ by regression to those targets. It is off-policy because, given (s_i, a_i), the transition to s'_i is independent of the policy π. Online variants interleave data collection (using an exploration policy) with training; the Update-to-Data (UTD) ratio is N_update / N_data. Exploration uses epsilon-greedy or softmax (Boltzmann) action selection with temperature λ (λ→0 greedy, λ→∞ uniform).

## Key Points from Sources

- **cs221 Lecture 08**
- **cs221 Lecture 09**
- **cs224r Lecture 06**
- **cs224r Lecture T1**
- **cs234 Lecture 04**
- **cs4756 Lecture 07**
- **cs4756 Lecture 20**

## Related Concepts

- [[SARSA]] (contrasts with) — One line of code differs
- [[On-Policy vs Off-Policy]] (example of) — Off-policy counterpart of SARSA
- [[Value Function Approximation]] (uses) — parameterized Q_theta
- [[Policy Iteration]] (related to) — Q-learning merges the evaluation and improvement steps
- [[Bellman Optimality Equation]] (uses) — The max-target tries to make this equation hold
- [[Deep Q-Network]] (prerequisite for) — DQN adds a target network and neural function approximation
- [[Fitted Q-Value Iteration]] (uses) — Q-learning is the sampled, parametric form of the exact iteration
- [[Target Network]] (uses) — A delayed copy keeps the regression target stable
- [[Behavior Policy]] (uses) — Learns Q star from data gathered by a different policy
- [[Fitted Q-Value Iteration]] (related to) — Q-learning is online FQI with SGD (Q-learning ≈ online FQI with SGD)
- [[Deep Q-Network]] (related to) — DQN is Q-learning with a CNN, experience replay, and a target network
- [[DDPG]] (related to) — DDPG approximates the argmax in Q-learning with a learned deterministic actor
- [[Target Network]] (related to) — Q-learning uses a slowly-updated target network to stabilize bootstrap targets
- [[On-Policy vs Off-Policy]] (part of) — Q-learning is the off-policy deterministic-policy entry in the taxonomy
