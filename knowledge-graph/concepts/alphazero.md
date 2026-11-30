---
aliases: ["AlphaGo Zero"]
tags: [games, planning, deep-rl, search]
type: concept
first_seen: cs234/14
sources:
  - course: cs234
    lecture: "14"
    timestamps: ["50:50", "1:03:30", "1:08:10"]
  - course: cs234
    lecture: "15"
    timestamps: ["09:36", "10:09", "11:16"]
  - course: cs234
    lecture: "16"
    timestamps: ["10:28", "11:00", "36:40"]
---
# AlphaZero

Go-playing system that runs guided MCTS with one policy-value network, picks moves from root visit counts, and trains the network by supervised regression on those visit-count policies and the final game outcome. It needs no human data, only the game rules. Evaluation shows that architecture and test-time search each yield large Elo gains.

## Key Points from Sources

- **cs234 Lecture 14**
- **cs234 Lecture 15**
- **cs234 Lecture 16**

## Related Concepts

- [[Monte Carlo Tree Search]] (uses) — Used to choose each move and to generate training targets
- [[Policy-Value Network]] (uses) — Single network with two output heads
- [[Self-Play]] (uses) — Data comes from games against itself
- [[Mastering the Game of Go with Deep Neural Networks and Tree Search]] (related to) — The lecture mentions the original AlphaGo system as a predecessor, but uses Nature 2017 figures
- [[AlphaTensor]] (enables) — AlphaTensor is similar in architecture
