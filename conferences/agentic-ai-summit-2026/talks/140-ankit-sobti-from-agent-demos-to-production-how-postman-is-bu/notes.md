---
type: Talk Notes
title: "From Agent Demos to Production: How Postman Is Building Reliable AI Agent Infrastructure"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "140"
speaker: Ankit Sobti
speaker_org: Postman
session_type: talk
video: https://youtube.com/watch?v=gjGAnb0if28
tags: [agent-architecture, enterprise-sales-agents, agent-decomposition, hallucination-control, agent-autonomy, guardrails, agent-roi, internal-platforms]
timestamp: 2026-08-13T00:00:00Z
---

# From Agent Demos to Production: How Postman Is Building Reliable AI Agent Infrastructure

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Ankit Sobti (Postman)
**Video:** [YouTube](https://youtube.com/watch?v=gjGAnb0if28)

## TL;DR
Postman went from "agent-first development" to shipping runtime agents that make decisions inside the business, and the hard part was not prototyping but measuring, managing, and maintaining what came out of the prototype phase. Targeting enterprise sales — a well-defined process spanning many teams and a "swarm of systems" where context is lost at every handoff — a 30-hour internal hackathon produced dozens of agents, of which a win-loss analysis agent stood out. From that experiment Postman extracted three failure modes (deterministic outcomes work, open-ended ones go off the rails; multi-agent A2A architectures create compounding cost and compounding confusion; and building separate agents for one domain is really a decomposition problem where the interfaces and context handoffs are the challenge) and answered with a four-layer framework: a knowledge monolith agent, a decomposition layer with hallucination controls and persona-based prompt agents, human-curated strategic content owned by the teams that own the strategy, and an entitlement layer that filters output by the requester's job role. The payoff was compounding value on two axes — agent build time collapsed from a hackathon to a few hours, and consumption spread from a select audience to the whole organization — plus a behavior change where sellers write better context because they know it improves the agents.

## Key Takeaways
- Prototype-to-production is the real curve: initial CEO/board excitement created immediate pressure to answer "how do I measure this, manage this, and maintain this?" — pushing ROI and run cost to the front.
- Enterprise sales was chosen as the problem space precisely because the process is well-defined (opportunity through renewal) yet cross-team, so the failure is opaque context loss at each handoff, not a missing algorithm.
- A 30-hour internal hackathon yielded a swarm of agents and connections; the one that produced genuinely useful results was a win-loss agent explaining why specific accounts were lost.
- The more deterministic the outcome, the better the agent: "why did we lose this account" was verifiable by working backward from the reasoning; "what's the best way to generate leads" went off the rails with results nobody could validate.
- More complex models gave better reasoning but made the results harder to understand — capability and interpretability moved in opposite directions.
- Agent-to-agent (A2A) architecture reproduces microservices pain: compounding cost, compounding confusion, and handoff/testing problems between agents.
- The fix was a monolith agent holding the full sales knowledge base (Salesforce, Gong call transcripts) as the foundation, then decomposing on top of it rather than federating independent agents.
- The hallucination layer's rule: don't recommend anything unless you can point to where the information came from, or explain how you arrived at it — otherwise the output is discarded.
- Domain-specific agents were prompts, not code — a persona description ("I'm a seller, here's what I typically do") sharpened output and cut hallucinations, but left the agent confidently wrong because knowledge and intelligence are not strategy.
- Asked which persona to sell to, the agent answered "procurement, every time" — technically the buyer of software, and a recommendation that would get the sales team laughed out of the room; the fix was making the sales and field engineering teams own account plans and solution plays as curated input.
- The final layer is relevance-to-role rather than truth: a CTO agent must not surface P&L information to a requester whose job role doesn't warrant it.
- The agent autonomy curve has four stages — help, recommend, act, own — defined by two decisions: who requests the information and who decides to promote/act on it; the biggest step change is between act (agent does both within guardrails) and own (long-running agents owning the ecosystem).
- Compounding value showed up as build time (30-hour hackathon down to hours) and audience (select users to the entire organization), plus better human behavior: more discovery activity and higher-quality content because contributors know it feeds the agents.

## Detailed Notes

### 00:03 — The prototype-to-production curve
Postman was already an "agent-first" organization for development work but wanted runtime agents that make decisions and help inside the business. Prototyping across candidate business areas generated real excitement from the CEO and board, who pushed to implement. That success immediately surfaced the harder second-order questions — how to measure the agent, how to manage it, how to guarantee something maintainable — which is where ROI and run cost enter the picture. This is the curve the speaker expects most agent builders in the room to recognize.

### 00:57 — Why enterprise sales
The chosen problem space was enterprise sales, valuable because the process is well-defined from identifying an opportunity through renewing the deal, with clear steps and a large number of collaborating teams. The failure mode is that those teams struggle to hand off context to each other, and the underlying systems are a swarm whose data relationships are unclear. The net result is an opaque process losing context at every stage — so the question became whether a single agent could span all phases of the sales cycle.

### 01:53 — The hackathon and three core problems
Postman did what any engineering organization would do and ran a hackathon: over 30 hours engineers produced a swarm of agents, systems, and connections. One standout was a win-loss agent producing genuinely interesting results. From this the team distilled three problems. First, determinism: the more deterministic the outcome, the better the agent performed — a loss-reason explanation could be sanity-checked by reasoning backward ("maybe our price was too high"), while an open-ended lead-generation question produced output nobody could validate; and richer models gave better reasoning but more confusing results. Second, compounding: an A2A/agent-community architecture looked like microservices and produced compounding cost, compounding confusion, and hard handoff and testing problems. Third, decomposition: individual agents were being built for what was actually one domain — a Martin Fowler-style decomposition problem where the interfaces between systems and the context handoff were the real challenge.

### 03:58 — Layer 1 and 2: monolith agent, hallucination layer, persona agents
The response was a four-part framework. At the foundation sits a monolith agent with an understanding of all the knowledge relevant to the sales process — Salesforce, Gong calls whose transcripts it can pull in — making a strong co-pilot and answer generator. Its weakness is gray areas, where it starts making things up, and specialized questions, where it simply has too much information to answer well. The next stage decomposes it in two ways: a hallucination layer that refuses to recommend anything without a clear provenance for the information (or a real explanation of how the result was derived), discarding output that satisfies neither; and domain-specific agents that are prompts rather than code, describing a persona ("I'm a seller, here's the things I would typically do") so answers are framed for that role. This sharpened output and largely stopped hallucination.

### 05:24 — Layer 3: strategy is human-owned
Even non-hallucinating, the agent was confidently wrong, because knowledge and intelligence are not strategy. The demonstration: asked which persona to sell to, the agent answers procurement every time — the literal answer to "who buys software," and a plan that would get Postman laughed out of the customer's room. The fix was organizational: identify the teams that own strategic content and put them in charge of contributing it. The sales team adds account plans; field engineering adds solution plays. As strategically relevant content accumulated, agent outputs became correspondingly more useful.

### 06:11 — Layer 4: entitlement and the agent autonomy curve
That left a super-agent understanding the entire organization with no controls. The last layer goes beyond truth-checking to relevance-checking: is this content appropriate to the job requesting it? A CTO agent should not hand over business P&L detail to an arbitrary requester; output is filtered by the requester's context and job role. The talk then frames future development on an agent autonomy curve — help, recommend, act, own — determined by two decisions: who requests the information and who decides to promote it. At "help" the human does both; at "recommend" the agent begins taking over; the biggest step change is act to own, where at act the agent handles both sides within guardrails and at own long-running agents take over the entire ecosystem.

### 07:28 — Compounding value, behavior change, and the platform
The surprise was compounding value on two axes. Build time fell from a 30-hour hackathon per agent to hours, because a new agent means setting up guardrails and inheriting the existing body of knowledge. Consumption expanded from a select audience to the whole organization identifying its own use cases. There was also a behavior change: sellers now know the context they create and the questions they ask increase the agents' underlying value, so discovery activity rose and content quality improved. Postman productized the learnings as a platform, on the premise that you must be able to measure outcomes and maintain a catalog of available agents that teams can hire and fire while understanding both cost and return on investment.

## Notable Quotes
- "The more deterministic the outcome, the better the agent was."
- "Don't recommend something unless you have a clear understanding of where you're getting that information from."
- "It sharpened the output and it stopped doing a lot of the hallucinations. But it was confidently wrong. Knowledge and intelligence does not mean strategy."
- "I need to be able to have a catalog of these agents that are available that my teams could hire, fire and understand what the impact is both in terms of the cost and the return on the investment."

## Concepts Introduced
- [[Agent Autonomy Curve]] — Four-stage ladder (help, recommend, act, own) classifying agents by whether human or agent requests information and decides to act on it.
- [[Hallucination Layer]] — A gate requiring provenance or explicit reasoning for any agent recommendation, discarding output that provides neither.
- [[Monolith Agent]] — A single agent grounded in the full domain knowledge base, used as the foundation to decompose from rather than federating independent agents.
- [[Agent Decomposition]] — Treating multiple same-domain agents as a decomposition problem where interfaces and context handoff, not individual agent quality, are the hard part.
- [[Compounding Confusion]] — The A2A analogue of microservices sprawl: multi-agent architectures multiplying cost, testing burden, and uninterpretable handoffs.
- [[Persona-Scoped Agent]] — A domain agent defined by a prompt describing a job role's typical behavior rather than by code.
- [[Role-Relevance Filtering]] — A control layer past truth-checking that restricts agent output to information appropriate to the requester's job role.

