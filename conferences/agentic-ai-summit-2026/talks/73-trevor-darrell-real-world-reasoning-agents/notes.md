---
type: Talk Notes
title: "Real World Reasoning Agents"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "73"
speaker: Trevor Darrell
speaker_org: UC Berkeley
track: atlas
session_type: talk
video: https://youtube.com/watch?v=b8vjG0bK46g
tags: [physical-ai, vision-language-models, tactile-sensing, world-models, dexterous-manipulation, robot-learning, change-detection]
timestamp: 2026-08-13T00:00:00Z
---

# Real World Reasoning Agents

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Trevor Darrell (UC Berkeley)
**Video:** [YouTube](https://youtube.com/watch?v=b8vjG0bK46g)

## TL;DR
Darrell gives a ten-minute tour of three BAIR projects aimed at agents that can
see, feel, and reason about the physical world. First, he argues today's VLM
visual encoders are tuned for internet vision and literally cannot see small
state changes — two different images often yield the identical caption — and
introduces a *stateful visual encoder* that adds cross-image weights in the
encoder's middle layers so change becomes representable. Second, T-Rex (with
NVIDIA) treats tactile sensing as the underappreciated modality and pairs it
with a slow-fast, dual/multi-process architecture, yielding reactive dexterous
manipulation — squeezing toothpaste, peeling a card off a deck, screwing in a
light bulb without cracking it. Third, world *motion* models predict SE(3) pose
trajectories rather than pixels, on the premise that most of the physical world
can be abstracted as rigid frames evolving in time, giving prediction,
inpainting/motion planning, retargeting, and MPC in one general model.

## Key Takeaways
- Standard VLM visual encoders are designed for internet vision tasks and often
  produce the *same caption* for two genuinely different images — small state
  changes are simply not encoded.
- Humans detect such differences by looking back and forth between images;
  conventional encoder architectures never get that opportunity, which is the
  architectural gap the work targets.
- The *stateful visual encoder* is a deliberately simple fix: cross-image
  weights in the encoder's middle layers, tuned to detect changes too small to
  survive normal encoding. Darrell notes it is "so simple you'd be surprised
  that it's novel."
- It improves real-world tasks including medical image report generation, image
  editing control, and geospatial change detection — and makes verifying a
  checked box in a web UI tractable without brute force.
- Foundation models can reason, plan, and act, but are still poor at *reacting*;
  tactile is the underappreciated modality, and Darrell doubts you can "scale
  your way out of" understanding dynamic forces.
- T-Rex (Berkeley + NVIDIA) is a dataset, a data-collection setup, and a
  dual/multi-process slow-fast architecture with tactile sensing and reactivity
  on a two-Sharpa-hand platform with head- and wrist-mounted cameras.
- T-Rex learns when to modulate force from what it feels: catching a slipping
  object, separating stacked cups, identifying mahjong tile types purely by
  indentation, key-into-lock insertion, pipette bulb control, extracting a card
  from a deck, and screwing in a light bulb without cracking it (eggs handled in
  earlier demos were real, not hard-boiled). Darrell calls the released dataset
  possibly the project's most important artifact.
- World motion models predict over SE(3) pose trajectories instead of pixels:
  tokenized 6-DoF pose frames stacked over time with one reference frame per
  object or rigid body part, trained by denoising sequences in a transformer
  architecture. It supports future prediction, action-conditioned prediction,
  inpainting/motion planning, retargeting, dynamics solving, and MPC — and
  outperforms baselines on OMOMO human–object interaction. Preprint forthcoming
  on arXiv.

## Detailed Notes

### 00:02 — Framing: agents that see, feel, and reason
Darrell opens on recent UC Berkeley work on real-world reasoning agents,
specifically agents that can see, feel, and reason about the physical world. We
already have visual agents that can see, but "they actually don't always see
that well." The visual encoders inside today's VLMs and agentic VLMs are well
designed for internet vision tasks but not for physical AI tasks — or even for
precise internet vision tasks.

### 00:36 — The failure mode: identical captions for different images
The concrete symptom: push image A through a visual encoder and an LLM and get a
nice caption; push a different image B through the same architecture and get the
same caption. You likely never realized the two images differed. He shows the
audience such a pair and they struggle too — the differences are small details
you only catch by looking back and forth between the images. That back-and-forth
is exactly what most visual encoder architectures, VLMs, and agentic AI systems
are never allowed to do.

### 01:18 — Stateful visual encoders
So they built it. The team engineered a representation they call a *stateful
visual encoder*, designed specifically to look for small differences — *state
changes* — in the world. The demo is on images, but the idea generalizes to
other signals. Architecturally the change is minimal: starting from a standard
encode-then-feed-an-LLM diagram, they allow cross-image weights in the middle
layers of the encoder, tuned to detect changes too small to normally be encoded.
Darrell flags the simplicity as itself surprising given the idea's novelty.

### 02:12 — What change encoding buys you
With this, a change encoder can produce a genuinely detailed caption that
mentions what changed. The practical agentic payoff he cites: determining
whether a little box has been checked in a web interface becomes much easier
without a brute-force approach. Many design variants exist and are compared in
the paper; measured gains span medical image report generation, image editing
control, and geospatial change detection, with full result tables on the project
page.

### 03:02 — From seeing to touching: the physical AI gap
That covers seeing. The broader arc runs from seeing to manipulation and
touching, then to reasoning. The goal is manipulating things the way people do —
a huge current challenge, since robots generally can't. His running example: screw
a light bulb in and have it turn on.

### 03:39 — T-Rex: tactile reactivity and slow-fast architecture
Current foundation models can reason, plan, and act, but are still not good at
*reacting*. Tactile remains the underappreciated modality: real roboticists know
this, while many "AI roboticists" assume you can scale your way out of it
without understanding dynamic forces in the real world — Darrell is not sure
that's right. He argues human intelligence is dual-process and agentic systems
need dual or triple process, a slow-fast architecture. T-Rex, in collaboration
with NVIDIA, embodies this as a dataset, a data-collection pipeline, and a
multi-process architecture with tactile sensing and reactivity. It learns to
feel in the dexterous manipulation sensor (a Sharpa hand in their setup) and to
decide when to change forces, when to adjust for slip to catch a falling object,
and how much pressure to apply to peel a card off a deck.

### 04:56 — T-Rex results
The platform has two Sharpa hands, head- and wrist-mounted cameras, and a
tactile sensor readout tile in the lower right of the video. It performs tasks
previously impossible for approaches without tactile reactive policies:
squeezing toothpaste out of a tube (they did not yet ask it to brush its teeth),
separating two cups out of a stack by feel, recognizing which of three mahjong
tile types it holds purely from the indentations, grabbing a key and inserting
and twisting it in a lock, pipette manipulation with liquid (squeezing the bulb
to expel just the right amount), extracting a card from a deck, and screwing in
a light bulb with enough pressure not to crack it. The eggs shown earlier were
real, not hard-boiled. He points to the page, paper, and especially the dataset,
"which may be one of the most important artifacts of this project."

### 06:52 — World motion models: abstract 3D reasoning
The last topic is reasoning in 3D abstractly. Humans predict the 4D future
naturally — look at a car, note key features on the wheel, imagine how they move
in time. Recent pixel-level world models generate every future pixel, which is
wonderful but wasteful for the tasks he cares about: to adjust something on a
passing wheel or tighten a bolt like an F1 pit crew, you don't need to predict
the trees or most of the car. You want the affordance, the geometry, how that
wheel is moving over time — what was, what is, and what will be.

### 07:49 — SE(3) trajectories as the representation
Their latest work builds a motion model of dynamic 3D world trajectories — a
world motion model over SE(3) trajectories, i.e. poses. Much of the physical
world can be abstracted as rigid frames evolving, and this is the first very
general framework for predicting and completing over that representation
(eventually including MPC). They tokenize the 6-DoF pose frame and stack it over
time across multiple reference frames, one per object or rigid body part in the
scene. Other than operating on poses, it is very general and much like a
pixel-generating world model: trained by denoising sequences, with an efficient
transformer-based architecture.

### 09:00 — Inference modes and demos
Inference supports predicting the future from the past, action-conditioned
prediction, inpainting/motion planning, retargeting, and solving for dynamics.
Demos show text-conditioned generation of robot motion trajectories to solve
tasks, either directly or via model predictive control over the motion. On the
OMOMO human–object interaction dataset the model generates humanoid motion to
perform manipulation on a scene object and outperforms baselines; similar
results hold for hand–object interaction. The paper will be on arXiv soon, and
only a few applications were shown. He closes by framing all three as a teaser
of BAIR projects that see, feel, and reason in motion about the real world.

## Notable Quotes
- "If you look at the visual encoders in today's VLMs and agentic VLMs, they're well designed for internet vision tasks, but they're not always that well designed for physical AI tasks or even precise internet vision tasks."
- "We make a very simple modification, so simple you'd be surprised that it's novel."
- "Current foundation models are amazing, right? They can reason, they can plan, they can act, but they're still not so good at reacting. And tactile is still, I think, the underappreciated modality."
- "So much of the physical world can be abstracted as the motion of rigid frames evolving."

## Concepts Introduced
- [[Stateful Visual Encoder]] — visual encoder with cross-image weights in its middle layers, tuned to represent small state changes between images
- [[Visual State Change Detection]] — the task of noticing and describing fine-grained differences between images that standard encoders collapse
- [[T-Rex]] — Berkeley/NVIDIA dataset and slow-fast, multi-process architecture for tactile-reactive dexterous manipulation
- [[Tactile Reactive Policy]] — control policy that modulates force in the loop based on tactile feedback (slip, pressure, texture)
- [[Slow-Fast Dual-Process Architecture]] — agent design pairing slow deliberative reasoning with fast reactive control, by analogy to human dual-process cognition
- [[World Motion Model]] — generative world model over SE(3) pose trajectories rather than pixels, trained by denoising tokenized 6-DoF frames
