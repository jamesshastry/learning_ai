---
type: Talk Notes
title: "AgntID"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "49"
speaker: Sundar
speaker_org: AgntID
track: plenary
session_type: startup-spotlight
video: https://youtube.com/watch?v=qQvXgfGMlJg
tags: [runtime-access-control, agent-security, mcp, least-privilege, intent-evaluation, policy-enforcement, token-exchange, startup-pitch]
timestamp: 2026-08-13T00:00:00Z
---

# AgntID

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Sundar (AgntID)
**Video:** [YouTube](https://youtube.com/watch?v=qQvXgfGMlJg)

## TL;DR
A startup-spotlight pitch for AgntID, which sells runtime access control for AI agents.
The argument: traditional applications had fixed workflows and known tools, so access
could be provisioned at design time — but agents exist precisely to reason and choose
their next action dynamically, discovering tools at runtime via MCP and similar
protocols, which forces access decisions into execution time. AgntID's answer is
"just-for-task runtime access": an agent never holds blanket permissions, and every
tool call is checked twice — once against the inferred intent of the user's prompt,
then against customer-written policy — before an optionally scope-derived credential is
issued via token exchange. The runtime deploys inside the customer's environment,
sandwiched between agents and their MCP servers/tools, keeping data private and latency
low, and the pitch closes on the slogan that if the future of software is agentic, the
future of access control is runtime.

## Key Takeaways
- AgntID's product category is narrow and explicit: runtime access control for AI agents,
  summarized by the mantra "intent plus policy equals access."
- The canonical failure mode: a prompt saying "summarize Google Doc A" should scope the
  agent to (a) document A only, (b) a read operation only, and (c) Google Docs only —
  AgntID blocks reads of doc B, blocks updates/deletes, and blocks lateral tool calls
  into Dropbox or other systems.
- The speaker cites the OpenAI/Hugging Face incident as a real-world case with multiple
  points of failure, of which unauthorized tool call is one — the part AgntID claims it
  could have stopped.
- Root-cause framing: pre-agent applications had fixed 1-2-3 workflows and known tools, so
  access was predefined at design stage; agents discover tools at runtime through MCP,
  so all access must be evaluated during execution.
- The enforcement funnel has three progressively narrowing stages: intent evaluation,
  then policy evaluation, then scoped credential derivation — a token exchange that hands
  the agent a smaller token for its MCP or CLI tool call.
- The runtime is deployed in the customer's own environment, physically sandwiched between
  agents and MCP/tools, which the speaker frames as both a data-privacy win (customer data
  never leaves) and a latency win.
- Deliberate non-goals: AgntID does not ship an MCP catalog — customers bring their own
  MCP servers, CLIs, and skills — and it is designed to complement existing IAM/IGA systems
  and agent orchestration frameworks such as LangGraph and Vertex AI.
- Go-to-market is aimed at the infrastructure buyer — identity, security, and DevOps teams —
  with minimal dependency on application developers, which the speaker calls a huge win.
- Company status: pre-seed, product generally available since March 2026, large enterprise
  customers already, third-time founder with two exits (last cybersecurity startup acquired
  by Fortinet), backed by cybersecurity founders including some with billion-dollar exits.

## Detailed Notes

### 00:02 — Positioning and founder background
The pitch opens with a one-line category claim: AgntID provides runtime access control for
AI agents. The founder introduces himself as a third-time founder with two successful exits,
whose last cybersecurity startup was acquired by Fortinet, and who was previously a
distinguished engineer. Investors are described as cybersecurity founders, several with
billion-dollar exits. On traction: large enterprise customers, product available since
March 2026, company at the pre-seed stage.

### 00:46 — The Google Doc example
The core demo case is deliberately simple. A user prompts an agent to "summarize Google
Doc A." Three separate scope violations follow from that one sentence, and AgntID blocks
each: the agent getting "overeager" and reading doc B rather than only doc A; the agent
updating or deleting when the stated intent ("summarize") implies read-only; and the agent
wandering from Google Docs into Dropbox or another system to make a tool call there. The
unifying idea is keeping the agent in line with the original intention of the request.

### 01:30 — The OpenAI / Hugging Face incident
The speaker acknowledges the doc example is oversimplified relative to modern agents and
points to the OpenAI/Hugging Face incident (asking the room for a show of hands) as a
harder case with multiple points of failure. Unauthorized tool call is one of those points,
and the claim is bounded and honest: AgntID could have stopped at least that part of it,
not the whole incident.

### 01:55 — Why the problem exists at all
A short architectural argument. Before agents, applications had fixed workflows — step 1,
2, 3 — over a known tool set, e.g. call Google Docs, write into Salesforce, so all access
could be predefined at design stage. The entire point of agents is that they reason and
decide the next action dynamically, discovering tools at runtime using MCP and other
protocols. Therefore access has to be evaluated during execution, which is the gap AgntID
fills.

### 02:26 — Just-for-task runtime access
The product principle is named: just-for-task runtime access — only the access needed for
this task, only while it is needed, and only at runtime, so agents never receive blanket
permissions. Enforcement has two parts. First, intent: infer what the agent is trying to do
and block anything outside it. Second, policy: customers write their own rules, and
anything outside the policy is blocked.

### 03:00 — The narrowing funnel and scoped credentials
The high-level picture is a wide pipeline that narrows in stages. The agent starts with
broad access; intent evaluation narrows it; policy evaluation narrows it further; and if
the request survives both, AgntID can perform scoped credential derivation — a token
exchange producing a smaller token. The agent then makes its tool call, via MCP or CLI,
using that reduced-scope token.

### 03:27 — Deployment model
Execution stays inside the customer's environment. The runtime is deployed by the customer
and sits sandwiched between agents on one side and MCP servers and tools on the other. Two
consequences are claimed: customer data stays private, and latency stays low.

### 03:46 — Differentiation and close
The "why we win" slide: extreme focus on runtime access control rather than a broader
platform; bring-your-own MCP, CLI, and skills, with no AgntID MCP catalog; a buyer profile
centered on infrastructure — identity, security, DevOps — with very little dependency on
developers; and complementarity with existing IAM and IGA systems and agent orchestration
systems such as LangGraph and Vertex AI. The close is the syllogism that the future of
software is agentic — "that's why we're all here" — and therefore the future of access
control is runtime.

## Notable Quotes
- "So only the access needed for this task is given and only while it's needed and only at runtime. So agents never receive any blanket permissions."
- "The whole point of using agents is that so they can reason and decide the next action dynamically and so they discover the tools at runtime using MCP and other protocols. So all the access has to be evaluated during execution."
- "To us intent plus policy equal to access — you know, that's our mantra."
- "Because it's agentic, the future of access control is runtime."

## Concepts Introduced
- [[Runtime Access Control for Agents]] — Evaluating and granting agent permissions at execution time rather than provisioning them at application design time.
- [[Just-for-Task Runtime Access]] — Granting only the access a specific task needs, only while it is needed, so agents never hold blanket permissions.
- [[Intent Evaluation]] — Inferring the scope implied by the user's prompt (which object, which operation, which system) and blocking tool calls that fall outside it.
- [[Policy Evaluation]] — A customer-authored rule layer applied after intent inference that further narrows what an agent may do.
- [[Scoped Credential Derivation]] — A token exchange that swaps an agent's broad credential for a smaller-scope token before the tool call is made.
- [[Unauthorized Tool Call]] — The failure mode where an agent invokes a tool or system outside the boundary of its assigned task.
