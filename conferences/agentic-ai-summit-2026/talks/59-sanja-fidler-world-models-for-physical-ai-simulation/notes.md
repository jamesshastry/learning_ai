---
type: Talk Notes
title: "World Models for Physical AI Simulation"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "59"
speaker: Sanja Fidler
speaker_org: University of Toronto
track: atlas
session_type: keynote
video: https://youtube.com/watch?v=_Cg0wAuaQdk
tags: [world-models, physical-ai, simulation, autonomous-driving, video-generation, gaussian-splatting, diffusion-distillation, robotics]
timestamp: 2026-08-13T00:00:00Z
---

# World Models for Physical AI Simulation

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Sanja Fidler (University of Toronto)
**Video:** [YouTube](https://youtube.com/watch?v=_Cg0wAuaQdk)

## TL;DR
Fidler argues that after the ChatGPT era and the current agentic AI era, the next break point is physical AI — intelligence pushed onto robots — and that the bottleneck is not the policy on the robot but the *simulation infrastructure* used to train and evaluate it. Real-robot evaluation is bounded by physical time and requires buying more robots; cloud simulation is bounded only by compute and scales across GPUs, which is why NVIDIA was running two million autonomous-driving simulations per day. Simulation has moved from hand-authored graphics assets (one to two months of artist time per San Francisco street) through NeRF/Gaussian-splat reconstruction (which solved the content problem but could only replay what was recorded) to generative world models that can hallucinate the long tail — crashes, hard weather, an elephant on the road — and be edited by text. The talk's specific target is an *interactive, causal, real-time* world model with a human or robot policy in the loop, built by post-training a pre-trained diffusion video model on robot domain data, converting it to a causal frame-by-frame architecture, and distilling it to a few steps. The headline result: 5-second clips took ~5 minutes of GPU time in March 2025 and were real-time interactive by March 2026, running on a consumer RTX 5090 two months later.

## Key Takeaways
- Simulation is the foundational infrastructure for robotics: real-robot evaluation runs at physical time and scales by buying robots, while cloud simulation runs faster than real time and scales across GPUs.
- At NVIDIA, Fidler's group was running **two million simulations per day** to test autonomous-driving software.
- Classical graphics-based simulation cost roughly **one to two months of artist time** to build a digital twin of a single street for testing.
- NeRFs and Gaussian splats (~2020) solved the content problem by going from a real-world robot recording straight to a closed-loop sim environment — surface reconstruction for collision checking plus appearance blobs for novel-view rendering — but were bounded by what was actually recorded.
- Generative world models remove the human content author entirely: the limit becomes data, and you can hallucinate long-tail edge cases (generated collisions with no one hurt, hard weather), change viewpoint to emulate a different embodiment (sports car to truck), and edit scenarios with text.
- The intended architecture is **interactive**, not text-to-5-seconds-of-video: a human or robotic policy sits in the loop and every frame is generated. The model shown is Omni Dreams, first demoed with a real steering wheel.
- The build recipe: pre-trained bidirectional-attention diffusion video base model → domain post-training on robot/AV multi-camera data → conversion to a causal frame-by-frame architecture with actions in the loop → few-step distillation and engineering tricks for real time (released as Flash Dreams, pluggable onto other world-model architectures).
- Physics in the demo was minimal — ground-plane physics keeps the car on the road and over speed bumps, but there was no collision checking against richer scene geometry, so the car can drive through a restaurant.
- Sim-to-real quality check: the **production driving policy** was plugged into the generated world and drove in it, effectively confusing the simulated world for the real one — evidence the quality bar is where it needs to be.
- Internet-scale pre-training knowledge survives post-training: the model can generate an elephant on the road even though NVIDIA never captured one, which is the long-tail argument made concrete.

## Detailed Notes

### 00:01 — Framing: from ChatGPT to agents to physical AI
Fidler opens by noting she recently left NVIDIA (announced the day before) and is currently "a civilian" at the University of Toronto, though NVIDIA let her keep most of the slide deck. She sets aside agentic AI to talk about world models, something she has worked on for roughly six years and which she believes is now maturing. Her arc of AI: ChatGPT in 2022 was when AI reached the masses; the present is the era of agentic AI, which she can no longer imagine working without; the next break point — perhaps a decade out, depending on the robot form factor — is physical AI, where intelligence moves to the edge and into robots across many industries.

### 01:30 — Software generations for smart robots
Her group at NVIDIA focused on one robot in particular: the autonomous vehicle, used here as the running example, though general robotics is the hot upcoming field. Robot software has passed through generations: simple vision with hardcoded driving rules; machine learning inserted into every stage of perception, prediction and planning; end-to-end systems that map sensor data directly to a planning trajectory; and now a coming generation built on large foundation models pre-trained on massive data, carrying broad world knowledge about corner cases that are hard to collect and the ability to reason. Foundation models are widely seen as the game changer for that last mile of corner cases.

### 02:59 — Why simulation is the real bottleneck
The talk's subject is not the software on the robot but the infrastructure — specifically simulation. For LLMs, evaluation means sampling text and scoring it, sometimes with a human in the loop. In robotics, evaluation means closed-loop deployment: put the brain on a real robot, have it perform a task (she shows a Skild AI pick-and-place clip pulled from the internet), and let a human watch how well it does. The alternative is a virtual robot in a digital twin on the cloud doing the same pick and place, which gives a good signal about which policy is better and allows far more scalable training. The asymmetry is decisive: real deployment is bounded by physical time and scaling means buying more robots, whereas cloud simulation is bounded by compute, can run faster than real time, and scales across GPUs. Her conclusion is that you cannot develop robotics without really good simulation.

### 05:06 — Three eras of simulation content: graphics, then reconstruction
Traditionally, simulation content came from graphics: artists carved out 3D assets, wrote behavior models and ray-tracing equations to produce a scenario. It worked but was crushingly slow — testing a car on a particular San Francisco street meant one or two months of artist time to build that digital twin. Around 2020, NeRFs and Gaussian splats changed the game by letting you go from a real-world capture on a real robot to a simulation environment, with restrictions since everything was reconstruction-based and therefore limited to what the recording contained. Mechanically: capture, then surface reconstruction for collision checking, then Gaussian splats — appearance blobs in space that tell you how to render different viewpoints. This was enough for NVIDIA to run two million simulations per day against its autonomous-driving software.

### 06:51 — Generative world models and the long tail
Reconstruction still has limits on which environments it can handle, and more fundamentally it is bounded by what has been recorded — while robotics' remaining difficulty is precisely the long tail, cases too rare to see but essential to test and train on. Generative world models are purely data-driven AI with no human crafting content, so the limit is data, the lesson already learned from LLMs. That lets you hallucinate new scenarios and write out whatever hard edge case you imagine. Progress in the last year allows generating genuinely hard scenarios: bad weather, a completely generated accident in which no one got hurt. Viewpoint can be changed, which is effectively changing embodiment — moving from a low sports car to a truck, important for testing across vehicles. And editing, awkward for reconstruction pipelines, becomes trivially text-driven.

### 08:40 — What "world model" means here: interactive, causal, real-time
Fidler is precise about the architecture she means: not text in, five seconds of video out, but an interactive model with a user or robotic software in the loop. Their first user drove the model with a real steering wheel in his office, and every single frame he saw was generated by the model. That system is called Omni Dreams, and as a bonus it runs in real time. She is careful to note that simulation does not strictly need real time — what it needs is very high throughput — but real time is a great bonus.

### 09:42 — How the model is built
The current recipe starts from a base model: a pre-trained video generation model, typically diffusion, that denoises a few noisy frames into a few seconds of video using bidirectional attention. Next comes domain post-training, moving from vast publicly available internet data to a specific robotic domain such as AV, and to the multi-camera sensor rigs a robot actually carries rather than a single camera. Then the architecture is made causal so it can generate frame by frame — short snippets of video at a time with actions in the loop. Diffusion's many sampling steps make this slow, so the model is distilled down to a few steps, plus every implementation trick in the book; that real-time layer was released as Flash Dreams and can be plugged onto different world-model architectures. The resulting demo shows a person operating a steering wheel with every frame generated. Physics is deliberately shallow — ground-plane physics keeps the car on the road and over speed bumps, but with no collision checking on the rest of the scene the car can drive straight through a restaurant.

### 11:51 — The speed curve: five minutes to real time in one year
The trajectory slide is the argument for imminence. In March 2025, generating a 5-second clip cost roughly five minutes of GPU time — clearly impractical. By March 2026, one year later, the same thing was real-time interactive. Two months after that, at CVPR in June, they had it running on an RTX 5090, a consumer-grade GPU: "literally a game engine that you can have in a backpack."

### 12:41 — Results: complex scenes, multi-sensor output, policy-in-the-loop
Example outputs are fully generated from a text prompt or a first frame and produce scenes far more complex than a graphics engine could assemble and hard for reconstruction tech to produce — too many simultaneous phenomena. The system generates the multiple different sensors a robot carries. In one result the same environment is edited for weather and lighting while a green trajectory shows the robot's own policy driving in the generated world; Fidler was especially excited because this was the *production* policy, and it was confusing the simulated world with the real one, which she reads as proof the quality bar has been reached. A final set of examples shows internet knowledge surviving post-training — NVIDIA never captured an elephant on the road, but the model generates one, proving the long-tail point. She closes with the interactive demo: a person driving on the left with every frame generated, and on the right a rotating wheel operated by the robotic software itself, driving in a three-camera world model.

## Notable Quotes
- "So simulation is really kind of foundational infrastructure for robotics. I really don't think you can develop robotics without really really good simulation."
- "Complete game changer at NVIDIA. We were doing two million simulations per day testing autonomous driving software."
- "It's literally a game engine that you can have in a backpack."
- "It's confusing the simulated world with the real world which is basically means that your quality bar is at the level that you actually need."

## Concepts Introduced
- [[World Model]] — a data-driven generative model that produces every frame of a simulated environment, interactive and conditioned on the actions of a human or robot policy in the loop.
- [[Physical AI]] — the coming era in which foundation-model intelligence moves to the edge and into robots, following the ChatGPT and agentic AI eras.
- [[Closed-Loop Simulation]] — evaluating a robot policy by letting it act inside a simulated world and observing the resulting rollout, replacing time-bounded real-robot testing with GPU-bounded cloud testing.
- [[Gaussian Splatting Reconstruction]] — building a simulatable environment from a real robot capture using surface reconstruction for collisions plus appearance blobs for novel-view rendering.
- [[Causal Video Diffusion]] — converting a bidirectional-attention video diffusion model into a frame-by-frame generator so actions can be injected during generation.
- [[Diffusion Step Distillation]] — compressing a many-step diffusion sampler into a few steps to reach real-time generation, released as Flash Dreams.
- [[Long-Tail Scenario Generation]] — synthesizing rare, hard events (accidents, extreme weather, an elephant on the road) that were never recorded, using knowledge retained from internet-scale pre-training.
