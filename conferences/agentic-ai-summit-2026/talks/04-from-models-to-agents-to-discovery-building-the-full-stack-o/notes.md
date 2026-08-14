---
type: Talk Notes
title: "From Models to Agents to Discovery: Building the Full Stack of Agentic AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "04"
speaker: Saurabh Tiwary
speaker_org: Google DeepMind
track: plenary
session_type: talk
video: https://youtube.com/watch?v=vV-LOpWHgVg
tags: [agentic-ai, ai-infrastructure, tpu, agent-platform, ai-for-science, autonomous-discovery, alphafold, alphaevolve]
timestamp: 2026-08-13T00:00:00Z
---

# From Models to Agents to Discovery: Building the Full Stack of Agentic AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Saurabh Tiwary (Google DeepMind)
**Video:** [YouTube](https://youtube.com/watch?v=vV-LOpWHgVg)

## TL;DR
Tiwary traces AI's arc from single-shot chatbots to semi-autonomous agents and argues that capturing the value of that shift requires co-optimizing an entire stack rather than any one layer: AI hypercomputer (TPUs and GPUs), frontier models, data, agentic security and defense, an agent platform, and finally end-to-end agentic solutions. He grounds the scale claim in Google's own numbers — 3.2 quadrillion tokens processed per month, roughly three novels' worth per person on Earth — and notes that agentic tasks cost 10–100x more inference compute than non-agentic workloads, which is what drives the hardware story (TPU v8, split into 8T for training and 8I for inference, with ~3x FP4 exaflops and a 10x inference jump over Ironwood). The platform layer is framed around four problems — build, scale, govern, optimize — with governance (agent identity, registry, gateway) singled out because agents act with permissions distinct from the user's. The payoff he points to is the autonomous discovery loop: ingestion, hypothesis generation, in-silico simulation, and execution chained together so research cycles that took years compress to hours or days, with biology as the worked example but the pattern generalizing across human discovery.

## Key Takeaways
- Agentic workloads cost 10–100x more inference compute per interaction than non-agentic ones; adoption and per-interaction complexity are rising simultaneously.
- Google processes 3.2 quadrillion tokens per month — framed as ~three novels' worth of text generated for every person on Earth.
- Adoption signal: Kaggle's "5 Days of Agents" online course drew 1.5 million registrations when run last fall.
- The stack has six layers bottom-up: AI hypercomputer (GPUs + TPUs) → research and frontier models → data → agentic security and defense → platform → end-to-end agentic solutions. Value comes from co-optimizing across all of them, not optimizing one.
- TPU v8 is the first generation to split the main line into 8T (training) and 8I (inference), reflecting how fast inference demand is growing. A pod delivers 121 FP4 exaflops (~3x over Ironwood) on training, and 11.6 exaflops on inference (~10x jump), with 2–4x memory bandwidth gains.
- TPUs are self-referential infrastructure: AlphaChip is used to design the next generation of TPUs, alongside training Gemini (Pro/Flash/Flash-Lite), Veo and Imagen, the Genie world model, AlphaFold, and AlphaGo.
- The agent platform addresses four problems — build (model access, Agent Development Kit, AI Studio), scale (managed runtime from one agent to millions), govern (agent identity, agent registry, agent gateway), and optimize (tracing, simulation, evaluation, observability).
- Governance matters because agents run on identity systems separate from the user's — they can do things beyond what the user can do, so they must be kept within defined confines.
- AlphaEvolve is positioned as a general-purpose optimizer, used internally for data center optimization and externally for route optimization, quantum error correction, and e-commerce demand forecasting.
- AlphaFold's impact concentrates where economic incentives are weak: neglected diseases, plastic-eating enzymes, antibiotic resistance, malaria vaccine work, and drug delivery — it lowers the cost of exploring drug designs.

## Detailed Notes

### 00:06 — Framing: from chatbots to autonomous agents
Tiwary opens by noting he studied at Berkeley, then sets up the talk as being about the evolution from models to agents to discovery and the infrastructure implications that evolution carries. The trajectory he describes runs from singleton chatbots three to four years ago to today's semi-autonomous and autonomous agents. Two adoption datapoints anchor the claim: Kaggle's 5 Days of Agents online course registered 1.5 million users in its fall run, and agentic tasks require 10–100x more inference compute than non-agentic workloads. Both curves — number of interactions and compute per interaction — are climbing at once.

### 01:15 — Scale: 3.2 quadrillion tokens a month
The compounding of those two curves shows up in Google's throughput: 3.2 quadrillion tokens processed monthly. He offers a unit conversion to make the number legible — one quadrillion is roughly one novel per person on Earth, so Google is generating about three novels' worth of text per human per month. The scale is the setup for the architectural question that follows: how do you build for an opportunity this large?

### 01:42 — The six-layer stack and co-optimization
The answer is a layered stack, described bottom-up. At the base sits the AI hypercomputer — GPUs and TPUs. Above it, world-class research and frontier models. Above that, data, because models and agents need it to do anything meaningful. Then agentic security and defense, which he flags as both a large opportunity and a large risk precisely because agents are starting to take consequential actions. Above security is the platform layer, which exists so people can reuse the lower capabilities cheaply, efficiently, and effectively. At the top are end-to-end agentic task forces that actually accomplish things. The central architectural claim: co-optimization across the entire stack is required to extract maximum value from AI — improving any single layer in isolation leaves value on the table.

### 02:49 — TPU v8 and the training/inference split
Google has invested more than ten years in TPUs, with innovations including liquid cooling and shared memory. The current generation is TPU v8, and it is the first time the main line has been split into two variants: 8T for training and 8I for inference. Compared against Ironwood, the previous generation released a year prior and still the main workhorse, the numbers are: 121 FP4 exaflops per pod on the training side, roughly a 3x generational jump, with memory bandwidth improving 2x to 4x. On inference — where demand is growing fastest — a single pod offers 11.6 exaflops, a 10x jump over the prior generation, with comparable memory-side gains.

### 04:21 — What runs on the TPUs
Google and an increasing number of external companies train on TPUs. The Gemini family (Pro, Flash, Flash-Lite) is trained there, as are the image and video generation models Veo and Imagen, and the Genie world model, which Tiwary calls a new and exciting space. Scientific models run on the same fleet: AlphaFold for protein structure prediction, AlphaGo, and AlphaChip — which is used to design and build the next generation of TPUs, making it, in his phrasing, TPUs designing TPUs. All of these lean on TPU infrastructure for both training and inference.

### 05:10 — The platform layer: build, scale, govern, optimize
Hardware and models are not enough; a platform is needed so people can build agents relatively easily, and building an agent is far more than writing a prompt. He decomposes the problem into four parts. **Build**: access to many model types, an Agent Development Kit, and AI Studio. **Scale**: a managed runtime that takes you from a single instance of an agent to millions. **Govern**: agent identity, agent registry, and agent gateway — critical because agents are now doing meaningful things, must operate within the right confines, and use identity systems separate from the user's, since they can do things the user cannot. **Optimize**: once an agent is in production, tracing, simulation, evaluation, and observability let you keep improving it.

### 06:31 — Google's own agentic solutions on the stack
Google builds its own solutions on top of this same stack, spanning scientific domains. In biology: AlphaFold and AlphaGenome. In mathematics: AlphaEvolve and AlphaProof. In physics and chemistry: work he names around materials and fusion. In climate and sustainability: AlphaEarth and WeatherNext, which he describes as a world-class leading weather prediction model. The point is dogfooding — the same stack described in the abstract is the one these systems run on.

### 07:11 — Impact: AlphaFold and AlphaEvolve in the field
AlphaFold's applications cluster in areas he characterizes as economically underserved. Plastic pollution: designing plastic-eating enzymes. Antibiotic resistance and structural biology. Neglected diseases, where pharma companies under-invest because the economic incentive is thin — AlphaFold lowers the cost and difficulty of exploring drug designs there, which he calls materially impactful. Also malaria vaccine work and drug delivery. AlphaEvolve, framed as a general-purpose optimizer, is used heavily inside Google for data center optimization, and externally for route optimization, quantum error correction, and improving demand forecasting models at e-commerce companies — very different application types, each seeing large improvements.

### 08:29 — The autonomous discovery loop
The closing argument ties the stack to a destination: the autonomous discovery loop. Illustrated with biology, but presented as generic. Data ingestion is handled by agents that can digest large volumes of literature, plus AlphaFold's protein database and experimental logs. Hypothesis generation runs through an AI co-scientist that debates competing hypotheses and generates novel solutions. Modeling uses AlphaGenome and AlphaFold to simulate those hypotheses and observe their effects in seconds. Execution runs through AlphaEvolve and Gemini Robotics to conduct wet lab tests, with the resulting data fed back into the loop. The consequence is compression: a research cycle that ran years from data input to product outcome can now run in hours and days. Biology is one segment; he expects the pattern to touch nearly every facet of human discovery.

## Notable Quotes
- "One quadrillion is one novel per person on this earth."
- "It's effectively TPUs designing for TPUs in in some sense."
- "The identity systems that they are using are separate from the user because they can do things beyond what the user is is able to do."
- "A research cycle which used to take years from beginning like input of like data to outcome of the product can now be done in hours and days."

## Concepts Introduced
- [[Full-Stack Co-Optimization]] — The claim that maximum AI value comes from jointly optimizing hardware, models, data, security, platform, and applications rather than any single layer.
- [[AI Hypercomputer]] — The bottom compute layer of the stack, combining GPUs and TPUs into a single supercomputing substrate for training and inference.
- [[Training/Inference Silicon Split]] — Bifurcating an accelerator generation into training-optimized (TPU 8T) and inference-optimized (TPU 8I) variants in response to inference demand growth.
- [[Agent Governance]] — Platform capabilities (agent identity, registry, gateway) that keep autonomous agents within defined permission confines, on identities distinct from the user's.
- [[Agent Platform Lifecycle]] — The four-stage framing of agent engineering: build, scale, govern, optimize.
- [[Autonomous Discovery Loop]] — A closed cycle of ingestion, hypothesis generation, in-silico simulation, and physical execution that compresses research cycles from years to days.
- [[AlphaEvolve]] — A general-purpose optimizer applied to data center scheduling, route optimization, quantum error correction, and demand forecasting.
