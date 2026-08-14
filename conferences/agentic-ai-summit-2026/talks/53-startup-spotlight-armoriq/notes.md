---
type: Talk Notes
title: "Startup Spotlight - ArmorIQ"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "53"
speaker: Ram
speaker_org: ArmorIQ
track: plenary
session_type: startup-spotlight
video: https://youtube.com/watch?v=5MYJ_2MDA-k
tags: [agent-security, intent-governance, runtime-guardrails, identity, policy-enforcement, mcp, enterprise-ai]
timestamp: 2026-08-13T00:00:00Z
---

# Startup Spotlight - ArmorIQ

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Ram (ArmorIQ)
**Video:** [YouTube](https://youtube.com/watch?v=5MYJ_2MDA-k)

## TL;DR
ArmorIQ's pitch opens with a blunt claim: authentication does not mean alignment. Every agent running in production today has an identity, a login, and probably passed security checks, yet agents still take actions they were never allowed to take. As agents move from simple tasks to long-running workflows that make tool and API calls, spawn and orchestrate sub-agents, and execute commerce transactions, the industry's reliance on identity as the single governing principle breaks down. ArmorIQ proposes *intent governance* rather than identity governance: an adaptive runtime control layer that captures the agent's plan, matches it against enterprise policy, and blocks violating actions before they reach any surface. The longer-term ambition is to generalize this into a standalone "intent assurance protocol" layer.

## Key Takeaways
- The framing claim: identity and authentication do not imply alignment — an authenticated agent can still take unauthorized actions.
- The right question is not "is the agent authenticated?" but "why is this action happening, and is it what the user asked for?"
- Identity governance (managing agent identity) is, in ArmorIQ's view, a solved problem; intent governance is the open one.
- The product sits between the agent, the LLMs, the policy systems, and the target surfaces, acting as a mediating control point.
- On the agent side it integrates with standard frameworks (LangChain, LangFuse) to capture the agent plan before execution.
- The captured plan is matched against enterprise policies; a violating plan is stopped before it touches any surface — MCP gateway, API, CLI tool, or downstream sub-agents.
- Positioned explicitly as "not building a lock for the same door" — i.e. not another authentication layer.
- Traction as of the talk: product launched roughly 4 months prior, ~26,000 developers on the platform, with enterprise customers including Intuit.
- Vision: extract the mechanism into a separate substrate — an intent assurance protocol — that governs intent plus all subsequent agent actions.

## Detailed Notes

### 00:02 — Authentication Is Not Alignment
The talk opens with a deliberately provocative statement: it is not about identity, and authentication does not mean you are aligned. Every agent running in production today has some form of identity — a login or identity details — and has probably passed security checks. Despite that, agents still take actions they were not allowed to take. That gap between "authorized to exist" and "behaving as intended" is the entire premise of the company.

### 00:50 — Why the Gap Widens as Agents Get More Complex
Agents are moving from simple tasks to complex, long-running work: making tool calls and API calls, spawning sub-agents, orchestrating other agents, and executing transactions that move assets or complete commerce operations. The existing security ecosystem is built on authentication as the single principle governing these agents. As workflows grow in complexity, that single principle no longer covers the behavior surface, and the useful question shifts from whether the agent is authenticated to whether the agent is taking the actions it is supposed to.

### 01:53 — Intent Governance vs. Identity Governance
Ram names the category explicitly: today the industry has identity governance, which manages the identity of your agents, and that problem is in his view solved. What is missing is governing *intent* — asking why a given action is happening. ArmorIQ's value proposition is to ensure every intent the user gives is aligned with the actions the agent takes, and to immediately capture and stop any action that violates that alignment.

### 02:36 — Architecture: An Adaptive Runtime Control Layer
The system sits between the agent, the LLMs, the policy systems, and the various surfaces the agent acts on. On the agentic side it interfaces with standard frameworks — LangChain, LangFuse, and similar — to capture the agent plan. That plan is then matched against the policies under which the agents run. If the plan violates a policy, the action is blocked before it touches a surface, where a surface may be an MCP gateway, an API, a CLI tool, or other sub-agents. Ram summarizes this as an adaptive runtime control layer that keeps agent actions aligned with their intent.

### 03:35 — Vision: An Intent Assurance Protocol
The stated vision is not to build "a lock for the same door" — not another authentication mechanism — but an intent governance plane, or intent assurance protocol, such that every agent an enterprise runs is governed by it and cannot violate the policies the enterprise has defined.

### 04:04 — Traction and Team
The product launched about four months before the talk. On what Ram flags as slightly dated numbers, roughly 26,000 developers use the platform, with enterprise customers including Intuit on the enterprise version. The forward plan is to turn what they have built into a separate substrate — the intent assurance protocol — that covers not just intent but all subsequent actions an agent takes. Ram is a second-time founder, with co-founders Ketan and Vaibhav; the product is at armoriq.ai.

## Notable Quotes
- "Authentication doesn't mean you're aligned."
- "The question is not whether the agent is authenticated."
- "We're not building a lock for the same door."
- "We've essentially built an adaptive runtime control layer to ensure that your agents are not taking actions that are not aligned with their intent."

## Concepts Introduced
- [[Intent Governance]] — governing *why* an agent action is happening, rather than only who the agent is
- [[Identity Governance]] — the incumbent approach of managing agent identity and authentication, treated here as already solved
- [[Adaptive Runtime Control Layer]] — the mediating layer between agent, LLMs, policy systems, and target surfaces that blocks misaligned actions
- [[Agent Plan Capture]] — intercepting an agent's planned action sequence from its framework before execution so it can be policy-checked
- [[Intent Assurance Protocol]] — the proposed standalone substrate generalizing intent governance across every agent an enterprise runs
- [[Action Surface]] — any endpoint an agent acts on: MCP gateway, API, CLI tool, or another sub-agent
