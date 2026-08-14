---
type: Talk Notes
title: "Trustworthy Agents in the Real World: Physical Autonomy Lessons"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "78"
speaker: Vincent Vanhoucke
speaker_org: Waymo
track: atlas
session_type: keynote
video: https://youtube.com/watch?v=ntZbtfcolwU
tags: [physical-ai, autonomous-driving, world-models, long-horizon-planning, reliability, simulation, levels-of-autonomy, trust]
timestamp: 2026-08-13T00:00:00Z
---

# Trustworthy Agents in the Real World: Physical Autonomy Lessons

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Vincent Vanhoucke (Waymo)
**Video:** [YouTube](https://youtube.com/watch?v=ntZbtfcolwU)

## TL;DR
Vanhoucke frames Waymo as an agentic AI company whose agents happen to be "big beautiful hunks of metal with four wheels" — thousands of them running long-horizon tasks to completion for paying customers across 11 cities, fully autonomously. His argument is that every hard problem now surfacing in agentic AI (reliability at scale, human-agent handoff, error compounding over long horizons) was already encountered and partly solved in physical AI, and he offers three lenses on it: industrial automation ("it's all a game of nines," and each nine requires a system redesign, not a better model), levels of autonomy (level 3 is a miserable place to be, and level 2 does not gracefully graduate into level 4), and nonlinear dynamical systems (observability, controllability, stability, realizability). The constructive payload is world modeling: Waymo built the Waymo World Model by adapting Google DeepMind's Genie 3 video generative model to real-world physics, Waymo camera rigs, and grafted-on LiDAR generation, giving high-fidelity closed-loop evaluation and counterfactual rollouts. He closes by challenging builders of virtual agents to answer a single question — what is *your* world model? — since high-fidelity simulation of the environment is the prerequisite for long-horizon planning and resilience.

## Key Takeaways
- Waymo runs thousands of autonomous agents in 11 cities today, serving paying customers on long-horizon tasks completed end-to-end without human intervention; the stated goal is "autonomy at scale" and becoming "the world's most trusted driver."
- Trust is broader than safety: it decomposes into consistency, repeatability, and predictability — the same factors that govern trust in non-physical agents.
- Reliability is "a game of nines." Going from 99% to 99.9% to 99.999% is not achieved by a better model or a marginally lower error rate; each nine forces a redesign of the system for that reliability level.
- Level 3 autonomy — mixed human/agent control — is bad for cognitive load, safety, and productivity. The same discomfort showed up in agentic AI as teams moved from code completion to agents.
- Level 2 and level 4 are fundamentally different systems, not points on a continuum; you cannot incrementally graduate from one to the other. Code-completion systems are not simplified agentic systems.
- Agentic systems are extremely nonlinear dynamical systems; the control-theory concepts (observability, controllability, stability, realizability — "can you actually do the task") transfer even where the math does not.
- Per-step error minimization produces correlated errors that carry the system far from its intended trajectory — the DAgger problem. This is why long-horizon planning, RL, and long-horizon objective functions exist.
- Waymo's approach: optimize one step at a time but imagine the future — dream up what the long horizon looks like under a candidate action. That imagination is the world model.
- The Waymo World Model was built by fine-tuning Google DeepMind's Genie 3 video generative model onto Waymo camera views, with LiDAR generation grafted on; it produces ~30-second fully imagined rollouts in closed loop.
- Generalization is what makes a world model valuable: Waymo has never seen an elephant on the road, but a properly tuned model renders one in both camera and LiDAR — enabling simulation of raging fires, snow on the Golden Gate Bridge, and Halloween costumed pedestrians that must be recognized as vulnerable humans, not moving blobs.

## Detailed Notes

### 00:02 — Waymo as an agentic AI company
Vanhoucke opens by reframing Waymo for an agentic AI audience: it *is* an agentic AI company, except its agents are physical vehicles. Thousands of them operate in the real world today, executing very long horizon tasks to completion for real paying customers, fully autonomously, across 11 US cities with ambitions to expand domestically and abroad. The mission is autonomy at scale and being the world's most trusted driver. He stresses that trust is deliberately the central term rather than safety, because trust also encompasses consistency, repeatability, and predictability — precisely the axes on which people decide whether to trust any agent.

### 01:25 — Physical AI as a preview of agentic AI's hard problems
He warns the audience he is "just getting started" on the parallels. Roboticist friends look at agentic AI with a knowing smile: the problems the field is now hitting are the same ones robotics has wrestled with for twenty years. The core question in both worlds is identical — how do you build a system with enough affordances to do interesting things in the real world while remaining trustworthy, able to evolve in the real world on real tasks, safely and with stability and consistency. These problems were first exemplified in physical AI and are now landing on agentic AI.

### 02:43 — Lens one: industrial automation and the game of nines
Industrial automation is the art of chaining together components that mostly work but occasionally fail — an assembly line — and harnessing them into high reliability, safety, and autonomy over long time horizons at scale. His chosen lesson: it's all a game of nines. At small scale 99% repeatability is tolerable; at scale you need 99.9%, then 99.999%. Crucially, every additional nine typically requires a *different solution*. You do not earn a nine by improving the model or shaving the error rate; you redesign the system for the reliability level you want.

### 04:04 — Lens two: levels of autonomy and the level-3 trap
Autonomous driving's five levels run from no automation through driver assistance to Waymo's level 4 high automation. Coding and AI agents show the same gradation, from hand-writing code all the way to "you just yolo it" and let the agent write everything. Two AV lessons transfer. First, level 3 is a weird and unpleasant beast — bad for cognitive load, bad for safety, bad for productivity — and the agentic AI field felt exactly this when it moved from code completion to agents, with control oscillating between human and agent across an uncomfortable interface. Second, level 2 and level 4 are different beasts requiring different design decisions and approaches; there is no incremental graduation path, only a dramatic rethink.

### 05:44 — Lens three: dynamical systems and the DAgger problem
Control theory in robotics studies nonlinear dynamical systems, and agentic systems are extremely nonlinear dynamical systems. The specific math may not translate, but the concepts and the way of thinking do: observability, controllability, stability, and realizability — the last meaning simply whether the task can be done at all. The concrete lesson, one already partly absorbed by the agentic community, is that optimizing for closed-loop long-horizon behavior demands a different reward system than optimizing open loop. In robotics this is the DAgger problem: minimizing error at each step of a multi-step system yields highly correlated errors, and the system ends up somewhere entirely different from the intended destination. Step-at-a-time optimization has not worked, which is why the field turned to long-horizon planning, reinforcement learning, and long-horizon objective functions.

### 07:32 — World models as imagined long horizons
Waymo's resolution is to still optimize one step at a time, but to condition that step on an imagined future — dreaming up what the long horizon would look like under a specific action. That is where world models enter. Waymo built its own, named (with self-deprecating humor about their creativity) the Waymo World Model, and uses it for evaluation and simulation of long-horizon behavior in closed loop with high fidelity.

### 08:22 — Ingredient one: realism
Realism comes first. Waymo started from Google DeepMind's Genie 3 video generative model, which has *a* notion of physics but an undifferentiated one — it handles Minecraft physics as happily as real-world physics. Waymo wanted real-world physics and real-world visuals, not video-game versions, so they fine-tuned and adapted the model to Waymo's use cases: all the cameras on the vehicle, plus LiDAR generative capabilities grafted onto the model. The demo shown is a 30-second rollout of a completely imagined scene, including plausible LiDAR.

### 09:32 — Ingredient two: controllability
A world model must support counterfactuals — dreaming up what is possible under any action, not merely replaying what happened. Turning left or going straight instead of right must still render at high fidelity. Waymo can also steer scene attributes through language: regenerate the same scene in the morning or at night, change weather to cloudy or foggy, alter appearances. And it supports fine-grained control by conditioning the entire model on all cars, all pedestrians, and the lane geometry — so one can ask what happens if a specific car moves from one lane to another.

### 10:55 — Ingredient three: generalization and the elephant test
Simulating only the distribution you already observe has limited value; a world model shines when it extrapolates to scenarios never observed, or ones you never *want* to observe. The running example is an elephant on the road. Trained naively on Waymo data alone, the model returns no elephant at all. Tuned partway for generalization and world knowledge, it tries hard and fails amusingly — an elephant-looking truck, because it knows trucks well and cannot reconcile the two. Done right, it produces a full elephant that the model genuinely understands, and even the LiDAR channel, which has never seen an elephant, renders reasonably. This unlocks driving through a raging fire (never experienced, not implausible), snow on the Golden Gate Bridge, and a costumed pedestrian.

### 12:52 — Semantics as a safety requirement
The Halloween costume case is not a novelty: every year people in costume walk around, sometimes in various stages of inebriation. The system must recognize that the shape on the road is a human being and a vulnerable one, not a random moving blob. A significant amount of safety derives from understanding the semantics of the scene — and that understanding has to be validatable.

### 13:30 — Closing: what is your world model?
With only 15 minutes he keeps it high level, but stresses the connection: physical AI is agentic AI taken to the next frontier, and lessons from robotics, automation, and autonomy apply to non-physical agents. He leaves the audience of virtual-agent builders with a direct question — what is your world model, do you have a high-fidelity simulation of your environment? — because that is the key to long-horizon planning, resilience, and long-range autonomy.

## Notable Quotes
- "Waymo is an agentic AI company because of course except our agents are, you know, big beautiful hunks of metals that are have four wheels and are driving around in your neighborhood."
- "It's all a game of nines... Every nine that you earn is not earned by just improving your system a little bit, getting a better model or reducing the error rate. You have to redesign your system for the level of reliability that you want."
- "Level three is not a very pleasant place to be. It's very bad for cognitive load. It's very bad for safety. It's very bad for productivity."
- "I want to ask the audience that is working on virtual agents what is your world model or do you have a very good high fidelity simulation of your environment because that's a key to being able to do long horizon planning."

## Concepts Introduced
- [[Game of Nines]] — the principle that each additional nine of reliability demands a different system design, not an incremental model improvement.
- [[Levels of Autonomy]] — the AV five-level gradation, whose level-3 trap and level-2/level-4 discontinuity transfer directly to agentic AI.
- [[DAgger Problem]] — compounding correlated errors from per-step error minimization in multi-step systems, motivating long-horizon objectives.
- [[Waymo World Model]] — Waymo's controllable generative simulator of driving scenes, used for closed-loop long-horizon evaluation.
- [[Counterfactual Scene Generation]] — rendering high-fidelity outcomes for actions and conditions that never occurred, including out-of-distribution events.
- [[Scene Semantics for Safety]] — recognizing what an object *is* (a vulnerable human, not a moving blob) as a validated safety requirement.
