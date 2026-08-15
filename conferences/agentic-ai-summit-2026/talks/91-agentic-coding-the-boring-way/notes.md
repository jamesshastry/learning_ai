---
type: Talk Notes
title: "Agentic Coding, the Boring Way"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "91"
speaker: Krishnakumar Sharma
speaker_org: Omukai
session_type: talk
video: https://youtube.com/watch?v=9S2KBARuAyA
tags: [agentic-coding, legacy-systems, enterprise-ai, ai-cost, code-generation, developer-productivity, frameworks]
timestamp: 2026-08-13T00:00:00Z
---

# Agentic Coding, the Boring Way

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Krishnakumar Sharma (Omukai)
**Video:** [YouTube](https://youtube.com/watch?v=9S2KBARuAyA)

## TL;DR
A short, deliberately unglamorous argument that agentic coding in legacy and enterprise
codebases should be constrained rather than maximized. Sharma — formerly head of AI at
Amazon Germany, now founder of Omukai (a physical-AI operating system for robots and
drones) — points to Gartner data showing that more AI use does not translate into more
productivity, and to research showing that uncontrolled AI code generation produces more
and more persistent errors in production. Against hyped patterns like hundred-agent swarms
and nested "loop engineering," he offers the D3 framework (Discover → Design/plan →
Deliver) he built at Amazon in 2025: produce a research artifact covering the repo plus
its upstream and downstream dependencies, turn it into a well-defined plan of subtasks,
then let AI execute — with human sign-off and models drawn from different vendor families.
The closing directive: stop token maxing and start ROI maxing.

## Key Takeaways
- The talk targets legacy systems and enterprises, where the goal is scalable, secure, and reliable output rather than raw generation speed.
- Cited Gartner research: using more AI does not lead to more productivity — it mainly enriches Anthropic and OpenAI.
- Agent swarms (hundreds of agents on one problem) are called out as a myth that produces mostly cost and errors.
- "Loop engineering" / loops-within-loops is likewise flagged as a cost multiplier.
- A separate cited study on AI code generation: uncontrolled use yields more errors, and more *persistent* errors, in production databases.
- Hidden costs of unconstrained AI span verification, security loopholes, debugging, and cognitive load — "AI burnout" from losing context is described as real.
- The D3 framework (built at Amazon, 2025): **Discover** a research artifact covering the repository plus upstream/downstream dependencies; **Design** a well-defined plan decomposed into subtasks; **Deliver** by having AI solve against that plan.
- Two guardrails on D3: mandatory human sign-off (AI cannot be fully trusted yet), and using models from different companies rather than one model family.
- Cap the agent count — roughly four well-defined agents, not many loosely-specified ones.
- Speaker's own company runs 7 human employees against 10+ "AI employees," with fine-tuned in-house models and AI-generated data.

## Detailed Notes

### 00:02 — Framing: the boring way is the enterprise way
Sharma opens by scoping the talk to legacy systems and enterprises. The "boring" label is
deliberate: the audience he wants is anyone building systems that must be scalable,
secure, and reliable, as opposed to demo-grade agentic pipelines.

### 00:26 — Credentials and the Omukai context
He introduces himself as former head of AI at Amazon Germany, where he built large-scale
AI systems credited with billions of dollars in revenue impact. Coming from robotics AI,
he founded Omukai, which is building a physical AI operating system that turns voice into
autonomous missions for robots and drones. The talk is explicitly not about Omukai's
product but about *how* it is built. Omukai is AI-native: fine-tuned in-house models,
AI-generated data, seven human employees and more than ten AI "employees." He flags in
advance that some claims may be controversial.

### 01:40 — The agentic hangover
The core diagnostic: the industry is in an "agentic hangover." He cites Gartner research
showing that more AI usage does not yield more productivity — it primarily transfers money
to Anthropic and OpenAI. Using AI unbounded, without proper constraints, is simply using
AI incorrectly. The surrounding environment is chaos, noise, and hype about how agentic
systems should be built.

### 02:26 — Two myths: swarms and loop engineering
He names two popular patterns as myths. Agent swarms — hundreds of agents thrown at one
problem — produce a lot of cost and a lot of errors. Loop engineering, or loops within
loops, is the second; he has seen practitioners do it and it drives cost far above what
anyone would want.

### 02:52 — Cost is not the only bill: errors and hidden overheads
Anticipating the rebuttal that inference will get cheap, he offers a second data point:
research on AI code generation shows that uncontrolled use creates more errors and more
persistent errors in production databases. Beyond that sit hidden costs — verification,
security loopholes, debugging — and finally cognitive debt. He raises "AI burnout" as a
real phenomenon: leaning on AI too heavily means losing context. He illustrates the
downstream effect with an open-source maintainer publicly frustrated at AI slop flooding
his repository.

### 03:57 — The D3 framework
The proposed discipline is D3, a mechanism he developed at Amazon in 2025 for agentic
coding, framed in the Amazon tradition that frameworks and mechanisms are what make
systems reliable and scalable. Three phases: **Discover**, which produces a research
artifact capturing everything about the repository plus its upstream and downstream
dependencies; a **planning** phase that converts that research document into a
well-defined plan broken into subtasks; and **Deliver**, where AI consumes the plan and
solves the problem.

### 04:52 — Guardrails and the closing directive
Three operating rules layered on D3. First, AI cannot be fully trusted at this point, so
there must be human sign-off. Second, use multiple models from different companies rather
than several members of the same model family. Third, cap agent count — about four
well-defined agents. His single takeaway if nothing else survives: stop token maxing and
start ROI maxing.

## Notable Quotes
- "Using more AI does not leads to more productivity. It just leads to you making Anthropic and Open AI richer."
- "If you are using AI unbounded without proper constraints, maybe you are not using AI correctly."
- "At this point you cannot trust AI fully, so we should have some sort of human sign-off."
- "Stop token maxing and start ROI maxing."

## Concepts Introduced
- [[D3 Framework]] — Three-phase agentic coding mechanism (Discover → Plan → Deliver) developed at Amazon in 2025.
- [[Agentic Hangover]] — The post-hype state where heavy agentic AI adoption yields cost and errors instead of productivity.
- [[Agent Swarms]] — Deploying hundreds of agents against one problem; treated here as a cost-and-error anti-pattern.
- [[Loop Engineering]] — Nested agent loops that inflate token spend without proportional gain.
- [[Token Maxing vs ROI Maxing]] — The contrast between optimizing for volume of model calls and optimizing for delivered business value.
- [[Cross-Vendor Model Diversity]] — Using models from different companies, not one family, to reduce correlated failure in agentic coding.
