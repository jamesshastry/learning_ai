---
type: Talk Notes
title: "Advancing the State of the Art: The Frontier of Enterprise Agentic AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "42"
speaker: Milind Naphade
speaker_org: Capital One
track: plenary
session_type: talk
video: https://youtube.com/watch?v=aL5Ppz1hgHY
tags: [enterprise-agentic-ai, multi-agent-systems, financial-services, ai-safety, model-customization, production-ai, evaluator-agent]
timestamp: 2026-08-13T00:00:00Z
---

# Advancing the State of the Art: The Frontier of Enterprise Agentic AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Milind Naphade (Capital One)
**Video:** [YouTube](https://youtube.com/watch?v=aL5Ppz1hgHY)

## TL;DR
Milind Naphade, who leads AI research and development at Capital One, argues that a regulated bank can be a genuine frontier AI shop: Capital One was the first large bank on the public cloud, has invested in generative and agentic AI for roughly three and a half years, and put a multi-agent system into production in January of last year — among the first enterprises to do so. The core claim is that true differentiation comes not from consuming off-the-shelf models but from customizing every layer of the AI stack — foundation models, the services around them, the agentic layer, and the solution layer — with the bank's own data, converting a data advantage into an AI advantage. The technical centerpiece is MACAW, a four-agent framework (understanding, planner, evaluator, explainer) in which an independent evaluator agent uses a simple world model to check whether a proposed plan complies with Capital One policy and is safe to execute, kicking plans back to the planner or the understanding agent when they are not. Naphade is explicit that this is an inherently non-deterministic system of cooperating agents, not RPA rebranded as agents, and points to two production deployments: an auto-dealership chat concierge and a fraud-conversation assistant for the consumer bank.

## Key Takeaways
- Capital One's AI Foundations org (AI researchers, applied AI engineers, data scientists) published more than 65 papers this year at venues including ICML, ICLR, NeurIPS, and ACM, and partners with USC, UIUC, and Columbia on safe AI.
- The strategic thesis: the winner in banking will be a technology company with both deep technology roots and deep understanding of how to manage risk.
- Differentiation comes only from customizing the entire AI stack with proprietary data — turning Capital One's data advantage into an AI advantage — rather than adopting generic models.
- Named research directions: NeurIPS work on curating datasets for multi-turn conversations in multi-agent environments (a distinct problem from single-agent synthetic data generation); ACL work on routing generated data through multiple models, described as a "mixture of models" rather than mixture of experts; and ICML work on critic-guided distillation for robust reasoning.
- MACAW, the production framework, comprises four classes of agents: an understanding agent (interacts with the environment or the customer to determine need), a planner agent (has access to Capital One's APIs, knowledge, and policies), an evaluator agent, and an explainer agent that translates inter-agent communication into human-understandable terms.
- The "secret sauce" is the evaluator: a completely independent agent that validates the plan using a simple world model to determine whether execution fits Capital One policies and is safe, and can bounce the plan back to the planner or to the understanding agent for more customer input.
- Naphade stresses the system is inherently non-deterministic — explicitly not robotic process automation done differently with agents.
- Production use cases: a chat concierge serving auto dealerships nationwide that handles vehicle search, availability, appointments, and trade-ins fully autonomously 24/7/365; and a consumer-bank fraud assistant that understands customer complaints, recommends actions for human agents, and summarizes conversations into a learning corpus for future interactions.
- Scale framing for recruiting: three job families hiring, with work reaching 130 million customers and feeding a continuous learning loop — research to production in timeframes "typically unheard of in regulated enterprises."

## Detailed Notes

### 00:02 — Framing: a technology-first bank
Naphade opens as the last session of the week and introduces himself as running all AI research and development at Capital One. He frames the bank as having always been technology-first: the first large bank on the public cloud, with a modern data ecosystem and a respect for data-driven analysis dating to its origins, plus a long history of applying machine learning and AI to customer problems. The organizing belief is that the eventual winner in banking will be a technology company that combines deep technology roots with deep expertise in risk management — the two competencies that make aggressive AI deployment tenable inside a regulated institution.

### 01:08 — Three and a half years of generative and agentic investment
Over the last three and a half years Capital One has made significant investments in generative AI and agentic AI, and Naphade claims the company was among the first enterprises to launch agentic AI into production, a couple of years ago. The stated posture is to use science and first principles to affect change across all layers of the AI stack in ways that ultimately benefit customers and enrich experiences.

### 01:48 — AI Foundations and the research footprint
The vehicle for this is an organization called AI Foundations, staffed predominantly with AI researchers, applied AI engineers, and data scientists, aiming at business impact through scientific innovation. Evidence offered: more than 65 publications in leading research conferences and journals this year — a number Naphade says keeps growing — with presence at ICML, ICLR, NeurIPS, and ACM. The group also partners with academia and industry, naming University of Southern California, University of Illinois at Urbana-Champaign, and Columbia University, with a focus on advancing safe AI.

### 03:03 — Customizing the whole stack: data advantage to AI advantage
The underlying belief is stated plainly: true differentiation only comes from customizing the entire AI stack with your own data. Capital One's AI advantage, in this framing, is its data advantage converted through scientific work of customization. This is the thread that justifies doing original research rather than integrating vendor models.

### 03:24 — Sample research: multi-agent data, mixture of models, critic-guided distillation
Naphade cites three recent papers as representative. A NeurIPS paper addresses how to generate curated datasets for multi-turn conversations in multi-agent environments, which he distinguishes as a fundamentally different problem from synthetic data generation for single-agent interactions. An ACL paper covers routing generated data through multiple models — "a mixture of models instead of mixture of experts." An ICML paper covers critic-guided distillation for robust reasoning. He notes these are only samples of a larger body of work.

### 04:19 — MACAW: the four-agent production framework
Capital One began agentic AI exploration more than two and a half years ago and had its first production multi-agent system live very early last January. The overall framework, MACAW, comprises four classes of agents. The understanding agent interacts with the environment or with customers to determine what they need. The planner agent has access to all of Capital One's APIs, knowledge, and policies, so it can figure out how to satisfy that need. The evaluator agent — described as the secret sauce — is a completely independent agent that validates the plan, using a very simple world model to determine whether executing that plan will fit Capital One policies and be safe to do; if not, it kicks the plan back to the planner, which can in turn kick back to the understanding agent to solicit enhanced input from the customer. Finally, an explainer agent speaks in terms humans understand while the rest of the agents talk in their own language.

### 05:36 — Non-determinism as a design property
Naphade is emphatic that this is a non-deterministic system at play, naturally, and that it should not be mistaken for robotic process automation done differently with agents. It is an inherently non-deterministic system of agents that work together to achieve outcomes — a framing that motivates the independent evaluator and the policy world model as the control surface, rather than deterministic scripting.

### 06:09 — Production deployments: auto concierge and fraud conversations
Two live examples. First, the chat concierge behind dealerships throughout the country that use Capital One on the back end: it helps a buyer figure out what they are looking for in a vehicle, availability, appointments, and trade-ins, running 24/7/365 fully autonomously. Second, a use case debuted last year in the consumer bank supporting fraud-related conversations with customers: understanding the customer's complaints, recommending the right set of actions for human agents to take, and summarizing conversations to create a learning corpus for the next set of interactions.

### 07:11 — Stack layers, hiring, and 130 million customers
Closing, Naphade restates the first-principles research position and the layers being worked: customizing the foundation models themselves, customizing the services alongside them with Capital One data, customizing the agentic layer, and implementing solutions with all parts of the bank at the solution layer. He names three job families being hired for, pitching the chance to move AI from research into production in record time that is typically unheard of in regulated enterprises, and to see 130 million customers leverage the work and feed a continuous learning loop.

## Notable Quotes
- "the winner of this in banking is going to be a technology company that has deep technology roots as well as deep understanding of how to manage risk."
- "true differentiation only comes from customizing the entire AI stack with our data"
- "You can think of this as a mixture of models instead of mixture of experts."
- "This is an inherently non deterministic system of agents that works together to achieve outcomes."

## Concepts Introduced
- [[MACAW]] — Capital One's production multi-agent framework of four agent classes: understanding, planner, evaluator, and explainer.
- [[Evaluator Agent]] — An independent agent that validates a proposed plan against policy and safety using a simple world model, and can return it to the planner or understanding agent.
- [[AI Stack Customization]] — The thesis that differentiation comes from customizing foundation models, services, agentic layer, and solution layer with proprietary data.
- [[Mixture of Models]] — Routing generated data through multiple models, contrasted with mixture-of-experts routing inside a single model.
- [[Critic-Guided Distillation]] — Distillation guided by a critic signal to produce robust reasoning, presented at ICML.
- [[Multi-Agent Multi-Turn Dataset Curation]] — Generating curated datasets for multi-turn conversations in multi-agent environments, distinct from single-agent synthetic data generation.
