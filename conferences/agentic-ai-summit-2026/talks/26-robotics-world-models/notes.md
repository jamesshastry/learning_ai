---
type: Talk Notes
title: "Robotics & World Models"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "26"
track: plenary
session_type: panel
video: https://youtube.com/watch?v=tnSIPC2hERU
tags: [world-models, robotics, vision-language-action, reinforcement-learning, sim-to-real, autonomous-driving, embodied-ai, synthetic-data]
timestamp: 2026-08-13T00:00:00Z
---

# Robotics & World Models

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Video:** [YouTube](https://youtube.com/watch?v=tnSIPC2hERU)

## TL;DR

A closing plenary panel of robotics and world-model researchers (panelists addressed on stage as Anastasis, Sergey, Jim, Mika, and Wei, with a moderator addressed as Guru) argues over whether scaling video generation is enough to give a model real physical understanding. The optimistic position is that geometric and physical consistency emerges empirically from pixel-only scaling if you put inductive biases in the *data* rather than the architecture; the skeptical position is that video models are rewarded for producing footage that *looks* right to humans rather than for correct counterfactuals — train on good driving data and ask "what if I drive into a building," and the building will morph into a beautiful road. The panel largely rejects the "VLAs are dead, world-action models won" framing as the wrong question, reframing it as a question of data sources, model capacity allocation, and level of abstraction (system 1 motor skills vs. system 2 reasoning). On data, real-world RL is seen as the future rather than the present — imitation learning still dominates dexterous manipulation, while RL dominates locomotion — and the near-term play is building *environments* (real-world RL, real-to-sim into classical simulators like Isaac Sim, and slow-but-diverse neural simulators) rather than just collecting more data. Asked when robotics gets its "Claude Code moment" of commercial takeoff, the panel converges on roughly 2–3 years for semi-structured industrial/logistics settings and 5–10 years for the home.

## Key Takeaways

- The pro-video-scaling thesis is explicitly empirical, not theoretical: models trained purely on pixels with **no 3D priors** reach measurably good geometric consistency at scale, and the stated design rule is "introduce inductive biases in the data you're training on, not in the architecture."
- The counterargument is a reward-specification problem, not a capacity problem: a video model only has to produce output that *looks* like a good reflection of the prompt, so it "gets to choose how to set everything up" — the data that yields great-looking video is not the data that yields correct counterfactuals.
- A working definition offered on stage: a world model is **a model that predicts the next sensory state conditional on actions**. Video is just one sensor (an RGB camera); tactile, force, and other "invisible" modalities are missing from current world-model discourse.
- Jim's framing: WAMs (world-action models) suit **system 1** — fast reactive motor skills like grasping a cup, which are hard to decompose into per-frame language tokens — while frontier LLMs (Claude/Opus, GPT) are effectively **system-2 VLAs** already, since they perceive, call tools, and take actions; more people use those today than use WAMs.
- Sergey reframes the VLA-vs-WAM debate as putting model before data: the good VLAs *are* already trained on massive video in a web-scale pre-training phase, so the real question is how to productively ingest the most diverse data. Cited: Ilya Sutskever's line that **"inductive bias is training data in disguise"** — its effect is large at small scale and dissolves at scale.
- Language is a poor supervision signal for some domains: for racing and table tennis, the relevant knowledge is **procedural, not declarative** (the "learning to ride a bike" distinction). And vision isn't always available at deployment — you can't render 20 viewpoints for 20 racing agents on a PlayStation because the compute goes to rendering for the player.
- Current empirical split on real vs. synthetic: RL-based methods can dominate **locomotion and whole-body tracking**, while **behavioral cloning / imitation still dominates dexterous manipulation** because high-fidelity synthetic physics and good reward functions are both hard there. In autonomous driving, production end-to-end stacks lean on real-world data with synthetic data used mostly in post-training.
- Real-world RL matters most for the **last gap** — going from a 98% successful policy to 100% — where domain gap makes everything need to line up; but that's a future state, not today's, and it becomes powerful once robot fleets are as plentiful as cars on the road.
- Jim's three-option framework for robotics environments: (1) real-world RL (perfect physics, expensive), (2) classical simulators like Isaac Sim, where the bottleneck is **assets and tasks, not simulation speed** — solvable via real-to-sim scanning, and (3) video world models as **neural simulators** — slow, but with as much diversity as the model can afford.
- Commercial-takeoff estimates: 3 years (Wei), 3 years (Sergey, "picked in advance"), 2 years to industrial/warehousing/manufacturing (Mika), 2030 earliest with "more robots than iPhones" by 2035 and all of robotics solved by 2040 (Jim), and 2–3 years for narrow logistics/factory but 5–10 for autonomous household operation (Anastasis). A non-technical upper bound: in large Japanese manufacturers ~60% of the workforce is 50 or older, so it must be solved within 10 years.

## Detailed Notes

### 00:02 — Framing: skip the definitions, go to the disagreements

The moderator opens by deliberately refusing the usual "what's your definition of a world model" round-robin, noting it would eat twenty minutes. Instead he says he listened to all of the day's talks and picked out points where the panelists hold "perhaps not disagreement but slightly different stances," and structures the panel as a discussion rather than a sequential Q&A.

### 00:40 — Does generating video give you physics for free?

The first fault line is Anastasis's thesis that generating video induces an inherent understanding of physics inside the model. He defends it as an empirical conclusion from scaling: measure performance on physics-related tasks as you scale, and it goes up. His team's methodological commitment is that inductive biases belong in the training data, not the architecture — they intentionally learn everything directly from pixels with no 3D priors, and at sufficient scale they observe good, measurable geometric consistency. He sees no fundamental reason that trend stops.

A panelist pushes back by first supplying the definition the moderator banned: a world model predicts the next sensory state conditional on actions. Under that definition video is merely convenient — it is one sensor, an RGB camera — while a real robot has several cameras plus tactile, force, and other "invisible" modalities. Video is abundant and easy to scale, "but that's not the full story."

### 02:52 — The counterfactual objection

Sergey supplies the sharpest critique. It is easy to reach a state where a video looks compelling to humans without the model being able to simulate the counterfactual physics you actually care about. Given a prompt, the model isn't obligated to predict what a real physical system would do — it only has to produce something that reads to a human as a good rendering of the prompt, which means *the model gets to choose the setup*. Planning for real action removes that freedom: you must handle the actual situation and the actual plan. He grounds it in a concrete failure mode: train on really good driving data, then ask what happens if you drive into a building, and the model will morph the building into a beautiful road and drive happily down it — people have run this and that is exactly what happens. His conclusion is not that video models can't do physics, but that "you have to be very careful not to let it fool you."

### 04:27 — "The era of VLAs is over" — VLA vs. world-action models

The moderator puts the provocation to Jim: is VLA dead and is it all WAM going forward? Jim's answer is that it depends on the level of abstraction. Using the system-1/system-2 split, WAMs are promising for system 1 — physical common sense like grasping a cup resists being described frame-by-frame in language tokens. But for system 2, he argues that Opus and the GPTs *are* VLAs: agentic models that perceive, call tools, and take actions, and more people use them today than use WAMs. This connects to the "agentic scaling" argument from his own talk. Neither replaces the other; the abstraction level decides.

Sergey calls it slightly the wrong question for a researcher to ask themselves, because it puts model before data. The key to a good foundation model is productively ingesting lots of diverse data; the VLAs that are actually good are already trained on huge amounts of video in web-scale pre-training that builds the understanding backbone. Quoting Ilya Sutskever — "inductive bias is training data in disguise" — he notes inductive bias matters at small scale and dissolves at large scale, so the pragmatic move is to leverage as many data sources as possible and be flexible about what outputs the model produces.

Mika adds two domain-grounded points. First, for racing and table tennis, language carries very little of the relevant information — invoking the cognitive-science distinction between declarative and procedural knowledge, you have to actually do it and learn the physics, as with riding a bike. Second, vision isn't always affordable at deployment: shipping a game with 20 racing agents, you cannot render 20 viewpoints on a PlayStation because compute is reserved for rendering the player's view. So it's not a yes/no question — it depends on domain, task, and downstream application. Large foundation models capturing visual and language knowledge help, but you still need to distill down to what you ship.

Anastasis closes the segment by noting broad convergence toward **omni models** predicting visual, audio, and text modalities jointly. Given that, the question is not architecture but specialization: is the pre-training data mix biased toward low-level motion planning or high-level reasoning? What matters is where you dedicate the model's capacity.

### 09:41 — How much robot skill must come from the physical world?

Wei separates by application. In autonomous driving, the quantities that matter — behavior and the visual modality — are relatively easy to scale from real-world data and inject into a synthetic world, and today's leading production end-to-end stacks mainly use real-world data with synthetic data confined to post-training, though he expects large-scale synthetic data to matter more for robustness and safety. On the robotics side, RL-based methods are useful and even dominant for locomotion and whole-body tracking, but for complex dexterous manipulation it's hard both to build a high-fidelity synthetic world capturing the key physics attributes and to define a good closed-loop reward — so behavioral cloning and imitation still dominate.

### 11:41 — Supply side vs. demand side, and the last 2%

Sergey splits the question into supply and demand. Today robotics is in a "bootstrap stage," working out what it takes for end-to-end learned models to be good enough to be used at all. But eventually there will be as many robots deployed as vehicles on the road, generating plentiful data from autonomous interaction — at which point real-world RL becomes tremendously important. Separately, as imitation learning improves, the binding challenge becomes bridging the last gap: 98% success to 100%. There the domain gap is decisive because everything has to line up ideally, so real-world RL will be needed there too. He's explicit that this is the future, not the present state.

### 13:23 — Environments, not just data: the three-option framework

Jim opens with "great scientists invent, greater scientists copy" and says he studies what the LLM RL community is doing: they are no longer just creating data, they're creating *environments* — acquiring millions of coding environments and running RL in them, which is how today's Gemini- and GPT-class models got where they are, through RL rather than imitation. Robotics should do the same. Option one is RL in the real world (he credits Sergey and Physical Intelligence), where the physics is perfect by construction. Option two is classical simulators like Isaac Sim, where the bottleneck is *not* simulation speed — simulation is very fast — but assets, environments, and tasks, which historically required armies of artists; he sees **real-to-sim** recipes that automatically scan the world and transport it into a classical simulator as super promising, giving you data-driven content plus a fast classical physics solver. Option three is the video world model used as a **neural simulator**: take actions as input, generate videos and sensor states, and treat that as the environment. It runs very slowly but delivers as much diversity as the world model can afford. His conclusion is that all three will be used together, trading different types of compute against different constraints.

### 15:39 — Rapid fire: most impressive recent demo not from your own team

Anastasis picks Photon-1 from a startup he names as Induction Labs: a world model trained on screen recordings — a digital world model. Where computer-use models normally lean on substantial text supervision alongside raw UI/screen frames, this was trained essentially as a video model on screen recordings alone, and reportedly reached performance competitive with a small Gemini computer-use model at less compute. The moderator quips that this says more about the nature of screen work than anything else.

Jim picks Tesla FSD, framed as a robot millions of people already buy and use daily. Driving a Tesla over the past year he's been struck by recent versions negotiating crowded rush-hour lanes almost human-like, sometimes better than he would drive. The lesson he draws is the physical data flywheel: spin it and you get quantum-leap gains. That's why his own talk stressed making data collection **fade into the background** — non-intrusive egocentric data on humans captures dexterity without interfering with what they're doing, which is how robotics might draw a parallel to FSD.

Mika picks a world model for Rocket League (the car-soccer game), released roughly two weeks earlier, which could render four different player views *consistently* within one world. Traditional world models are "me and the world, my actions in the world"; consistent multi-view unlocks multi-agent and multiplayer futures. He argues this matters because robotics tends to think purely about task performance — lifting, screwing something — while the real world is full of other agents, human and AI, that a robot must interact with. He'd expected this 6–12 months out, so its arrival is a major stepping stone.

Sergey's pick comes with a moral. A Boston Dynamics Atlas backflip video went viral around CES; the humanoid doesn't quite stick the landing, freaks out with a weird unnatural motion, but stays upright — and people mocked it next to Unitree robots doing perfect backflips. Roboticists read it the opposite way: the recovery is the impressive part, on a **170 kg** robot far heavier and more complex than the lightweight Unitrees. The lesson: with robots the demo is never quite what meets the eye. The hard problems are generalization, handling unfamiliar situations and failures, and hidden system complexity — none of which show up in a demo reel.

Wei echoes the Tesla FSD pick, then adds an undisclosed company whose R&D car he rode: comparable performance in extremely crowded streets full of pedestrians and cyclists for **one hour with zero driver intervention**, on an onboard computer with roughly **1/7 the compute of Tesla's HW4** and a simpler sensor suite. On the robotics side he flags a Chinese startup seen at the conference booths pushing synthetic data for generalizable pick-and-place, handling near-zero-shot manipulation of arbitrary objects thrown onto a table by audience members.

### 22:03 — The "Claude Code moment" for robotics: a year, please

The moderator's closing question demands a number. He distinguishes the ChatGPT moment (the awareness moment) from what he calls the **Claude Code moment** — the first use case where commercial takeoff actually happens — and asks in what year robotics gets one.

Wei says about 3 years, gated on data-modality accumulation: not just large-scale egocentric and third-person video but the necessary physics modalities, well grounded and associated with it. Sergey also says 3 years, claiming (to laughter) he picked the number in advance, but says he doesn't know the area — the key is models general enough to radically lower the barrier to exploring applications so the community can collectively search the space. Mika starts at 3, is heckled, and revises to 2, in a **semi-structured industrial domain** — warehousing or manufacturing — arguing the technology is roughly there and the binding constraints are economics, data inputs, and deployable environments; large robots in the home are further out on safety grounds. He favors general models combined with on-site or in-simulation training. Jim gives 2030 at the earliest, more robots than iPhones by 2035, and all of robotics — personal and industrial — solved no later than 2040. Anastasis closes with wide uncertainty for household tasks: narrow enterprise logistics and factory deployment within two or three years, but autonomous home operation across many non-trivial abilities more likely 5–10 years.

Mika then offers an upper bound that is explicitly not a technical argument: in large Japanese corporations in manufacturing and other industries, roughly 60% of the workforce is 50 or older, so in 10 years they will all be gone — meaning the problem has to be solved by then. The moderator sets the panel's bounds at two to ten years and closes out.

## Notable Quotes

- "If you want to introduce inductive biases to make sure that the model learns something well, introduce those inductive biases in the data that you're training on. Don't introduce them in the architecture."
- "If you train a model on really good driving data, and then you ask what happens if I drive into a building, it'll probably produce the building morphing into a beautiful road, and you're driving happily down the road. And people have actually done this, and that's exactly what happens."
- "As Ilya Sutskever used to say, inductive bias is training data in disguise."
- "With robots the demo is never quite what meets the eye. The challenge is often not the things that you see in the demo reel. It's the degree of generalization, the ability of the system to handle unfamiliar situations and failures."

## Concepts Introduced

- [[World Model]] — A model that predicts the next sensory state conditional on actions, of which video prediction is one convenient but partial instantiation.
- [[World Action Model]] — Action-conditioned world models (WAMs) proposed as the system-1 substrate for reactive motor skills that resist description in language tokens.
- [[Vision-Language-Action Model]] — Perception-to-action models (VLAs); the panel argues frontier agentic LLMs already qualify at the system-2 reasoning level.
- [[Counterfactual Physics Fidelity]] — Whether a generative model predicts what would actually happen under a novel action, as opposed to producing footage a human judges plausible.
- [[Neural Simulator]] — Using a video world model as an RL environment: actions in, video and sensor states out; slow to run but maximally diverse.
- [[Real-to-Sim]] — Automatically scanning the real world into a classical simulator so assets, environments, and tasks stop being the bottleneck.
- [[Inductive Bias as Training Data]] — The claim that architectural priors are a proxy for data and that their benefit dissolves as scale increases.
- [[Procedural vs Declarative Knowledge]] — The cognitive-science distinction explaining why language supervision carries little information for skills like racing or table tennis.
