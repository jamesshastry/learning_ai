---
type: Talk Notes
title: "Building the Software Factory"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "146"
speaker: Eno Reyes
session_type: talk
video: https://youtube.com/watch?v=Pa3MAnWeNB4
tags: [software-factory, agentic-engineering, agent-governance, developer-tooling, agent-readiness, code-review-automation, model-independence, evaluation]
timestamp: 2026-08-13T00:00:00Z
---

# Building the Software Factory

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Eno Reyes
**Video:** [YouTube](https://youtube.com/watch?v=Pa3MAnWeNB4)

## TL;DR
Reyes argues that AI dev tooling has moved from autocomplete to chatbots to agents and is now moving to "software factories": explicit systems that carry signals (customer feedback, telemetry, an exec pivot) all the way through triage, planning, coding, validation, shipping, and monitoring without requiring a human at each hop. The reason companies aren't seeing the promised 100x productivity is that they've only automated one narrow slice — coding — which is in fact the easiest part; everything around it stays human-driven and synchronous. Building a factory means designing for model independence (commoditize the model layer rather than verticalizing with one vendor), owning it yourself ("you should be the sovereign of your software factory"), and running every surface — code review, security, testing, docs, incident response — off a shared agent core rather than a microservice zoo of specialized agents. The highest-leverage work, though, is not the agents but the environment: dev reproducibility, linting, type checking, and quality tests that give agents deterministic, verifiable feedback loops so they can validate their own work. Humans shift into a process-control role borrowed from Industry 4.0 chip fabs — observing factory failures, intervening, and refining workflows — measured on cycle time, code shelf life, incidents, and bug counts, never on tokens.

## Key Takeaways
- The field went autocomplete → chatbots → agents → software factories in roughly three and a half years; the software factory is the explicit encoding of a signal-to-deployed-software loop that already exists implicitly at every company but is modeled nowhere.
- Coding is the *easiest* part of the loop. Triage happens in people's heads and is never represented in any system; planning is the first point where anything gets encoded, usually unstructured in Jira, Notion, or Confluence.
- The gap between "AGI is six months away, expect 100x" and what companies actually experience is explained by having AI-ified only one narrow slice while the rest stays a synchronous, human-driven request/response workflow.
- Be model independent: the claim that you must verticalize aggressively and bind your agent harness to a model vendor is empirically not true; aggregating and commoditizing the model layer is how you stay on the cost/quality frontier.
- Own the factory. Deployment options should extend to on-prem and air-gapped, because "your software factory is your company" and must survive vendors coming and going.
- Prefer a shared agent core over per-task specialized agents. Code review and incident response are different workflows but the same underlying loop — gather information, act on computer systems, inform the user — so vary context and workflow, not architecture.
- Enterprise controls are the agent platform's job. Ask vendors how many organizational-control scenarios they've handled; Docker's vendor-neutral ~35-control system for agent platforms is cited as a good reference.
- Environment beats model improvement: humans 200,000 years ago were biologically similar and advanced by changing their environment. Updating the codebase and engineering system — deterministic, verifiable feedback loops — is the highest-leverage change for agent success.
- Scale guardrails as if your org were 10x larger: a 5-person startup needs 50-person controls, a 50-person company needs 500-person controls, because with 50–75 competent people someone eventually drops the database.
- The concrete first milestone is code review: build a system that makes you confident merging 5%, then 10%, 50%, 100% of PRs without human review — with an explicit safety metric, analogous to self-driving cars' road-fatality threshold.
- Measure cycle time, code shelf life, incident time, MTTR, and bug counts. Do not measure tokens; if you want cost, use cost per code change or per loop, treating agents the way salary treats humans.

## Detailed Notes

### 00:02 — From autocomplete to software factories
Reyes opens by reflecting on how fast the field has moved. Three and a half years ago, when his company started, autocomplete was essentially the only known workflow for putting AI into dev tools — what we'd now call agentic or semi-agentic LLM workflows barely existed. Autocomplete gave way to chatbots, chatbots to agents, and agents are now giving way to software factories. The rest of the talk unpacks what that last transition actually means in practice.

### 00:51 — What a software factory is
A software factory is the process by which signals flow into a system or business and come out as deployed software. Signals take many forms depending on the business — a school system, a financial services firm managing transactions — and include customer feedback, internal telemetry, and an executive announcing a pivot. Today, humans triage all of these in their heads; the triage is almost never explicitly represented in any real system. Bug and error signals at least have telemetry, but the triage itself remains human. Planning is the first moment anything gets encoded, typically into Jira, Notion, or Confluence, and it's unstructured at most organizations. From there work moves to writing code, validating it, shipping, deploying, and monitoring — and deployed, monitored software generates more signals. The loop is implicit at almost every software company; an explicit model of it exists essentially nowhere.

### 02:37 — Why you haven't seen 100x
Once you lay out the loop, it becomes obvious that coding is not the hard part — it's the easiest part. Everything around writing code is where the mess lives. That explains the disconnect between AI CEOs promising AGI in six months and 100x productivity, and engineers at real companies not seeing it: only one narrow slice has been AI-ified, and the rest remains a human-driven synchronous workflow that at its core still looks like autocomplete — you ask a machine for a thing, it gives it back; you send it on a task, it comes back to you. The design goal instead is to let signals flow all the way to deployed software without human intervention — which does not mean without humans involved at all.

### 03:45 — The open questions and the new human role
The move raises questions Reyes says people are actively asking: how to prevent cost overruns when a fully autonomous system runs without impunity; how to guarantee access to the best AI systems regardless of who wins the model race or the AI-layer race (the vendor ecosystem's complexity being a reason not to bet on any single player); how the human role evolves; and how the organization changes. His answer to the human question is that if you aren't intervening in the signal flow, you're building, maintaining, refining, or evolving the software factory itself — that is the new role.

### 04:45 — Design principles: model independence and sovereignty
Two design opinions follow. First, be model independent. Vendors will argue you must verticalize aggressively and put the agent harness with the model; empirically that's clearly untrue, and aggregating and commoditizing the model layer is what gives you access to the true frontier of both cost and quality. Second, you should own it. Even though his company sells SaaS for this, they also offer on-prem and air-gapped deployment up to handing the whole thing over after contract signing, because you should be the sovereign of your software factory. It must keep operating regardless of which vendors come and go — if you build software, the factory is a description of your business.

### 06:05 — One shared agent core across every surface
The factory should span every action in the product and engineering organization: any activity, context, or workflow is part of it — code review, security analysis, testing, documentation, incident response. But each of those workflows should run on a shared agent core. Reyes endorses a point from an earlier talk: maintaining a fleet of hyper-specialized agents (a code review agent, an incident response agent) produces a strange microservice system where you over-optimize each architecture for what is fundamentally one shared workflow — gather information, act on information on computer systems, inform the user as you go. Code review and incident response differ as workflows, but at a high level both are computer control on top of an agent with context.

### 07:31 — Governance and enterprise controls
Larger organizations immediately hit governance: consistency, preventing an agent from dropping a bunch of tables, IT ops. Reyes argues enforcing these standardized controls is the responsibility of whatever agent platform you adopt. His evaluation heuristic is to look for a page called "enterprise controls" or "organizational controls" and count them — if the platform hasn't worked through hundreds of scenarios for preventing bad agent behavior, look elsewhere. He points to open-source standards, praising Docker's recently released vendor-neutral system of roughly 35 agent controls as a good articulation of what an agent platform needs.

### 08:31 — Agent readiness: fix the environment, not just the agent
After all the agent work, the biggest blocker to agent success may still be untouched: the state of your environment. Reyes draws the analogy that humans 200,000 years ago were more or less the same humans, yet we're far more advanced — because we completely changed the environment around us. You can wait for agents to improve, and they probably will, but updating the codebase and engineering system is by far the highest-leverage change. That means dev reproducibility, environment cleanliness, linting, type checking, and quality tests. The real question is whether you have enough deterministic, verifiable feedback loops for agents to succeed without consulting a human: waiting for code review to say the code isn't organized well is far worse than a deterministic signal saying so, which an agent can loop against and validate its own work until it passes.

### 09:45 — Treat agents like people, and scale guardrails 10x
Security, governance, and enablement controls all matter; Reyes tells the audience to photograph the list rather than have him read it. His view is that agents will inevitably get dangerous access inside the factory — not if but when — so they must be treated like human beings: layered systems of control. How do you stop a human dropping an important table? Many companies today rely on telling them not to, which is not good enough. Anyone who has built a software organization past 50 to 75 people knows that even among 50 to 75 incredibly competent people, someone eventually drops the database. So introducing agents means scaling guardrails and prevention toward what an organization ten times larger would need: a five-person startup should run 50-person controls, a 50-person company 500-person controls. None of this requires reinventing the wheel — take established software development best practices and ensure they're enforced on the agents.

### 11:23 — Humans as process control, borrowed from Industry 4.0
This is where Reyes finds the human role most interesting. The work is already implied by everything he's proposed changing: find where guardrails don't exist and implement them; look at where agents are failing and add context or update the workflows the agents follow. He recommends listening to talks about chip fabricators and Industry 4.0 factories, where whole dedicated roles exist for process control, process management, and loop management — people whose job is to note that 10% of resources were lost to a specific inefficiency, fix that part of the factory, and iterate. Software will work the same way, structured around three questions: how do you observe failures in your factory, how do you intervene (distinguishing a one-off from a consistent failure), and how do you iteratively refine those workflows.

### 12:37 — Evaluability, and the code-review case study
Everything boils down to evaluability: how do you even evaluate whether a failure happened? The case study is code review. The first step almost anyone can take is building a system that makes you confident merging 5% of PRs without human review, then 10%, then 50%, then 100% — which doesn't remove the separate need for humans to understand code changes. Reyes reaches for the self-driving analogy: road fatalities are the (admittedly dark) metric where everyone recognizes that once the number drops below some threshold — parity with humans, or an order of magnitude better — the system is safe enough to let drive. Validation needs the equivalent: explicit metrics that license removing the human from the review step, whether bugs, incidents, MTTR, or a basket of them together. Companies should have engineers thinking about exactly this.

### 13:56 — What to measure, and three takeaways
On outcomes, Reyes would measure cycle time, code shelf life, incident time, and number of bugs. He is explicit that you should not measure tokens — it conveys almost no information or value. If you want cost, look at cost per code change or per loop or per week, treating it much the way we treat human salary. Those are the quantities you can iterate and optimize against. Three closing takeaways: invest in agent readiness; govern before you scale, implementing controls before rolling agents out company-wide; and decide in advance which outcomes you'll measure, because you can't optimize against something you aren't measuring.

## Notable Quotes
- "Autocomplete moved on to chatbots, chatbots moved on to agents and agents are now moving into software factories."
- "If you think about the hard part of this problem, coding is just not the hard part. It's basically in fact the easiest part of this problem."
- "You should be the sovereign of your software factory... because ultimately your software factory is your company."
- "Even 50 to 75 incredibly competent people, someone's going to eventually drop the database."
- "Do not measure tokens; it really does not give you a ton of information or value."

## Concepts Introduced
- [[Software Factory]] — An explicit end-to-end system carrying signals through triage, planning, coding, validation, shipping, and monitoring back into new signals.
- [[Agent Readiness]] — Preparing the codebase and engineering environment (reproducibility, linting, type checking, tests) so agents have deterministic feedback loops.
- [[Shared Agent Core]] — One agent architecture reused across code review, security, testing, docs, and incident response, varying only context and workflow.
- [[Model Independence]] — Refusing to bind the agent harness to a single model vendor so you can aggregate and commoditize the model layer.
- [[Deterministic Verifiable Feedback Loop]] — A machine-checkable signal an agent can iterate against to validate its own work without consulting a human.
- [[Enterprise Agent Controls]] — Platform-enforced governance, security, and enablement controls that prevent destructive agent actions at organizational scale.
- [[Software Factory Process Control]] — The Industry 4.0-style human role of observing factory failures, intervening, and iteratively refining agent workflows.
