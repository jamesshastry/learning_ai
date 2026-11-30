---
type: Talk Notes
title: "Designing the Product That Can Do Anything"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "19"
speaker: Brian Ringley
speaker_org: Boston Dynamics
session_type: talk
video: https://youtube.com/watch?v=72m2hpP-Zo0
tags: [ai-product-design, humanoid-robots, robot-learning, behavior-cloning, vision-language-action, teleoperation, agent-evaluation, embodiment-gap, industrial-automation]
timestamp: 2026-11-29T00:00:00Z
---

# Designing the Product That Can Do Anything

**Conference:** Config 2026 (Figma)
**Speaker:** Brian Ringley (Boston Dynamics)
**Video:** [YouTube](https://youtube.com/watch?v=72m2hpP-Zo0)
**Format:** ~21 min talk

## TL;DR
Brian Ringley, a designer on Boston Dynamics' electric Atlas humanoid, argues that a general-purpose humanoid is **an economics breakthrough rather than a technology breakthrough**. One hardware investment, programmed entirely in software, turns every bespoke factory automation problem into a software problem. That shifts the design challenge to a strange new place. When users can talk to software, the line between author and end user disappears and every application becomes "infinitely extensible", which leaves the designer with an *application scaling problem* (10,000 different apps) and no UI precedents to draw on. Ringley walks the stack from the bottom up. On the hardware side, the head and face exist to signal attention and intent, and the body deliberately avoids looking human so it reads as industrial equipment. Above that sit RL-trained locomotion transferred sim-to-real, then behavior-cloned manipulation, which looks purposeful but has no semantic knowledge. On top is a hierarchy of VLMs, VLAs and an agent harness ("agents all the way down") that has to understand the world before it can drive the control policy. The most useful lessons for AI product design are about **data and evaluation interfaces**. VR teleoperation, where the demonstrator "becomes the robot", raises new input problems: your gloved hands are recording data, so how do you press a button? To evaluate the high-level agent's world knowledge and task decomposition, he strapped a camera to his forehead and gave the agent a system prompt telling it that it was a cube-stacking robot that might see human arms. That gave him a cheap, robot-free eval rig built as a throwaway web app. He frames all of this against the **embodiment-gap data pyramid**: robot-collected data is high-fidelity but expensive, internet video is cheap but has a large embodiment gap, and touch and interaction can't be fully learned from pixels. The end state is the **software-defined factory**, where the factory itself becomes the robot.

## Key Takeaways
- **The humanoid is an economics play.** Many humanoid tasks could be done by traditional automation, but building bespoke hardware for every gap isn't economically viable. One general machine plus software makes those gaps worth filling.
- **"Can do anything" has an asterisk.** Every design decision in the talk targets real industrial work (automotive part sequencing with Hyundai), not general household use.
- **Designers still own both problems.** The customer gets "just a software problem", but Boston Dynamics still has to design a morphology for interactions nobody can predict *and* a generalized behavior and skill layer.
- **The head and face are a communication channel, not a sensor requirement.** The robot has 360-degree perception, so the head isn't needed for seeing. It exists because when the robot looks at you, you know it has registered you. When it looks at a workpiece, you can anticipate its next move. Gaze makes the robot legible and safe.
- **Don't make it look human, on purpose.** Atlas should read as industrial equipment, a useful tool, so it doesn't trick anyone into treating it as a person. It is also free to exceed human range of motion.
- **Simplify, repeat, use symmetry, modularize.** The body uses only two actuator types, so arms and legs look alike. Joints have no "front" and rotate continuously, which makes the robot cheaper to manufacture and lets efficient, emergent motions appear.
- **Hardware alone doesn't make a product.** The lesson from commercializing Spot and Stretch: best-in-class hardware fails unless it is also cost-effective and reliable.
- **Natural language collapses the author/end-user split.** Software used to be authored in an IDE and consumed elsewhere. Low-code tools blurred that line, and conversational interfaces erase it, so any application context becomes infinitely extensible.
- **The real problem is application scaling.** Once everything is software, you need thousands of applications. Prescriptive dashboards for monitoring a "pre-canned recipe" stop working, and you have to invent new kinds of software.
- **Locomotion comes from RL plus sim-to-real.** A motion example is simulated many times with reinforcement learning until the simulation matches it, then transferred to hardware. The policy checks actuator state and predicts the next state 100 times per second.
- **Manipulation comes from behavior cloning.** An expert demonstrates a task many times, a model is trained on that data, and the policy runs at 30 Hz, taking the next statistically likely actuator moves. It looks purposeful but has *no semantic knowledge* of what it is doing.
- **Semantics come from a model hierarchy.** VLMs ground images in language commands, VLAs pass that grounding down to behavior policies, and an agent harness sits on top: "agents all the way down."
- **Task exceptions require understanding.** The robot has to know what a "supplier parts container" is, what grabbing a part three versus four times means, and that a dropped part must be taken out of production.
- **Capability scales with demonstration.** "The more you demonstrate, the more generally capable the robot becomes." That moved the design team from web apps into VR.
- **VR teleop UX is about embodiment.** The more the demonstrator forgets they are themselves, the more natural their motion and the better the training data. But when every motion drives the robot and gets recorded, traditional input such as button presses becomes a design problem.
- **Evaluate the agent without a robot.** A head-mounted camera, a system prompt ("You are a cube stacking robot. You might look down and see human arms. Don't worry about that.") and a quickly invented web app test whether the agent can break an instruction into discrete steps.
- **Robotics lacks an internet-scale corpus.** LLMs had all text ever written. The physical world has no equivalent, so teams have to mix and match software and hardware data-collection techniques.
- **The embodiment-gap pyramid trades fidelity for cost.** Data from the target robot has no embodiment gap but is expensive because robots should be doing real work. Data further down the pyramid (eventually all internet video of people doing tasks) is cheap but has a growing gap. Touch and interaction can't be fully learned from pixels.
- **The end state is the software-defined factory.** Humanoids fill the gaps alongside traditional automation, in heterogeneous fleets orchestrated by manufacturing execution systems. "It's the factory itself that becomes the robot."

## Detailed Notes

### 00:56 — Framing: the product that can (almost) do anything
Hosts introduce Ringley from Boston Dynamics as working on designing interfaces "to teach robots about the world." He opens with Atlas, "a generally capable humanoid robot, a doer of things," then immediately adds the asterisk: the current focus is industrial, and every decision in the talk is predicated on making Atlas do real factory work.

### 01:51 — Why a humanoid: economics, not technology
In robotics circles, people either see humanoids as the only viable way forward or as an over-engineered solution in search of a problem. Ringley concedes that many target tasks *could* be done with traditional industrial automation. The catch is that solving every application with bespoke hardware isn't economically viable. A single investment in Atlas, with everything programmed in software, "turns every application problem into a software problem." Hence: **the humanoid is an economics breakthrough**. For the design team, the work splits into three layers: a morphology that generalizes across unpredictable interactions, a general behavior and skill set on the robot, and a way for users to communicate which skills they want and assemble them into repeatable industrial applications.

### 03:29 — Hardware design: does it need a head?
"Question everything." The cameras could sit anywhere, and the robot already has 360-degree peripheral vision, so why have directionality or a face at all? The answer is social: the robot works alongside factory workers, and humans communicate through faces. If the robot looks at you as you approach, you sense that it recognizes your presence and will behave safely. If it looks at a workpiece, you can anticipate its next movement. **The face buys predictability.**

### 04:43 — Not a person, and not limited to one
Head, two arms, two legs: the classic humanoid form, but intentionally not human-looking. "We're not trying to trick you." The goal is for people to read Atlas as industrial automation equipment. And there's no reason to cap it at human ability, so the targets are superhuman strength, mobility, dexterity, flexibility, range of motion and perception.

### 05:26 — Lessons from Spot and Stretch: simplify and modularize
Boston Dynamics has commercialized Spot (quadruped, industrial inspection) and Stretch (warehouse logistics). The lesson is that best-in-class hardware doesn't matter unless the product is also cost-effective and reliable. The method is to simplify, repeat, use symmetry and modularize. Atlas's body uses only two actuator types, so upper and lower limbs look alike and parts can be swapped. Limbs have no notion of front: elbows and knees invert and joints rotate infinitely, so the robot can take whatever motion is most efficient and produce emergent behaviors that software can build on.

### 06:40 — Users, Orbit, and the collapse of the author persona
Boston Dynamics' software platform **Orbit** manages industrial applications powered by its robots. Users want to re-task robots through it, but historically robot software has been locked down and workflow-oriented: this robot does this task. Ringley traces the long arc of software personas. An *author* works in an IDE and packages something for an *end user* in a separate environment. Decades of low-code and no-code experiments blurred that split and moved extensibility into the application itself. That exposes the real issue, an **application scaling problem**: "now I need to make 10,000 different software applications." His answer: you can talk to your software now, so there is no longer a meaningful distinction between author and end user, and "any application becomes capable of doing anything."

### 08:16 — Why existing robot UIs get thrown away
Atlas traces back to the MIT Leg Lab in the 1980s, and the Atlas project started properly in 2013. Ringley has worked on commercializing the electric Atlas for several years. Typical fleet software is prescriptive: monitor fleet health, check that robots are online and the network is working, confirm each robot is where you think it is and doing the right thing. That is monitoring a pre-canned recipe, and "none of that stuff works anymore." You throw out the Figma workspace because you have to invent new types of software.

### 09:28 — Layer 1: balance and locomotion via RL
It has two legs, so it has to stay balanced. The team provides a motion example and uses reinforcement learning, simulating many times until the simulation matches the example, then transfers the result to hardware. At 100 Hz the robot checks its actuator state and predicts its next state. The result is natural walking, mobility and backflips ("why spend your one precious life working on robots if you don't get to make them do backflips?").

### 10:14 — Layer 2: dexterous manipulation via behavior cloning
Standing up isn't enough. Whole-body mobility has to be combined with manipulation, centered on the hand: pick a part from a location, form a grasp, carry it, place it. "Our reality is just a series of picks and a series of places." Training uses behavior cloning: an expert demonstrator repeats a task many times, a model is trained, and the policy is deployed. In a similar environment, at 30 Hz, it asks what it is seeing and what state its body is in, then takes the next statistically likely actuator moves. The key failure mode: **it looks like it knows what it's doing, but it has no semantic knowledge**, and we still need to talk to it.

### 11:44 — Layer 3: semantics and "agents all the way down"
The robot needs concepts like "supplier parts container," part counts (grab three versus four times) and **task exceptions** (a part dropped on the floor must be taken out of production). This comes from a relationship between models. Vision-language models associate images with language commands. Vision-language-action models pass that information to the behavior-policy models, which then carry out the behavior. Even so, the first shippable skill is narrow ("all it does is automotive sequencing right now"). The way out is to demonstrate more, because generality grows with demonstrations.

### 13:00 — VR teleoperation: becoming the robot
Collecting more demonstrations pushed the team from web apps into virtual reality. The demonstrator's goal is to embody the robot: the more you forget you're you, the more natural your motion and the higher the data quality. The flow: put on the headset, see pass-through (your body here, the robot over there), then "engage" and become the robot, standing inside a photosphere of what the robot sees. The rig includes headset, chest trackers, wands, foot trackers, and optionally gloves for finger tracking. Gloves create the core UX problem: **when every motion controls the robot and becomes training data, how do you do traditional input?** (They joked about tongue-clicks, since the robot has no tongue "yet," and are not doing that.) The output is proprioception (where the limbs are) paired with perception (what the robot sees), which trains the pixels-to-torque model.

### 15:02 — Evaluating the agent's world knowledge
Teleop builds skills, but users still talk to the robot through the top-level agent harness and software infrastructure that make tasks automatic and repeatable. That agent has to understand the world before it can hand instructions to the control policy, so the team needed a way to **test its knowledge and its ability to break a task instruction into discrete steps** for the behavior policy. With no UI/UX precedent, Ringley asked, "what if I was the robot?" He put a camera on his forehead, used MagnaTiles as the task, and wrote a system prompt: *you are a cube-stacking robot; you might look down and see human arms; don't worry about that; keep stacking.* (His wife helped by posing her arms.) He built a "weird little web app" just by having a conversation, and the team actually uses it. It needs no robot and no simulation machine, only a head-mounted camera and a web app, and it exercises the agent layer so that layer can pass better instructions down to the robot.

### 17:18 — No internet-scale corpus for the physical world
All this contortion happens because robotics lacks the internet-scale text corpus that ChatGPT had. LLMs benefited from being able to consume every book and the whole internet; the physical world is more complicated. Ringley frames that as an opportunity: designers get to mix and match interaction techniques, some software-based and some creative hardware hacks.

### 17:57 — The embodiment-gap data pyramid
At the top of the industry's classic pyramid there is no embodiment gap, because data comes off the same hardware that will run the policy. That data is high quality but expensive, since robots should be doing real work rather than collecting data. Moving down the stack, the embodiment gap grows and data gets cheaper. Eventually the community will scrape every video frame on the internet, find every instance of a person moving to achieve a task, and build an internet-scale model. Even that won't be enough: tactility and interaction can't be fully understood from pixels, so the sources have to be mixed.

### 19:04 — The software-defined factory
Why do this? Boston Dynamics is deploying with Hyundai in manufacturing facilities, finding edge cases where automation helps but custom hardware doesn't pay off. The generalized hardware makes those cases viable software problems. The vision is agile mobile humanoids filling gaps alongside traditional automation, in heterogeneous fleets orchestrated by manufacturing execution systems: the **software-defined factory**, where "it's the factory itself that becomes the robot." He closes by asking the audience to picture what this year's software advances mean for hardware and robotics: "the next time you see me up here, there won't be an asterisk on the talk."

## Notable Quotes
- "The humanoid robot isn't a technology breakthrough, it's an economics breakthrough." [02:38]
- "There is no longer really any meaningful distinction between an author persona and an end user persona, and any application context becomes infinitely extensible." [07:58]
- "It looks like the robot has some sense of what it's doing, but it has no semantic knowledge of what it's doing." [11:24]
- "You are a cube stacking robot. You might look down and see human arms. Don't worry about that." [16:23]
- "The humanoids are a means to an end... It's the factory itself that becomes the robot." [19:56]

## Concepts Introduced
- [[General-Purpose Humanoid Robot]] — one generally capable machine (Atlas) re-tasked through software instead of bespoke hardware per task
- [[Humanoid Economics Thesis]] — a humanoid turns every application problem into a software problem, which makes automation gaps viable
- [[Robot Gaze as Intent Signal]] — head and face orientation tell nearby workers the robot has noticed them and what it will do next
- [[Tool-Not-Person Robot Styling]] — deliberately non-human appearance so the robot reads as industrial equipment
- [[Author-End User Persona Collapse]] — natural-language interfaces erase the split between software authors and end users
- [[Application Scaling Problem]] — a general platform needs thousands of apps, which breaks prescriptive, recipe-style UIs
- [[Behavior Cloning]] — training manipulation policies from many expert demonstrations, with no semantic understanding
- [[Hierarchical Robot Agent Stack]] — agent harness, VLM and VLA layered over behavior policies ("agents all the way down")
- [[Vision-Language-Action Model]] — passes language-grounded visual understanding down to behavior policies
- [[Task Exception Handling]] — recognizing and recovering from off-nominal events such as a dropped part
- [[Teleoperation]] — VR whole-body teleop in which the demonstrator "becomes the robot" to collect training data
- [[Human-as-Robot Proxy Evaluation]] — testing the agent's world knowledge and task decomposition with a head-mounted camera and a role-play system prompt
- [[Embodiment Gap]] — mismatch between the body that generated the data and the robot that runs the policy
- [[Robot Data Pyramid]] — the trade-off between costly, gap-free robot data and cheap, high-gap internet video
- [[Software-Defined Factory]] — heterogeneous fleets orchestrated by manufacturing execution systems, so the factory becomes the robot

## Connections to Other Talks
- **14 Own the Loop: How Designers and Researchers Win with AI Evals (Setor Zilevu, Figma):** designers building eval tooling. Ringley's head-camera rig is an extreme example of a designer inventing an eval harness for an agent.
- **17 Design for the Future of Apps (Craig Labenz, Google):** both argue that conversational, extensible software dissolves fixed app boundaries. Ringley's author/end-user collapse is the robotics version.
- **10 Designing in the Age of the 10x Engineer (Andy Zhang, Google) and 07 Figma Deep Dive: Make:** the "weird little web app" built by conversation is vibe-coded internal tooling put to real use.
- **02 Figma Deep Dive: Agents:** agent harnesses and hierarchical delegation, here grounded in a physical control stack.
- **cs4756 (Cornell Robot Learning):** behavior cloning, imitation learning, RL, sim-to-real, teleoperation and the embodiment gap are covered there in technical depth.
- **cs224r (Deep RL)** and **cs329a (agents):** RL foundations, and agent harness design for the top of the stack.
- **cs347 (HCI):** legibility and predictability of autonomous systems, and end-user programming (low-code to natural language).
- **agentic-ai-summit-2026:** embodied-agent and robot-foundation-model talks extend the VLA discussion.

## Open Questions
- How do you design discrete input (confirm, pause, abort) for a VR demonstrator when every body motion is recorded as training data?
- How well does the human-as-robot proxy eval predict performance on the real robot, given the embodiment gap in viewpoint, arm geometry and reach?
- With no author/end-user split, how do industrial customers verify and certify behaviors that factory-floor users compose in natural language?
- What do the "new types of software" for fleet management look like once prescriptive recipe dashboards stop working: exception queues, intent review, something else?
- How should data from different levels of the pyramid be weighted, and which tactile or interaction signals can never come from internet video?
- Does gaze-based legibility hold up in dense, noisy factory settings, or does it need extra signalling channels such as lights or sound?
