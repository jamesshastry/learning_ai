---
type: Talk Notes
title: "Making Autonomy Autonomous: Toward Mental Models for Discovery and Intuition"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "79"
speaker: Manmohan Chandraker
speaker_org: UC San Diego
track: atlas
session_type: talk
video: https://youtube.com/watch?v=0Pvt-chYQsA
tags: [physical-ai, autonomous-driving, agentic-research, verifiable-substrate, scientific-discovery, mental-models, gaussian-splatting, simulation]
timestamp: 2026-08-13T00:00:00Z
---

# Making Autonomy Autonomous: Toward Mental Models for Discovery and Intuition

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Manmohan Chandraker (UC San Diego)
**Video:** [YouTube](https://youtube.com/watch?v=0Pvt-chYQsA)

## TL;DR
Physical AI lives in the open world, where endless post-deployment edge cases force teams into continuous discovery-and-development loops that must ship with traceable release evidence. Chandraker argues that because the physical world is becoming executable — CI/CD loops, code-deploying agents, simulation that bridges data gaps — the discovery loop itself can be handed to a team of agents, provided it rests on a *verifiable substrate*: a context-free grammar for grounded ideation, candidate methods that mutate a verified reproduction, and every claim traceable to a real log, line of code, or GPU run. He demonstrates this with an agent team that took a single developer prompt (improve 3D Gaussian splatting for pedestrians in autonomous driving, test on a given GPU family, validate on real benchmarks, write a paper) and produced submissions of which three of four were accepted at a CVPR 2026 physical-AI workshop. The second half asks what remains for humans: harvesting tacit expertise into mental models that capture *why* experts act, not just how, with evidence-to-belief distillation and attribution so contributions stay traceable and humans keep participating in AI-native economies.

## Key Takeaways
- Physical AI's defining problem is not training but the post-deployment loop: endless edge cases, continuous discovery/development cycles, and a requirement for traceable release evidence.
- Real-world knowledge lives beyond static data — it sits in scientific ideas, expert workflows, and physical interaction with systems — so experimentation demands compute, data, *and* human talent.
- The demonstrated agent team plays four roles: verifiable research, executable code deployment, physically grounded ideation, and a traceable scientific process.
- The discovery pipeline runs: task definition → hypotheses over improvement dimensions → specialist agents launching parallel experiments → validation/falsification through an **ELO-rated tournament** → surviving highest-ELO method implemented on real GPU hardware → writer/reviewer agents draft the paper.
- Three of four agent-written papers submitted (with organizer permission) to a CVPR 2026 physical-AI workshop were accepted; one drew high praise, and the rejected one had equation formatting problems.
- The verifiable substrate is built by *reverse engineering* the scientific process: take a paper with no public implementation (so Claude or GPT cannot have memorized it), extract the new ideas and the factors driving gains over baselines, regenerate the code, and physically verify it against real data.
- For autonomous driving the substrate is assembled from existing agentic pipelines: data agents mining edge cases with CV/ML tools, simulation agents that reconstruct 3D backgrounds and dynamic actors then use diffusion models for reactive behaviors and photorealistic rendering, and development agents that take ODD specs through model training and validation.
- The human loop shifts data from static to interactive to harness tacit expertise: lived experience → mental models of *why* experts act → intents that steer world models with traceable contributions rather than aggregated preferences.
- Mental models are built by ingesting discovery traces, converting them into evidence via claim-back verification, distilling evidence into beliefs, and attributing each belief's usage — yielding fewer user interventions, fewer memory tokens, and steerable personas (e.g. a quality persona vs. a speed persona) for physical tasks.

## Detailed Notes

### 00:02 — Physical AI Lives in the Open World
Chandraker opens by framing physical AI as an open-world problem: edge cases keep arriving after deployment, and teams answer them with continuous discovery and development loops whose fixes must all carry traceable release evidence. At the same time the physical world is becoming executable — CI/CD frameworks run loops continuously, agents deploy code, and simulation bridges gaps in data — which collectively points toward self-improving systems. The obstacle is that physical stacks are complex and demand real-world experimentation, and much of the relevant human expertise lives beyond static data in scientific ideas, expert workflows, and hands-on physical interaction with systems. Experimentation and discovery in physical workflows therefore consume compute, data, and human talent simultaneously. The talk's thesis is stated as three goals: discovery frameworks grounded in execution, agentic workflows that reflect human intent, and sustained human participation in AI-native economies.

### 01:44 — A Worked Scenario: The Agent Team That Writes the Paper
The motivating scenario is an autonomous driving team observing a perception failure on pedestrians. That gets routed to the simulation team, which reasons that pedestrians are thin structures needing better 3D reconstruction, develops a new Gaussian splatting method, validates it on real data, and publishes a paper or spec sheet. Chandraker's twist: the entire chain is executed by a team of agents. The only developer input is a single prompt — generate ideas to improve 3DGS for pedestrians in autonomous driving, test on a specified family of GPUs, validate on real benchmarks, compare against baselines, and publish a paper. The agents fill specific roles: producing verifiable research, deploying executable code, grounding ideas in the physical world, and following a scientific discovery process that is traceable and verifiable.

### 03:02 — Inside the Discovery Loop: Hypotheses and an ELO Tournament
The pipeline begins with agents defining the task to be solved — here, improving Omni, an NVIDIA framework — then generating hypotheses about dimensions where improvement is plausible. Specialist agents launch a battery of different experiments, and every experiment is evaluated, validated, and falsified inside an ELO-rated tournament. The single idea with the highest ELO rating survives as the new method, implemented on real GPU hardware so the gains are measurable and evaluable on real benchmarks. Only then does a team of writer and reviewer agents produce the paper.

### 03:58 — Evidence: Three of Four Papers Accepted at a CVPR 2026 Workshop
To test the system, several of these papers were submitted to a CVPR 2026 workshop on a physical-AI topic, with the organizers' permission — Chandraker is explicit that the point is not to game peer review. Three of the four submissions were accepted and one received high praise; the rejected paper had formatting issues with its equations, which he concedes the reviewer was right about. His framing of the result is that this is not merely an ideation-and-writing machine but a system performing traceable, verifiable scientific discovery.

### 04:37 — The Verifiable Substrate
Everything rests on a verifiable substrate. A context-free grammar constrains ideation so proposals stay grounded. Every candidate method is a mutation on top of a verified reproduction, so each variant is measurable, validatable, and falsifiable. And every claim the system makes must trace back to a real log, a real line of code, or a real GPU run.

### 05:14 — Reverse Engineering Papers Into Code
The substrate itself is built by inverting the scientific process: given a knowledge repository of papers, can agents recover the code that produced each paper? The demonstration uses a paper that has never been publicly implemented, so neither Claude nor GPT can have absorbed an existing implementation. Agents analyze the paper, determine what the new ideas are and which factors deliver the improvements over baselines, and emit code implementing exactly those. The code is physically verified against real data, improvements to it are suggested, and the whole thing is validated on real benchmarks against real data — which is what turns it into the substrate discovery runs on top of.

### 06:14 — Execution Loops for Autonomous Driving
For a full application like autonomous driving, the substrate comes from agentic pipelines the group has built over years across data analysis, simulation, and model training/validation. Data agents equipped with computer vision and machine learning tools mine all sorts of edge cases. Simulation agents, prompted with something like "get a car to change lanes, cut in or cut out," reconstruct the 3D background and every dynamic agent in the scene, then deploy diffusion models to generate novel reactive behaviors and challenging edge cases, with further diffusion models handling photorealistic rendering. Development agents consume the ODD specs plus the available data and simulation tooling to carry out AI model training and validation.

### 07:18 — The Human Loop: Tacit Expertise and Mental Models
Once autonomy is itself driven by autonomous systems, the human role changes. Chandraker sketches a new loop in which data moves from static to interactive, letting systems harness tacit expertise — a handle on lived experience that drives mental models capable of reasoning not just about *how* experts act but *why* they act. Intents drawn from those mental models then steer world models that no longer work from aggregated preferences but from traceable contributions. Attribution mechanisms make adoption trustworthy, which is what sustains continuous human participation in the AI loop.

### 08:05 — Building Mental Models: Evidence, Beliefs, Attribution
Mechanically, the execution and discovery pipelines emit traces; those traces are ingested and, via claim-back verification methods, converted into evidence; evidence is distilled into beliefs; and each belief's usage by the system carries an attribution. On coding tasks this solves more tasks better while requiring fewer user interventions and fewer memory and total tokens — which Chandraker reads as better user–system alignment. The same machinery applies to physical tasks such as Gaussian splatting, where mental models can adopt different personas (a quality persona versus a speed persona) that emerge from the discovery loop and give controllable steering. The closing summary restates the three layers: execution loops over data, simulation, and DevOps; verifiable substrates supporting discovery loops with grounded ideation, verification, and traceability; and intent loops for human participation via tacit expertise, mental models, trusted attribution, and eventually co-evolving partnerships.

## Notable Quotes
- "Physical AI lives in the open world. We have endless edge cases that arise after deployment."
- "Every claim that is made by the system is something that we can trace to a real log or a real line of code, a real GPU run."
- "This is not a system which is just for ideating and for writing papers. It's a system which is performing traceable and verifiable scientific discovery."
- "Mental models... allow us to reason about not just how experts act but why experts act."

## Concepts Introduced
- [[Verifiable Substrate]] — an execution-backed foundation where every candidate method mutates a verified reproduction and every claim traces to a real log, line of code, or GPU run.
- [[Grounded Ideation via Context-Free Grammar]] — constraining agent-generated research ideas with a context-free grammar so proposals stay executable and physically grounded.
- [[ELO-Rated Experiment Tournament]] — evaluating and falsifying parallel agent experiments through pairwise ELO ratings so the highest-rated idea survives as the new method.
- [[Paper-to-Code Reverse Engineering]] — recovering the implementation behind an unimplemented paper by extracting its novel ideas and gain-driving factors, then verifying the generated code against real data.
- [[Agentic Simulation Loop]] — simulation agents that reconstruct 3D backgrounds and dynamic actors and use diffusion models for reactive behaviors and photorealistic rendering.
- [[Tacit Expertise Harvesting]] — moving data from static to interactive to capture the lived experience behind expert decisions.
- [[Mental Models for Intent]] — models of why experts act, distilled from evidence into attributed beliefs, used to steer world models and adopt steerable personas.
