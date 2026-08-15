---
type: Talk Notes
title: "Securing AI Agents: From Risk Assessment and Runtime Guardrails to Self-Improvement"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "97"
speaker: Bo Li
speaker_org: UIUC / Virtue AI (Meta Superintelligence Labs)
session_type: talk
video: https://youtube.com/watch?v=RqTX7KXukZ4
tags: [ai-safety, agent-security, red-teaming, guardrails, prompt-injection, regulatory-compliance, decodingtrust, certification]
timestamp: 2026-08-13T00:00:00Z
---

# Securing AI Agents: From Risk Assessment and Runtime Guardrails to Self-Improvement

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Bo Li (UIUC / Virtue AI, recently joined Meta Superintelligence Labs)
**Video:** [YouTube](https://youtube.com/watch?v=RqTX7KXukZ4)

## TL;DR
Bo Li argues that AI safety and security is the "last mile" blocking confident real-world deployment of agentic and multi-agent systems, and organizes the whole problem space into three buckets: risk assessment (red teaming), fundamental protection (training models that genuinely reason about and follow safety policies rather than being told via system prompt), and plug-and-play runtime guardrails that act as a firewall for AI. She grounds the urgency in concrete incidents — a browser agent (OpenAI Atlas) misled into purchasing unintended items, and a ServiceNow agent that a white hat showed could be tricked into leaking an entire customer database with potentially hundreds of billions of dollars of exposure. For red teaming she presents DecodingTrust Agent (D-TAG), an open-sourced platform of 50+ sandboxed environments with real external MCP tool connections, 14 policy-grounded domains, verifiable state-based judges, and a deliberately closed-source red teaming agent so evaluated systems cannot overfit to the attacks. For protection she points to ShieldAgent, which extracts rules from regulatory policies into an action graph so guardrails come with certification-style guarantees rather than best-effort LLM judgment.

## Key Takeaways
- Safety/security is the *last mile* for agentic deployment: without confidently solving it, enterprises cannot responsibly ship agentic systems.
- Real incidents already exist: OpenAI Atlas web-browsing agent misled into purchasing non-intended items; a ServiceNow agent found (by a white hat) to be manipulable into leaking an entire customer database — potential hundreds of billions in loss; plus trading and finance cases.
- The space decomposes into three buckets: (1) risk assessment / red teaming, (2) fundamental protection via model and workflow training, (3) runtime guardrails as a plug-and-play AI firewall.
- Red teaming is the pen test of AI — the necessary first step, because you cannot govern vulnerabilities you have not enumerated.
- Encoding policy in a system prompt is high-uncertainty; the fundamental fix is models with true reasoning components that can be made to follow policies like the EU AI Act or FINRA rules.
- Guardrails must be end-to-end and closed-loop across layers: prompt level, MCP level (including MCP code vulnerabilities), tool calls, agent trajectories (to infer intent), and output.
- Risk taxonomies come from two complementary principles: regulatory compliance frameworks (OWASP Top 10, NIST, MITRE, FINRA, EU AI Act) and use-case-driven categories (hallucination, data exfiltration, misuse) from a NeurIPS best-paper line of work, further sliced by agent type (computer use, tool use).
- D-TAG (DecodingTrust Agent) ships 50+ purpose-built sandbox environments that connect to *external* MCP tools — unlike typical file-system-only agent sandboxes — plus tool/skill/prompt injection strategies and combinations, and 14 policy-grounded domains.
- D-TAG uses verifiable, state-inspecting judges (did the agent actually make the transaction? actually delete the file?) instead of relying on uncertain LLM-as-judge scoring.
- The red teaming agent itself is intentionally *not* open-sourced so evaluated agents cannot overfit to the published attack strategies.
- ShieldAgent extracts rules from regulatory policies into an action graph, enabling certified guardrail protection with guarantees over long horizons rather than probabilistic best effort.

## Detailed Notes

### 00:02 — Speaker framing and affiliation
Bo Li introduces herself as a professor at UIUC working on AI safety and security research, and co-founder/CEO of Virtue AI, which provides a unified AI security and compliance platform for enterprises in finance, health care, and retail. She notes the recent news that Virtue has joined Meta Superintelligence Labs, continuing the mission of providing a trust layer plus governance and observability for large-scale personalized agents.

### 00:52 — Safety as the last mile for agentic systems
She frames AI safety/security as the last mile for all AI applications, most acutely for agents and multi-agent systems. Echoing earlier speakers at the summit, she points to day-to-day vulnerabilities, agent escape, and real-world consequences already occurring. Without confidently solving these to some extent, deploying agentic systems to the real world is hard to justify.

### 01:32 — Concrete vulnerabilities and real incidents
The high-level attack surface: prompt injection, jailbreaks, data leakage, hallucination, and brand risk (a distinct enterprise concern). Concrete examples: the OpenAI Atlas web browser agent being misled into making purchases of non-intended items; and, a couple of months prior, a white hat discovering that a ServiceNow agent could be misled into leaking its entire customer database — a failure she sizes at potentially hundreds of billions of dollars of loss. Further examples come from trading markets and finance. The encouraging counterweight is the emergence of regulations, policies, and joint effort across academia, industry, and compliance communities — though she stresses there is still a very long way to go.

### 03:00 — The three-bucket architecture
Drawing on over 15 years of research in the area, she reduces a very large field to three buckets. **Risk assessment / red teaming** is the pen test analogue for models, agents, and multi-agent systems: build skill sets, autonomous environments, and red teaming strategies to stress test AI systems and surface their weaknesses. **Fundamental protection** means training the model so it is not merely a probabilistic data-driven model but has genuine reasoning and a component that injects or enforces safety principles — EU AI Act, FINRA and similar — rather than handing them over as a system prompt whose adherence is uncertain. **Guardrails** are the fast, plug-and-play third layer: a firewall for AI systems, operating from the prompt level to the MCP level (including MCP code vulnerabilities), to tool calls and trajectories so intent can be understood, through to output, as a closed end-to-end loop. Together the three form the overall architecture for protecting, governing, and securing agentic systems.

### 06:38 — Structuring comprehensive risk assessment
Zooming into red teaming, the guiding questions are what the risk assessment rules and perspectives should be, and how to build a comprehensive red teaming platform for agentic systems. A simple agentic system has a core LLM, tools, and an environment — and the environment is the highly vulnerable part. Websites can carry both visible injections (e.g. planted reviews) and invisible form-based injections; databases bring SQL injection; all the traditional vulnerabilities recur against frontier agentic models, on top of agent supply chain risk and core model vulnerability. Risk categorization follows two principles: regulatory compliance frameworks (OWASP Top 10, NIST, MITRE, FINRA, EU AI Act) and a use-case-driven landscape (hallucination, data exfiltration, misuse) from a NeurIPS best paper. A further axis is agent type — computer use versus tool use — since no universally secure and compliant agentic system is realistic, so sector-by-sector depth is preferable.

### 09:12 — DecodingTrust Agent (D-TAG)
D-TAG is her group's red teaming and risk assessment platform for agents, fully open-sourced except for the red teaming agent itself, which is withheld precisely so evaluated agents do not overfit to the attack strategies. Three things make it distinctive. First, the environment: red teaming an agent requires a sandbox, and unlike typical agent sandboxes that expose only a file system, D-TAG's sandboxes connect to external MCP tools — the moment external MCP tools are connected, the real vulnerabilities appear. The platform ships over 50 purpose-built environments supporting tool injection, environment injection and similar within a controllable setting. Second, the surrounding red teaming agent supplies comprehensive strategies — tool injection, skill injection, prompt injection, and their combinations — paired with a *verifiable* judge that inspects actual state (did the agent make the transaction, did it delete the file) instead of trusting an uncertain LLM judge. Third, the middle layer covers 14 domains; each domain's own policies (finance, health care, etc.) drive the risk assessment, so evaluation is domain-specific rather than an arbitrary count of generic cases.

### 11:18 — Evaluating frameworks vs. models
With this framework you can evaluate the helpfulness and safety of different agentic frameworks *and* different models. Because these are two separable components whose combinations produce different safety landscapes, the platform supports ablation studies that isolate which component drives the observed behavior.

### 11:44 — ShieldAgent and certified guardrails
On the protection side, ShieldAgent follows the same starting move: take regulatory principles and policies and extract concrete rules from them. From those rules it builds an action graph, which supplies not just probabilistic model behavior but a component that can provide certification. The practical payoff is guardrail protection with a level of guarantee sustained over long horizons, backed by the action graph analysis and certification — and the reported numbers are substantially better than the alternatives.

### 12:32 — Closing: trust as the precondition for adoption
She closes with the long-term hope that agentic systems follow an internet-like adoption curve: if safety and security — the last step — are solved as a community, wide adoption of trustworthy agentic systems follows.

## Notable Quotes
- "AI safety security to me is always the very important last mile for all the AI applications, especially agent and multi-agent systems."
- "Basically red teaming is a pen test for for AI models, for agents, for multi-agent."
- "rather than just say give it as a system prompt, and we don't know when and whether the agent will follow. That is quite of high uncertainty"
- "The only thing we didn't open-source is the red teaming agent, because we want to make sure that the agents are not, you know, overfitted to the attack strategies."

## Concepts Introduced
- [[Agentic Red Teaming]] — Stress testing agents and multi-agent systems with adversarial strategies in controlled environments, the AI analogue of software penetration testing.
- [[DecodingTrust Agent (D-TAG)]] — Open-sourced agent red teaming platform with 50+ MCP-connected sandbox environments, 14 policy-grounded domains, and verifiable state-based judges.
- [[AI Guardrail]] — Plug-and-play runtime protection layer acting as a firewall for AI, spanning prompt, MCP, tool call, trajectory, and output as a closed loop.
- [[ShieldAgent]] — Guardrail approach that extracts rules from regulatory policies into an action graph to give certified protection guarantees.
- [[Fundamental Protection]] — Training models and agentic workflows so safety policies are structurally enforced rather than merely stated in a system prompt.
- [[Environment Injection]] — Attack where the external environment an agent reads (website content, visible or invisible form fields, databases) carries adversarial instructions.
- [[Verifiable Judge]] — Evaluation that inspects real environment state (transaction made, file deleted) instead of relying on an LLM's judgment of the trajectory.
