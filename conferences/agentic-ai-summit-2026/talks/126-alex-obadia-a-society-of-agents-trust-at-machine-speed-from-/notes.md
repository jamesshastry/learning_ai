---
type: Talk Notes
title: "A Society of Agents: Trust at Machine Speed, from Bits to Atoms"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "126"
speaker: Alex Obadia
speaker_org: ARIA (Advanced Research and Invention Agency)
session_type: talk
video: https://youtube.com/watch?v=kv6ZULVzNIE
tags: [multi-agent-systems, agent-coordination, programmable-cryptography, secure-hardware, research-funding, pluralism, red-teaming, embodied-agents]
timestamp: 2026-08-13T00:00:00Z
---

# A Society of Agents: Trust at Machine Speed, from Bits to Atoms

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Alex Obadia (ARIA — Advanced Research and Invention Agency)
**Video:** [YouTube](https://youtube.com/watch?v=kv6ZULVzNIE)

## TL;DR
Obadia, a program director at ARIA — the UK's DARPA-analogue R&D funding agency, minus the defense mandate — presents Scaling Trust, a £50M (~$70M) three-year program funding the research and infrastructure that lets agents coordinate securely. The scope is deliberately narrow and unusual: not single-owner multi-agent systems, but multi-agent *multi-principal* settings where agents represent different owners with different goals, information asymmetry, and possible adversarial intent, and where discovery, negotiation, and agreement enforcement must happen programmatically at machine speed without humans in the loop and without intermediaries. He argues that recent advances in programmable cryptography and secure hardware have shifted the trade-off space enough to make this tractable, and that agents can do things humans can only approximate — two agents can enter a secure-hardware "room," disclose information, and cryptographically commit to deleting it if the deal falls through, a programmatic NDA. The program is structured in three layers: a digital-to-physical coordination stack (already funding Berkeley teams on agent security reasoning and negotiation, plus tamper-resistant agent-legible sensors), fundamental theory to keep an empirically-converged stack from resting on a looming impossibility result, and a large open public test bed run as a competition with competing red teams to measure state-of-the-art secure agentic coordination under adversarial pressure and surface emergent failure modes.

## Key Takeaways
- ARIA is a ~3-year-old UK R&D funding agency modeled on DARPA without the "D" (no defense work), running ~16 programs at roughly £50–70M ($70–100M) each across manufacturing, chips, vaccines, and neurotechnology.
- Scaling Trust is a £50M / ~$70M, three-year program funding research and infrastructure for secure agent coordination — counterparty discovery, sophisticated negotiation, and agreement enforcement.
- The target setting is explicitly multi-agent *multi-principal*: different owners, different agents, adversarial intent and information asymmetry — not the single-owner multi-agent case.
- Design constraints are machine speed (no humans in the loop at scale), open to everyone, and no intermediaries — a topology statement aimed at limiting systemic choke points.
- Scope spans bits to atoms: the coordination infrastructure is meant to extend to embodied agents and secure interactions involving the physical world.
- Programmable cryptography and secure hardware have changed the trade-off space, allowing different operating points on tensions raised in earlier talks rather than accepting them as fixed.
- Agents can do things humans cannot: two agents can meet inside secure hardware, disclose information, and commit to deleting it from memory if the deal fails — a programmatic version of what humans only approximate with NDAs.
- The pluralism argument: monoculture in the agent stack shapes human preferences, reduces societal diversity, makes humanity less resilient to cultural and technological shocks, and erodes agency — hence open-source, public-good infrastructure.
- Three funding layers: the digital-to-physical stack (Berkeley teams on autonomous protocol/security reasoning and negotiation; tamper-resistant sensors), fundamental theory (formal AI security, autonomous protocol generation, physical roots of trust à la quantum crypto and physically unclonable functions), and an open competitive test bed with red teams.
- ARIA is running a call jointly with DeepMind, the Cooperative AI Foundation, and Schmidt Sciences (closing August 8) funding sandboxes and test beds.

## Detailed Notes

### 00:02 — What ARIA is
Obadia introduces himself as a program director at ARIA, the Advanced Research and Invention Agency: a UK R&D funding agency, only a few years old, that funds R&D moonshots worldwide with the stated goal of unlocking scientific and technological breakthroughs that benefit everyone. The framing is explicitly "DARPA without the D" — high risk appetite, impact focus, ambitious goal-directed programs, but no defense work. Each program runs roughly £50–70M (about $70–100M), and at three years old ARIA has about 16 programs spanning manufacturing, better chips, vaccines targeting different parts of the immune system, and neurotechnologies. His column is Scaling Trust, and he frames the talk as both an explanation of what ARIA wants to fund and a solicitation of the audience's opinion on the current thesis.

### 01:48 — Scaling Trust: coordination under adversarial conditions
Scaling Trust is currently a £50M (~$70M) three-year program funding the research and infrastructure that enables agents to coordinate. Coordination decomposes into three capabilities: finding counterparties to trade or otherwise interact with, negotiating in sophisticated ways, and enforcing agreements. The reason security is non-negotiable is the setting: multi-agent, multi-principal systems. Obadia is explicit that single-owner multi-agent systems are out of scope — the interesting case is different agents representing different owners or principals, where some agents may be adversarial, information may be asymmetric, and goals may diverge.

### 02:46 — Machine speed, no intermediaries, bits to atoms
Three design constraints follow. The technology must work programmatically because coordination should proceed at machine speed, without humans in the loop at scale. It must be available to everyone and free of intermediaries — which Obadia frames as a statement about the topology of the future system, aimed at minimizing systemic choke points. And it must span the digital and physical worlds: agents are also embodied, so the infrastructure has to support secure interactions involving physical elements. He credits new developments in cryptography — the trend dubbed programmable cryptography — and in secure hardware with breaking, or at least repositioning, the trade-offs raised in the preceding talk, so that different points in the trade-off space become reachable.

### 03:51 — Why this matters: societies, markets, and what agents can uniquely do
Obadia grants that today's agent stack is immature and it is hard to send agents off to act on our behalf, referencing the attack taxonomy covered earlier in the session. What excites him is agent societies and agent networks, and the value created if that coordination infrastructure reaches the physical world — new markets that extend to atoms. He draws an analogy to cryptography in modern digital society: it indirectly enabled e-commerce, and today's digital society rests on those building blocks. He then gives the talk's signature example of agent-unique capability: two agents can enter a "room" backed by secure hardware, disclose information to each other, and commit to deleting that information from memory if the deal does not go through — something humans can only approximate with an NDA, but which agents can do programmatically.

### 05:07 — Pluralism and public-good infrastructure
The value creation must be aligned with human flourishing. Practically that means the infrastructure should be open source, open to all, and free of intermediaries. Obadia wants a system where many models and many minds coexist — the concept usually discussed as pluralism or plurality — and wants to avoid a slide toward monoculture where everyone runs the same stack and, indirectly, human preferences are shaped by it and societal diversity thins. His argument is not diversity for its own sake: monoculture makes humanity less resilient to cultural and technological shocks and erodes human agency over time. This is his justification for building the infrastructure as a public good funded by grants.

### 06:05 — Layer one: the digital-to-physical coordination stack
Practically, the program is structured to build a coordination stack for agents, part digital and part physical. A first set of teams is already funded, including teams at Berkeley working on how agents reason about security, autonomously generate protocols, and interact with sophisticated security systems, as well as how agents reason about negotiations in sophisticated ways. On the physical side, ARIA is funding new sensors that are easier for agents to interact with and that are tamper resistant — with people actively trying to break them.

### 06:48 — Layer two: theory to underpin an empirical stack
Obadia's concern is that without fundamental research the stack stays purely empirical, and much of the research he sees today feels empirical to someone coming from theoretical computer science and formal security. The goal is to ensure that whatever stack is converged on empirically has a theory underneath it — that the field is not working in the dark or heading toward a looming impossibility result. That means applying formal security thinking to an AI field that currently resists formalization. Named areas of interest: autonomous protocol generation, formal AI security, and porting cryptographic concepts into the physical world — quantum cryptography and physically unclonable functions as examples of swapping traditional cryptographic roots of trust for physical ones.

### 07:47 — Layer three: an open, competitive adversarial test bed
Even with a stack and supporting theory, a multi-agent multi-principal system must be stress tested. The third funding line is a massive test bed open to the public: anyone can submit their agents, the ARIA stack will be tested but participants may bring their own. It is run as a competition, with red teams also competing to be the best red teams. The stated measurement goal is the state-of-the-art in secure agentic coordination under adversarial pressure. Beyond measurement, Obadia wants the test bed and its tasks open-ended enough to observe emergence — humans can specify what stack they think is needed, but emergent behaviors repeatedly reveal things agents can uniquely do. The track-relevant motivation is failure modes: much of this behavior is out of distribution, and understanding the failure modes informs safety requirements and possibly regulation.

### 09:13 — Program updates
He closes briefly on status: some teams are already funded, and ARIA is working with DeepMind, the Cooperative AI Foundation, and Schmidt Sciences on a call closing August 8, funding the sandboxes and test beds described plus other work. He invites skepticism and questions afterward.

## Notable Quotes
- "This is about different owner different agents that are representing different quote-unquote owners or different principles that are interacting securely with one another."
- "Two agents can enter a quote unquote room using secure hardware. They can potentially disclose information to one another and they can commit to deleting the information from their memory if the deal doesn't go through."
- "We want to avoid a slide towards monoculture where kind of everyone is using the same stack but also indirectly our preferences are also influenced in that way and there's less diversity in society."
- "Can we measure the state-of-the-art in secure agentic coordination under adversarial pressure?"

## Concepts Introduced
- [[Scaling Trust]] — ARIA's £50M three-year program funding research and infrastructure for secure agent coordination.
- [[Multi-Principal Agent Systems]] — Settings where agents act for different owners with divergent goals and possible adversarial intent, as opposed to single-owner multi-agent systems.
- [[Programmable Cryptography]] — The recent cryptographic trend that, with secure hardware, shifts the trade-off space for secure agent interaction.
- [[Programmatic NDA]] — Secure-hardware-mediated disclosure where agents commit to deleting shared information if a deal fails.
- [[Pluralism in Agent Infrastructure]] — Designing for many coexisting models and stacks to avoid monoculture, preserve resilience, and protect human agency.
- [[Autonomous Protocol Generation]] — Agents generating and reasoning about security protocols themselves, a named fundamental-research target.
- [[Physical Roots of Trust]] — Moving cryptographic roots of trust into the physical world via approaches like quantum cryptography and physically unclonable functions.
- [[Adversarial Agent Test Bed]] — An open public competition, with competing red teams, to benchmark secure agentic coordination and surface emergent failure modes.
