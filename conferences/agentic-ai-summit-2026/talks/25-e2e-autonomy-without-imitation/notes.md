---
type: Talk Notes
title: "E2E Autonomy Without Imitation"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "25"
speaker: Wei Zhan
speaker_org: Applied Intuition
track: plenary
session_type: talk
video: https://youtube.com/watch?v=LvYaMH9tYrs
tags: [autonomous-driving, reinforcement-learning, self-play, world-models, closed-loop-training, physical-ai, end-to-end-autonomy]
timestamp: 2026-08-13T00:00:00Z
---

# E2E Autonomy Without Imitation

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Wei Zhan (Applied Intuition)
**Video:** [YouTube](https://youtube.com/watch?v=LvYaMH9tYrs)

## TL;DR
Wei Zhan argues that end-to-end driving — the first massively productionized physical AI — should be trained without imitation learning at all, using large-scale closed-loop reinforcement learning inside a reactive world model. He frames this as the shift from "AV 2.0" open-loop scaling to "AV 3.0" closed-loop scaling, and describes Applied Intuition's two-phase decomposition of the problem into *learn to drive* and *learn to see*. Phase one, TerraZero, is a high-throughput self-play RL framework that accumulates roughly 25 centuries of driving experience with zero human demonstrations on public-dataset maps, and reaches state of the art on vector-based closed-loop planning benchmarks — with the largest margin over imitation baselines on non-saturated corner-case benchmarks like InterPlan. Phase two, Terra Transfer, distills that self-play expert into an end-to-end (sensor-input) policy by aligning latents and actions on offline driving cases, achieving state of the art on closed-loop end-to-end benchmarks with no imitation anywhere in the recipe. The closing claim is that self-play and closed-loop RL with reactive world models are *pre-training* techniques for autonomy, not merely post-training polish, and that framework throughput is the decisive factor.

## Key Takeaways
- L2++ ADAS has converged on imitation-learning-based end-to-end stacks in mass production, with leading players adding only *open-loop* RL post-training; the next step is closed-loop RL inside a reactive world model.
- The paradigm shift is labeled AV 2.0 (open-loop scaling) → AV 3.0 (closed-loop scaling), where the world model must reactively generate both surrounding agent behavior and visual observations.
- Applied Intuition's key design move is decoupling **learn to drive** (policy/behavior) from **learn to see** (perception-to-action), instead of training one end-to-end model on everything at once.
- TerraZero is a self-play RL framework claimed to be substantially higher-throughput than other state-of-the-art driving simulators and self-play frameworks.
- TerraZero accumulates ~25 centuries of driving experience using only public-dataset-scale map diversity and **zero human demonstrations**, with a claimed path to 2–3 orders of magnitude more by scaling GPU compute and map diversity.
- TerraZero policies hit state of the art on vector-based closed-loop planning benchmarks, with the clearest edge over imitation planners on non-saturated corner-case benchmarks such as InterPlan, and show zero-shot generalization across global cities.
- Terra Transfer trains an end-to-end autonomy model by aligning both its **latents** and **actions** with the TerraZero self-play expert on the same driving cases drawn from an offline dataset — a distillation from a synthetic expert rather than from human driving logs.
- Terra Transfer reaches state of the art on closed-loop end-to-end driving benchmarks against imitation-based methods, handling intentionally constructed challenging scenarios.
- Closing claim: self-play / closed-loop RL with reactive world models is a powerful *pre-training* technique for autonomy, and RL-framework and world-model throughput is a decisive competitive factor.

## Detailed Notes

### 00:03 — Framing: physical AI without imitation
Zhan opens by positioning end-to-end autonomy as the first massively productionized physical AI deployed in the real world, then states the counterintuitive thesis of the talk: that such autonomy can be enhanced *without imitation*, purely with reinforcement learning — a position he acknowledges runs against the mainstream of the field.

### 00:32 — Applied Intuition context
Applied Intuition is described as a premier physical AI technology provider spanning cars, trucks, agriculture, mining, and construction, supplying autonomy stacks, an OS, simulation tools, and broader physical AI infrastructure. He cites a $15B valuation and over 1,000 engineers, plus a research program on reinforcement learning and world models for autonomy and robotics with award-winning publications at top venues.

### 01:14 — AV 2.0 → AV 3.0
The current L2++ ADAS paradigm has converged on imitation-learning-based end-to-end models in mass production, with the more advanced players layering on *open-loop* RL post-training. Zhan argues that pushing safety and robustness to the next level requires closed-loop RL inside a world model that reactively generates surrounding behavior and visual observations. He names this transition explicitly: AV 2.0 open-loop scaling giving way to AV 3.0 closed-loop scaling.

### 02:07 — Decoupling learn-to-drive from learn-to-see
Applied has built a high-throughput reactive world model to support large-scale closed-loop RL for imitation-free end-to-end autonomy, and reports strong performance from it. But Zhan asks whether there is a smarter route, and answers with a decomposition: phase one learns *to drive* via large-scale self-play RL (echoing an earlier speaker, Michael, on self-play); phase two uses that robust, generalizable self-play expert to teach a separate end-to-end model to align its driving-behavior output.

### 02:37 — Phase one: TerraZero
TerraZero is the self-play RL framework for phase one, presented as much faster and higher-throughput than other state-of-the-art driving simulators and self-play frameworks. Using only public-dataset-scale map diversity it obtains about 25 centuries of driving experience with zero human demonstrations, and Zhan claims that figure can be scaled two to three orders of magnitude higher simply by scaling GPU compute and map diversity.

### 04:06 — TerraZero benchmark results
Policies trained by TerraZero reach state of the art on several vector-based closed-loop planning benchmarks. Zhan stresses that the margin over imitation-learning-based planners is clearest on benchmarks that are not saturated — those composed of corner cases only, such as InterPlan — and that the policy handles a variety of challenging scenarios with desirable actions and zero-shot generalization across cities worldwide.

### 04:48 — Phase two: Terra Transfer
Terra Transfer trains an end-to-end autonomy model taught by the TerraZero self-play expert. The alignment happens on two channels — the latent representations and the actions — evaluated on the same driving cases drawn from an offline dataset. Because the teacher itself never saw human demonstrations, the resulting end-to-end model contains no imitation anywhere in its training recipe, yet reaches state of the art on closed-loop end-to-end driving benchmarks with what Zhan calls surprisingly robust behavior on intentionally created challenging scenarios.

### 05:47 — Takeaways
Zhan closes on three points: the autonomy paradigm is shifting to closed-loop scaling (AV 3.0); both end-to-end and vector-based planners can reach state of the art with self-play/closed-loop RL alone, no imitation; and self-play closed-loop RL with a reactive world model should be understood as a *pre-training* technique for autonomy development rather than a post-training trick. He ends by naming throughput of the RL framework and world model as the decisive factor for this paradigm.

## Notable Quotes
- "We want to talk about how we can enhance such kind of autonomy with something without imitation, just with reinforcement learning, which is a bit counterintuitive to the mainstreams."
- "It can still obtain 25 centuries of driving experience with zero human demonstrations."
- "Self-play close RL with reactive world model — that is not just some post training technique. Actually, they are very powerful pre-training techniques for autonomy development."
- "The throughput for reinforcement learning framework and the world models can be a decisive factor for such kind of paradigm for closed-loop scaling."

## Concepts Introduced
- [[AV 3.0 Closed-Loop Scaling]] — the shift from open-loop data scaling to scaling autonomy training inside reactive closed-loop simulation.
- [[Reactive World Model]] — a learned simulator that generates surrounding-agent behavior and visual observations that react to the ego policy's actions.
- [[TerraZero]] — Applied Intuition's high-throughput self-play RL framework that learns to drive from zero human demonstrations.
- [[Terra Transfer]] — a method that trains an end-to-end sensor-input policy by aligning latents and actions with a self-play expert.
- [[Learn-to-Drive / Learn-to-See Decoupling]] — splitting autonomy training into a behavior-learning phase and a perception-alignment phase.
- [[Imitation-Free Autonomy]] — an autonomy training recipe with no human-demonstration imitation at any stage.
