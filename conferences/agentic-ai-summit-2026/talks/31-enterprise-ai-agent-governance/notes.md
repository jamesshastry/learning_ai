---
type: Talk Notes
title: "Enterprise AI - Agent Governance"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "31"
speaker: Rao Surapaneni
speaker_org: Google Cloud
track: plenary
session_type: talk
video: https://youtube.com/watch?v=UzMMmWHp0Uo
tags: [agent-governance, enterprise-ai, identity-and-access-management, agent-identity, shadow-ai, least-agency, observability, google-cloud]
timestamp: 2026-08-13T00:00:00Z
---

# Enterprise AI - Agent Governance

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Rao Surapaneni (Google Cloud)
**Video:** [YouTube](https://youtube.com/watch?v=UzMMmWHp0Uo)

## TL;DR
Enterprise agent adoption today is stuck at two bookends — personal-productivity assistants at one end and heavily vetted, high-code CIO/CTO-built agents at the other — with a wide unlocked middle in between. Surapaneni argues the blocker is not model capability but governance: what happens on "day two" when agents are shared across users with different access levels, or orchestrated across departmental silos. The distilled requirements are visibility (solving "shadow AI" the way enterprises once solved shadow IT), control (least agency with context- and task-aware, runtime-checked permissions), and security (prompt-injection and PII-exfiltration detection, plus accountability when an agent misbehaves — you cannot fire an agent). Google Cloud's answer is a composable stack anchored on minting an explicit identity for every agent so existing IAM, registries, and kill switches apply, layered with an agent gateway for runtime permission checks and Model Armor for non-deterministic content-policy enforcement. The closing claim: investing in governance accelerates rather than slows the agentic journey.

## Key Takeaways
- Enterprise AI conversations have shifted across three phases in roughly three to four years: "prove AI works" → "help me build a product with it" → "help me manage it at scale in operations."
- Adoption is polarized into two bookends: individual-productivity agents and high-code agents built by CIO/CTO orgs with full eval cycles and security scans. The large middle remains unlocked.
- Both bookends work today only because the agent inherits the *user's* identity — existing enterprise access controls already resolve what it can and cannot reach.
- Sharing breaks that model: if I build an agent using data I can access and share it with a colleague who cannot, denying access yields a broken agent; the inverse (my low-privilege agent handed to a higher-privilege colleague, e.g. one that updates salary information) is the harder security case.
- Multi-agent orchestration across silos (a contract-generating agent plus a sales-account agent) reduces human handoffs but raises unsolved questions about what data and functionality each agent exposes to the other.
- The three CIO/CSO questions distill to visibility, control, and security — with "shadow AI" (employees downloading skills off the internet and running them internally) as the direct successor to shadow IT.
- Least agency is the control principle: checking a vacation balance, updating a vacation balance, and writing to a salary database are distinct risk tiers requiring fine-grained, task-aware permissions.
- Google Cloud mints an explicit identity for every agent, so existing IAM works seamlessly — agents can be identified, registered like an employee ID in LDAP, access-controlled, and killed via a kill switch.
- Permissions cannot be static onboarding-time grants; an agent gateway coupled with IAM performs runtime permission checking against the task actually being executed, while Model Armor applies non-deterministic content policies (prompt injection, PII leakage, exfiltration) live and via post-hoc audit.
- The accountability gap is cultural as much as technical: organizational norms say bad behavior gets you fired, but "can you fire an agent?" — technology, process, and people mindset all have to move together.

## Detailed Notes

### 00:02 — Framing: technology, product, and operations
Surapaneni opens on enterprise adoption friction and the framing he uses for accelerating it. He reaches for a historical analogy: mobile devices were once banned from the enterprise, and BYOD required getting over a substantial hump. AI sits at an even bigger question mark, but implementations already exist that will make deploying autonomous agents in enterprise production possible. He notes that new technologies get plenty of airtime on capability and disruption, then on productization — but almost nobody thinks about day two: how do I operate and manage this once deployed? Adoption increases at the sweet spot across all three of technology, product, and operations.

### 01:45 — What is actually happening in enterprises
Technology moves fast; organizations move slowly because they are dealing with people, existing processes, and products still maturing. The customer conversation has evolved through three distinct phases: three or four years ago it was "prove to me that AI works"; then quickly "help me understand how to use it and build a product with it"; and now, with senior leaders, "help me manage the scale — I know I'm deploying at scale, how do I manage it in operations?"

### 02:39 — The two bookends of adoption
He describes the current adoption shape as two bookends. At one end are products for individual productivity — find information quickly, take actions on it, for personal or enterprise use. At the other are very high-code agents built by CIO/CTO organizations, tested through proper eval cycles and security scans, then deployed for organizational use. Both are good: employee productivity from the personal side, organizational investment from the top-down side. But a wide swath of the middle remains unlocked for a variety of reasons.

### 03:37 — The agent as intern
The framing he uses when building products and experiences: treat an agent like an intern. You trust them with a few things, not everything; you don't give full access; but you do expect them to deliver. At day's end, a great intern reports what they delivered, what they needed help with — that is your human in the loop — and what they could not solve, which is your error analysis. The manager side needs the ability to give feedback so the intern (or agent) improves on the things that required human intervention. Every human-in-the-loop interaction is an opportunity to tap residual knowledge and improve automation for the next cycle; the same holds for error analysis. With those feedback loops built into the organization, agents gain expertise rapidly. Extending forward, he envisions — and says is already happening — a state where every employee has an army of agents: a personal agent, agents doing tasks the employee would otherwise do, and agents standing in for the specialist co-worker you would normally have to ask.

### 04:52 — Why identity-passthrough governance runs out
The two bookends work today because when a user interacts with these agents, the agent acts on the user's identity. Enterprises are already set up for this — user identity permeates through and is wired into every system, so when the agent accesses underlying data it either gets it or does not. The challenge starts with sharing. If I build an agent that touches data I can access but my colleague cannot, simply denying access leaves my colleague with a broken agent. The trickier inverse: I have lower access and my colleague has higher access — what if I hand him an agent that updates salary information and his additional access lets it actually go through? All of these agency-difference scenarios have to be worked through.

### 06:44 — Multi-agent orchestration across silos
On the other side, agents get deployed across different departments. He gives a concrete pairing: a contract-generating agent that reads pricing schemes and determines what discounts a customer is eligible for, and a sales team agent working an account with the end customer. It would be great if the two could orchestrate to generate the perfect contract with fewer handoffs between humans in the organizational chain. Going into cross-silo multi-agent orchestration raises the questions of what data gets exposed, what functionality gets exposed, and what each agent is allowed to do to the other — challenges Google is actively solving.

### 07:30 — Distilled requirements: visibility, control, security
Enterprises already run multiple large language models across their deployments; different agents do different things and use different LLMs, and under the covers sit a variety of MCPs, API endpoints, and CLIs, all needing consistent and uniform management. This distills to three questions CIOs and chief security officers ask. **Visibility:** do I see everything going on? He spent a lot of time solving shadow IT; this is now shadow AI — how do I know an employee isn't downloading a skill they like off the internet, using it internally, and what is it accessing? **Control:** how do I restrict to least agency? He can allow an agent to check his vacation balance, maybe accept the risk of updating it, but does not want an autonomous agent updating salary information — which requires understanding the task, the data restrictions, and fine-grained control. **Security:** how do I proactively reduce risk and detect malicious activity? He notes it need not be a rogue agent; where people used to blame the intern, they now blame the agent — but who is accountable? Organizational norms say you do bad stuff and get fired, yet you cannot fire an agent. Unlocking full autonomy requires building technology, process, and people mindset together.

### 10:00 — Google Cloud's stack: identity, registry, observability
Turning to solutions: Google Cloud offers the Gemini Enterprise agent platform for building low-code and no-code agents, with governance as a foundational building block and heavy investment across composable pieces that must come together to deliver enterprise governance. Many elements translate to the consumer internet of agents too, but his focus is enterprise. Everything starts with identity — where user identity was the old control point, Google now mints an agent identity, so every agent operating in an enterprise has its own. That means existing enterprise IAM processes work seamlessly: you can identify an agent, pull a kill switch, and manage access controls with existing IAM solutions. From there, every agent should be registered, just as every employee has an ID in the LDAP directory, which lets you understand its controls, accesses, and permissions. You then observe the agent not just statically at minting time but at runtime, and expose it through front-end surfaces (G Chat, Slack, and similar) while connecting the back end to data sources — again gated by identity.

### 12:09 — Runtime permissioning, Model Armor, and API-layer primitives
The genuinely new part is that permissions are not static. A user onboards once and gets a set permission grant; here you need context-aware, task-aware permissions — checking a vacation balance is very different from a write operation on the salary database. So you monitor what task is actually happening and do runtime permission checking as the task executes, which is what Google's agent gateway does, coupled with IAM identity and access authorization. At scale, configuration cannot be set-once-and-forget: you need ongoing runtime monitoring both live and as post-hoc audit. Model Armor performs non-deterministic analysis of enterprise policies — alongside set-once IAM policies sit content policies that check for prompt injection, verify PII leakage, and watch what is being exfiltrated from the model or the data. Offline checks look for anomalous activity. Much of this rides on observability, live or offline. Finally, existing API security matters: nearly every company already solved identity-to-data mapping at the API layer when they went from internal databases to mobile-enabling consumer apps, and Google reuses those primitives across API layer, solution layer, and content layer. Netting it out: use your existing infrastructure, add the special sauce on top for agentic solutions, and recognize that investing in governance accelerates the agentic journey.

## Notable Quotes
- "But then, most people don't think about what happens on a day two once I deploy. How do I operate it? How do I manage this solution?"
- "I saw I spent a lot of time solving for shadow IT. Now essentially, this is shadow AI."
- "But with an agent, can you fire an agent? Like who's actually accountable for it in an organization?"
- "Investing in governance will actually help you accelerate as you go through this agentic journey."

## Concepts Introduced
- [[Agent Identity]] — an explicit, minted identity for every agent so existing enterprise IAM, registration, and kill-switch processes apply to it like an employee.
- [[Least Agency]] — restricting an agent to the minimum task and data authority it needs, tiered by the risk of the specific operation.
- [[Shadow AI]] — ungoverned employee use of externally sourced agents and skills inside the enterprise, the successor to shadow IT.
- [[Agent Gateway]] — the runtime control point that performs context-aware, task-aware permission checking against IAM as an agent executes.
- [[Model Armor]] — Google Cloud technology applying non-deterministic content policies (prompt injection, PII leakage, exfiltration) to agent traffic.
- [[Agent as Intern]] — the framing that an agent should report what it delivered, what needed human help, and what it failed at, feeding feedback loops.
- [[Agency Difference]] — the security problem that arises when a shared agent's builder and its user hold different access levels.
