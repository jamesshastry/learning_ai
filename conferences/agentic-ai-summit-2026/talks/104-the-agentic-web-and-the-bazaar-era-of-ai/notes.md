---
type: Talk Notes
title: "The Agentic Web and the Bazaar Era of AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "104"
speaker: Ramesh Raskar
speaker_org: MIT
session_type: talk
video: https://youtube.com/watch?v=6fx68qMys_4
tags: [agentic-web, internet-of-agents, project-nanda, agent-commerce, knowledge-pricing, co-learning, decentralized-ai, agent-discovery]
timestamp: 2026-08-13T00:00:00Z
---

# The Agentic Web and the Bazaar Era of AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Ramesh Raskar (MIT)
**Video:** [YouTube](https://youtube.com/watch?v=6fx68qMys_4)

## TL;DR
Raskar argues that AI is leaving the "factory era" — a handful of large companies mass-producing models we passively consume — and entering the **bazaar era**, driven by edge AI and small models running on machines we own. If billions or trillions of agents end up on the open web, the interesting question is not "agents for e-commerce" but *commerce made possible by agents*: a doctor posting a $100 bounty for a patient's problem and having a global network of agents wake up, form coalitions, train models, and split the payout. Getting there requires an infrastructure layer analogous to what turned the internet into the web, and Raskar's group at MIT — Project NANDA — is building it around four bottlenecks (a DNS-like registry, passports/certification, interoperability, and attestation) plus three research problems (agent discovery, knowledge pricing, and machine co-learning). The stakes are ownership: whoever builds this infrastructure will own it, so the choice is between an open, neutral agentic web and a repeat of the iOS/Android/Facebook walled gardens.

## Key Takeaways
- The **factory/mainframe era** of AI (few producers, many consumers) is giving way to a **bazaar era** enabled by edge AI and small on-device models; the intermediate step is a "PC era" where enterprises run agents inside trusted boundaries.
- The motivating scenario is a rural-Texas patient whose doctor posts a $100 bounty on the open web; billions of agents bid, form coalitions, and roughly 10 that actually contribute to the solution get paid out of that $100 while the rest disappear.
- This is framed as *commerce enabled by AI agents*, not agents bolted onto e-commerce: the doctor is not calling one great health model, he is tapping a **network of intelligence exposed as a marketplace**.
- The closest working analogy is **high-frequency trading**, which functions because of registries, pre-qualified participants, price transparency, and fraud detection — all of which must be rebuilt for the internet of agents.
- **Project NANDA** (Networked Agents in Decentralized Architecture; "nanda" also means joy in Sanskrit) targets four bottlenecks: a DNS-like structure for agents, passports and certification, interoperability, and attestation.
- Three core research problems: agent DNS/discovery, **knowledge pricing** (data, models, inference, and compute must be priced the way a candidate's salary is set), and **machine co-learning** (agents learning from each other, forming coalitions, negotiating, competing, allying, and betraying — "the game of thrones among agents").
- Current tools like **OpenClaw** are inbound-only — they behave as a tool you call out from, not an agent others can call — "like having a telephone that can only make calls outside but can never receive calls."
- **NANDA Town** is a Yahoo-style sandbox (hosted off the MIT site) where anyone can bring enterprise agents, payments, or memory to explore a heterogeneous agent ecosystem, alongside a **NandaHack** hackathon series.
- Deployments are already nation-scale: **Doot** in India ("messenger"), targeting 1.5 billion agents with no corporate capture, running on existing national identity and payment rails, plus a City of Boston civic agent initiative.
- The framing flip: stop building "agents for X" (coding, browsing, shopping) and start building **X for agents** — infrastructure, compute, insurance, healthcare, and education *for* agents.

## Detailed Notes

### 00:02 — From the Factory Era to the Bazaar Era
Raskar opens with a periodization: for some time AI has been in a *factory era* where a few large companies produce models in bulk and everyone else consumes them. Edge AI, small models, and inference running on personal machines are shifting this to a **bazaar era**. Much of his group's work at MIT is about what happens when there are billions — perhaps trillions — of AI agents on the open web, and what the internet of AI agents would actually look like at that scale.

### 00:42 — Sarah, Dr. John, and the $100 Bounty
The motivating scenario: Sarah, in rural Texas, has chest pain and comorbidity and isn't getting a satisfying answer from her doctors. Her doctor, John, goes onto the open web and offers $100 for someone to solve Sarah's problem. Billions of agents worldwide wake up, each hoping to claim a piece of the bounty. They inspect the data relevant to the condition, start training models, form coalitions, and collaborate; eventually about ten of them jointly solve it, get paid out of the $100, and the rest vanish. Dr. John receives an "Expedia-like" answer of how to help Sarah.

### 01:42 — Commerce *Because Of* Agents, Not Agents for Commerce
Raskar underlines what is novel here: this is not agents for e-commerce, it is commerce that is only possible because of AI agents. Dr. John is not accessing one amazing health model — he is tapping into a **network of intelligence** made available as a marketplace. That combination is what Raskar means by the internet of AI agents and commerce for agents. He restates the progression: mainframe/factory era → PC era (companies already using agents inside trusted boundaries) → the internet of agents, where agents collaborate and negotiate well outside those trusted boundaries. But an internet is still "just for geeks"; going from internet to worldwide web required HTML, browsers, and URLs.

### 02:48 — Project NANDA
That web layer is what **Project NANDA**, started at MIT, is meant to supply. The acronym expands to AI agents in a decentralized architecture; "nanda" is also Sanskrit for joy and the name of Raskar's sister.

### 03:06 — High-Frequency Trading as the Template
Asked what billions of agents conducting commerce would need, Raskar reaches for high-frequency trading as the closest working analogy. HFT works because of a stack of preconditions: a registry, pre-qualification of every merchant and stock, a degree of price transparency, and mechanisms for fraud detection. All of that infrastructure has to be rebuilt for the internet of AI agents, which he calls a massive build-out.

### 03:56 — The Bidirectionality Gap and the Ownership Question
He tests the room on **OpenClaw**, praising it but flagging a structural limit: it is inbound-only and behaves purely as a tool — you cannot call someone else's OpenClaw agent. It is a one-way agent, not a bidirectional one. The deeper worry is governance rather than capability: whoever builds the agent infrastructure will also own it. The open question is whether the internet of AI agents becomes walled gardens or stays open, vibrant, neutral, safe, and scalable — that is NANDA's stated mission.

### 04:44 — Four Bottlenecks, Three Research Problems
Four bottlenecks stand between us and an agentic web as open as today's internet (rather than the iOS/Android or Facebook/Twitter model): a **DNS-like structure** for agents, **passports and certification**, **interoperability**, and **attestation**. Underneath sit three research problems his MIT group and collaborators are pursuing after roughly 11–12 years working in this space, a line of thinking that began with the question of what happens after AlexNet when billions of individual AI systems interact. First, DNS/discovery for agents. Second, **knowledge pricing** — data, models, inference, and compute all need prices, the way a hired candidate's salary is determined; he calls it "a very beautiful mathematical problem." Third, **co-learning**: after fourteen years of progress in machine learning, he expects the frontier to be machine *co*-learning, agents learning from each other. Co-learning is not just buying services and transacting — agents will form coalitions, negotiate, compete for resources, reach decisions, build alliances, and betray each other, "like the game of thrones among agents."

### 06:36 — NANDA Town and NandaHack
The web needed a starting point — Yahoo created a safe space to explore what the web was. The analogue here is **NANDA Town**, a sandbox reachable off the MIT website where anyone can bring enterprise agents, payments, or memory and explore an extremely heterogeneous system, including ethical hackers. Research runs in parallel across agent tech, devices, knowledge pricing, co-learning, and new forms of agent marketplaces, under a large tent spanning big companies, startups, and governments. A hackathon series, **NandaHack**, is sponsored by various organizations.

### 07:46 — Nation-Scale Agents and "X for Agents"
Thinking in billions means thinking at nation scale. In India, NANDA launched **Doot** ("messenger"), aimed at 1.5 billion agents with no corporate capture, running on the identity and payment rails the country already has. The City of Boston is launching a Boston agent initiative with them, and Raskar invites work on civic agents. The closing reframe: today everyone builds "agents for X" — coding, browsing, debugging, shopping — but we need to flip it to **X for agents**: infrastructure, compute, insurance, healthcare, education. Everything society does needs to be done for agents. Open agentic commerce will emerge, he concludes, because intelligence will be discovered, priced, and coordinated at scale.

## Notable Quotes
- "It's not like agents for e-commerce, right? This is commerce that's possible because of AI agents."
- "It's only inbound, it's only behaves as a tool. I cannot call your OpenClaw agent. It's like having a telephone that can only make calls outside but can never receive calls."
- "Whoever builds this infrastructure will also own it."
- "Open agentic commerce is going to emerge because intelligence will be discovered, intelligence will be priced, and intelligence will be coordinated at scale."

## Concepts Introduced
- [[Bazaar Era of AI]] — the shift from a few large model factories to billions of edge-run, independently owned agents transacting on the open web.
- [[Internet of AI Agents]] — an open network where agents discover, negotiate with, and pay each other outside any single trusted boundary.
- [[Project NANDA]] — MIT-originated effort to build the open infrastructure layer (registry, passports, interoperability, attestation) for the agentic web.
- [[Knowledge Pricing]] — the problem of assigning prices to data, models, inference, and compute so agent marketplaces can clear.
- [[Machine Co-Learning]] — agents learning from one another while forming coalitions, negotiating, and competing, rather than training in isolation.
- [[Agent DNS]] — a DNS-like discovery and naming layer so agents can find and address each other at internet scale.
- [[X for Agents]] — the inversion of "agents for X": building infrastructure, compute, insurance, healthcare, and education whose customers are agents.
