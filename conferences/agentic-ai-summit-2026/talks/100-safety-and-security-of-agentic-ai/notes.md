---
type: Talk Notes
title: "Safety and Security of Agentic AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "100"
speaker: John A McDermid
session_type: talk
video: https://youtube.com/watch?v=xJ_voWCgIVM
tags: [safety-engineering, security, cyber-physical-systems, causal-world-models, autonomous-vessels, adversarial-attacks, assurance]
timestamp: 2026-08-13T00:00:00Z
---

# Safety and Security of Agentic AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** John A McDermid
**Video:** [YouTube](https://youtube.com/watch?v=xJ_voWCgIVM)

## TL;DR
Safety (physical harm to people, equipment, and the environment) and security have traditionally been assessed independently, but in AI-enabled cyber-physical systems cyber attacks cascade through perception and control to produce genuine hazards, so the two disciplines can no longer be separated. McDermid illustrates this with a maritime case study — a simulated IMO degree-three-autonomy unmanned surface vessel with a YOLO object detector and a dropout protection module — where a denial-of-service attack on the remote operating center and a UAV-based camera spoofing attack are each individually safe, but combined put the vessel on a collision course with an approaching tanker. His group's answer is the structural causal world model (SCWM), a four-layer explicit model (ontology, uncertainty, uncertainty bounds, formally verifiable algorithm behaviour) in which security attacks are treated as interventions on a causal dependency graph and propagated through to deviations in safety metrics such as closest point of approach and time to closest approach. A key finding is that temporal ordering of events can defeat defenses: individually secured agents can still be undermined by re-sequencing attacks across the agentic ecosystem. The closing plea is institutional — security researchers should be talking to safety researchers, because systems assured against only one of the two will cause undesirable physical effects.

## Key Takeaways
- Introducing AI into cyber-physical systems massively expands the attack surface: not just the operating system but the training pipeline, training data, prompts, and context — and, for physical systems, the physical environment itself.
- Physical attacks on perception are real and cheap: a cited (borrowed, not the speaker's) experiment trained an AI to find perception weaknesses and printed stickers that made a stop sign read as a 45 mph speed limit, with 93% accuracy in the lab and 83% in the real world.
- The maritime example is a simulated IMO degree-three-autonomy unmanned surface vessel: largely remotely operated, with a YOLO object detector and a dropout protection module (DPM) that falls back to full autonomy if the link to the remote operating center is lost (e.g. through jamming).
- Compound attacks are the danger. A denial-of-service attack on the remote operating center alone is safe (the DPM keeps the vessel on its agreed path); spoofing the cameras alone is safe (remote operators see the data feed and intervene). Run together, the vessel maneuvers without knowing a tanker is ahead of it.
- The camera attack is delivered by flying a UAV in front of the vessel's cameras with an image that causes the approaching tanker either to be missed entirely or misclassified as something requiring a different evasive maneuver.
- Structural causal world models (SCWMs) have four layers: an ontology of what matters in the world (e.g. wave height, because wave force alters maneuverability), a model of the uncertainty, a mapping to bounds on that uncertainty, and a bottom level where formal methods can verify algorithm behaviour within those bounds.
- Security is bound into the model by viewing attacks as interventions on the causal dependency graph; perturbations propagate to deviations in safety metrics — here, closest point of approach (smaller is more dangerous) and time to closest approach (larger vessels need longer prediction horizons to maneuver).
- Temporal ordering of events is an under-analyzed axis in both safety and security: an individually secured agent's defenses can be overcome by changing the time ordering of events across the agentic ecosystem.
- Agentic AI is not yet deployed much in safety-critical systems, which is precisely why the integrated analysis needs building now; the group is extending SCWMs to model shared understanding between agents and humans across dialogue interfaces.

## Detailed Notes

### 00:02 — Background and framing
The speaker opens with forty years working on the safety of software-intensive systems, where "safety" specifically means physical harm to people, equipment, and the environment — not the alignment or content sense the term often carries in AI circles. For the last nine or ten years he has run a program on the assurance of autonomous systems including AI, progressively moving to include agentic AI, though he notes agentic systems are not deployed much in safety-critical settings today. Because the session is nominally about security, he frames the talk around the interaction of security and safety, illustrated through a maritime example drawn from work with a group deploying autonomous vessels elsewhere in the world. The center also works on autonomous driving and, through a colleague present, on AI in healthcare; between faculty, salaried researchers, and PhD students it is approaching 100 people.

### 02:00 — Why safety and security cannot stay separate
The motivation is managing the progressive introduction of agentic AI into cyber-physical systems. Traditionally safety and security have been assessed independently and in isolation, but in these systems cyber attacks cascade through the technical stack — including perception systems — to produce unsafe effects. The speaker uses "hazard" in its safety-engineering sense: something that threatens physical or personnel safety. AI substantially changes both sides of the problem, primarily by enlarging the attack surface to include training pipelines alongside the operating system, and, for physical systems, the physical environment itself.

### 03:05 — Physical attacks on perception, and the SCWM idea
As an existence proof of physical attacks, he cites a borrowed example in which an AI algorithm was trained to detect weaknesses in a perception system and then printed stickers to apply to a stop sign so the perception logic classified it as a 45 mph speed limit — 93% accuracy in the lab, 83% in the real world. Because safety analysis is built on models of cause and effect, his group builds world models that represent those causal structures explicitly: structural causal world models (SCWMs). He distinguishes these from the current AI interest in automatically learned world models — SCWMs are written down deliberately by engineers, which is what makes it possible to bind security into the structure.

### 04:01 — The unmanned surface vessel case study
The running example is a representative rather than the real system: an unmanned surface vessel at IMO degree three autonomy, meaning largely remotely operated but capable of operating autonomously without remote interaction when needed. The simulation contains a YOLO object detector and a dropout protection module (DPM) that falls back to fully autonomous operation on the vessel if communication with the remote operating center is lost — which can happen for many reasons, jamming among them. Other maritime-specific concerns include AIS, the system that tells other vessels where you are, which can be spoofed.

### 05:00 — A compound digital-plus-physical attack
The exploit combines a classical digital attack with a physical one, executed simultaneously. The digital half is a denial-of-service attack on the remote operating center, which can then no longer control the vessel; the immediate consequence is that the DPM kicks in and the vessel continues autonomously along its agreed path through the ocean. The physical half is a UAV flown in front of the vessel's cameras carrying an image that makes an approaching tanker either undetected or classified as something entirely different requiring a different evasive maneuver.

### 06:20 — Why the combination is the hazard
Either attack alone leaves a safe outcome. Under DoS alone, the DPM operates the vessel safely. Under camera spoofing alone, the remote operators notice from their data feed and take appropriate action. Together they produce an unsafe state: a causal graph shows the two initial attacks propagating through the system to a vessel that is maneuvering while unaware that a tanker sits in front of it and so takes no evading action — a collision course.

### 07:00 — The four layers of a structural causal world model
The top layer is an ontology describing the things in the operating world that matter — wave height, for instance, because the force of waves on a vessel alters its maneuverability. Below that sits a model of uncertainty: in this context you cannot work out exactly how the wave patterns interact with the vessel, so there is irreducible uncertainty about how sea state affects vessel motion. That maps down into explicit bounds on the uncertainty. At the bottom level, formal methods can verify algorithm behaviour: you set bounds on uncertainty and demonstrate the system operates safely within those known bounds.

### 08:09 — Attacks as causal interventions, propagated to safety metrics
With the model in place, security attacks are viewed as interventions on the causal dependency graph. The slide highlights only four nodes, but in practice you would build a graph over everything that matters in the situation; security events perturb those relationships, and the effect propagates from attack to deviation in a safety metric. Here the metrics are closest point of approach (the smaller it is, the more likely a collision) and time to closest approach — time matters because bigger, less maneuverable vessels need the closest approach predicted much further out to leave room to maneuver. The attacks degrade position estimation and, in the image-attack case, change the vessel's beliefs about what is in front of it, both of which show up as degraded safety metrics. The payoff is an integrated analysis spanning physical safety, classical security, and unconventional attacks like camera spoofing — while classical security concerns remain live in the real world.

### 10:03 — Summary: expanded attack surface and temporal ordering
The summary restates that AI in cyber-physical systems brings new challenges: a much expanded attack surface covering training data, prompts, and context where LLMs are involved, plus a physical attack surface of which spoofing images is the obvious instance but which extends to other electromagnetic domains. The novel point is temporal ordering of events, something neither safety nor security tends to worry much about: analysis of this scenario shows that the temporal order of events can overcome defenses, so an individually secured agent can still have the safety and security of the surrounding agentic ecosystem undermined by re-sequencing.

### 11:00 — Conclusions and a call to talk to each other
The conclusion is that new analysis approaches integrating safety and security are needed, with SCWMs offered as one possible approach; the group is currently extending the world model to represent shared understanding between agents and humans where dialogue interfaces exist. The main takeaway he asks for is social rather than technical: security researchers should come and talk to safety researchers, because new challenges arise specifically at the interaction of the two, and if they are not examined together the field will deploy systems with very undesirable effects once they reach the physical domain.

## Notable Quotes
- "By safety I'm really meaning physical harm to people, the environment and so on."
- "Do either of these independently and actually the result is safe... If I do the two together, then I end up creating an unsafe state."
- "I made might have made one agent secure but actually by changing the time ordering of events I can actually undermine the safety and security of the agentic ecosystem."
- "If you work on security, please come and talk to we guys who do safety."

## Concepts Introduced
- [[Structural Causal World Model]] — an explicitly engineered four-layer causal model of the operating world (ontology, uncertainty, uncertainty bounds, verifiable algorithm behaviour) used to bind safety and security analysis together.
- [[Compound Attack]] — a simultaneous digital and physical attack whose components are individually survivable but which together drive the system into an unsafe state.
- [[Physical Attack Surface]] — the portion of a cyber-physical system's attack surface reachable through the environment, such as spoofing camera inputs or other electromagnetic channels.
- [[Dropout Protection Module]] — an onboard fallback that switches an unmanned vessel to fully autonomous operation when its link to the remote operating center is lost.
- [[Safety Metric Deviation]] — the quantified end effect of an attack propagated through the causal graph, measured here as closest point of approach and time to closest approach.
- [[Temporal Ordering of Attacks]] — the observation that re-sequencing events in time can defeat defenses even when each individual agent has been secured.
