---
type: Talk Notes
title: "Robotics: Endgame"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "22"
speaker: Jim Fan
speaker_org: Nvidia
track: plenary
session_type: talk
video: https://youtube.com/watch?v=bR_ehZuvzVk
tags: [robotics, scaling-laws, world-models, embodied-ai, physical-agi, egocentric-video, test-time-training, agentic-research]
timestamp: 2026-08-13T00:00:00Z
---

# Robotics: Endgame

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Jim Fan (Nvidia)
**Video:** [YouTube](https://youtube.com/watch?v=bR_ehZuvzVk)

## TL;DR
Jim Fan argues that LLMs escaped Ali Rahimi's 2017 "machine learning has become alchemy" critique because they found two stackable scaling curves — the neural scaling law over pre-training compute, and a newer agentic/auto-research curve measured in tokens — while robotics is still stuck in the alchemy era because it has not identified what to scale or what happens at scale. He proposes a matching pair of curves for robots: a *foundation* curve built on video world models that jointly decode video and action (world action models), extended to 8,000 time steps of context via test-time training, and trained overwhelmingly on human egocentric video (Ego Scale: 20,000 hours of in-the-wild video vs. under 0.1% teleop) which yields a clean log-linear scaling law for dexterity; and an *agentic* curve where robotics stacks and simulators are treated as coding environments so fleets of coding agents can auto-reset, auto-improve, and auto-evaluate policies overnight, taking tasks from 0% to 99% success and, via ASPIRE, growing a transferable skill library instead of updating weights. The unifying claim is that total robot intelligence = foundation intelligence + agentic intelligence, with world action models setting the floor and physical auto-research raising the ceiling. The goal state is passing the physical Turing test, which Fan frames as the next — possibly final — grand challenge for AI, arriving "gradually and then suddenly" on a 14-year horizon to 2040.

## Key Takeaways
- Two stacked curves explain LLM progress: the neural scaling law (compute/data in, loss down, forecastable before spending a dollar) and a 2026-vintage auto-research curve where training compute is measured in tokens and agents self-improve by running their own experiments. Agentic scaling begins where foundation scaling ends.
- Video world models learn physics implicitly: Nvidia Cosmos 3 generations exhibit gravity, buoyancy, reflection, and collision purely from next-pixel prediction, and can solve visual puzzles by rolling simulation forward in pixel space — though "if you're not looking, geometry is optional."
- **World action models (WAMs)** take a pre-trained video diffusion model and jointly decode video *and* action into the future — the robot dreams the next few seconds, acts on the dream, and re-dreams when perturbed, which makes the policy robust to knocked-over objects.
- Test-time training (TTT) embeds a tiny model inside the model that takes gradient steps on incoming signals at inference, compressing history into fast weights. This extends native context 1,000x to 8,000 time steps — roughly 5 minutes of "muscle memory" — and lets the robot keep learning after deployment.
- Long context unlocks single-shot autonomous car assembly and in-context imitation from a human video prompt (reconfiguring a circuit board the robot has never seen). Performance rises reliably with context length: a **context scaling** axis three orders of magnitude beyond prior state of the art.
- Teleoperation is a dead end at scale — three years of VR rigs "that look like medieval torture devices." The model is Tesla FSD: ambient, background data capture the contributor doesn't notice.
- **Ego Scale** puts 99.9% of training on annotated human egocentric video (fine-grained language + hand poses): 20,000 hours of in-the-wild video pre-training, then only 50 hours of mocap-glove data and 4 hours of teleop, mapping pixels directly to 22-DoF dexterous hands for tasks like poker-card sorting and syringe manipulation.
- There is a clean log-linear **scaling law for dexterity** relating human video hours to optimal loss; the ambition is to extrapolate it to 1M, 10M, and eventually 100M hours.
- Treating simulators and control stacks as coding environments (motor actions in, sensory signals out) lets robotics "copy homework from LLMs": decades of robotics libraries become agentic tools, and a fleet of coding agents doing auto-reset, auto-improve, and auto-evaluate climbed a task from 0% to 99% success.
- **ASPIRE** is continual learning without weight updates — robots autonomously discover skills across many sim and real tasks and accumulate a compounding skill library that transfers sim-to-real and across embodiments, giving a curve of validated skills vs. training tokens: compute = tokens = skills.

## Detailed Notes

### 00:00 — Alchemy, and the two curves that ended it
Fan opens with Ali Rahimi's 2017 NeurIPS talk declaring that "machine learning has become alchemy" — nothing rigorous, everyone vibing, things apparently working but nobody sure why. Nine years later the LLM community is speed-running AGI on mixture-of-experts models. What changed, he argues, is two curves. The first is the neural scaling law: more compute and data in, loss down, so predictable that outcomes can be forecast before a dollar is spent, which turned alchemy into mathematics and became the guiding light for trillions of dollars of investment. The second curve, he says, landed this year: the x-axis is still training compute but the currency is now tokens, and the regime is auto-research — models self-improving as more and more agents run experiments on their own. Crucially the curves stack: agentic scaling starts where foundation scaling ends.

### 01:48 — Robotics is still in the alchemy era
As a roboticist at the LLM party, Fan confesses to feeling left out. Robotics has no equivalent curve because the field has not yet established what to scale or what happens at scale. The rest of the talk answers that in two halves — the model strategy and the data strategy.

### 02:16 — Video world models as the second pre-training paradigm
For digital AI, the first pre-training paradigm was next-word prediction; the second, he jokes, turned out to be "AI video slop" — fat cats playing banjo, peak internet. The serious point is that these video models learn to simulate physics internally. Nvidia Cosmos 3 clips show emergent gravity, buoyancy, reflection, and collision from nothing but next-pixel prediction at scale. An emergent property is visual puzzle-solving: Cosmos solves one puzzle by running simulation forward in pixel space, while another clip reveals the current limit — off-camera, "geometry is optional."

### 03:23 — World action models: robots that dream and act
To make world models useful for robotics, Fan introduces a policy class where the upper-right feed is not a camera but the robot's dream of the next few seconds, which it then acts on. Because it continuously replans and re-dreams, the policy survives perturbations and knocked-over objects. Mechanically, a pre-trained video diffusion model is made to jointly decode video and action into the future — a **world action model**.

### 04:05 — Test-time training and 5 minutes of muscle memory
Dreaming a few seconds ahead is not enough for real tasks, so Fan's group extends native context length 1,000x to 8,000 time steps, about five minutes of muscle memory. The technique is test-time training: a tiny model embedded inside the model that, at inference, takes gradient steps as signals arrive and compresses observed history into fast weights — so the robot continues learning after deployment. Demonstrations include a fully autonomous single-shot car assembly, and in-context learning from a human: given a long video prompt of a person reconfiguring a circuit board into a novel configuration, the robot imitates faithfully. This yields context scaling as a new axis, with performance rising reliably out to 8,000 time steps, three orders of magnitude past prior state of the art.

### 05:36 — Data: teleop doesn't scale, ambient capture does
The last three years were the golden era of teleoperation — VR headsets and elaborate rigs, enormous industry investment and suffering, into something that fundamentally does not scale. Fan's analogy is Tesla: every driver contributes to the world's biggest physical data flywheel without noticing, because upload is ambient. Robot manipulation needs its FSD equivalent, where data collection fades into the background and organically captures human dexterity across all walks of life.

### 06:28 — Ego Scale: 99.9% human egocentric video
The bet is human egocentric video with detailed annotations — fine-grained language and hand poses. In Ego Scale, 99.9% of training is on such video, producing a fully autonomous policy mapping directly from eye-level pixels to 22 degrees of freedom of human-like dexterous hands. The recipe: pre-train on 20,000 hours of high-quality in-the-wild video, then fine-tune on just 50 hours of mocap glove data and 4 hours of teleop — teleop being under 0.1% of the mix. It handles dexterous tasks like sorting poker cards and long-horizon tasks like syringe manipulation from a handful of demonstrations. Out of this falls a neural scaling law for dexterity: a clean log-linear relationship between human video hours and optimal loss, which Fan hopes extrapolates to 1M, 10M, even 100M hours.

### 08:09 — Robotics as coding environments
Part two starts from a simple observation: simulators and robot control stacks are just code. That means robotics can copy homework from LLMs by recasting itself as a collection of coding environments taking motor actions as input and emitting sensory signals — and decades of robotics libraries and perception stacks become agentic tools.

### 08:51 — Physical auto-research: the lab at night
Fan describes his lab after hours with no humans present, only motors humming and GPUs spinning — "night at the museum" with robots coming alive, talking to each other through code, tinkering with the control stack, running experiments on real hardware, and reading papers online (many of them, he notes, Sergey Levine's). The setup gives a team of coding agents a robot fleet and one goal: solve the task as fast as possible subject to safety constraints, with each station trying a different research idea. Closing that loop requires three capabilities — auto-reset of the physical scene, auto-improvement of the policy, and auto-evaluation. With those in place, agents climbed a task from 0% to 99% success rate: a first attempt at physical auto-research.

### 10:31 — ASPIRE: skill libraries instead of weight updates
Running the same machinery in the other direction — many tasks instead of one — lets robots autonomously discover skills across simulation and the real world. ASPIRE is a form of continual learning that never updates weight matrices; instead it grows a skill library that compounds over time and captures the know-how of a robot practitioner. It gives its own scaling law with training tokens on the x-axis and number of validated skills on the y-axis, and the learned skills transfer sim-to-real and across embodiments. Fan's compression: compute equals tokens equals skills.

### 11:34 — The unified curve and the physical Turing test
The two halves combine: total robot intelligence = foundation intelligence + agentic intelligence, with world action models setting the floor and physical auto-research raising the ceiling. This is the North Star for how compute drives progress — capped with the Jensen Huang line, "the more you buy, the more you save." Fan then defines the endgame: solving robotics means passing the physical Turing test, where across a wide range of tasks you cannot tell whether a human or a robot did it. Deceptively simple, and the next if not final grand challenge for AI.

### 12:46 — 2040 and the vertical part of the curve
A closing scaling law: 14 years separate AlexNet's first forward pass from today's frontier models, and another 14 lands on 2040. Humans are terrible at feeling the scaling curve — looking backwards it seems flat, looking forwards it is almost vertical. Physical AGI will happen gradually and then suddenly, but only if the field first works out the guiding principles and scaling laws that turn robot learning from alchemy into chemistry.

## Notable Quotes
- "Machine learning has become alchemy."
- "Agentic scaling starts where foundation scaling ends."
- "Cosmos finds that if you're not looking, geometry is optional."
- "Physical AGI will happen gradually and then suddenly."

## Concepts Introduced
- [[World Action Model]] — a pre-trained video diffusion model made to jointly decode future video and future actions, so the robot "dreams" the next few seconds and acts on that dream.
- [[Test-Time Training]] — a tiny model embedded inside the policy that takes gradient steps at inference, compressing observation history into fast weights and extending usable context 1,000x.
- [[Context Scaling]] — a scaling axis where robot task performance improves reliably with the number of time steps held in context, demonstrated out to 8,000 steps.
- [[Ego Scale]] — a training recipe where 99.9% of data is annotated human egocentric video, with mocap gloves and minimal teleop only for fine-tuning.
- [[Scaling Law for Dexterity]] — a clean log-linear relationship between hours of human video data and optimal loss for dexterous manipulation policies.
- [[Physical Auto-Research]] — coding agents given a robot fleet that auto-reset scenes, auto-improve policies, and auto-evaluate, climbing a task from 0% to 99% without humans.
- [[ASPIRE]] — continual learning that grows a compounding, transferable skill library instead of updating model weights, scaling validated skills with training tokens.
- [[Physical Turing Test]] — the endgame criterion: across a wide range of tasks, an observer cannot tell whether a human or a robot performed them.
