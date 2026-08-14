---
type: Talk Notes
title: "Towards AI Co-Scientists: Agentic AI for Scientific Discovery"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "68"
speaker: Rose Yu
speaker_org: UC San Diego
track: nexus
session_type: talk
video: https://youtube.com/watch?v=MkPMM2jZr6s
tags: [ai-for-science, physics-guided-ai, scientific-discovery, agentic-systems, climate-modeling, uncertainty-calibration, formal-verification, simulation]
timestamp: 2026-08-13T00:00:00Z
---

# Towards AI Co-Scientists: Agentic AI for Scientific Discovery

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Rose Yu (UC San Diego)
**Video:** [YouTube](https://youtube.com/watch?v=MkPMM2jZr6s)

## TL;DR
Rose Yu argues that AI co-scientists for the physical world — partners in discovery rather than chatbots — break three core assumptions of mainstream agentic systems: the environment obeys hard physical laws, the "world model" used to verify an agent is a simulation that can take days or weeks to run, and the interesting events are rare and uncertainty-laden so confidence must be genuinely calibrated. Her lab's answer is *physics-guided AI*: ground agents in differential equations and symmetries, wire formal reasoning tools and verifiable environments into the loop, and let the agent adaptively trade off cheap internal reasoning/memory retrieval against expensive simulation calls. The recipe has produced concrete wins across domains — roughly 2x more accurate climate question answering, a #1 result on PutnamBench beating ByteDance's proprietary system (50% -> 70%), and drug designs with 18–35% better binding energies under molecular dynamics evaluation. Her flagship system, Defrost, is pitched as the first agentic weather scientist, compressing extreme-event analyses that take human scientists weeks into a couple of hours. She has now spun the same recipe out into a startup applying physics-grounded agents to supply chain and operations — the critical infrastructure of the physical economy.

## Key Takeaways
- AI for the physical universe breaks standard agentic assumptions on three axes: physical laws/symmetries/conservation as required guardrails, simulations-as-world-models that run for days-to-weeks, and rare high-uncertainty events needing calibration ("if the agent says it's 100% sure it will rain tomorrow, it should actually be 100% correct").
- The proposed recipe is **physics-guided AI**, written up in a PNAS paper: ground agents in differential equations (the building blocks of simulations) and symmetries (the governing principles of the physical universe), then loop that grounding into open-ended agentic reasoning.
- The central agent capability is an **adaptive reasoning loop** that trades off fast retrieval from memory against expensive simulator calls, rather than treating tool use as uniformly cheap.
- Climate application: the adaptive reasoning loop yields **2x more accurate** question answering on climate-related reasoning tasks.
- Formal math: verifiers built on **Lean and Isabelle** ground the reasoning engine and took the team to **#1 on PutnamBench**, improving over ByteDance's proprietary solution from **50% to 70%** problems solved.
- Drug design: agent-generated molecules evaluated by **molecular dynamics simulators** achieved **18–35% more favorable binding energies**.
- **Defrost** — billed as the first agentic weather scientist — reads large highly numerical weather datasets, generates and runs code in a parallel execution environment, orchestrates climate simulators and weather forecasters, and writes up impacts of extreme events like wildfires and earthquakes; analyses that take human weather scientists weeks now take a couple of hours.
- Yu has launched a startup (she is CEO) porting the same recipe out of the lab into supply chain and operations: adaptive research, collaborative forecasting, what-if simulation, and actionable mitigation plans — e.g. tracing a Southeast Asian typhoon's impact on shipping lanes and chip-manufacturer lead times in a couple of hours.

## Detailed Notes

### 00:02 — Framing: co-scientists, not chatbots
Yu introduces herself as a UC San Diego professor directing the Spatiotemporal Machine Learning Lab, which builds machine learning algorithms for the physical world. The question that has been "bugging us for the past few years" is how to build AI co-scientists that genuinely help with research — not as chatbots, but as partners that can reason in a physical universe and lead to open-ended discoveries.

### 00:50 — What makes AI for the physical universe hard
Three distinguishing challenges. First, the physical world has laws of physics, symmetries, and conservation laws, and it is unclear how to build these as guardrails into current agentic systems. Second, physical sciences rely on expensive first-principles simulations — climate change over 50 years, disease spread across billions of people, atomic interactions in materials and biological systems — that take days or weeks to return feedback; if such simulations are the world models used to verify agents, the interaction pattern with the environment has to change. Third, the interesting events are rare and carry huge uncertainty, so calibration matters: an agent claiming 100% confidence in rain tomorrow should be right 100% of the time.

### 02:35 — The three open questions
Yu restates the challenges as design questions that break common agentic assumptions: how to build agents that adaptively interweave internal reasoning with simulations that may run for days; how to bake the laws of physics into the agents' reasoning engine; and how to properly calibrate uncertainty.

### 03:03 — Physics-guided AI as the recipe
The answer her lab has converged on over the years is physics-guided AI: agents that trade off between adaptive tools and integrate formal reasoning tools into a verifiable environment. She points to a PNAS paper laying out the approach — grounding agents in differential equations, which are the building blocks of simulations, and in symmetries, which are the governing principles of the physical universe, then looping that grounding into the open-ended agentic reasoning cycle.

### 04:00 — Evidence across three domains
The recipe transfers. In climate science, the adaptive reasoning loop lets the agent trade off fast memory retrieval against expensive climate model projections, doubling accuracy on climate reasoning question answering. In mathematics, verifiers using Lean and Isabelle ground the reasoning engine for theorem proving; the team ranked first on PutnamBench — one of the hardest formal theorem-proving benchmarks — moving the state of the art from ByteDance's proprietary 50% to 70%. In chemistry, designed drugs evaluated by molecular dynamics simulators showed 18–35% better binding energies.

### 05:17 — Defrost, the agentic weather scientist
Defrost is presented as the first agentic weather scientist. It ingests large, highly numerical weather datasets, generates and runs code in a parallel code execution environment, orchestrates a range of tools from climate simulators to weather forecasters, and produces a written report on the impact of extreme events such as wildfires and earthquakes. The equivalent human analysis typically takes weather scientists a couple of weeks; the agent does it in hours.

### 05:58 — From lab to the physical economy
Yu has launched a startup, where she is CEO, to take physics-grounded agents from the lab into the real world — deploying agents for adaptive research, collaborative forecasting, simulation of what-if scenarios, and actionable insights supporting supply chain and operations, which she calls the critical infrastructure of the physical economy. The demo scenario: a chip manufacturer asks in natural language how a typhoon hitting Southeast Asia will affect shipping lines; the agent researches the impacted lanes, estimates lead-time and arrival disruptions, and produces a mitigation plan within a couple of hours. She closes by thanking funding agencies and inviting interested attendees to talk.

## Notable Quotes
- "How can we build AI co-scientists that actually help you with research? Not as chatbots, but as partners that can reason in a physical universe and then lead to open-ended discoveries."
- "How can we calibrate this kind of uncertainty so that when the agent says, 'I'm 100% sure that tomorrow is going to rain.' then we know it's actually 100% correct."
- "How can we build agents that adaptively interweave between internal reasoning and these expensive simulations that could run for days?"
- "This type of analysis will typically take weather scientists a couple weeks to do. Now, using agents we can do that in couple of hours."

## Concepts Introduced
- [[AI Co-Scientist]] — an AI research partner that reasons about the physical universe and drives open-ended discovery, as opposed to a conversational assistant.
- [[Physics-Guided AI]] — Yu's recipe for grounding agents in differential equations and physical symmetries before looping them into open-ended agentic reasoning.
- [[Adaptive Reasoning Loop]] — an agent control loop that trades off cheap internal reasoning/memory retrieval against expensive simulator invocations.
- [[Simulation as World Model]] — using first-principles scientific simulators as the verifying environment for agents, despite runtimes of days to weeks.
- [[Uncertainty Calibration for Agents]] — requiring an agent's stated confidence in rare physical events to match its empirical correctness rate.
- [[Defrost]] — an agentic weather scientist that orchestrates data, code execution, climate simulators, and forecasters to report on extreme events.
- [[Formal Verification Grounding]] — using Lean and Isabelle proof assistants as verifiers to ground an agent's mathematical reasoning engine.
