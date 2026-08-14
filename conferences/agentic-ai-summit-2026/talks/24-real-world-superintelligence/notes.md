---
type: Talk Notes
title: "Real World Superintelligence"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "24"
speaker: Anastasis Germanidis
speaker_org: Runway
track: plenary
session_type: talk
video: https://youtube.com/watch?v=j9iIotCIJUg
tags: [world-models, video-generation, robotics, learned-simulators, physical-ai, policy-evaluation, diffusion-models]
timestamp: 2026-08-13T00:00:00Z
---

# Real World Superintelligence

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Anastasis Germanidis (Runway)
**Video:** [YouTube](https://youtube.com/watch?v=j9iIotCIJUg)

## TL;DR
Coding and math agents improve fast because they have cheap, infinitely scalable
sandboxes; real-world tasks do not, which is why LLMs can disprove conjectures yet
fail at running a vending-machine business. Germanidis argues that video is the most
general modality for bootstrapping a simulator of real-world experience, and that
next-frame pixel prediction is the right auxiliary task for learning powerful world
representations. Runway's video models have crossed the perceptual-realism threshold
(under 10% of 1,000 study participants could distinguish generated from real clips)
and their physical accuracy improves predictably with compute. Converting the
bidirectional diffusion base model into a causal, autoregressive, distilled real-time
model makes it interactive, enabling counterfactual rollouts and multi-agent action
conditioning. Applied to robotics as GWM Robotics, this yields learned simulators
whose task-success rates correlate well with the real world, making policy evaluation
massively cheaper and setting up RL inside the world model.

## Key Takeaways
- The time horizon of software tasks a coding LLM can solve has roughly doubled every
  year, but that progress does not transfer to unpredictable real-world interaction.
- The gap is a training-infrastructure gap, not a model gap: math and coding have
  effectively infinite sandboxes for rollouts; real-world tasks have no cheap simulator.
- Video is the most general and abundant modality for simulating real-world experience —
  it covers physics, human tasks, scientific observation across temporal and spatial
  scales, and digital-interface observations for computer-use agents.
- Runway's bet is that next-frame pixel prediction is the right auxiliary task to train
  at massive scale, with downstream real-world tasks built on the resulting representations.
- In a 1,000-participant user study, reliably fewer than 10% of participants could tell
  Runway-generated video apart from real video.
- Physical accuracy — not just plausibility — improves predictably with compute scale
  across solid mechanics, fluid dynamics, thermodynamics, and optics benchmarks; the
  bitter lesson applies to video models.
- Real-time interactivity comes from taking the bidirectional diffusion base model,
  making it autoregressive and causal, then distilling it — enabling on-the-fly
  counterfactual exploration and simultaneous instruction of multiple agents.
- GWM Robotics is an action-conditioned video model for single-arm and bimanual robots;
  its rollouts are hard to distinguish from ground-truth teleop data and it handles
  fine-grained cloth and non-rigid object interaction.
- Rolling out the same actions from a policy like π0.5 in the world model versus the real
  world shows good correlation in task success, so policy evaluation can be scaled inside
  the video model.
- Simulating failure is essential: ordinary video models are biased toward success
  (a goal being scored, not missed), but a useful evaluator must let bad policies fail.

## Detailed Notes

### 00:02 — Framing: video generation, world modeling, and early robotics work
Germanidis opens by situating Runway's work at the intersection of video generation and
an increasing emphasis on world modeling, plus early-stage robotics efforts.

### 00:24 — The transfer gap between coding agents and the real world
He points to the familiar curve showing that the time horizon of software tasks a coding
LLM can complete has doubled every year, and contrasts it with the state of real-world
interaction. Models help disprove open conjectures while still failing at rudimentary
embodied/operational tasks such as running a vending-machine business. The diagnosis is
about how the models are trained: coding and math enjoy sandboxes that can be run at
effectively infinite scale, so rollouts are cheap. For most real-world problems there is
no simulator to scale rollouts against, and gathering real-world rollouts is slow and
expensive.

### 02:07 — World models as the response
The proposed answer is world models — a concept popularized by David Ha's paper but with
roots in mid-20th-century cognitive science and early model-based RL. The core intuition
is that humans constantly predict outcomes of candidate actions internally before acting,
and that prediction supports planning. For agents to do this, they need a simulator of
experience they can query. The open question is what best bootstraps such a simulator for
real-world experience.

### 03:14 — Why video is the right substrate
Video is presented as the most general modality available for simulating real-world
experience: it is the most abundant source of real-world scenarios, teaches physics, and
covers the tasks humans care about. It also generalizes beyond human-scale camera footage
to scientific observations at many temporal and spatial scales, and to observations of the
digital world — relevant for teaching agents to operate everyday software interfaces.

### 04:08 — Next-frame prediction as the auxiliary task
Runway's approach is to predict the world by predicting the next frame. Pixel frame
prediction and pixel generation are treated as the right auxiliary objective to train at
massive scale, producing models with powerful world representations that can then be
retargeted to a variety of downstream real-world tasks.

### 04:36 — Perceptual realism: the user study
Germanidis runs a live real-vs-generated identification exercise with the audience across
three video pairs. He reports that when run formally as a user study with a thousand
participants, reliably fewer than 10% could tell which clip was generated. Experts who
study video generation closely can still often tell, but the margin is shrinking; from a
quality perspective a threshold has been crossed where human perception is easily fooled.

### 06:12 — A decade of scaling, Gen-2 to Gen-4.5
This realism is the product of a long scaling trajectory in compute and data. Gen-2 was
Runway's first released text-to-video model; Gen-4.5 is the latest base model. Across those
milestones there is a large improvement in simulating physics, producing dynamic motion,
and generally feeling like plausible real-world video.

### 06:51 — From creative generation to physical AI
Asked how much creative-video progress carries over to physical AI, the answer is: quite a
lot. Video generation can simulate long-tail scenarios that are impossible or prohibitively
expensive to simulate otherwise. Benchmarks now allow reasonably robust comparison of real
versus generated video across physics categories — solid mechanics, fluid dynamics,
thermodynamics, and optics. Crucially, physical accuracy (not just plausibility) improves
reliably with increasing compute scale, predictably across all the video models Runway has
trained.

### 08:12 — Making world models real-time and interactive
The next step for real-world usefulness is real-time interactivity, needed whether you are
building a simulator or a policy model on top of a video model. The recipe: take the
bidirectional diffusion foundation video model, convert it to be autoregressive and causal,
then apply a further distillation stage to hit real-time. This makes the model interactive
and lets users explore counterfactuals — what happens under action A versus action B — with
frames generated on the fly in response to actions.

### 09:11 — Increasing generality and flexibility
He sketches a trajectory of world models growing more general and flexible: David Ha's
original model trained on a single racing game; narrow-domain models for self-driving
footage; last year's Genie-style models with high-fidelity but largely static
environment navigation. Runway's focus is making world models dynamic — not just
navigating a static world but taking actions in it, ideally with multiple agents
instructed simultaneously and their joint outcome simulated.

### 10:25 — GWM Robotics
GWM Robotics is an action-conditioned video model variant specific to simulating the
outcomes of single-arm and bimanual robot actions. Its rollouts are often very hard to
distinguish from ground-truth teleop data, and it can simulate fine-grained interactions
with cloth and other non-rigid objects.

### 11:03 — Scalable policy evaluation and RL inside the world model
The payoff is scalable evaluation: take any policy model — a VLA or otherwise — predict the
outcome of an action, and feed the predicted observation back into the policy. Comparing a
policy such as π0.5 rolled out on ground-truth teleop data against the same actions rolled
out inside the world model shows good correlation between real-world and simulated task
success. That makes policy evaluation dramatically faster than real-world testing, and in
the future provides a foundation for running RL inside the world model at interaction
scales unreachable physically.

### 12:19 — Simulating failure
A key requirement, and a departure from ordinary video generation, is the ability to
simulate failure. Traditional video models are biased toward success — it is easier to
generate someone scoring a goal than missing — but a world model used for evaluation must
reliably let a policy fail when it takes the wrong actions.

### 12:55 — Closing: learned simulators
The ultimate goal is to increase the number of observations fed into world models. Learned
simulators are argued to be a far more scalable path to training environments than
hand-authored traditional simulators, especially where authoring is hard or real-world data
collection is expensive.

## Notable Quotes
- "We still like LLMs still fail at rudimentary tasks such as running a vending machine business effectively."
- "For coding and for math we have this luxury of having sandboxes that we can run at infinite effectively infinite scale."
- "I think video is the most general modality that we have that allows us to simulate real-world experience."
- "A lot of traditional video models have this bias towards success."

## Concepts Introduced
- [[World Model]] — A learned simulator of experience an agent queries to predict the outcome of candidate actions before taking them.
- [[Next-Frame Prediction]] — Pixel-level frame prediction used as the massive-scale auxiliary training task for learning world representations.
- [[Learned Simulator]] — A generative model standing in for a hand-authored simulator, scalable to domains too costly or complex to author manually.
- [[GWM Robotics]] — Runway's action-conditioned video world model for single-arm and bimanual robot manipulation.
- [[Real-Time Interactive World Model]] — A bidirectional diffusion video model made autoregressive/causal and distilled so frames generate on the fly from actions.
- [[Failure Simulation]] — The capacity of a world model to depict unsuccessful outcomes, counteracting video models' bias toward success.
- [[Scalable Policy Evaluation]] — Evaluating robot policies by rolling them out inside a world model rather than on physical hardware.
