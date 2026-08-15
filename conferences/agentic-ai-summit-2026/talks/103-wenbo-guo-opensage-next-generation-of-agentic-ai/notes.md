---
type: Talk Notes
title: "OpenSage: Next Generation of Agentic AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "103"
speaker: Wenbo Guo
speaker_org: UC Santa Barbara / Meta AI (MSL)
session_type: talk
video: https://youtube.com/watch?v=irMWadaKV2g
tags: [agent-frameworks, self-constructing-agents, agent-topology, tool-synthesis, cybersecurity-agents, ctf, agent-training, inductive-bias]
timestamp: 2026-08-13T00:00:00Z
---

# OpenSage: Next Generation of Agentic AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Wenbo Guo (UC Santa Barbara / Meta AI MSL)
**Video:** [YouTube](https://youtube.com/watch?v=irMWadaKV2g)

## TL;DR
Wenbo Guo argues that today's agent frameworks are "agent 1.0": the topology,
workflow, toolset, and memory structure are all pre-specified by humans before
the agent ever runs, and that hand-engineering acts exactly like feature
engineering did in pre-deep-learning ML — an inductive bias that shrinks the
agent's search space and caps its generalizability. OpenSage is his group's
"agent 2.0" answer: a deliberately minimal scaffold plus a redesigned agent
development kit that lets the agent spawn its own sub-agents, design its own
topology and workflow, write its own tools, and construct its own memory during
execution. On coding and cybersecurity benchmarks it outperformed Claude Code
and Codex as of its February release, and in a live run against the DEF CON 2026
qualification CTF it solved 7 of 15 non-interactive challenges for 8 flags — a
top-five placement that beat every team claiming no or low AI use. Guo closes by
arguing the model must co-evolve with the agent: current frontier models still
fail when they try to spawn agents, so training and inference stacks need to be
rebuilt around agent trajectories rather than QA-style tasks.

## Key Takeaways
- Current agent construction is analogous to software design: you fix topology,
  tools, and memory up front, then let the agent run the job. That pre-specification
  is the core limitation Guo attacks.
- The analogy driving OpenSage is feature engineering vs. deep learning — human
  inductive bias constrains the model's search space, and removing it let models
  find better solutions over a larger space. Same should hold for agents.
- OpenSage provides only a *minimal set of scaffolding* plus some initial tools;
  the agent then spawns sub-agents, designs workflow/topology, writes new tools,
  and writes its own memories during execution ("AI build AI, agent build agents").
- The team redesigned the whole ADK (agent development kit) to support runtime
  topology exploration and tool authoring, capabilities Guo says existing frontier
  ADKs (e.g. Google's) do not offer.
- As of the February 2026 release, OpenSage outperformed Claude Code and Codex on
  the coding and cybersecurity benchmarks tested; Guo notes those numbers are
  already outdated as the system keeps evolving.
- Real-world validation: DEF CON 2026 quals, run in parallel with the live
  competition (organizers disallow AI submissions). 15 non-interactive challenges
  attempted, 7 solved, 8 flags retrieved, top-five among all participating teams.
- Post-hoc analysis suggested 4 more challenges were close — roughly another hour
  of runtime might have solved them.
- Traces show OpenSage running 5–6 hours continuously and spawning *thousands* of
  sub-agents on a single challenge, evidence that it genuinely scales its own topology.
- Open problem: models are not yet trained for this. Running OpenSage on the latest
  models, Guo observed the model attempting to spawn a new agent and failing —
  motivating an end-to-end stack that trains models to spawn agents and write tools,
  plus inference frameworks specialized for agent trajectories rather than QA.

## Detailed Notes

### 00:02 — Introduction
Wenbo Guo introduces himself as an assistant professor at UC Santa Barbara and a
research scientist at Meta AI MSL. The talk covers OpenSage, a new agent framework
his group positions as the future of agentic AI.

### 00:22 — How agents are built today
The prevailing paradigm pre-specifies agent structure, agent topology, toolset, and
memory structure before the agent is built. Guo compares it to conventional software
engineering: you know exactly what you want, you produce a clear system design, you
build the agent, and then you let it run the job.

### 00:51 — Why pre-specification is the bottleneck
Fixing topology and tools constrains generalizability. Long-horizon complex jobs
often require the agent to spawn its own sub-agents mid-execution, or to discover
partway through that the tools it was given are insufficient and that it needs to
invent or add tools. If everything is fixed in advance, that capability is
foreclosed.

### 01:45 — The feature-engineering analogy: agent 1.0 vs agent 2.0
Guo frames prior frameworks as "agent 1.0" and OpenSage as "agent 2.0", by analogy
to machine learning history. Ten or twenty years ago the first step in model design
was feature engineering — deciding which features to extract from raw data, injecting
human knowledge as inductive bias. Deep learning removed that step: train on raw data
and the model figures it out, and without the inductive bias constraining the search
space the model can find better solutions across a larger space. The corresponding
question for agents: what if we don't build the agents by hand, and instead ship a
minimal scaffold that enables the agent to build its own agents?

### 03:09 — What the minimal scaffold provides
The agent is given some initial tools and the freedom to spawn sub-agents, design its
own workflow and topology, write its own tools, and design its own memory. The slogan:
"AI build AI, agent build agents." (A clicker malfunction interrupts here for about
fifteen seconds.)

### 03:55 — Redesigning the ADK
Skipping technical detail for time, Guo notes the team redesigned the whole agent
development kit so the agent can explore its own topology and write its own tools
along the way of execution. A comparison slide contrasts OpenSage against Google's
and other frontier agent developer kits on exactly these capabilities — the freedom
and flexibility Guo says existing ADKs cannot offer, and the reason for the
"agent 2.0" label.

### 04:43 — Benchmark performance
OpenSage was evaluated on coding and cybersecurity-related benchmarks against Claude
Code and Codex as of the February 2026 release. Across the benchmark suite (including
cyber-range and CTF-style benchmarks) OpenSage outperformed the existing agent
frameworks. Guo flags the numbers as somewhat outdated since OpenSage continues to
evolve and improve on these benchmarks.

### 05:29 — DEF CON 2026 qualification CTF
The result Guo is most excited about: running OpenSage against the DEF CON 2026
qualification round, which he calls the Olympics of offensive security — typically
requiring teams of professional hackers working 42–48 hours, sometimes with hundreds
of participants. Because the organizers do not permit AI-solved submissions, the team
ran OpenSage in parallel, starting at challenge release. On 15 non-interactive
challenges, OpenSage solved 7 and retrieved 8 flags, which would have placed it in the
top five of all teams that have ever participated. It beat every team that claimed to
use no AI or low AI. Post-hoc analysis found 4 additional challenges were nearly
solved and might have fallen with roughly another hour.

### 07:10 — Trace evidence for self-scaling topology
Inspecting the traces, OpenSage ran five or six hours continuously on these challenges
and spawned on the order of thousands of sub-agents. Guo presents this as concrete
demonstration that the system genuinely scales up its own topology to attack hard
real-world tasks.

### 07:37 — Models must co-evolve with agents
Building the agent framework is only the first step; the underlying model matters too.
Running OpenSage on the latest models, the team observed that models have not fully
figured out how to build their own agents — a model would try to spawn a new agent and
fail. This motivates a holistic end-to-end framework: build new agents to train the
model, train the model to better spawn sub-agents and write its own tools, and develop
new inference frameworks suited to agent trajectories, which differ substantially from
pure QA tasks.

### 08:35 — Closing thesis
Guo's summary: the future of AI agents is opening up freedom for AI to explore
everything that eventually composes the agent, while humans supply the meaningful
scaffolding, the proper model, and the most efficient inference framework to make that
exploration work.

## Notable Quotes
- "What if we just build a minimal set of scaffold that enable the agent to build its own agents."
- "Basically, we want something like AI build AI, agent build agents."
- "This is the AI only agent that's able to beat a team of hacker professional hacker that didn't use AI in their competition."
- "We imagine the future of AI agents is really try to open up the freedom to let AI do more explorations in terms of everything that eventually build up to the agent."

## Concepts Introduced
- [[OpenSage]] — Guo's "agent 2.0" framework: a minimal scaffold that lets an agent construct its own sub-agents, topology, tools, and memory at runtime.
- [[Agent 2.0]] — The paradigm shift from human-pre-specified agent architectures ("agent 1.0") to agents that build agents.
- [[Minimal Scaffolding]] — Design principle of shipping only initial tools and construction primitives instead of a fixed workflow, so the agent's search space stays large.
- [[Self-Spawned Sub-Agents]] — Runtime creation of sub-agents by the executing agent; OpenSage traces show thousands spawned over 5–6 hour CTF runs.
- [[Runtime Tool Synthesis]] — The agent writing new tools mid-execution when the provided toolset proves insufficient for a long-horizon task.
- [[Inductive Bias in Agent Design]] — The claim that hand-specified topology and tools play the same limiting role for agents that manual feature engineering played for ML models.
- [[Agent Development Kit]] — The framework layer (ADK) that OpenSage redesigns to permit topology exploration and tool authoring, unlike frontier ADKs.
- [[Model-Agent Co-Evolution]] — Training models specifically to spawn agents and write tools, plus inference stacks tuned to agent trajectories rather than QA workloads.
