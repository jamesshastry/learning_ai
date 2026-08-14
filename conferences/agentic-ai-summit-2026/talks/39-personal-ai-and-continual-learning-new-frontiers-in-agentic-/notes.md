---
type: Talk Notes
title: "Personal AI and Continual Learning: New Frontiers in Agentic AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "39"
speaker: Igor Babuschkin
speaker_org: River AI
track: plenary
session_type: talk
video: https://youtube.com/watch?v=JfjB2jcFzXs
tags: [personal-ai, continual-learning, agent-memory, personalization, lora, local-inference, reinforcement-learning, privacy]
timestamp: 2026-08-13T00:00:00Z
---

# Personal AI and Continual Learning: New Frontiers in Agentic AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Igor Babuschkin (River AI)
**Video:** [YouTube](https://youtube.com/watch?v=JfjB2jcFzXs)

## TL;DR
Coding agents worked because code comes with verifiable rewards you can run RL against, but that success is a starting point rather than an endpoint. Babuschkin argues the next frontier is personal AI — a digital entity that accompanies each individual, understands them deeply, proactively reaches out, and runs autonomously in the background — potentially the next computing paradigm after the PC, the phone, and the internet. Early systems like OpenClaw and Hermes agent exist but lack mass-market appeal, blocked by five unsolved problems: RL specifically for the personal AI use case, personalization, memory and long context, privacy and security (notably prompt injection), and cost, which can run to thousands of dollars a month for an agent running 24/7. He sketches two axes of research — memory as in-context tokens versus weight-level updates, and passive versus active personalization — and two infrastructure bets: multi-tenant LoRA (enabling one fine-tuned model per user and continual-learning experiments) and local hardware inference. Personal AI is also framed as a chance to move control back from cloud LLM API providers to individuals who own the device holding the weights and their private data.

## Key Takeaways
- Coding agents succeeded because the domain has verifiable rewards — unit tests give a reward signal that RL can optimize against; other domains lack this and need new approaches.
- Three candidate next frontiers: scientific discovery / self-improving agents, automating the economy, and personal AI. The speaker is personally focused on the third.
- Personal AI is framed as a possible next computing paradigm on par with the personal computer, the mobile phone, and the internet — digital entities we have relationships with, not just tools.
- Five unsolved blockers: RL optimized for the personal AI use case (today's systems are coding agents generalized sideways), personalization, memory and long context (tasks span 24 hours to multiple days), privacy and security, and cost.
- Prompt injection is the concrete security threat: an adversary texting your personal agent a crafted string could take it over and extract all your secrets.
- Cost is prohibitive today — a 24/7 background agent's token consumption can easily reach thousands of dollars a month.
- Agent memory splits into two philosophies with complementary failure modes: in-context/token-based memory struggles with implicit knowledge (user preferences, writing style), while weight-level updates struggle with individual facts (a phone number, a name). Both are needed.
- Personalization also splits two ways: passive (observe the data the user generates in their life) and active (probe the user for preferences, or optimize directly against explicit good/bad feedback by updating weights or prompts).
- Multi-tenant LoRA — adapters touching only a small fraction of trillion-parameter models — makes post-training and RL cheaper and opens the door to one custom fine-tuned model per user plus continual learning; River AI has built such a system (river.ai/api).
- Local inference is the other infrastructure bet: moving inference out of the data center onto a home/office device improves privacy and ownership; the bottleneck is model capacity, since today it takes a rack of GPUs to serve trillion-parameter models.
- Closing reveal: the entire talk was written by the speaker's personal agent.

## Detailed Notes

### 00:02 — Coding agents as the solved case
The year's big breakthrough was coding agents, which achieved massive economic appeal — you can build an entire highly profitable tech company just serving them. But everyone senses in their bones this is not the end. The reason coding worked is the availability of verifiable rewards: the agent writes code, a unit test or other verifiable check determines correctness, that becomes a reward signal, and the full reinforcement learning toolkit can then be applied to make the agent extremely powerful. Coding is widely agreed to be a fundamental building block you want to solve before moving to other domains.

### 01:00 — What comes next: three directions
Three candidate successors are on the table. Scientific discovery — the agent becoming more intelligent, improving itself, discovering better algorithms, and bootstrapping its own intelligence. Automating the economy — bringing agents into every company and every aspect of economic work. And personal AI, the direction the speaker is personally passionate about.

### 01:29 — The personal AI vision
Each person gets a digital entity, a personal agent, that accompanies them, understands them deeply, and can proactively reach out. Its purpose is to improve lives — make them happier and go more smoothly. This could be the next big computing paradigm following the personal computer, the mobile phone, and the internet. Early examples exist — OpenClaw, Hermes agent — but anyone who has played with them knows there is no mass-market appeal yet: they require tinkering and careful maintenance. The future being aimed at is one where we have relationships not only with humans but with digital entities optimized to understand us and get things done for us.

### 02:45 — Five unsolved problems
First, RL for personal AI: today's personal AI systems are largely coding agents being generalized to the personal use case, so training must be redone for the domain itself. Second, personalization: an agent running 24/7 in the background acting autonomously must have a genuinely good model of how to help you. Third, memory and long context, because tasks can span a full 24 hours or multiple days. Fourth, privacy and security — prompt injection means a friend or an enemy could text your personal agent a string that hands over control and exposes all your secrets. Fifth, cost: totalling the tokens a 24/7 background agent consumes easily reaches thousands of dollars a month, prohibitive for most people.

### 04:01 — Ownership and control
Under the current paradigm, control sits largely with the AI companies providing LLM APIs. Tracing computing history — mainframes, personal computers, smartphones — cloud AI is a step *away* from individual control: you own neither the physical device nor the means of inference. Personal AI is an opportunity to return to that regime, with a physical device in your home or office holding the model weights and storing your private data, which is both more secure and better for privacy. This outcome is not guaranteed, but it is an opening to build something for the benefit of the individual.

### 04:54 — Agent memory: two philosophies
Memory in context treats memory as a system the agent queries, with information moved as tokens or text — retrieving a phone number, or a past conversation. The alternative updates the model at the weight level. Each has distinct strengths: weight-level updates are poor at storing individual facts like a phone number or a name, while in-context memory is poor at capturing implicit knowledge such as user preferences or the style in which they write their emails, which is hard to specify in a text file. The conclusion is that both are required, and research papers were shown providing approaches under each philosophy.

### 06:07 — Personalization: passive vs active
The question is how to align the model not with the whole population of users but with the individual it serves — essential if the agent is to reliably represent you and act on your behalf in the background. The passive approach observes what the user does and leverages all the data they generate in their life. The active approach probes the user to understand preferences, or optimizes directly against explicit feedback: when the user says this was good and this was not, the system updates model weights or the prompt so it improves for that specific person. Substantial research activity spans both.

### 07:08 — Infrastructure: multi-tenant LoRA
Personal AI may need a different tool set and newly deployed infrastructure than exists today. One promising direction is multi-tenant LoRA. Previously training meant updating all of a model's weights, now in the trillions of parameters; LoRA adapters represent only a small fraction of the weights and are the only part modified during training. This makes post-training and RL far more efficient and opens the possibility of one custom fine-tuned model per user, as well as continual-learning experiments. River AI has built its own multi-tenant LoRA system.

### 08:11 — Infrastructure: local hardware
The other direction is moving inference from the data center to a local device — in your hand, home, or office. People are starting to explore this, but a lot of low-hanging fruit remains in optimizing local inference systems, and it is possible local inference will one day rival data-center inference. The bottleneck is model capacity: fitting trillions of parameters into a small form factor and running inference efficiently without overheating your home. Today that takes a whole rack of GPUs; the hope is a single device in the future.

### 09:00 — Plug and closing reveal
An unapologetic plug for river.ai/api, the multi-tenant LoRA system for doing post-training and RL research effectively and for exploring continual learning and other new ideas emerging from academia. The talk closes with the disclosure that the entire presentation was written by the speaker's own personal agent.

## Notable Quotes
- "everybody sort of feels in their bones that this is not the end."
- "each one of us will have a digital entity, this personal agent, that accompanies us, that understands us really really deeply, that can proactively reach out to us."
- "Imagine like your friend or not or or your enemy texts your personal AI agent a string that then allows them to take it over and they can get all your secrets."
- "by the way, this whole thing was written by my personal agent. I guess I was pretty lazy today"

## Concepts Introduced
- [[Personal AI]] — a persistent digital entity per individual that deeply understands its user, acts proactively and autonomously, and may constitute the next computing paradigm.
- [[Verifiable Rewards]] — reward signals from objectively checkable outcomes (e.g. unit tests passing) that make RL tractable in coding and are missing in most other domains.
- [[Agent Memory]] — the two-philosophy problem of retaining agent knowledge either in context as tokens or at the model weight level, each covering the other's blind spot.
- [[Personalization]] — aligning a model to an individual user rather than the population, either passively from observed life data or actively via probing and explicit feedback.
- [[Multi-Tenant LoRA]] — serving and training many per-user low-rank adapters over one shared base model, enabling cheap post-training, RL, and continual learning.
- [[Local Inference]] — running model inference on a user-owned home/office/handheld device rather than a data center, for privacy and control; bottlenecked by model capacity.
- [[Prompt Injection]] — an attack where crafted input text sent to a personal agent hijacks its behavior and exfiltrates the user's private information.
