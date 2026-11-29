---
type: Lecture Notes
title: "Computer Use Agents"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "07"
video: https://youtube.com/watch?v=jwGluLrrqjQ
tags: [computer-use, multimodal-agents, gui-grounding, benchmarks, training-environments]
timestamp: 2026-09-27T00:00:00Z
---

# Computer Use Agents

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=jwGluLrrqjQ)

## TL;DR

JY Koh surveys computer-use agents (CUAs), which observe rendered interfaces, reason over multimodal histories, execute mouse/keyboard actions, and verify changes. Progress depends on evaluation that measures real end state and long-horizon progress, multimodal action policies, and resettable environments that can generate demonstrations and verified RL rollouts safely at scale.

## Key Takeaways

1. CUAs operate an observe–reason–act loop over screenshots, accessibility data, and GUI actions, making grounding and state verification central.
2. Static action prediction is scalable but cannot measure recovery or task completion; end-to-end benchmarks use programmatic state, model judges, or human review.
3. Live-web realism introduces benchmark drift, safety risk, and reproducibility problems, while simulated sites and virtual machines offer resettable evaluation.
4. Long-horizon tasks need partial-credit rubrics and process checks because binary final-state scores discard meaningful progress.
5. Training combines UI/action pretraining, SFT on human or synthetic trajectories, and RL on verified rollouts in generated or audited environments.

## Detailed Notes

### What a computer-use agent does [00:00-12:59]

A CUA receives a user goal, observes a rendered GUI, predicts an action such as click, type, scroll, or keypress, executes it through infrastructure, obtains a new screenshot or structured representation, and repeats. Research progressed from toy interfaces to realistic cloned applications, virtual desktops, and real products. Modern coding agents can generate convincing mock applications and synthetic seeded data, reducing environment-construction cost.

### Static and end-to-end web evaluation [13:00-29:59]

Static grounding benchmarks such as ScreenSpot-Pro and Mind2Web score whether one predicted action targets the correct element, but do not roll out consequences. WebArena hosts reproducible sites and validates resulting application state. VisualWebArena makes screenshots essential. Live-web tasks such as WebVoyager are realistic but require LLM/VLM judging or human review and suffer continual drift as sites and content change.

### Desktop and long-horizon benchmarks [30:00-46:59]

OSWorld evaluates real applications inside a Linux VM with custom end-state checks; related suites cover Windows, Android, enterprise workflows, and cross-app work. Long-horizon benchmarks such as Odysseys and OSWorld 2.0 span extended workflows where a file may exist yet still be semantically wrong. Hybrid scoring combines final state, intermediate rubric checks, process evidence, and sometimes human review to expose partial progress and failure location.

### Multimodal action policies [47:00-57:59]

A vision-language model consumes interleaved screenshots, text, and past actions, then emits the next action in a harness-specific format. Systems differ in coordinate clicks, grounded element references, accessibility trees, or code-based interaction. Alternative representations can improve cross-platform transfer, while screenshot grounding remains attractive because it covers arbitrary rendered interfaces.

### Data and training environments [58:00-01:12:59]

Pretraining teaches UI element understanding and action prediction. SFT imitates human demonstrations and filtered synthetic trajectories; synthetic data is noisier but scales. RL needs environments that are resettable, safe, and paired with verifiable rewards. CUA-Gym co-generates mock applications, tasks, initial states, and reward checks, while Gym-Anything creates and audits setups for real installed software. Successful trajectories can be distilled from stronger teachers into smaller policies.

### Remaining deployment problems [01:13:00-01:14:25]

CUAs remain costly and slow because every step involves multimodal inference and UI execution. Personalization requires inferring user context without violating privacy or intent. Better background infrastructure, observability, and user experience are needed, and multi-agent planning can parallelize work only when coordination is reliable.

## Notable Quotes

> “The model then takes in this new observation and it produces a new action… conditioned on this updated observation.” [05:02]

> “Because it’s static you can’t really roll out the agent end to end.” [15:07]

> “We need simulated environments for RL.” [01:10:10]

## Concepts Introduced

- [[Computer-Use Agent]] — agent that observes and controls graphical user interfaces
- [[GUI Grounding]] — mapping an instruction to the correct visible interface element or coordinate
- [[Static Action Evaluation]] — scoring a single predicted GUI action from a fixed observation
- [[Programmatic End-State Evaluation]] — verifying the resulting application state after a rollout
- [[Benchmark Drift]] — loss of reproducibility as live websites and software change
- [[Long-Horizon Progress Reward]] — partial credit for meaningful intermediate state or process milestones
- [[CUA-Gym]] — generated resettable applications, tasks, states, and rewards for CUA training
- [[Gym-Anything]] — creation and auditing of task environments across real installed software

## Connections to Other Lectures

The agent loop and tools come from Lectures 01–02; long multimodal histories invoke Lecture 03's context techniques. Lecture 05's graph plans and multi-agent coordination address long GUI workflows. Lectures 08–09 provide the demonstration learning and reinforcement learning stages described here.

## Open Questions

- Which combination of screenshots, accessibility trees, and code provides the best transferable action representation?
- How can live-web evaluations stay realistic without sacrificing safety and reproducibility?
- What reward designs capture true completion on hours-long, cross-application tasks?
