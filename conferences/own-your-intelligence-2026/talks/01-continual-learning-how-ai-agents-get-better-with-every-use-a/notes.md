---
type: Talk Notes
title: "Continual Learning: How AI Agents Get Better With Every Use"
conference: own-your-intelligence-2026 Own Your Intelligence
organization: Sequoia Capital
talk_id: "01"
speaker: Arjun Karanam
speaker_org: Trajectory
session_type: workshop
video: https://youtube.com/watch?v=eYrMF9Cht8A
tags: [continual-learning, online-learning, traceability, evals, agent-harness, feedback-signal, differential-privacy, post-training]
timestamp: 2026-08-24T00:00:00Z
---

# Continual Learning: How AI Agents Get Better With Every Use

**Conference:** Own Your Intelligence (Sequoia Capital)
**Speaker:** Arjun Karanam (co-founder, Trajectory) — presented with co-founder Ronak
**Video:** [YouTube](https://youtube.com/watch?v=eYrMF9Cht8A)
**Format:** ~14 min talk + Q&A — the closing session of the event

## TL;DR
Karanam's framing: models are improving fast, but on **one axis — IQ**. Talking to them always feels like their first day on the job. Having Terence Tao in your pocket is great, but Terence Tao on day one at an accounting firm isn't the best accountant there; give him a few days or years and he would be. The orthogonal axis is **experience**, and the **experience gap** is what Trajectory exists to close. The raw material already exists: enormous volumes of agent-generated tokens representing real work that people act on — and then throw away. That discarded interaction data is the signal to learn from, exactly as humans learn. His pipeline has four stages: **traceability** (capture the interactions), a **model spec** (research on extracting user interactions into reward and traces into an exact spec of what you want the agent to do), and then two update surfaces — **models** (RL over full long traces, algorithms like SDPO) and **harnesses**. The routing question between those two surfaces is a research problem in its own right: a *fact* — "this company has been delisted" — shouldn't be trained into the weights; it's context that belongs in the harness. He then structures the rest as "four wishes" for the agent ecosystem. **Traceability:** trace the entire tree including sub-agents and tool calls, not just the main action; and design your *product* to elicit feedback — thumbs up/down is incredibly noisy because with coding agents you accept everything and only realize five commits later that it broke, so it's the **corrective behavior — edits, undos, retries** — that must be elicited and captured. **Evals:** the product surface, the eval surface, and the training surface should ideally be identical; draw evals from real traffic including frontier requests users make that don't yet work; make every task **roll-out-able** (replayable), a big infra challenge; and grade through the **real production harness**, not a variant. **Harness:** most harnesses were built for year-old models where the harness's job was to stop the agent doing bad things — we're now in a "let the agents cook" world, so expose **primitives** and let the agent orchestrate rather than enforcing flows; make the agent interface match the user interface one-to-one; and make **tool responses informative** — a tool returning "Done. Finished." is confusing to the agent and offers zero training signal. **Models:** get comfortable running on open weights (harder than it sounds — 50 other security, safety, and access-provisioning considerations), and experiment with routers. In Q&A he argues continual learning should optimize *across the whole system* — models vs. harness vs. context — and that choosing manually is like deciding whether to save to RAM or disk: a scientific problem that should be solved and then abstracted away. On privacy: sample distributions from customer data and synthetically generate from them, comparing distributions to check you're on-distribution, rather than training on customer data directly. And his feedback taxonomy distinguishes signals that say *something went wrong* (a thumbs-down, a session drop-off — penalize, but you don't know what right looks like) from signals that say *what right looks like* (a retry that succeeded, an explicit correction — high confidence in the reward), cross-cut by a **hierarchy of pertinence**: a repeatedly failing tool call is globally true and should be trained into the model; one user's "never use the sub-agent" belongs in context, per-org or even per-customer.

## Key Takeaways
- **Models improve on IQ, not experience.** Every week a model leapfrogs the last, but talking to them always feels like their first day on the job.
- **The Terence Tao analogy:** having him in your pocket is great, but on day one at an accounting firm he isn't the best accountant there. Give him a few years — honestly maybe a few days — and he'd be excellent. Experience is an orthogonal axis, and more important than we think.
- **The "experience gap"** is the gap between raw capability and situated competence — the thing Trajectory is built to close.
- **The signal already exists and is being discarded.** Enormous numbers of tokens are generated by agents doing real work that people act on; often nobody even views them, and they're thrown away. That's the signal to learn from — and it's how humans get better, which in classic AI fashion is a good thing to model off.
- **Today's agents are slow, expensive, and error-prone, and they don't get better after you deploy them.** Learning agents would improve as people use them.
- **Two payoffs:** immediately, faster/better/cheaper models; more excitingly, **systems that compound with use**.
- **The four-stage pipeline:** traceability → model spec → model updates → harness updates, then deploy.
- **The model spec stage** is research on extracting user interactions and turning them into reward, and extracting traces and turning them into an exact spec of what you want the agent to do.
- **Two update surfaces, and routing between them is a research problem.** Models learn via RL over full long traces (he names SDPO). But a *fact* — "this company has been delisted" — shouldn't be trained into the model; it's context that should be available to the harness.

**Wish 1 — Traceability**
- **Trace the entire tree, including sub-agents.** Many companies trace only the main action and throw away tool calls and sub-agent runs, which makes it very hard to learn from the whole thing that was done.
- **Build your product around eliciting feedback**, which he calls the most important item on the list.
- **Thumbs up/down is incredibly noisy.** With any coding agent you just accept everything, and only five commits later realize it broke everything and go undo it.
- **Corrective behavior is the real signal:** the edits, the undos, and the retries. Both elicit them from the user and capture them.

**Wish 2 — Evals**
- **The product surface, the eval surface, and the training surface should be as close as possible** — ideally identical, with no difference between them.
- **Draw evals from real traffic** — both how people use the product now *and* the frontier things they request that aren't yet possible.
- **Make every task roll-out-able** — if a user did something, can you replay it? A big infra challenge and an incredibly helpful boon.
- **Grade through the real harness** used in production, not a variation of it.

**Wish 3 — Harness**
- **Many harnesses were designed for models from a year or eighteen months ago**, when the harness's primary function was to prevent the agent from doing bad things — good when agents randomly broke or emitted misformatted output.
- **We're now in a "let the agents cook" world.** Build the harness not to enforce specific flows but to expose the **primitives** your product has (search tools, private information), and view the agent as orchestrating those primitives.
- **Make the agent interface as close to the user interface as possible** — ideally everything a user can do in the UI, the agent can do via tool call. This makes training and continual learning far easier.
- **Make tool responses informative.** A tool call that returns "Done. Finished." sounds fine but is incredibly confusing from the agent's perspective and provides no signal to learn from — you have no idea what was actually written or read.

**Wish 4 — Models**
- **Get comfortable running on open weights**, because that's what unlocks owning your weights and continually improving on them. It's not as easy as just switching — there are ~50 other considerations from security to safety to access provisioning.
- **Experiment with model routers**, which will likely play a large role in routing intelligence to the exact capability the task requires.

**Product and philosophy**
- **Engagements start with an audit** of traceability, evals, harness, and models. For the most part there's a lot of work to be done. Trajectory also researches how to cope when the prerequisites are absent — how to learn if a customer has no evals, or if traceability is poor.
- **Owning your intelligence shouldn't be something you consult away** — it should be expertise you build yourself, because of how important it is to your product.
- **The product abstracts post-training knobs.** Post-training has "50 million things that go wrong, 50 million knobs to turn, and it's all researcher intuition"; they use an agent behind the scenes to handle most knobs and expose only the ones you need. Import a benchmark, train, evaluate, compare against your current model, deploy — about **15 minutes of actual work** excluding training time.
- **The goal: every company owns its own experience layer.**

**Q&A**
- **"Ask six researchers what continual learning is and you'll get seven answers."** You can be purist about it — only weights adapting in real time, one-shot. Trajectory's view: the intelligence your product runs on is a **system** with many components, and true continual learning optimizes across that system, updating whichever part suits the information being learned.
- **The RAM/disk analogy:** we no longer decide where in RAM or on disk to save something — that's abstracted based on what makes sense. Models vs. harnesses vs. context should work the same way. It feels wrong to be making that decision from very few priors; it's a scientific problem that can be solved and then abstracted away.
- **Privacy:** rather than training on customer data, sample **distributions** from customer data and synthetically generate your own, then compare distributions (he reaches for a loosely cryptographic mental model) to check whether your data is on-distribution — without training directly on customer data. He worked on this at Apple before Trajectory.
- **Two types of feedback signal.** (1) *Something went wrong* — someone flames the agent, thumbs-down, or drops off the session, with no follow-up. You know to penalize the behavior, but not what right looks like. (2) *What right looks like* — the agent retried and reached the correct solution, or the user corrected it explicitly. Here you're very confident about the reward.
- **A hierarchy of pertinence** cross-cuts that. Some information is globally true — a tool call repeatedly failing is relevant to everybody, so train it into the model so it gets better at using that tool. Other information — one user insisting "I never want to use the sub-agent" — should not be trained in and belongs in context, likely **per-org or even per-customer**.
- **Where continual learning matters most: frontier tasks.** People ask products for what they *expect* the product can do; they probe the edge, see it fail, and retreat, concluding it isn't good enough. (He wouldn't have dreamed of typing today's queries into Cursor two years ago.) Historically the frontier moved because models generally got better and teams pushed in targeted directions. What excites him is customers where **users ask for something the model can barely do, training teaches it, and now the user can do a thing they couldn't before** — pushing the frontier based on what users try and fail at.

## Detailed Notes

### 00:00 — Introduction
Introduced as the last talk to bring the event home. Arjun and Ronak are co-founders of Trajectory, doing research on continual learning — described as one of the hotter topics.

### 00:26 — Who they are
Trajectory is building the platform for continual learning. The team: Ronak (previously at Windsurf and Trainspeed), Michael (robotics at DeepMind), and Karanam — he notes the second-most-fun part of the job, after the mission, is doing it with his two best friends.

### 00:52 — The worldview: IQ vs. experience
Not a hot take, he says: we're living in an incredible time, with a model leapfrogging the last seemingly every week. Models are undeniably getting better — **but on one axis: IQ**. They're smarter and smarter, yet talking to them always feels like their first day on the job.

The analogy: having **Terence Tao in your pocket** is great, but Terence Tao on day one at an accounting firm is probably not the best accountant there. Give him a few years — honestly maybe even a few days — and he'd probably be really good. So there's an **orthogonal axis of experience** that matters more than we think, in conjunction with IQ. The gap between them is the **experience gap**, and closing it is the company's purpose.

### 01:58 — Where experience comes from
It's already out there. Enormous numbers of tokens are being generated by agents right now. You view them, or sometimes you don't even view them, and they get thrown away — but this is all **real work** that people then act upon. Trajectory's opinionated take is that this is a signal we should be learning from. It's also how humans get better, and in classic AI fashion, if humans do it, it's probably a good thing to mental-model off.

Today's agents are slow, expensive, and error-prone over time; you implement them and they don't get better. **Learning agents** would get better and better as people use them. Two tangible benefits: right away, much faster, better, cheaper models; more excitingly, **systems that compound with use**.

### 03:13 — The pipeline: traceability
Dovetailing off Harrison's earlier talk: it starts with **traceability**. You have to first capture these interactions — capture the experience that's currently being thrown away.

### 03:27 — The pipeline: model spec
The way they view the company: building a product for continual learning, with cutting-edge research under every component. Given all those interactions, the next piece is a **model spec** — a way to define what you want your agent to do so the agent can learn against it. The research: extracting user interactions and turning them into reward, and extracting traces and turning them into exact specs of what you want your agent to do.

### 04:04 — The pipeline: two update surfaces
Once you know what you want the agent to do, there are two surfaces.

**Models** — you want models to learn from actual interactions, using RL over full long traces. He names **SDPO** and algorithms along those lines.

**Harnesses** — and the interesting research question is *routing*: when you have good feedback from people, does it go to the harness or to the model? His example: if it's a **fact** — "this company has been delisted" — you probably don't want to train that knowledge into the model. It's context that should be available to the harness.

The product takes you from real interactions → specs of what you want the agent to get better at → better models → better harnesses → deploying those models right away.

### 05:14 — Framing: four wishes
Anyone who has built agents knows many things go wrong at every part, and each is an unsolved problem. So he frames the rest as being like Aladdin with four wishes for making the agent ecosystem better — walking through the same four categories (traceability, evals, harness, models) and describing the level agents need to reach before the exponential effects of continual learning show up.

### 06:11 — Wish 1: Traceability
**Sub-wish one: trace the entire tree, including sub-agents.** Many companies trace the main action but throw away the tool calls and sub-agent runs, which makes it very hard to learn from the whole thing that was done.

**Sub-wish two — the most important item on the list: build your product around both capturing interaction data and eliciting the right amount of feedback.** The level-one approach is thumbs up / thumbs down, which sounds amazing in theory but is incredibly noisy. If you've used any coding agent, you know you just accept everything the agent does, and it's only five commits later that you realize it broke everything and go undo it. So it's the **corrective behavior — the edits, the undos, the retries** — that both needs to be elicited from the user and captured.

### 07:29 — Wish 2: Evals
The mental model: **the product your user uses, the surface the eval runs in, and the surface training happens in should be as close as possible** — in an ideal world all the same, with no difference between them.

That implies **evals drawn from traffic** — how people are actually using your product, both what they do now *and* the things they request on the frontier that might not be possible yet, which he calls super helpful.

**Make every task roll-out-able.** A pretty big infra challenge: if a user has done one thing, can you somehow replay what they did? An incredibly helpful boon for moving forward in the agentic era.

**Grade through the real harness** — not a variation of the harness, but the real harnesses people use in production.

### 08:35 — Wish 3: Harness
**Stop building harnesses as guardrails.** Many products built their harnesses around models from a year or eighteen months ago, where the harness's primary function was to prevent the agent from doing bad things. That was good when agents randomly broke or produced misformatted outputs, but we're now very much in a **"let the agents cook" world**. He'd view harness-building as not enforcing specific flows that must be followed, but as asking what **primitives** your product has — search tools, private information — and viewing the agent as orchestrating those primitives, then letting it.

**Make the agent interface as close to the user interface as possible** — this is how they build their own product. Ideally every single thing you can do in the UI, the agent can do via tool call. That makes training and continual learning much easier.

**Make tool responses informative.** It's easy to think you just want to know the state — did the search work, did the DB write succeed — and so the tool response is "Done. Finished." That sounds fine in theory, but from an agent's perspective it's incredibly confusing, and if you're trying to train or learn off it there's no signal: you have no idea what was actually written or read.

### 10:25 — Wish 4: Models
Canonically he'd only get three wishes, but he takes a fourth. **Get comfortable running on open weights** — he wishes it were as easy as switching to an open-weight model, but anyone who has tried knows there are 50 other considerations from security to safety to access provisioning. Running on open weights is what unlocks the door to owning your weights and continually improving on top of them.

Second, referencing Gabe's earlier point: **model routers** will probably play a large role in routing intelligence to the exact capability a task requires, so experimenting with routers is his final wish cast into the world.

### 11:20 — How engagements actually go
When working with companies, the first thing they often do is **audit** these four areas. For the most part there's a lot of work to be done, so they help build it out — and it would be his dream to arrive at a company that already has much of this. Knowing they can't expect it, a lot of their research assumes the prerequisites are missing: how to overcome a customer having no evals, or how to learn from whatever signals exist when traceability is poor.

### 12:05 — Team, customers, and beta
He calls this a core research *and* product problem, is excited about the team, and notes they work with extremely frontier customers pushing the boundaries of what agents can do in production today and tomorrow.

On the beta: a core belief is that **the ability to own your own intelligence should not be something you consult away** — it should be expertise you build on your own, because of how important it is to your product. So they want a product that empowers any company to own their own models and get to continual learning from real interactions.

The demo screenshots show Harvey and the legal benchmark Gabe discussed being easy to import, and training a model made deliberately simple. He's proud of the interface because anyone who has post-trained knows there are "50 million things that go wrong, 50 million knobs to turn, and it's all researcher intuition, trademark asterisk, whatever that means." They took how their own researchers post-train, used an **agent behind the scenes to handle most of those knobs**, and exposed only the ones you need. Train a model, see how it's doing, evaluate, compare against the model you were using, deploy — roughly **15 minutes of actual work**, not counting training time.

His closing goal: **every company owns its own experience layer.**

### 14:28 — Q&A: What's the trainable object?
*Question: between model weights, harness, tools, and application layers — how do you think about and prioritize the trainable object?*

His phrase: "if you ask six researchers what continual learning is, you're going to get seven answers." You can be very pure about it — it must be like a human, only the weights adapting in real time, one-shot.

Their view: **the intelligence your product runs on is a system** with many components, and true continual learning optimizes *across* that system, updating whichever parts suit the information being learned. His analogy: when saving things, we no longer think about where in RAM or where on the hard disk — that's abstracted based on what makes the most sense. Models vs. harnesses vs. context should be treated the same way. It feels wrong to be making that decision off very little prior information. **This is a scientific problem that can be solved; let's solve it and then abstract it away.**

### 16:07 — Q&A: Privacy and customer data
*Question: speakers today stressed not training on customer data, but continual learning means learning from interactions — how do you think about differential privacy, given customer-specific data arrangements?*

He calls it an incredibly important problem, noting he worked on it at Apple before Trajectory. There are clever things you can do where you're **not training on customer data**: instead you **sample distributions from customer data and synthetically generate your own**, then — with a loosely cryptographic mental model — compare those distributions to check whether your data is actually on-distribution, without training directly off the customer data. It's central, and they're already doing interesting work here with customers.

### 17:13 — Q&A: Episodic memory and feedback types
*Question (Sid, Finch): episodic memory plays a role — if a user corrects what an agent did, we might want to update its behavior. Does Trajectory have an opinionated take?*

He reframes it as how different types of feedback affect what is learned, and offers two lenses.

**Two types of signal.** First, signals that just say *something went wrong* — someone flames the agent ("you're really bad") without following up, or gives a thumbs-down, or drops off the session. You know something went wrong but not what right looks like: you penalize the behavior without asserting a correct answer. Second, signals that reveal *what right looks like* — the agent retried and reached the correct solution, or the user corrected it explicitly. Here you're very confident about the reward you're assigning.

**A hierarchy of pertinence.** Some information is probably globally true — a tool call repeatedly failing when calling a certain tool is relevant to everybody, so that should be **trained into the model** so it gets better at using that tool. Other information — a user saying "I never want to use the sub-agent, please don't do it" — should probably **not** be trained into the model and should be left to context. He notes this is what Harvey was discussing, and that it will likely happen on a **per-org, or even per-customer, basis**.

### 19:36 — Q&A: Which tasks benefit most?
*Question: a theme today has been that some tasks warrant cheaper/open models while others need frontier closed models. Extending that to continual learning — what's the shape of problem where it really matters, versus where a statically trained model plus a harness injecting context is sufficient?*

The level-one answer is that most tasks work for continual learning, but the ones he's most excited about are **tasks on the frontier**.

His mental model of AI progress: people ask products for things based on **what they expect the product can do**. They might probe just past the edge, see it fail or do something wrong, and then retreat — concluding it wasn't good enough and they can't use it for that. His example: he wouldn't have dreamed of typing some of today's gnarly queries into Cursor two years ago; he aimed far lower, and only as models improved did he start asking for bigger things.

Historically that frontier moved because models generally got better and teams pushed in targeted directions. What excites him about continual learning is what he's seeing with some customers: **users ask for something the model can barely do, then during training it learns how, and now the user can do a thing they couldn't do before.** That chain — pushing the frontier based on what users try and cannot yet do — is the exciting part.
