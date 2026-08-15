---
type: Talk Notes
title: "Observability Is Not Governance: Building a Runtime Trust Plane for Agentic AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "96"
speaker: Jon Rav Shende
speaker_org: Thales
session_type: talk
video: https://youtube.com/watch?v=czfKC-p79tA
tags: [agent-governance, runtime-trust-plane, observability, agent-identity, delegated-authority, drift-detection, ai-security, evidence-layer]
timestamp: 2026-08-13T00:00:00Z
---

# Observability Is Not Governance: Building a Runtime Trust Plane for Agentic AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Jon Rav Shende (Thales)
**Video:** [YouTube](https://youtube.com/watch?v=czfKC-p79tA)

## TL;DR
Shende argues that enterprises deploying agents are conflating observability — the ability to see what an agent did — with governance, the ability to do something about it in the moment. Drawing on security architecture work at Thales, he describes building a *runtime trust plane* that sits on the control path rather than around the model: every agent's declared authority (what tools, systems, and functions it was contracted to touch) is recorded up front, then continuously compared against observed behavior, with the delta classified as shown, allowed, approved, drift, or control failure. The most important signal is not drift itself, which is often benign, but control failure. Around that comparison he layers identity, delegation, policy, risk, and an evidence layer, gating every execution commit on a four-part envelope (authority, policy, risk, evidence) and tagging proposals by risk so low-risk actions auto-execute while high-risk actions require human approval, with a defined kill switch offering quarantine, rollback, secondary authorization, or stop.

## Key Takeaways
- Observability and governance are not substitutes: observability tells you something is happening; governance requires assessing the control path and enforcing a decision bound to identity, policy, and authorization. They work in tandem.
- Governance should target the **control path**, not the model — and since that path is dynamic, it needs runtime hooks that assess, predict, and define outcomes for failures as they occur.
- He cites Gartner's forecast that over 40% of enterprise agentic deployments will fail by 2027, against a survey figure that only 14.4% of organizations are approaching agents from a security perspective.
- A personal audit story is the origin of the approach: auditors found the agents' privileges and entitlements let them "do anything they want," forcing a re-engineering with the identity team to give agents real identities plus a signed intent — a contract defining what the agent should do based on the outcomes it must deliver.
- Sub-agent delegation is the sharpest risk: a sub-agent acting on behalf of a primary agent typically inherits its privileges, entitlements, and authorizations, which he argues should not happen.
- The team built a database/contract of every agent in the environment — what it does, what it interacts with, what tools it calls, what systems it engages — as the **declared authority** baseline; running it in production immediately surfaced variances from that declared state.
- Explained variance is categorized as shown, allowed, approved, drift, or control failure. Drift is not inherently bad — the point is knowing the delta — but **control failure** is the metric that matters.
- Engineering constraints on the system were ephemeral identities, observed drift, and latency (which drives cost); those three feed a containment path with a defined kill switch: quarantine, rollback, secondary authorization, or stop.
- Every agent function and decision proposal must clear a runtime envelope across authority, policy, risk, and evidence before an execution commit, with risk tiers routing low-risk actions to auto-execution and high-risk actions to human approval.

## Detailed Notes

### 00:02 — Framing: what are our agents actually doing?
Speaking late in the day and compressing his slides, Shende opens from the vantage of a security architecture team building frameworks for both internal systems and systems end users will run. He points to a widely-discussed recent incident where "an agent decided to do its own thing" as the concrete version of the hypothetical his team had already been working on: what happens when an agent operates outside the limits and bounds of its intended intent. The organizing questions are what agents are doing, how they are governed, and what should worry us about agents in a live operating environment. His answer is to look past the model and at the control boundary itself.

### 02:18 — Market forecasts versus security readiness
He cites Gartner projections showing enterprises rapidly deploying agents and ML-plus-LLM systems to execute business functions, with over 40% of that expected to fail by 2027. Set against it is a survey (explicitly not an industry benchmark) finding only 14.4% of organizations examining agents from a security perspective. After a show of hands establishes the room is almost entirely engineers, he names the cultural tension: engineers are told to build, ship, and test, and then audit arrives and puts the brakes on.

### 03:58 — The audit story and signed intent
His illustrative case: mid-build, auditors checked the agents' privileges and entitlements and found the agents could effectively do anything they wanted. The project stopped, re-engineered, and worked with the identity team to build actual identities for agents and attach **signed intent** to those identities — a contract that defines what an agent should be doing based on the outcomes it is supposed to deliver. He adds a dry "in theory, right?"

### 04:55 — Before and after: linear environments give way to simultaneity
The pre-AI environment (users, SaaS, business systems) was linear: teams knew what they asked systems to do and what users did, so governance controls and security metrics could be placed around those flows. Today a user request can call agents and models, and downstream agents multiply, producing an ecosystem that takes on a life of its own in real time and simultaneously.

### 06:07 — What Thales is building: execution, runtime, governance, evidence
His team works across four layers — execution, runtime, governance, and evidence. Linear governance models, basic software testing, and embedded QA are no longer sufficient because workflows now run in tandem and the functions tied to them often have unclear responsibility and accountability. The response is to build a collection of transaction records, determine the impact of those transactions as they execute, derive risk metrics from that impact, and use it to construct the evidence layer. Everything is subdivided by human request and delegated authority.

### 07:34 — Delegated authority and sub-agent inheritance
The team's central concern is entitlement inheritance: when a sub-agent acts on behalf of another agent and inherits the primary agent's privileges, entitlements, and authorizations, should that be allowed? He argues most of the room already knows it should not — but the room is a finite group, while the wider industry is skipping steps under build-and-ship pressure and taking on risk as a result. Hence the focus on the control path rather than the agent: because the path is dynamic, you need hooks into it to assess in real time where something could go wrong, predict what could go wrong, define an outcome when it does, and build risk controls against that.

### 08:59 — Observability is not governance
The talk's title argument. Observability is good — you can see what is happening — but the question is whether you can do anything about it. Governance means assessing the control path while the model executes and then applying enforcement on that path based on an outcome, where outcomes exist to enforce decisions bound to identity, policy, and authorization. With that data you build a decision matrix and enforce controls within the execution path according to the risk you observe. The two are not interchangeable and do not substitute for each other; they work hand in hand.

### 11:06 — Declared authority versus observed behavior
The team built a contract and database covering every agent in the environment: what each agent was doing, what it interacted with, what tools it called, and what systems it engaged. That is the **declared authority**. Once everything was running, they saw variances — behavior that was not what they had told the systems to do in the declared state — and began analyzing that variance across the **runtime trust plane**, comparing declared versus observed alongside metrics from identity, delegation, policy, risk, and the evidence layer.

### 12:29 — Explained variance and control failure
Asked whether drift is bad, he answers no, not necessarily — what matters is knowing the delta. The team built explained variance and categorized it as shown, allowed, approved, drift, and control failure. Of those, control failure is the metric that matters most.

### 13:16 — Constraints and the containment path
The engineering environment was built on four constraints, of which he names ephemeral identities, observed drift, and latency (explicitly connected to cost, echoing an earlier Oracle speaker). Those inputs feed a containment path engineered around a defined kill switch with four available actions: quarantine, rollback, secondary authorization, or stop.

### 14:27 — The execution envelope and risk tiers
At runtime, the agent's function and its decision proposal are evaluated against an envelope inside the runtime trust plane spanning four dimensions — authority, policy, risk, and evidence — before an execution commit is permitted. Proposals are additionally tagged with risk categories: low-risk actions auto-execute, high-risk actions require human approval.

### 15:11 — Record of trust and guardian agents
The end state is a "record of trust" that runs in real time and simultaneously across the boundaries above, tracking everything from identity through action to establish an authority of trust. He closes by naming, without time to develop it, the concept his team has built on: **guardian agents**.

## Notable Quotes
- "observability is good. We can see what's happening, right? But can we do something about it? That's the question."
- "we're not looking so much as at the agent as much as we're looking at the control path."
- "Drift is not necessarily bad, right? We need to know the delta."
- "we just checked the agents' privileges and entitlements, and it seems as though they could just do anything they want."

## Concepts Introduced
- [[Runtime Trust Plane]] — Real-time layer that compares an agent's declared authority against observed behavior across identity, delegation, policy, risk, and evidence.
- [[Declared Authority]] — Recorded contract of what each agent is allowed to do, interact with, and call, used as the baseline for variance detection.
- [[Signed Intent]] — Contract bound to an agent identity defining what the agent should do based on the outcomes it must deliver.
- [[Explained Variance]] — Classification of declared-versus-observed deltas into shown, allowed, approved, drift, and control failure.
- [[Control Path Governance]] — Enforcing decisions on the dynamic execution path via runtime hooks, rather than inspecting the model.
- [[Evidence Layer]] — Transaction records and impact-derived risk metrics that make agent decisions auditable and enforceable.
- [[Containment Path]] — Kill-switch mechanism offering quarantine, rollback, secondary authorization, or stop when constraints are breached.
