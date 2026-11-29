---
aliases: ["Deep Q-Learning", "Online Q-Learning", "DQN", "fitted Q-value iteration", "deep Q-learning", "off-policy value learning"]
tags: [reinforcement-learning, off-policy, algorithm, deep-learning, landmark, model-free, value-based, architecture]
type: concept
first_seen: cs4756/07
sources:
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
  - course: mit-6s191
    lecture: "05"
    timestamps: ["25:02", "31:04"]
---
# Deep Q-Network

An off-policy value-based RL method. Fitted Q-value iteration sets bootstrap targets y_i = R(s_i,a_i) + γ max_{a'} Q_θ(s'_i, a') from a dataset of transitions and fits θ by regression to those targets. It is off-policy because, given (s_i, a_i), the transition to s'_i is independent of the policy π. Online variants interleave data collection (using an exploration policy) with training; the Update-to-Data (UTD) ratio is N_update / N_data. Exploration uses epsilon-greedy or softmax (Boltzmann) action selection with temperature λ (λ→0 greedy, λ→∞ uniform).

## Key Points from Sources

- **cs4756 Lecture 07**
- **cs4756 Lecture 07**
- **cs4756 Lecture 20**
- **mit-6s191 Lecture 05**

## Related Concepts

- [[Fitted Q-Value Iteration]] (related to) — Q-learning is online FQI with SGD (Q-learning ≈ online FQI with SGD)
- [[DQN]] (related to) — DQN is Q-learning with a CNN, experience replay, and a target network
- [[Policy]] (uses) — Q-learning uses a separate exploration policy (ε-greedy or softmax) to collect data
- [[Target Network]] (uses) — DQN introduced the periodic-sync target network for stable training
- [[Replay Buffer]] (uses) — DQN introduced experience replay to decorrelate training data
- [[Exploration in Deep RL]] (uses) — DQN uses ε-greedy exploration during training
- [[DDPG]] (related to) — DDPG approximates the argmax in Q-learning with a learned deterministic actor
- [[Target Network]] (related to) — Q-learning uses a slowly-updated target network to stabilize bootstrap targets
- [[On-Policy vs Off-Policy]] (part of) — Q-learning is the off-policy deterministic-policy entry in the taxonomy
- [[Q-Function]] (approximates) — DQN learns to approximate the Q-function from experience.
