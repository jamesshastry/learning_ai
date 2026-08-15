---
type: Talk Notes
title: "Agentic AI Is a UX Problem Disguised as a Technology Breakthrough"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "150"
speaker: Surbhi Rathore
speaker_org: Invoca
session_type: talk
video: https://youtube.com/watch?v=2OeBGq88Bcw
tags: [agent-ux, user-trust, context-layer, graduated-agency, conversational-ai, considered-purchases, agent-design]
timestamp: 2026-08-13T00:00:00Z
---

# Agentic AI Is a UX Problem Disguised as a Technology Breakthrough

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Surbhi Rathore (Invoca)
**Video:** [YouTube](https://youtube.com/watch?v=2OeBGq88Bcw)

## TL;DR
Rathore argues that after a summit spent on building, monitoring, orchestrating, and evolving agents, the binding constraint on agent adoption is not model capability but consumer trust — and trust is a UX problem. Drawing on seven years building conversation-understanding models at Symbl.ai and a year deploying revenue agents at Invoca, she reports that models have become largely interchangeable while design and timing determine whether a technically capable agent actually influences the user at the right moment. In "considered purchase" industries — healthcare, telco, insurance, home services — consumers arrive already expecting the agent to fail, primed by years of bad conversational UX, so the hard design problem is not making the agent capable but making it trustworthy to a skeptical arrival. Invoca's response is a context layer built on 14 years of call, buyer-journey, and interaction data, feeding a UX layer with three components: pre-conversation context, graduated agency, and in-moment reading of urgency to depart from the happy path. Her closing instruction: treat context as a key input to your agent's design system, and if you lack the data, build an agentic loop or connect to systems that produce it.

## Key Takeaways
- The reason to build agents at all is that consumers trust them to use and operate — which makes trust, not capability, the gating problem.
- After a year of deployment, models have become "somewhat interchangeable"; what differentiates outcomes is the design of the experience and whether the agent intervenes with the right timing.
- Invoca operates in considered purchases — healthcare, telco, insurance, home services — where consumers almost always speak to a human before deciding, so agents must earn instantly the trust brands built over years.
- Users arrive with an "already failed mindset": expecting to repeat information, expecting the agent not to know them, and looking for the fastest exit to a human.
- That skepticism is not AI paranoia but the residue of years of technology gaps and failed conversational/agentic UX.
- The hardest design problem is not making the agent capable but making it trustworthy to someone who walked in expecting it to fail.
- Invoca mines 14 years of call information, buyer journey data, and interaction data into a context layer that informs both agent knowledge/training (which intents, which actions) and, separately, the agent's UX.
- The UX layer has three parts: (1) context UX — what you know about the consumer before they type a word; (2) graduated agency — deciding at design time what the agent should and should not do; (3) in-moment reading — detecting urgency or an off-happy-path situation and switching to a different workflow.
- Worked examples: an oncology patient booking an appointment after a cancer diagnosis where no form-fill slot exists, so the agent books directly and confirms doctor availability; a post-6pm prescription refill on a newly deployed MyChart system where a voicemail went unanswered and the agent rerouted to the right experience; and a support case — internet down before a morning video interview — resolved via a five-step self-diagnosis instead of a twenty-step process while staying on the call.
- Closing prescription: make context a key input to your agent design system, and if the data does not exist, build an agentic loop or connect to systems that power it.

## Detailed Notes

### 00:02 — Reframing the summit's premise
Rathore opens against the grain of the preceding day and a half, which focused on how to build, monitor, orchestrate, and evolve agents. Her five-minute counterpoint: the reason all these agents are being built is that consumers must trust them to use and operate, and much of that is a UX problem rather than a technology or model problem.

### 00:34 — Background: from model infrastructure to product design
She is VP of AI Products at Invoca, which builds marketing and revenue agents for brands operating in highly considered purchases. Before joining last year she spent seven years as CEO and co-founder of Symbl.ai, acquired last year. That company made an infrastructure bet, spending heavily on training language models specialized in the nuances of human-to-human interaction.

### 01:07 — Why the hypothesis changed
A year to eighteen months of actually deploying agents massively revised her thesis. Models have become somewhat interchangeable; what matters now is how the design of these models and the consumer experience determine whether an agent capable of performing the workflow actually influences the user at the right moment with the right timing.

### 01:36 — Considered purchases and instant trust
Invoca's domain is considered purchases — healthcare, telco, insurance, home services — where the consumer almost always needs to speak to a human before buying. These are not day-to-day transactions, so trust must be earned instantly. Agents in these industries have to emulate, immediately and through interaction style alone, the human trust that consumers built with these brands over years.

### 02:18 — The real workflow is winning trust
The hard problem is not defining workflows, running revenue operations, or doing agentic e-commerce. It is winning the trust of a user who arrives with an already-failed mindset. Consumers are deeply skeptical of AI agents — not from paranoia, but from years of technology gaps and failed UX in agentic and conversational experiences. The user's opening internal monologue is: I will have to repeat all my information, this agent knows nothing about me, I will ask for a human and escape the loop fast. Hence the framing: the hardest design problem is making the agent trustworthy to someone who walked in expecting it to fail.

### 03:23 — The context layer
Invoca has 14 years of accumulated call information, buyer journey data, and interaction data. It mines that corpus to inform agent knowledge and training — which intents the agents operate on and which actions they take. Rathore treats that as table stakes and points to a second, separate layer being built on top: one that informs the UX of the agent itself.

### 03:56 — Three categories of agent UX
The UX layer decomposes into three parts. First, context UX: what the system knows about the consumer before the consumer types a single word. Second, graduated agency: at design time, explicitly scoping what the agent should and should not do, and designing the experience around that scope. Third — and in her view the most important — in-moment reading: if the agent senses urgency, or that the consumer is off the happy path, how does it skip the normal flow and route to a workflow that produces a delightful outcome in that moment?

### 04:41 — Three worked examples
An oncology case: a patient trying to book an appointment after a cancer detection, with no suitable slot available in the form fill; rather than pushing them through a painful form, the agent books the appointment and confirms doctor availability. A prescription refill case: a hospital has rolled out a new MyChart system and wants self-serve, but the patient is trying after 6pm, leaves a voicemail, and gets no response — the agent diverts them to the right experience. A support case, showing the same UX logic outside revenue use cases: someone waiting for a morning video interview with their internet down is handled through a five-step self-diagnosis instead of a twenty-step process, staying on the call throughout.

### 05:45 — Closing prescription
Her parting thought to an audience designing agent experiences: think about the user experience, treat context as a key input to the design system for your agents, and if you have not collected the necessary data, build an agentic loop or connect to systems that actually power that data.

## Notable Quotes
- "A lot of this is a UX problem and not a technology and model problem."
- "The models have somewhat become interchangeable, but really what matters is how does the design of these models and the experience with the consumer will dictate whether whatever you build ... actually influenced in the right moment with the right timing."
- "The hardest design problem is in making the agent capable. It's actually making it trustworthy to someone that's walked in expecting it to fail."
- "That's not because of like their paranoia about AI. It's really because of years of gaps in technology that we have all been through and failed UX of the agentic experiences."

## Concepts Introduced
- [[Agent UX Layer]] — a design layer separate from agent knowledge/training that governs how the agent presents itself, spanning context, agency scoping, and in-moment adaptation
- [[Context Layer]] — mined historical interaction data that informs both what an agent knows and how its experience is designed
- [[Graduated Agency]] — deciding at design time what an agent should and should not do, and shaping the experience around that boundary
- [[In-Moment Reading]] — detecting urgency or off-happy-path situations mid-interaction and switching to a different workflow
- [[Already Failed Mindset]] — the skeptical default state of consumers approaching an AI agent, produced by years of poor conversational UX
- [[Considered Purchases]] — high-stakes, infrequent purchase categories where consumers speak to a human before deciding, raising the trust bar for agents
