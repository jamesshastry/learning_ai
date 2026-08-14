---
type: Talk Notes
title: "Robot Foundation Models"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "21"
speaker: Sergey Levine
speaker_org: Physical Intelligence
track: plenary
session_type: talk
video: https://youtube.com/watch?v=qLgGYhZJkVs
tags: [robot-foundation-models, vision-language-action, test-time-compute, multimodal-reasoning, reinforcement-learning, world-models, generalization, embodied-ai]
timestamp: 2026-08-13T00:00:00Z
---

# Robot Foundation Models

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Sergey Levine (Physical Intelligence)
**Video:** [YouTube](https://youtube.com/watch?v=qLgGYhZJkVs)

## TL;DR
Sergey Levine argues that the gap between impressive robot demos and robots that follow arbitrary prompts is not raw motor competence but *problem specification*: real prompts ("I've got guests coming this evening") describe whole jobs, require planning, grounding in personal context, and generalization to unseen objects and appliances. His proposed fix is test-time compute for embodied models — letting a robot foundation model think before acting — where reasoning does double duty: it solves harder problems *and* rewrites unfamiliar tasks into pieces that lie in-distribution relative to the robot's training data (e.g. falling back on web-pretrained object localization). Reinforcement learning on those thoughts further closes the distribution gap by teaching the planner to "spoon-feed" commands the robot can actually execute, which off-the-shelf VLMs like Gemini cannot do because they don't know the robot's competence boundary. Finally, thinking need not be in text: intermediate *images* are a better abstraction for spatial problems, and Physical Intelligence's π0.7 vision-language-action model folds a lightweight world model into decision-making so it reasons in language and images simultaneously. A live demo shows π0.7 learning to operate a never-trained-on air fryer purely from verbal coaching — no ground-truth actions, only fine-tuning of the thinking process.

## Key Takeaways
- The bottleneck for useful robots is prompts that specify an entire *job* rather than an atomic task; "I've got guests coming this evening" requires planning, skill generalization, and grounding in what the robot knows about you and your home.
- Test-time compute in robotics has a less obvious second benefit beyond solving harder problems: it decomposes an unfamiliar problem into steps that are more **in-distribution** relative to the robot's training data.
- A concrete instance: rather than trusting its action output on an unfamiliar object, the model's reasoning trace decides to emit a **spatial coordinate**, leaning on web-scale pretraining for object localization to absorb the visual distribution shift. In the "make the blue block the only thing on the plate" demo, the reasoning trace also handles *semantic* appropriateness (put the toy sushi in a sensible container, not on the table), and is refreshed every few seconds during execution.
- Reinforcement learning on thoughts curates the task specification: it proposes multiple textual sub-commands and picks the one the robot is most likely to succeed at.
- Off-the-shelf VLMs are poor robot planners because they don't model the robot's capabilities — Gemini simply relays "put the hammer on the plate" and the robot fails; the RL-trained thinker instead says "move a little to the left so it's right over the hammer," reducing the next step to one obvious option.
- Thinking can happen in non-text modalities: generating an intermediate *image* of what progress would look like, then conditioning the policy on that imagined image, benefits directly from internet-scale language-image pretraining.
- π0.7 is a large-scale vision-language-action model with a lightweight world model built into its decision loop, reasoning in language and images before grounding down to actions.
- The air fryer demo shows verbal coaching as a supervision channel: the appliance was deliberately excluded from training, the actions during coaching are the robot's own (not ground truth), and only the thinking process is fine-tuned — yet reliability improves markedly.
- Long-run target prompts look like standing instructions ("You're a robot butler, clean the house at 6:00 p.m., do my laundry on Saturdays") that may take weeks of operation to fulfill.

## Detailed Notes

### 00:03 — Motivation: LLMs that talk vs. embodied systems that act
Levine opens with a joke that lands on the thesis: he came home tired and asked his favorite LLM to clean the house, fold the laundry, and make dinner. It obliged with a list of things he should do himself. What he wants instead is a foundation model sitting inside a robot that can actually execute. Robot foundation models are a young but fast-growing area; Physical Intelligence has worked on them for over two years, with results like a robot pulling espresso for 13 hours straight and assembling boxes in a factory, alongside strong work from other companies and academia. Rather than parade demos, he chooses to zoom in on one technical obstacle behind the question: given all these results, why aren't robots following arbitrary prompts around us today?

### 01:33 — Atomic tasks vs. whole jobs
Research-grade robot learning typically evaluates commands like "put the corn in the pot" (from the Bridge dataset). That works, but it isn't the target. The target is a robot that cleans your house given the prompt "I've got guests coming this evening" — a prompt specifying a whole job, not an atomic task. Meeting it requires making a plan, generalizing skills to new contexts, and interpreting the command *in context*: how you read "guests are coming" depends on what the robot knows about you and your home. (His slides drop out mid-point; he recovers with the observation that the interpretation "does depend on the people in this room.") The upshot is a large amount of grounding and problem-solving sitting above the single-task layer.

### 02:48 — Test-time compute as distribution-shift machinery
In LLMs, test-time compute solves complex problems by generating more tokens and thinking harder. Levine highlights the less obvious benefit: it can break an unfamiliar problem into more familiar pieces. A robot that has never heard "I've got guests coming" can still process the phrase semantically and reduce it all the way down to "pick up this T-shirt." Applied to robot foundation models — work his group started years ago — the model going from observation to action can decompose the task into bits more in-distribution relative to other parts of its training data. His example: "I've never picked up this object, but I have localized objects in images during web-scale pretraining, so let me use localization as a stepping stone."

### 03:59 — Demo: "make the blue block the only thing on the plate"
A deliberately research-grade task chosen to isolate the phenomenon. Something (a toy sushi) already sits on the plate, and the correct response must be both physically valid and semantically sensible — you don't dump the sushi on the table, which would be unsanitary; it belongs in an appropriate container. The reasoning trace handles that, and further recognizes the sushi may be visually unfamiliar, so it outputs a spatial coordinate rather than relying on the action output to absorb the visual distribution shift. At run time the thinking trace is regenerated every few seconds based on what is happening in the scene.

### 04:51 — RL on thoughts: curating the specification
Thinking models are strongest when the thoughts themselves are optimized with reinforcement learning. Here RL plays a dual role: it curates the task specification, converting it into something more familiar relative to the robot's training data. Concretely, the system can propose several textual commands decomposing a high-level prompt and select the one the robot is most likely to succeed at. In the demonstrated comparison, the task is "put the hammer on the plate" — a badly out-of-distribution request. An off-the-shelf VLM (Gemini) has no model of the robot's competence and simply restates the command; the robot doesn't know what a hammer is or how it goes on a plate, and fails. After RL, the model spoon-feeds intermediate steps — "move a little to the left so that it's right over the hammer" — so that by the time it says "put it on the plate" there is effectively only one action available. RL bridges the distribution gap.

### 05:54 — Thinking in other modalities
Language is not always the right medium for thought. Cooking a recipe suits step-by-step language; rock climbing does not — you don't think "move my arm 37 cm to the left," you think spatially about locations and about what things will look like in the future. Levine points to earlier, more research-oriented work on instruction following in which the instruction is decomposed not into text but into an intermediate *image*: imagine what the scene would look like after making progress, treat that as the thought, and condition the action on it. This works well precisely because image generation can be pretrained on internet-scale language-image data, letting the robot imagine substeps.

### 06:49 — π0.7: multimodal thinking at scale
Bringing this back to large-scale systems, Levine describes recent Physical Intelligence work on models that think in multiple modalities — a feature of the π0.7 model, a large-scale vision-language-action model that incorporates a lightweight world model into its decision-making. It reasons about a task in language *and* in images, then grounds all of it into actions.

### 07:16 — Air fryer demo: coaching the thinking process
Lucy teaches the robot to use an air fryer that was intentionally excluded from training, so the appliance is unseen and must be generalized to. Out of the box, told to air fry the sweet potato, the robot succeeds but slowly and with visible fumbling. Adding a little supervision makes it much more reliable — and crucially the supervision is not in actions: Lucy talks to the robot in words, explaining the task step-by-step, which adds data of images paired with language. The actions during coaching are the robot's own, not ground truth; the coaching is used to fine-tune the thinking process, essentially teaching the robot *how to think*. Afterward the playback shows model-generated language thoughts on top with generated image thoughts underneath, and the sweet-potato task runs reliably.

### 08:37 — Takeaways and outlook
Reasoning models let robots generalize better and follow more complex prompts, which Levine expects to matter enormously as target prompts grow to standing instructions like "You're a robot butler, clean the house at 6:00 p.m., get dinner ready, do my laundry on Saturdays" — prompts whose fulfillment may span weeks of operation. Thinking need not be text; the physical world is complex and the modality should fit the job, with multiple modalities usable simultaneously to reason at the right level of abstraction (language for following a recipe, imagined imagery for figuring out where your hand goes to push a new appliance's button). Together these give both a way to solve harder problems and a way to transfer knowledge from sources represented in other modalities. He closes by thanking his students at UC Berkeley and his colleagues at Physical Intelligence.

## Notable Quotes
- "What I'd really like is so that next time, when you have a request like this, there is an embodied system, a foundation model sitting in a robot, that can actually do it, and not just spit out a bunch of text at you about what you should spend your evening on."
- "The prompt is not like pick up these shirts and put them in the hamper. The prompt is, I've got guests coming this evening."
- "Gemini doesn't know what the robot can or can't do, so it says, 'Yeah, like go ahead and put the hammer on the plate.'"
- "The physical world is complex, and you should use the right modality for the job."

## Concepts Introduced
- [[Robot Foundation Model]] — A large pretrained model embodied in a robot that maps observations and open-ended language prompts to physical actions.
- [[Embodied Test-Time Compute]] — Spending extra inference-time reasoning in a robot policy, both to solve harder tasks and to rewrite unfamiliar ones into in-distribution steps.
- [[In-Distribution Task Decomposition]] — Breaking a novel command into substeps that resemble the model's training data, e.g. falling back on web-pretrained object localization.
- [[RL-Optimized Thoughts]] — Using reinforcement learning to train the reasoning step to emit sub-commands the robot is most likely to execute successfully.
- [[Image-Based Thinking]] — Generating an intermediate image of the desired future scene as the model's "thought," then conditioning action prediction on it.
- [[Vision-Language-Action Model]] — A model architecture jointly consuming images and language and emitting robot actions; π0.7 is Physical Intelligence's large-scale instance.
- [[Verbal Coaching Supervision]] — Improving a robot by talking it through a task, fine-tuning only its thinking process with no ground-truth actions.
