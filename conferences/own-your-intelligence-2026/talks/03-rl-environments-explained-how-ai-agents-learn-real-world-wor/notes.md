---
type: Talk Notes
title: "RL Environments Explained: How AI Agents Learn Real-World Work"
conference: own-your-intelligence-2026 Own Your Intelligence
organization: Sequoia Capital
talk_id: "03"
speaker: Brendan Foody
speaker_org: Mercor
session_type: workshop
video: https://youtube.com/watch?v=a00xIn5kwhM
tags: [rl-environments, rlvr, synthetic-data, verifiers, rubrics, evals, agentic-data, post-training, long-horizon]
timestamp: 2026-08-24T00:00:00Z
---

# RL Environments Explained: How AI Agents Learn Real-World Work

**Conference:** Own Your Intelligence (Sequoia Capital)
**Speaker:** Brendan Foody (Mercor)
**Video:** [YouTube](https://youtube.com/watch?v=a00xIn5kwhM)
**Format:** ~13 min talk + ~13 min Q&A

## TL;DR
Foody traces the data market from the 2020 **crowdsourcing era** — low-skilled annotators producing SFT pairs and RLHF preference labels, which took us from GPT-3 to ChatGPT and GPT-4 — to the **agentic era** beginning around 2024, where the task is finding the world's highest-skilled experts (software engineers, lawyers, doctors, bankers) who can work in teams to build frontier evals and RL environments. An RL environment has **three parts**: **worlds** (the messages, emails, slides, docs, and sheets of a realistic project), **apps** (high-fidelity clones of Salesforce, ServiceNow, Microsoft 365 that agents drive via MCP, CLI, or computer use), and **tasks** (prompts plus verifiers — rubrics or unit tests — usable for either eval or training). The barrier to automating everything you can do on a laptop is covering the full distribution of worlds × apps × tasks across the economy — he invokes GDPval's 205 BLS domains — which is why expert throughput hit 2.5M hours in a single quarter and is still accelerating. The core justification for humans: outside rare clean-simulation domains like math, a model **cannot reliably grade its own homework** — for a slide deck it can't identify where it went wrong — so you need a human-authored rubric, the way a professor grades an essay. He walks a published legal environment where Latham & Watkins lawyers write a scenario from a real matter, outline an extensive data room, populate it with heavy model assistance, render it into Google Workspace clones, and attach rubric criteria. Results: post-training GLM 4.7 on 1,800 Apex Agents tasks with ~$500k of compute moved corporate law from **4.7% → 26.6%**, and — the important part — **generalized** to GDPval and Apex V1, which have no data rooms. He argues the presence of GLM 5.2 and Kimi K3 on the leaderboard is the opportunity: frontier intelligence in your vertical is now reachable, and he expects dozens of Cursor-like examples in twelve months. Q&A adds sharp operating detail: data pricing works backwards from customer goals and forward from cost basis ($50–$10,000 per task; some tasks take a human a month); quality means **realism** plus **verifier accuracy**, checked by **trajectory analysis**; "synthetic data" is widely misread — RLVR *is* a bet on synthetic data, and models heavily populate environments, but **task creation is where humans remain irreplaceable** because a model can't reliably enumerate its own failure modes (half right, half wrong, unworkably noisy); the base-model readiness heuristic is the **pass@16 vs. pass@1 gap** (all 16 wrong is hopeless; failing pass@1 but hitting once or twice at 16 is ideal); and the two frontiers ahead are **ultra-long-horizon tasks** (100–1,000 human-hours, vs. today's ~10) and **virtual co-workers** — noting 60–70% of real work involves interacting with people while roughly **1% of evals** measure it.

## Key Takeaways
- **Two eras of the data market.** 2020: crowdsourcing for behavior cloning — supervised fine-tuning input/output pairs and RLHF preference selection between model responses. This carried GPT-3 → ChatGPT → GPT-4. From 2024: the agentic era, finding the world's highest-skilled experts to build frontier evals and RL environments in collaborative teams.
- **Only experts can measure the frontier** in most domains — the people who can define what good looks like for law, medicine, banking, or engineering work.
- **An RL environment has three parts:** *worlds* (messages, slides, docs, sheets — everything in a real project), *apps* (high-fidelity clones of Salesforce, ServiceNow, Microsoft 365, driven via MCP, CLI, or computer use), and *tasks* (prompts plus verifiers, where verifiers are rubrics or unit tests, usable for eval or training).
- **The frontier-lab bottleneck is distributional coverage**: covering all worlds × all apps × all tasks in the economy. GDPval enumerates 205 BLS domains, and each needs its corresponding apps, scenarios, and tasks.
- **Scale of the human input:** 2.5 million expert hours in Q2 alone, with growth accelerating.
- **The "grade your own homework" argument.** Math has a clean simulation environment so the model can learn from whether it got the right answer. In most domains — building a slide deck — a model has an incredibly hard time reliably identifying where *it* made a mistake. Hence a human-authored rubric, like a professor grading an essay or a TA grading the deck. He notes this mirrors how humans mostly learn: from feedback from those around us, not from plugging things into a calculator.
- **Building verifiers is genuinely hard** — you must understand the full problem space: the ~10 different slide decks that could each be a good path, the dozens of possible mistakes, and how to build a verifier covering that whole solution space.
- **Three pillars of an AI strategy:** compute, algorithms/researchers, and the datasets you build — and **data is often the most differentiating factor**.
- **Anatomy of the published legal environment:** lawyers from top firms (Latham & Watkins) write a scenario from a real matter they worked on; they create a full outline for a data room covering messages, emails, files, and even file sizes; models heavily assist in populating it; the data room is rendered into app clones (Google Workspace); prompts roll out model trajectories against it. The sample task evaluates maximum total liability for one company vs. another under the Oil and Petroleum Act given all the data-room context, scored against key rubric criteria.
- **Rubric criteria must resist reward hacking** and stay accurate across ~100 rolled-out trajectories — described as incredibly technically challenging, requiring research, agentic quality control, and training on the data.
- **Open-weight models are now on the leaderboard** (GLM 5.2, Kimi K3), which he frames as the opportunity: the foundation now exists to reach frontier intelligence in specific verticals.
- **Headline post-training result:** GLM 4.7 on the Apex Agents dataset, 1,800 tasks, ~$500k of compute. **Corporate law: 4.7% → 26.6%.** Being redone for Kimi K3.
- **The generalization is the real finding** — trained only on Apex Agents, it generalized well to GDPval and Apex V1, which don't have data rooms, with nominal gains on other benchmarks too.
- **Prediction:** Cursor was the first proof that an application-layer company could build an industry-leading model; expect *dozens* of such examples in the next twelve months, with owned intelligence as the key source of moat.
- **Three data purchasing models:** (1) **by task** — most common; a customer likes a data shape and pays e.g. $2,000/task to scale it; frontier labs may buy 50,000 tasks/month; (2) **off-the-shelf** — hundreds of millions invested in datasets sold to multiple customers, favored by neolabs since it makes no sense for ten labs to each build the same data; (3) **hourly expert provision** — how Harvey started, but de-emphasized as customers move to scaled data offerings.
- **Pricing data, two lenses:** work backwards from customer value (a customer wants to top a leaderboard; how much is that worth, what should a task cost, how many tasks get them there — Nvidia might pay a billion dollars for a frontier open-source model), and forward from cost basis (a 10-hour task at $150/hour expert time is a $1,500 cost basis, then a margin set by how differentiated and frontier the task is). Range: **$50 to $10,000 per task**; some tasks take a human up to a month.
- **"Data quality" means two things:** **realism** (does this reflect the real distribution of a working lawyer's environment? — which is why experts write the outlines, and why you need a granular taxonomy of the distribution) and **verifier accuracy**.
- **Trajectory analysis** is the verifier-accuracy method: roll out ~10 trajectories of the target model, score them, and use a combination of agentic quality-control systems and human review to confirm the rubric scores match how humans would stack-rank them. Human preference labels can also serve as an eval *for your auto-grader*.
- **"Synthetic data" is widely misinterpreted.** RLVR *is* a bet on synthetic data — rolling out synthetic model trajectories instead of having humans write SFT, then scoring them. Models also play a giant role in populating environments, the way a lawyer writing a memo should be using Claude or ChatGPT.
- **But humans are irreplaceable, almost definitionally, for measuring beyond the model's frontier.** You can't tell a model "invent the legal environment, then tell me which of your memos are good" — it's super noisy with no clear signal.
- **Task creation is the human-intensive step.** Environments can use a lot of synthetic generation (with human-written outlines for grounding), but tasks require humans — with rare exceptions in code, or when distilling to a *weaker* model, which can learn from tasks a stronger model created.
- **Why deep research environments came first:** deep research had tool use with search, so search was the only tool in the environment and experts didn't need to populate apps — a lighter-weight RL environment that was mostly just rubrics.
- **Why apps exploded in 2025:** people realized the primary bottleneck to model usefulness was using the context in the codebase and the tools on our laptops. If you want it in the *user* distribution of usage, you need it in the *data* distribution the models learn from.
- **Two coming shifts.** (1) **Ultra-long horizon** — agents mostly aren't trained on anything over ~10 hours; we need tasks that take a human 100 or even 1,000 hours. (2) **Virtual co-workers** — his favorite diagnostic question is what percentage of your job requires interacting with other people; most say 60–70%. The percentage of evals measuring model social interaction is about **1%** (τ-bench has a little). That's a giant realism gap.
- **Rubric authoring can be made more efficient with an AI copilot** working alongside the expert — the expert can talk to the trajectory and see exactly where it goes wrong — but the model can't be the author: asked to write rubric criteria for its own mistakes it gets maybe half right, and that noise is unworkable for training.
- **Cyber is a partial exception.** For cyber defense / incident response you can pit an **attacker agent against a defender agent**, so verifiers need less human involvement — though humans still architect realistic environments, since diversity matters.
- **Base-model readiness heuristic: the pass@16 vs. pass@1 gap.** If you roll out 16 trajectories and the model gets all of them totally wrong, learning is mostly hopeless. The ideal case is failing pass@1 but getting it right once or twice at pass@16 — then the model learns very effectively. Parameter count matters mainly insofar as it affects trainability.
- **Build vs. partner:** a large share of the business is custom data with teams siloed and fully exclusive to a customer, so the customer *owns* the dataset and keeps the competitive advantage while using shared infrastructure. Some companies try to build the whole talent network in-house; he points to what frontier labs actually do as evidence of the economies of scale in partnering.

## Detailed Notes

### 00:00 — Introduction
Mercor is noted to have grown from a $1B to a $2B revenue run rate in roughly four months. Format: ~15 minutes on RL environments — framed as a new frontier topic — then ~15 minutes of Q&A.

### 00:39 — History of the data market
Foody grounds RL environments in the history of the data market and Mercor's origin. Things started in **2020, the era of crowdsourcing data for behavior cloning**: mainly supervised fine-tuning data (inputs and outputs) and RLHF data, where an annotator selected which of a couple of model responses they preferred. That paradigm carried the field through fine-tuning GPT-3 and toward ChatGPT and GPT-4.

Heading into **2024**, the market transitioned away from low-skilled crowdsourcing toward the **agentic era of data**: finding the highest-skilled experts in the world — software engineers, lawyers, doctors, bankers — who can work collaboratively in teams to build frontier evals and RL environments, measuring the frontier of intelligence and using that to improve model capabilities.

Mercor's first big project was **deep research**, which he calls the first prominent RL agent, scaling with the frontier labs to become the primary agentic data vendor to the leading labs and to application-layer companies including Harvey, Sierra, Cognition, and Ramp. Over the last twelve months, RLVR within the agentic data paradigm evolved to include **RL environments** — rich apps and worlds that teach agents to use all the tools we use on our laptops every day. That technology started in the frontier labs and is now being disseminated to the application layer.

### 02:58 — What an RL environment is
Three parts:
1. **Worlds** — all the messages, slides, docs, sheets, and so on corresponding to everything you'd have in a real project or company.
2. **Apps** — high-fidelity clones of popular applications (Salesforce, ServiceNow, Microsoft 365) that agents can interact with via MCP, CLI, or computer use.
3. **Tasks** — prompts and verifiers, where verifiers can be rubrics or unit tests, usable either for eval or for training.

The barrier for frontier labs to automate everything you can do on a laptop is covering the **full distribution** of all the worlds, all the apps, and all the tasks in the economy — hence an enormous scale-out.

### 03:54 — The scale of human input
Humans are central to building these environments, with models meaningfully in the loop. He shows expert-hour throughput from the talent network over 24 months: **2.5 million hours in Q2 alone**, with growth accelerating. The reason is the need to scale environment distribution across every category in the economy. He references **GDPval** — 205 Bureau of Labor Statistics domains across different jobs — and notes you then have to work out all the apps corresponding to all those jobs, all the scenarios, and all the tasks.

### 04:49 — Why humans, not models, grade
Only humans can measure the frontier in most domains. Rare exceptions like **math** have a clean simulation environment, so the model can learn from whether it got the right answer. But in most domains — building a slide deck — the model has an incredibly hard time reliably identifying where it made its own mistake. As he puts it, it's like asking a human to grade their own homework. That's why it's valuable to have a human create a rubric, the way a professor creates a rubric to grade an essay or a TA grades a slide deck. He draws the parallel to human learning: largely from feedback from those around us, rather than purely from a calculator or clean simulation.

Building verifiers is hard for a specific reason: for a slide deck you need to understand the full problem space — the ten different decks that could each be a good path, the dozens of possible mistakes — and build a comprehensive verifier capturing that whole solution space.

### 05:58 — The three pillars, and a published legal environment
Much of this technology was developed in collaboration with the labs; the examples he shows are open-sourced and published. It's now disseminating to application-layer companies as they realize the **three core pillars of an AI strategy are compute, algorithms/researchers, and the datasets they build** — and data is often the most differentiating factor.

The published **legal environment**: lawyers from top law firms like Latham & Watkins write out a scenario from a real project they worked on in their big-law job. They then create a full outline for a **data room** — all the different messages, emails, files, and file sizes (he notes he cut off the full data room because it's extensive). There's a lot of model-in-the-loop in how they populate it — his analogy being that a software engineer today shouldn't be coding entirely by hand but orchestrating agents productively.

The data room is then **rendered into the apps** — clones of Google Workspace in this scenario — and prompts roll out model trajectories against it. The sample task: evaluate the maximum total liability for Star Tankers International Limited compared to Cooper Jefferies Energy Corporation under the Oil and Petroleum Act, considering all the context in the data room. As with a professor's essay rubric, there are **key rubric criteria** corresponding to the characteristics of an accurate model response.

Making those criteria avoid reward hacking, and making all the scores accurate when you roll out 100 trajectories, is described as incredibly technically challenging — requiring an enormous amount of research, agentic quality control, and training on the data — but it produces high-quality verifiers and **leaderboards** giving an aggregate model score per domain.

### 08:27 — Open weights on the leaderboard
A big change in recent months: **GLM 5.2 and Kimi K3 are on the leaderboard**. He frames this as a huge opportunity for the audience, because it provides the foundation to actually achieve frontier intelligence in the specific applications and verticals they focus on — and that it's not far away.

### 08:53 — The Apex Agents post-training result
An example of post-training on **Apex Agents**, the dataset the earlier sample came from: **1,800 tasks**, a post-training run of **GLM 4.7** (being redone for Kimi K3), with about **$500k in compute**. The jumps are dramatic — **corporate law from 4.7% to 26.6%**.

The point he emphasizes: this is *just* the Apex Agents dataset, and it **generalized incredibly well** to GDPval and Apex V1, which don't have these data rooms, with nominal gains on other benchmarks too.

They do this work with customers like Harvey, building environments for their specific domain so they can reach frontier intelligence within it. Referencing Cursor as the first great example of an application-layer company building an industry-leading model that created enormous customer value, he predicts **dozens of examples like that over the next twelve months**, with owned intelligence as the key source of moat.

### 10:33 — Three ways customers buy data
1. **By task** — the most common. A customer says they like this data shape of environments in law and will pay, say, **$2,000 per task** to scale it up. Frontier labs might buy **50,000 tasks a month**, so the scale is dramatic. Tasks are generally very complex — some take humans up to a month, sometimes just a few hours — with custom per-task pricing.
2. **Off-the-shelf data** — Mercor has invested hundreds of millions building its own datasets sold to multiple customers. Neolabs lean toward off-the-shelf, since it makes no sense for ten different labs to each build their own version; there's a lot of value in building once and applying broadly.
3. **Providing experts hourly** — customers organize the experts themselves. This is how Harvey got started (hiring some lawyers), but it's less of a focus, as customers generally move toward scaled data offerings over time.

### 12:37 — Q&A: How do you price data?
Two lenses. The most natural: customers care about **model improvement** and have a goal — being at the frontier on a given leaderboard. So Mercor works backwards from how much that's worth to them, what to charge per task, and how many tasks would get them there. His example: a company like Nvidia is probably willing to pay a billion dollars to have a frontier open-source model, so there's a lot of complexity in pricing all the ingredients.

The other lens is **cost structure**: a task requiring 10 hours of human time at $150/hour is a $1,500 cost basis, and then it's a question of what margin to run based on how differentiated and frontier that specific task is. Range: **$50 to $10,000 per task**.

### 14:05 — Q&A: How do you think about data quality?
When people say data quality they mean two things.

**Realism.** Customers want to automate everything in the economy corresponding to, say, corporate law — so the environment has to reflect the real distribution of what you'd see in a real lawyer's environment. That's why experts create the outlines and guide the data curation. Realism of the environment, the apps, and the tasks is critical, as is granularly understanding the **taxonomy** that drives realism across the entire target distribution.

**Verifier accuracy.** Training involves rolling out ~100 trajectories of a model like Kimi K3 and scoring them all with the rubric. Since a model can go down so many different paths, you need the rubric's scoring to match what humans would produce if they stack-ranked those 100 trajectories. The method is **trajectory analysis**: roll out 10 trajectories of the model you're improving, score them all, and use a combination of agentic quality-control systems and human review to make sure the scores align with the goals. You can also use human feedback evals or preference labels as an **eval for your auto-grader**.

### 16:30 — Q&A: How much does synthetic data generation play into this?
He calls it fascinating that there's been a lot of misinterpretation of "synthetic data," because **RLVR is itself a bet on synthetic data** — rolling out a bunch of synthetic model trajectories rather than having humans write SFT, scoring them all, and letting models learn from those trajectories. That's the first way synthetics get used.

The second: models play a giant role in populating environments and creating tasks, exactly as a lawyer writing a legal memo should be using Claude or ChatGPT. The experts building data rooms should absolutely be using models, which make them far more efficient.

But humans remain essential and highly differentiated because **you need humans almost definitionally to measure what is beyond the frontier of model capabilities**. You can't just tell the model to come up with the legal environment and then tell you which of its own legal memos are good and bad — it's super noisy with no clear signal. You need something with capabilities beyond the model's frontier to do that reliably.

### 18:05 — Q&A: Why RL environments now, and what comes after?
*Question: RL environments have been the rage for about a year; before that it was all human expert labeling. Why now, is this the most relevant thing for application companies, and is there something after?*

**Why deep research environments came first:** deep research had tool use with search, so search was the tool in the environment the model worked in, but experts weren't populating apps. It was a lighter version of an RL environment where they'd essentially just create rubrics. (He notes he can discuss it because it's a couple of years old and no longer confidential.)

**Why apps became giant in 2025:** people realized the primary bottleneck to making models useful was how they used both all the context in the codebase and all the tools on our laptops. If you want that in the **user distribution of usage**, you need it in the **data distribution the models learn from**.

**What's next.** Diversity will keep scaling across all three categories, but two changes are front of mind:
1. **Ultra-long horizon.** Agents mostly aren't trained to do things over 10 hours; we need to build tasks that might take a human 100 or even 1,000 hours. A giant shift.
2. **Virtual co-workers.** His favorite question to ask people thinking about their data distribution: what percentage of the tasks in your job require interacting with other people? Most say 60–70%, some more, some less. Map that against the percentage of evals measuring how well models interact with other people — about **1%**, with τ-bench having a little. That's a giant **realism gap** in measuring how agents engage in social interaction with the people and other agents they must work with.

### 20:58 — Q&A: Can rubric generation be scaled with models?
*Question: rubric generation seems bespoke per task and bottlenecked by experts — any success scaling it with models?*

Yes, substantially more efficient with an **AI copilot working alongside the expert** to create the task and verifier: the expert can talk to the trajectory and understand exactly what's happening and where it goes wrong.

The hard limit: if you're trying to improve a given model, that model **cannot reliably write out the rubric criteria for where it's making mistakes** — it might get half right and half wrong, and that much noise is unworkable from a training standpoint. This is why **task creation is the process that requires humans most**. Environments can use a lot of synthetic generation — it's helpful to have humans write the outlines since they're familiar with the environment and grounded in a realistic distribution — but tasks really require humans. Rare exceptions: code, and distillation cases, where a model weaker than the strong model can definitely learn from tasks the stronger model created.

### 22:47 — Q&A: Provable domains like cyber defense
*Question (Nikhil, Cribl): for provable domains like cyber defense or incident response, where the agent is finding a flaw in an existing system — do you use humans for authoring the environment, or also for grading? Can it scale?*

He thinks **cyber is one where you don't necessarily always need humans for the verifiers**, because you can have an **attacker agent and a defender agent**. He agrees humans are used more for architecting a realistic environment and setting it up — you do need a lot of diversity there — but it's less human-intensive with respect to building verifiers.

### 23:46 — Q&A: How can you tell when you're limited by the base model?
*Question: with the same dataset, models land around similar final performance, but a smaller model might land much lower — is that parameter count?*

Parameter count plays a role insofar as it affects how trainable the model is. But the main thing to look at is the **gap between pass@16 and pass@1**. If you roll out 16 trajectories and the model gets all of them totally wrong, it's mostly hopeless that it will learn from that — maybe you roll another 100 and it gets one right. The **ideal case** is that pass@1 fails but pass@16 gets it right once or twice; then the model learns very effectively. That's the heuristic for how strong a base model needs to be to learn from a given dataset.

### 25:14 — Q&A: What should companies own themselves vs. rely on a partner for?
He points to why a giant portion of the business is **custom data**: teams siloed and fully exclusive to critical customers, building the best datasets in the world that **the customer owns**. That lets the customer maintain competitive advantage while benefiting from Mercor's infrastructure. Some companies try to build the whole talent network and infrastructure in-house, but he argues that looking at what frontier labs and the best models actually do is a good indication of how many economies of scale come from working with a partner that already has the platform and talent network.
