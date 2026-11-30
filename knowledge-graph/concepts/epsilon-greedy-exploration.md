---
aliases: ["epsilon greedy", "e-greedy", "epsilon-greedy policy", "epsilon-greedy", "ε-greedy", "ε-Greedy", "Epsilon-Greedy Policy"]
tags: [reinforcement-learning, exploration, bandits]
type: concept
first_seen: cs221/08
sources:
  - course: cs221
    lecture: "08"
    timestamps: ["50:36", "57:07"]
  - course: cs224r
    lecture: "06"
    timestamps: ["30:21", "31:49", "37:43"]
  - course: cs224r
    lecture: "14"
    timestamps: ["30:25", "31:20"]
  - course: cs234
    lecture: "04"
    timestamps: ["11:00", "12:16"]
  - course: cs234
    lecture: "11"
    timestamps: ["26:19", "31:37", "32:49"]
  - course: cs4756
    lecture: "07"
    timestamps: []
---
# Epsilon-Greedy Exploration

A bandit baseline that picks the best action so far with probability 1 minus epsilon and a random action otherwise. It is greedier than UCB so it does better with few trials, but a constant epsilon keeps taking random actions after the answer is known, so epsilon is usually annealed and is sensitive to tuning.

## Key Points from Sources

- **cs221 Lecture 08**
- **cs224r Lecture 06**
- **cs224r Lecture 14**
- **cs234 Lecture 04**
- **cs234 Lecture 11**
- **cs4756 Lecture 07**

## Related Concepts

- [[Exploration vs Exploitation]] (example of) — One knob to balance the two
- [[Softmax Exploration]] (contrasts with) — Alternative that weights actions by Q-value instead of uniform noise
- [[Q-Learning]] (component of) — Typical data-collection policy for Q-learning
- [[Upper Confidence Bound]] (contrasts with) — Worse than UCB in the long run in the demo
- [[Greedy in the Limit of Infinite Exploration]] (prerequisite for) — Decaying epsilon as 1/i gives a GLIE schedule
- [[Greedy Action Selection]] (uses) — Greedy step with probability 1-epsilon
- [[Sublinear Regret]] (contrasts with) — Fixed epsilon cannot achieve it
- [[Behavior Policy]] (is a) — Epsilon-greedy is the canonical exploration policy for discrete Q-learning
