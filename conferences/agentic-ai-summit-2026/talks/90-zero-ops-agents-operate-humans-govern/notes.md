---
type: Talk Notes
title: "Zero Ops: Agents Operate, Humans Govern"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "90"
speaker: Shamir Abdul Aziz
speaker_org: Microsoft
session_type: talk
video: https://youtube.com/watch?v=yNfVZEh71HM
tags: [zero-ops, agentic-operations, sre-agents, ai-governance, outcome-based-engineering, enterprise-trust, azure]
timestamp: 2026-08-13T00:00:00Z
---

# Zero Ops: Agents Operate, Humans Govern

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Shamir Abdul Aziz (Microsoft)
**Video:** [YouTube](https://youtube.com/watch?v=yNfVZEh71HM)

## TL;DR
A five-minute compression of two years of Microsoft's experience building and running agents in production, arguing for a "zero ops" inversion of the status quo: instead of humans operating software with dashboards, alerts, and Copilot assistance, agents operate and humans govern. The key claim is that zero ops is not about removing humans from operations but about removing the operations from humans — freeing people for innovation and governance while agents handle mundane work. Because models are swappable and improving daily, the durable moat is everything around the model: source code, production telemetry, institutional knowledge, and the skills/tools you expose, plus a governance layer that lets enterprises audit, control, evaluate, and roll back agent actions with evidence. The talk closes with the Azure SRE Agent as proof at scale: 5,000+ agents deployed across Microsoft engineering teams, 1.5 million incidents processed, and roughly 220,000 incidents automated.

## Key Takeaways
- Zero ops is defined as removing *operations from humans*, not removing humans from operations — humans move up to innovation and governance.
- Models are swappable and commoditizing; context, governance, and tools are not, so investment should go there.
- Your moat is source code, production telemetry, institutional knowledge, and the skills/tools you give the agent — not the model.
- The adoption path is a journey with crawl, walk, run, and fly stages; "fly" means the agent executes *and* validates its own outcome, not just executes.
- Outcome-based engineering: for an API performance regression, the weak version is an agent opening a PR; the strong version deploys the PR to a test environment, validates that the regression is gone, and hands the humans an outcome to review rather than a diff.
- Enterprise trust requires the ability to audit, control, evaluate, roll back with confidence, and prove with evidence what the agent did — without these, enterprises will not deploy.
- Enterprises love the intelligence but will not grant trust if they cannot control the intelligence; verifiable metrics are the mechanism for validating agent outcomes.
- Permissions plus metrics are the gate on scale deployment; both must be in place before enterprises let agents operate broadly.
- Azure SRE Agent packages this so teams do not build it ground up: 5,000+ agents deployed at Microsoft, 1.5M incidents processed, ~220K incidents automated.

## Detailed Notes

### 00:02 — Framing: flipping who operates and who governs
The speaker opens by noting he has five minutes to distill two years of Microsoft's experience building and running agents, joking that the first lesson of agentic AI is that "compression is a thing." The framing is historical: for decades humans have operated software with the help of assistants — dashboards, metrics, alerts, automation, and most recently Copilot. In all of these, the human is still the operator. The talk asks how to flip that arrangement so agents operate and humans govern, and promises the Microsoft story of doing so plus takeaways.

### 00:55 — The one-slide compression: zero ops, swappable models, governance
The compressed thesis has a few parts. Zero ops is the destination, and critically it is not about removing humans from operations but removing the operations from humans. Models are swappable and get better each day, but context, governance, and tools do not swap out — so invest there. Models alone cannot make an agent useful: you need to govern and control the agent and supply the right context. Governance is the key piece, because enterprises love the intelligence they get out of agents but will not extend trust if they cannot control that intelligence. Trust in turn depends on verifiable metrics that let you validate what the agent did and what the outcomes were.

### 02:09 — What zero ops is, and the crawl/walk/run/fly journey
Zero ops is the vision where agents take on more operations, pull mundane work off humans, and elevate humans to higher-impact work — innovation, governance, and the like. It is a destination, which implies a journey: crawl, walk, run, and fly. The important distinction is that "fly" is not merely execution. It is not enough that the agent does something; the agent must do it, validate the outcome, and present that outcome for human validation.

### 02:47 — Outcome-based engineering, illustrated with a regression fix
The concrete example is an agent fixing an API performance regression. Creating a PR is the easy, low bar — fine, it made a PR. The better version is an agent that creates the PR, deploys it to a test environment, validates the outcome, and confirms the regression is gone and performance is back to normal. This is what the speaker calls outcome-based engineering: humans are not reviewing every diff, they are reviewing the outcome.

### 03:22 — Context is the moat
Restating that models are not the moat, the speaker enumerates what is: your source code, your production telemetry, your institutional knowledge, and the skills and tools you provide the system. Once those are in place, agents can be automated and actually get work done for you.

### 03:45 — Trust: audit, control, evaluate, roll back, prove
Agents need to be trusted, and enterprise trust has specific mechanical requirements. The enterprise needs to be able to audit, control, evaluate, roll back with confidence, and prove with evidence that what the agent did was the right thing. Without this, enterprises simply will not go ahead. Related, permissions and metrics are both required: metrics validate the outcome, and without a permissions story enterprises will not deploy agents at scale.

### 04:22 — Azure SRE Agent at Microsoft scale
The scale story is Microsoft's Azure SRE Agent. The point is that you do not have to build any of this from the ground up — the context, governance, and metrics machinery described in the talk is baked into the product. At Microsoft, more than 5,000 agents have been deployed at enterprise level, with some of the largest engineering teams using the product today. The reported numbers are 1.5 million incidents processed and almost 220,000 incidents automated. The closing line: when context, governance, and metrics come together, that is when you achieve zero ops.

## Notable Quotes
- "This is not about removing humans from operations. It's about removing the operations from humans."
- "Models are swappable. You can change models. Models are getting better each day, but your context, your governance, and your tools are not."
- "That is what we call outcome-based engineering where humans not reviewing every diff, they're reviewing the outcome."
- "Enterprises love intelligence that they get out of it, but if they cannot control the intelligence, then you're not going to earn their trust."

## Concepts Introduced
- [[Zero Ops]] — the destination state where agents absorb operational work so that operations are removed from humans, not humans from operations.
- [[Outcome-Based Engineering]] — an agent execution model where the agent acts, deploys, and validates the result, and humans review outcomes rather than individual diffs.
- [[Context as Moat]] — the claim that durable competitive advantage lies in source code, production telemetry, institutional knowledge, and tools rather than in the swappable model.
- [[Agent Governance]] — the enterprise control layer requiring audit, control, evaluation, confident rollback, evidence, and permissions before agents can be deployed at scale.
- [[Crawl-Walk-Run-Fly Journey]] — the staged adoption path toward zero ops, where the final stage adds self-validation of outcomes on top of execution.
- [[Azure SRE Agent]] — Microsoft's productized SRE agent embodying these principles, with 5,000+ deployments, 1.5M incidents processed, and ~220K automated.
