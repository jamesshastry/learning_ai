---
type: Talk Notes
title: "From Games to the Real World: How Reinforcement Learning Is Powering Performance"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "23"
speaker: Michael Spranger
speaker_org: Sony AI
track: plenary
session_type: talk
video: https://youtube.com/watch?v=goUszJNGzIc
tags: [reinforcement-learning, gran-turismo, game-ai, robotics, sim-to-real, physical-intelligence, superhuman-agents, table-tennis]
timestamp: 2026-08-13T00:00:00Z
---

# From Games to the Real World: How Reinforcement Learning Is Powering Performance

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Michael Spranger (Sony AI)
**Video:** [YouTube](https://youtube.com/watch?v=goUszJNGzIc)

## TL;DR
Sony AI spent five to six years building an "AI agent factory" — a reusable reinforcement learning pipeline that produced superhuman, human-like racing agents in Gran Turismo, shipped them as a paid product to millions of PlayStation players, and then transferred the same infrastructure to a real-world table tennis robot that beats professional players. The Gran Turismo work, published as a 2022 Nature cover, required an end-to-end policy that simultaneously mastered physical car control at the edge of grip, adversarial racing tactics, and sports etiquette (drive aggressively without crashing) — all from a single reward signal rewarding speed and overtaking while penalizing collisions and lack of track progress. The same recipe, retargeted to a custom table tennis simulator and transferred zero-shot onto a real robot, handles 9,000 RPM spin and 100 km/h balls and improvises when a ball clips the net — a situation never seen in training. Spranger's closing argument is a corrective to the current moment: LLMs and world models are valuable, but RL remains the technology that produces highly specialized superhuman policies, and physical intelligence will come from combining all three.

## Key Takeaways
- Sony AI's Gran Turismo agent, published on the cover of Nature in 2022, beat the best esports drivers in the world while being visually indistinguishable from a human driver in head-to-head competition footage.
- The racing problem is hard because it requires three things at once: physical realism (a high-fidelity physics engine, real-world tracks, control at and past the limit), tactics against a reactive opponent (deception, probing), and sports etiquette (aggression without crashing). All were learned end-to-end in one system.
- The reward is deliberately simple: reward speed and overtaking; penalize crashing into other cars and failing to make progress on the track. That alone yields superhuman, human-like driving.
- Training required PlayStation cloud infrastructure because Gran Turismo only runs on PlayStation hardware. Post-research, a policy gets around the track after ~15 minutes of driving, becomes a "really nice driver" in ~24 hours, and reaches superhuman in a few days.
- The agent found a superhuman line through Dragon Trail Seaside's "chicane of death" that no human driver has taken, and executes learned tactical position trades to set up better corner entry and exit — shown in a double overtake of two human cars.
- A human esports racer described learning from the AI: it took corners on a tighter continuous line and braked earlier into turn one but got a better exit and beat her to the next corner.
- Changing only the objective — from minimizing lap time to burning as much tire as possible — produced superhuman drifting agents from the same framework, demonstrating the factory's generality across behaviors and across game titles (open world, casual).
- The table tennis robot trains entirely in a custom simulator and transfers to real hardware without changes, then beats professional players; when it loses to an unforeseen tactic, the game data retrains the policy overnight and the robot beats that player. This is the flywheel.
- Closing argument: don't abandon reinforcement learning for LLMs and world models — the combination of all three is the path to physical intelligence.

## Detailed Notes

### 00:02 — The arc of the story
Spranger frames the whole talk as one continuous story built at Sony over five to six years: take reinforcement learning, build racing agents inside a game, beat the best human drivers, ship those agents into a commercial product, then reuse exactly the same infrastructure — the same "AI agent factory" — to solve problems in the physical world. The thesis is that the pipeline, not any single agent, is the deliverable.

### 00:27 — Gran Turismo and the indistinguishability test
The project begins with the 2022 Nature cover paper on Gran Turismo, a 30-year PlayStation franchise led by Yamauchi, whose design goal is recreating the sensation of racing rather than an arcade experience — a game where you genuinely have to hone driving skill to enjoy it. Spranger plays footage from an actual competition against one of the world's best drivers and challenges the audience to identify which car is the AI. He then reveals the gray car is the AI and the white car is driven by Miyauchi-san, a Gran Turismo world champion. The point is not just that the AI wins but that it is competitive *and* human-like.

### 01:39 — Why racing is a good benchmark
Three properties make Gran Turismo a rich testbed. First, physical realism: the game is built on a physics engine reproducing car dynamics in high fidelity, in some cases on real-world tracks, and racing lives at (and sometimes past) the edge of control. Second, tactics: you are not alone on the track, and any move you make against an opponent will be countered, so the agent must learn to deceive and probe. Third, sports etiquette: racing is a collaborative-competitive dance where crashing into other cars is out of bounds, yet passive driving means being overtaken and losing. A single end-to-end system had to solve all three simultaneously.

### 02:55 — The RL setup and the compute story
The game itself is the environment. Inputs range from visual to state representations analogous to an autonomous car's; the agent acts in the game; the reward rewards speed and overtaking and penalizes crashing into cars and failing to progress along the track. That is sufficient to produce highly specialized, extremely capable agents in Gran Turismo and other titles. Infrastructure was a real constraint: the game only runs on PlayStation, so Sony worked with PlayStation to use their cloud PlayStation fleet for the compute scale required. Once the research was settled, training is fast — ~15 minutes of driving to get around the track, ~24 hours to a strong driver, a few days to a superhuman policy.

### 04:16 — What superhuman actually looks like
Two demonstrations. In a time trial on Dragon Trail Seaside, the agent takes the "chicane of death" in a way no human driver ever has. In a multi-car clip (white cars human, colored cars AI), the agent tactically trades away track position early in order to set up a better corner entry, then executes a double overtake on exit. Spranger stresses that these subtle tactical choices about when to concede position for a better line are completely learned, not scripted.

### 05:38 — Fun, human learning, and objective swapping
Beating esports champions was not the end goal; Sony wanted agents that are *fun*. A high-end human racer testifies on video that she learned from the AI's lines — where she went wide and cut back in, the AI held a continuous line all the way around, and into turn one the AI braked earlier than she did but got a much better exit and beat her to the next corner, something she only noticed by watching the agent. Because it is all RL, the same framework retargets to other behaviors: swap the objective from going fast to burning maximum tire and you get superhuman drifting agents.

### 06:46 — Shipping it: the first paid AI power pack
Being part of Sony means the opportunity to ship to millions. Six months after the Nature paper, the team had iterated the technology into the game, culminating in what Spranger says he is proudest of: the first-ever paid power pack for Gran Turismo, where players pay directly for an AI experience. Because the agents feel human-like, PDI could design longer and more enjoyable races around the new capability — a direct commercial validation of the research.

### 07:33 — Same factory, real world: table tennis
The system already generalized across game genres — different titles, open-world games, casual games. The bigger step, released this year, applies the same technology to table tennis, which shares racing's structure: physical realism, tactics, and an opponent to beat, but now in the real world. The physical demands are extreme: the ball crosses the table in the blink of an eye, spin (the main separator between amateur and professional play) reaches about 9,000 RPM, and speeds reach up to 100 km/h. In a slowed-down clip, the ball clips the net — a situation not foreseen or trainable for — and the end-to-end policy, with no programming in the loop, replans at microsecond scale and returns it.

### 09:22 — Sim-to-real transfer and the overnight flywheel
As with Gran Turismo, the policy is trained in a custom table tennis simulation and then brought onto the real robot without any changes, and plays professionals directly. Spranger shows the robot beating Mu Hirano, a top table tennis player, and honestly shows her winning a point first before losing the game. Across many tested players, the team now has a flywheel: when the robot loses to an unforeseen or unexperienced tactic, that game's data retrains the policy overnight and the robot then beats that player.

### 10:30 — Closing argument: don't forget RL
Spranger closes with the field-level point. LLMs are great and world models are great, but reinforcement learning should not be forgotten: it is what builds highly specialized policies that solve tasks at superhuman capacity in both simulation and the real world. Solving the big problem of physical intelligence will come from combining all of these technologies rather than betting on one.

## Notable Quotes
- "We took reinforcement learning, we built racing agents in game, beat the best drivers, put them into product and then used exactly the same infrastructure, the same AI agent factory to solve problems in the real world."
- "Racing, I would say, is a interesting sport because it's a sort of collaborative and competitive dance."
- "This is the first ever paid power pack for Gran Turismo where people pay directly for an AI experience."
- "I think LLMs are great. I think world models are great. We should not forget about reinforcement learning and its ability to build highly specialized policies that can solve task in the real world and in simulation at superhuman capacity."

## Concepts Introduced
- [[AI Agent Factory]] — A reusable RL training pipeline and infrastructure that produces specialized superhuman agents across domains, from game racing to physical robotics.
- [[Gran Turismo Racing Agent]] — Sony AI's end-to-end RL policy that beat world-champion esports drivers while remaining human-like, published as a 2022 Nature cover.
- [[Sports Etiquette Constraint]] — The requirement that a racing agent drive aggressively enough to win without crashing into opponents, learned rather than hard-coded.
- [[Sim-to-Real Transfer]] — Training a policy entirely in a custom simulator and deploying it on real hardware without modification, as done for the table tennis robot.
- [[Overnight Retraining Flywheel]] — Using data from games the robot lost to retrain the policy overnight so it beats the player who previously exploited an unseen tactic.
- [[Physical Intelligence]] — The long-horizon goal of agents that act competently in the physical world, which Spranger argues requires combining RL with LLMs and world models.
