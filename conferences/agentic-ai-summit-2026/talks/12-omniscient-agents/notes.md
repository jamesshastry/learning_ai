---
type: Talk Notes
title: "Omniscient Agents"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "12"
speaker: Alex Graveley
speaker_org: FlyingObject.ai
track: plenary
session_type: talk
video: https://youtube.com/watch?v=yuIDarp_ly8
tags: [agentic-ai, self-directed-agents, agent-primitives, human-in-the-loop, agent-orchestration, product-automation, agent-observability]
timestamp: 2026-08-13T00:00:00Z
---

# Omniscient Agents

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Alex Graveley (FlyingObject.ai)
**Video:** [YouTube](https://youtube.com/watch?v=yuIDarp_ly8)

## TL;DR
Alex Graveley (GitHub Copilot lead, then Perplexity Computer, now founder of Flying Object) argues that today's agents are "a pile of primitives" — execution sandboxes, asset creation, sub-agents, skills, memories, scheduled tasks, goal-directed loops, and live data access — and that the binding constraint on all of them is that a human still has to sit in the loop and decide what to do next, making the engineer's attention the bottleneck. He traces a complexity hierarchy that the field has already been climbing (tools → commits → PRs → multiple PRs toward a looped goal) and projects the next rungs: features, projects, and eventually whole self-directed products. The two axes that drive movement up that ladder are **insight** (what data the agent can see, and in what form) and **control** (its ability to act on live systems — deploy, monitor, scale). The thesis is that agents must move from "seeing the code" to "seeing the entire business," so they can infer the business objectives themselves rather than having humans guess at them. The open problems are ingesting and indexing everything a business does, compressing that into agent-usable knowledge, triggers, multi-agent awareness and coordination for parallel experiments, and the hardest case: not even knowing the objective function you're optimizing.

## Key Takeaways
- Building an agent from scratch today means implementing every primitive yourself: an execution layer (local or sandboxed) with file/command/CLI tools, asset creation (documents, websites, PRs), orchestration primitives, and live data access.
- The now-standard orchestration primitives are sub-agents (context separate from the parent), skills (filling gaps the model weights don't express), memories (learning from the past), scheduled/recurring tasks, and loops — goal-directed runs that compress individual tasks and don't terminate until the goal is met.
- Human-in-the-loop is a symptom, not a design choice: agents' suggestions for what to do next are often bad, so the human directs them, and the engineer's *attention* becomes the bottleneck (managing parallel loops, stopping, forking, restarting).
- The field has been walking up a trust/complexity hierarchy: trusting the agent to call the right tool → to make commits → to make entire PRs → to make multiple PRs toward a looped goal.
- Graveley's projected next rungs are features, then projects (collections of features serving a product need), then whole products described at a high level and built, deployed, and iterated on autonomously.
- A "feature"-level agent implies running an experiment, reading live data, checking exceptions and user sentiment, and segmenting exposed users to measure effect on primary objectives like retention or revenue.
- Each step up the hierarchy has historically required either a new model generation or substantially more agent-harness complexity — it's not free.
- The two axes that expand agent scope are insight (what data it has access to and in what form) and control (its ability to operate on that data and on live systems).
- The stated goal is moving agents from seeing the code to seeing the entire business, so AI — not people guessing — determines what products and features should exist to hit business objectives.
- Open problems named: ingesting and indexing everything that happens inside a business, compressing that into something an agent can use, triggers, cross-agent awareness and coordination when many experiments run in parallel without a human, and the case where the objective function itself is unknown.

## Detailed Notes

### 00:02 — Speaker background and framing
Graveley introduces himself as the former lead on GitHub Copilot and on Perplexity Computer, now founder of a new company, Flying Object, built around the topic of the talk. His framing claim: agents have traditionally been limited by what they can *see* and *access*, and that limitation is precisely what necessitates a human in the loop. The goal he sets is to get the human less in the loop — or to let a human farm off individual pieces of their own loop to agents.

### 00:53 — Today's agents are a pile of primitives
He inventories what you must build if you write an agent from scratch. An execution layer, running either locally or in a sandbox, with commands for manipulating files, running shell commands, and driving CLIs. On top of that, fine-tuned asset creation — documents, websites, and pull requests, which he explicitly treats as just another form of asset agents are being pushed to produce well.

### 01:33 — Orchestration primitives
The orchestration layer has, he says, become fairly standard, and the details matter less than what each primitive does. Sub-agents give you a context window separate from the parent. Skills fill in the gaps that model weights don't express the way you want. Memories let the agent learn from the past. Scheduled tasks handle recurring work. Loops are the newest addition: goal-directed running where individual tasks compress into a loop that doesn't end until the goal is achieved. Finally, live data — web search, browser control, computer control, MCP servers, and APIs. That inventory, he says, is where agents are today.

### 02:42 — The bottleneck is your attention
What all of that has in common is that *you* are still controlling the agent. The agent doesn't quite know what to do, and its suggestions for the next step are often bad, so a human sits in the loop to direct it. The bottleneck therefore becomes the attention of the agent-using engineer: managing loops, running many things in parallel, sensing what's going well or badly, and stopping, forking, and restarting runs. He notes this practice already looks quite different from how it was done a year ago.

### 03:30 — Walking up the complexity hierarchy
The way agents self-direct has been ratcheting up. First we trusted the agent to call the right tool. Then to make commits. Then to make entire PRs. Now, to make multiple PRs in service of a looped goal. He argues the next level is *features* — which implies running an experiment, looking at live data, checking exceptions, checking user sentiment, and segregating the users exposed to the feature to see whether it moves primary objectives such as retention or revenue. Above features sit projects (collections of features serving a product need), and at the top, whole products: describe the product at a very high level and the agent builds it, deploys it, iterates, works out which features it needs — including features that may not exist anywhere else — and tries several approaches.

### 05:15 — Insight and control as the two axes
Each level up has required either a new model iteration or substantially more harness complexity. The commonality, he proposes, is two axes. **Insight** is what data the agent has access to and in what form, such that it can derive insights from it. **Control** is its ability to operate on that data and on the live system. Put together, the movement is from *seeing the code* to *seeing the entire business* — at which point the agent can work out what the actual business objectives are and which products or features should exist to serve them. Today that inference is left to people to guess at; the aspiration is for AI to do it. Control correspondingly means running experiments, deploying changes, monitoring live systems, and scaling them as needed.

### 06:55 — Open problems
He lists what stands in the way. Processing very large volumes of data: ideally you ingest and index everything that happens inside a business. Compressing that knowledge into something an agent can actually use. Triggers. And, if many experiments run in parallel potentially without a human in the loop, making agents aware of each other and able to coordinate effectively. The hardest problem he names is that sometimes you don't even know the objective function you're optimizing.

### 07:45 — Closing: enclose the system, capture everything
The summary ask: enclose the entire system and capture everything, give agents the macro context so they operate with full awareness, and hand them the right primitives to deploy changes, monitor those changes, and scale them to accomplish business goals. He frames it as a process of walking up the complexity stack rather than a single jump, points listeners to a waitlist for early versions of Flying Object's work, and offers to talk further.

## Notable Quotes
- "today's agents are a pile of primitives."
- "the agent doesn't quite know what to do. and its suggestions for what to do next are often bad. and so a human is in the loop to to direct the agents. and so the the bottleneck becomes your attention as an agent engineer."
- "what what we're doing is sort of moving from seeing the code to seeing the entire business."
- "sometimes you don't even know the objective function you're optimizing."

## Concepts Introduced
- [[Omniscient Agents]] — agents given macro context over an entire business, not just a codebase, so they can self-direct toward business objectives.
- [[Agent Complexity Hierarchy]] — the escalating ladder of agent autonomy: tools → commits → PRs → multi-PR loops → features → projects → products.
- [[Insight and Control Axes]] — the two dimensions that expand agent scope: what data an agent can see, and what it can act on in live systems.
- [[Agent Primitives]] — the standard building blocks of an agent: execution layer, asset creation, sub-agents, skills, memories, scheduled tasks, loops, and live data.
- [[Goal-Directed Loop]] — an orchestration primitive where tasks compress into a loop that runs until a stated goal is achieved.
- [[Attention Bottleneck]] — the constraint that agent throughput is limited by the human engineer's capacity to supervise parallel agent runs.
