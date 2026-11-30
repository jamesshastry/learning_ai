---
aliases: ["self-play training", "recursive self-improvement"]
tags: [games, reinforcement-learning, curriculum, training, game-theory, multi-agent]
type: concept
first_seen: cs221/11
sources:
  - course: cs221
    lecture: "11"
    timestamps: ["25:24", "26:29", "33:28"]
  - course: cs234
    lecture: "14"
    timestamps: ["41:50", "45:34", "46:50"]
  - course: cs234
    lecture: "15"
    timestamps: ["10:42", "10:50"]
  - course: cs294-agentic-f25
    lecture: "06"
    timestamps: ["09:51"]
---
# Self-Play

Train an agent by having it play copies of itself, computing its best move and then the opponent's with the same policy. Only compute is the bottleneck, and the matched opponent keeps rewards dense even in a win/lose game, acting as an automatic curriculum. It substitutes the agent for the environment's dynamics, which works in games but not when the environment is nature (such as patients).

## Key Points from Sources

- **cs221 Lecture 11**
- **cs234 Lecture 14**
- **cs234 Lecture 15**
- **cs294-agentic-f25 Lecture 06**

## Related Concepts

- [[Temporal Difference Learning]] (uses) — Learns the shared value function
- [[TD-Gammon]] (related to) — A landmark self-play result
- [[AlphaZero]] (component of) — Generates the games used to train the network
- [[Curriculum Learning]] (enables) — Difficulty ratchets up as the agent improves
- [[Reward Density]] (enables) — Matched opponents give about half wins
- [[Minimax Equilibrium]] (converges to) — Sound self-play provably reaches equilibrium in 2p0s games
