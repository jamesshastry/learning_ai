---
type: Talk Notes
title: "Scaling Sidewalk Autonomy with World Models"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "80"
speaker: Bolei Zhou
speaker_org: UCLA
track: atlas
session_type: talk
video: https://youtube.com/watch?v=yM4UakKWzHk
tags: [sidewalk-autonomy, world-models, robot-navigation, sim-to-real, gaussian-splatting, imitation-learning, cross-embodiment, benchmarking]
timestamp: 2026-08-13T00:00:00Z
---

# Scaling Sidewalk Autonomy with World Models

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Bolei Zhou (UCLA)
**Video:** [YouTube](https://youtube.com/watch?v=yM4UakKWzHk)

## TL;DR
Bolei Zhou argues that "sidewalk autonomy" — hundreds of last-mile delivery robots operated by Coco Robotics — is a distinct and in some ways harder problem than road autonomy: robots run on a single RGB camera under tight compute and battery budgets, must survive all weather and lighting conditions, and must be socially compliant around pedestrians, dogs, and other agents on infrastructure that was never designed for machines. A crop of sidewalk navigation foundation models trained by imitation learning on video demonstrations now exists, but there is no fair way to compare them before real-world deployment, so his lab built SidewalkBench on NVIDIA Omniverse/Isaac Sim — only to hit a visual sim-to-real gap because graphics engines lack photorealism. The fix is to build the simulator out of real-world video: Vid2Sim reconstructs a walked sidewalk into a Gaussian-splat scene wired into a physics engine so RL-trained agents transfer zero-shot, and UrbanVerse extends this from one-video-one-environment "digital twins" to many "digital cousins" by extracting a scene graph and swapping in objects from a released 100,000-asset, correctly-scaled 3D library. Those environments then feed a post-training pipeline (imitation pretraining, then simulation post-training for interactivity and counterfactual reasoning), yielding FlowPilot, a deployed single-RGB waypoint policy that also transfers across embodiments — legged robots, wheeled-legged robots, and electric wheelchairs — without fine-tuning.

## Key Takeaways
- Sidewalk autonomy is a separate regime from road autonomy: Coco Robotics runs hundreds of delivery robots that must navigate space designed for people, under compute and battery constraints that allow only a single RGB camera for navigation.
- Social compliance is a first-class requirement, not a nicety — the demo case is a robot routing around a dog lying on the sidewalk without stepping on its tail.
- The field's sidewalk navigation models are trained by imitation learning on human video demonstrations and generalize well, but there was no principled way to benchmark them prior to deployment.
- SidewalkBench evaluates navigation policies in simulation built on NVIDIA Omniverse and Isaac Sim, comparing how models interact with people and avoid collisions.
- Graphics-engine simulation still lacks visual realism, producing a scene-to-real gap; the proposed remedy is to treat real-world videos as the "source code" of the simulator.
- Vid2Sim (CVPR) turns sidewalk walking videos into Gaussian-splat reconstructions embedded in a physics engine, so RL-trained agents transfer zero-shot with essentially no visual gap between training and deployment.
- Vid2Sim's limitation is one video yields exactly one environment; UrbanVerse extracts a scene graph from the input video and swaps object instances to generate many "digital cousins" (variations) from a single capture.
- UrbanVerse is publicly released along with a large-scale library of 100,000 3D assets with correct physical scale.
- The training recipe is two-stage: imitation learning on video, then post-training inside the simulated environments to improve interactivity and counterfactual reasoning.
- FlowPilot is the resulting deployed system — one RGB camera in, waypoints out, controller executes — and the same foundation model transfers across embodiments (legged, wheeled-legged, electric wheelchairs) without fine-tuning, pointing at autonomously moving people rather than only food.

## Detailed Notes

### 00:02 — Framing: sidewalk autonomy as its own problem
Zhou opens by noting the concentration of UC faculty at the summit (Berkeley, San Diego, UCLA) and joking about a "UC AI summit." He introduces himself as a professor at UCLA who also works with Coco Robotics. Where a prior speaker covered road autonomy — full-size vehicles driving around cities — Zhou stakes out a second kind of urban autonomy: the sidewalk. The running example is a Coco Robotics last-mile food delivery robot, a fleet of hundreds already operating.

### 00:59 — What makes the sidewalk hard
First-person robot video makes the case. The robot must thread narrow sidewalks while avoiding obstacle collisions, and must cope with the full range of weather and lighting conditions. Because sidewalks were built for people, the robot has to interact with dynamic agents — pedestrians and animals — in a socially compliant way; Zhou's favorite clip shows a dog lying across the walkway that the robot must navigate around without stepping on its tail. On top of the perceptual difficulty, the platform is compute- and battery-constrained, which restricts navigation to a single RGB camera.

### 02:27 — Many models, no benchmark
Recent years have produced many AI models for sidewalk navigation, mostly imitation learning from human demonstrations; Zhou's lab has contributed some, other labs others. These models train on video demonstrations and generalize well across conditions. The open problem he raises is evaluation: given a proliferation of sidewalk foundation models, how do you benchmark them before real-world deployment?

### 03:09 — SidewalkBench and the scene-to-real gap
The lab's answer is SidewalkBench, which evaluates navigation policies and models in simulation built on NVIDIA Omniverse and Isaac Sim, letting them compare capabilities such as human interaction and collision avoidance. But inspected closely, graphics-engine simulation lacks visual realism relative to real deployment — a scene-to-real gap that distorts fair capability measurement.

### 03:56 — Vid2Sim: real video as simulator source code
The proposed solution is to build world simulations directly from real-world video, treating videos as the source code of the evaluation benchmark. Vid2Sim, published at CVPR the prior year, takes video of someone walking a sidewalk, produces a Gaussian splat reconstruction, and imports the splat into a physics engine to yield a data-driven simulation for both training and evaluation. A demo shows reinforcement-learning training in that environment; because there is no visual gap between training scene and deployment scene, the learned model transfers zero-shot to the real world. The same environments serve as a testbed for comparing different sidewalk navigation policies across cases.

### 05:19 — UrbanVerse: digital cousins from a single video
Vid2Sim's ceiling is that one video reconstructs exactly one environment, whereas the useful thing is many variations per capture. UrbanVerse addresses this: a digital twin is the one-video-one-environment case, while digital cousins are systematic variations. The pipeline uses computer vision to extract a scene graph from the input video, then plugs in different object instances to generate distinct environment variants, each usable for training and evaluation. UrbanVerse is released publicly along with a large-scale 3D asset set of 100,000 assets with correct scale.

### 06:26 — Simulation post-training
Beyond evaluation, the team built pipelines for post-training in simulation. Models are first trained on video via imitation learning, then placed inside the simulated environments for further post-training that improves interactivity and counterfactual reasoning capabilities — the behaviors that pure offline demonstration data cannot supply.

### 06:55 — FlowPilot in the real world
FlowPilot is the recent system implementing real-world sidewalk navigation from a single RGB camera: the model emits waypoints and a controller executes the next point. Video shows the robot handling challenging sidewalk navigation — avoiding obstacle collisions and interacting appropriately with pedestrians.

### 07:37 — Cross-embodiment transfer and closing
Zhou highlights cross-embodiment transfer as an especially exciting direction: taking the sidewalk navigation foundation model and deploying it on different robot embodiments without fine-tuning. A demo shows the model working well on a legged robot, with ongoing work targeting wheeled-legged robots and electric wheelchairs — the implication being that the same stack that autonomously delivers food could autonomously transport people on the sidewalk. The benchmark and code are released on the lab web page (accessible via a QR code on the slide), and he closes by thanking his students and collaborators.

## Notable Quotes
- "So we have hundreds of robot running around to fulfill this task and you can see compared to the roadside autonomy this sidewalk robot have to handle lot of challenging settings."
- "Here is a dog just lying on the sidewalk and then the robot have to navigate very carefully to avoid stabbing on the tail of the dog and achieving the navigation task."
- "So we want to use real world videos as a source codes to build up this evaluation benchmark."
- "In the future, not only we can autonomously deliver the foods, we can also autonomously deliver the people on the sidewalk."

## Concepts Introduced
- [[Sidewalk Autonomy]] — Autonomous navigation on pedestrian sidewalks, distinct from road autonomy in its social, perceptual, and compute constraints.
- [[SidewalkBench]] — A simulation benchmark on NVIDIA Omniverse/Isaac Sim for comparing sidewalk navigation policies before real-world deployment.
- [[Scene-to-Real Gap]] — The visual-realism mismatch between graphics-engine simulation and real deployment that biases policy evaluation.
- [[Vid2Sim]] — CVPR work turning sidewalk videos into Gaussian-splat reconstructions inside a physics engine for zero-shot-transferable training and evaluation.
- [[UrbanVerse]] — Scene-graph-based generation of many "digital cousin" environment variations from a single real video, released with 100,000 correctly-scaled 3D assets.
- [[Digital Cousins]] — Multiple varied simulation environments derived from one capture, as opposed to a single digital twin.
- [[FlowPilot]] — Deployed sidewalk navigation model mapping a single RGB camera stream to waypoints executed by a controller.
- [[Cross-Embodiment Transfer]] — Reusing one navigation foundation model across robot bodies (legged, wheeled-legged, electric wheelchairs) without fine-tuning.
