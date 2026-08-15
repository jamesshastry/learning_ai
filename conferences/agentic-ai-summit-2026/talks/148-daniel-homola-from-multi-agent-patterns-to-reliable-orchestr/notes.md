---
type: Talk Notes
title: "From Multi Agent Patterns to Reliable Orchestration"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "148"
speaker: Daniel Homola
speaker_org: BMW Research
session_type: talk
video: https://youtube.com/watch?v=H6E46K0WPWg
tags: [multi-agent-systems, orchestration, agent-delegation, gui-agents, evaluation, benchmarking, automotive-ai, routing]
timestamp: 2026-08-13T00:00:00Z
---

# From Multi Agent Patterns to Reliable Orchestration

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Daniel Homola (BMW Research)
**Video:** [YouTube](https://youtube.com/watch?v=H6E46K0WPWg)

## TL;DR
Homola argues that the interesting problem in multi-agent systems isn't the coordination patterns — handoffs, agents-as-tools, classifier/router — but the runtime delegation decision every pattern reduces to: who should handle this piece of work, in this context? Grounding the argument in a multi-agent in-car voice assistant with navigation, car control, and GUI (computer use) agents under an orchestrator, he shows why this isn't ordinary tool selection: capabilities genuinely overlap, so a request like "play some jazz" has multiple valid trajectories depending on whether a playlist is already on screen, and the choice must weigh cost, latency, and the driver or passenger's experience alongside capability. He also draws a sharp line between tools and agents — a tool call is bounded, delegating to an agent is unbounded and may loop, ask for clarification, get stuck, resume later, or never return cleanly — so orchestration is deciding when it's safe to hand over unbounded control. The consequence is evaluative: benchmarks that only ask whether the final task succeeded are inadequate, and enterprises should build per-agent-team benchmarks that combine into a shared orchestration and delegation benchmark carrying full runtime context.

## Key Takeaways
- All multi-agent coordination patterns — handoff (control transfers), agents-as-tools (orchestrator delegates and waits), classifier/router (dispatch each turn to a specialist) — reduce to the same runtime delegation choice, whatever each enterprise names them.
- Agent delegation is not tool selection. Tool selection is typically evaluated against one ground-truth label; in delegation, capability overlap between agents is normal and expected.
- The canonical ambiguity example: "play some jazz" is best served by the media API on an empty screen, but tapping an already-displayed song or playlist via the GUI agent is equally valid — ground truth is a set, not a label.
- Delegation must weigh cost, latency, and the desired user experience (for the driver or passenger), not just which agent is capable.
- Even implemented as a tool call, agents are not tools: a tool call is bounded, agent delegation is unbounded and can start an autonomous loop that reasons, asks for clarification, gets stuck, resumes later, or never returns cleanly.
- Therefore orchestration is not just capability selection — it's deciding when it is safe and useful to let another loop take over effectively unbounded control.
- Some requests are unambiguous ("navigate me to Munich" → navigation agent), so reliable systems should not force every request into one canonical label but adapt using runtime context.
- Benchmarks must go beyond final-task success to score the reasonableness of the path, cost, latency, and user experience, with datasets that carry full runtime context and metrics chosen per objective (sometimes latency, sometimes human-machine collaboration).
- Homola's enterprise recommendation: each team owning an agent builds its own benchmark, and those combine into a shared orchestration and delegation benchmark that also covers the coordination patterns between agents.

## Detailed Notes

### 00:02 — The real question behind the patterns
Homola introduces himself from BMW Research and immediately reframes his own title: it sounds like a patterns talk, but the core question is simple — in an agentic or multi-agent system, who should handle this piece of work? Reliable orchestration, he argues, depends on making that choice well, repeatedly, at runtime. His background is agentic architecture at the system level for agentic AI customer products, plus graphical user interface agents — computer use agents that operate screens the way users do. He points to a talk he gave the previous year at the AI Engineer conference for the motivation behind the GUI agent paradigm and why an enterprise would adopt it as one of its agents.

### 00:52 — Grounding: the in-car voice assistant
The running example is a multi-agent in-car voice assistant with three agents: a navigation agent for finding routes, a car control agent for windows, seats, and climate, and a GUI/computer use agent that operates applications through the screen. Above them sits an orchestrator that coordinates execution and sometimes combines results. Homola's claim is that the hard part of orchestration isn't the patterns or the plumbing between agents — it's the delegation choices and coordination, done reliably under constantly changing context.

### 01:38 — Every pattern collapses to one decision
He enumerates the coordination patterns and shows they share a core. In a handoff, control transfers to another agent. In agents-as-tools, the orchestrator delegates work to specialized agents and waits for the result. With a classifier or router, each turn is dispatched to a specialist. Other patterns exist and every enterprise names theirs differently, but essentially they are the same thing: the choice of which agent or tool a piece of work should go to.

### 02:16 — Why this isn't tool selection
This can sound like ordinary tool selection, but it isn't. Tool selection is usually evaluated against one ground-truth label, whereas for agent delegation — who should handle this work in this context — overlap is normal, because multiple agents can solve the same task; the GUI agent in particular overlaps with almost everything. The choice must also account for cost, latency, and the user experience being offered to whoever is in the driver's seat or the passenger seat. His example: if the user says "play some jazz," the media API may be best on an empty screen, but if a song or playlist is already displayed, tapping it is also a valid choice. Ground truth doesn't have to be a single label; multiple acceptable valid choices can coexist.

### 03:07 — Agents are not tools: bounded vs. unbounded
Overlap isn't the only problem. Even when delegation is implemented as a tool call, agents are not tools. A tool call is bounded; agent delegation is unbounded. Delegating to an agent can start an autonomous loop that may reason, ask for clarification, get stuck, resume later, or never return cleanly. So orchestration is not merely selecting a capability — it's deciding when it is safe and useful to let another loop take over what amounts to unbounded control.

### 03:50 — Ambiguity and runtime context
Homola returns to the ambiguity spectrum with concrete cases. "Navigate me to Munich" is clear: the navigation agent. "Play some jazz" admits multiple valid trajectories and multiple valid agents. The design implication is that reliable systems should not force these into one canonical label; they should use the runtime context and adapt accordingly.

### 04:21 — Evaluation consequences
Overlapping agents producing multiple valid choices has direct consequences for evaluation. A benchmark should not only ask whether the final task succeeded — it must also consider whether the path was reasonable, and the cost, latency, and intended user experience. Datasets should be built to carry the full runtime context, and metrics chosen to match the objective: sometimes optimizing for latency, sometimes for human-machine collaboration.

### 04:49 — Building this in an enterprise, and closing
For enterprise adoption, Homola proposes that every team owning an agent build its own benchmark, then multiple teams combine those into a shared benchmark that additionally covers the coordination patterns and how everything works together — an orchestration and delegation benchmark. He closes on the thesis: the patterns are just the means of connecting the pieces of a multi-agent system; what matters is making orchestration paths and delegation decisions measurable, context-aware, and reliable. Keep asking who handles this work, what path they should take together, and how we know it was good.

## Notable Quotes
- "The hard part in the orchestration is not the patterns and how do we put stuff between the agents. It's about the delegation choices and the coordination, making it reliably under constantly changing context."
- "Even when it's implemented as a tool call, agents are not tools. A tool call is bounded, and the agent delegation is unbounded."
- "The ground truth doesn't have to be just one label. We can have multiple acceptable valid choices."
- "Keep asking, 'Who handles this work? What path should they take together? And how do we know it was good?'"

## Concepts Introduced
- [[Agent Delegation Decision]] — The runtime choice of which agent or tool should handle a piece of work, which every coordination pattern reduces to.
- [[Bounded vs Unbounded Delegation]] — The distinction between a tool call that returns and delegating to an agent, which hands over an autonomous, possibly non-returning loop.
- [[Capability Overlap]] — The normal condition in multi-agent systems where several agents can validly solve the same request, so ground truth is a set of acceptable choices.
- [[Coordination Patterns]] — Handoff, agents-as-tools, and classifier/router dispatch: differently named plumbing over the same delegation decision.
- [[GUI Agent]] — A computer use agent that operates application screens the way a human user does, overlapping heavily with API-based agents.
- [[Orchestration and Delegation Benchmark]] — A shared enterprise benchmark, assembled from per-agent-team benchmarks, that scores path reasonableness, cost, latency, and UX rather than only final-task success.
