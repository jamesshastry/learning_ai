---
type: Talk Notes
title: "How Harvey Built a Research Lab on a Budget"
conference: own-your-intelligence-2026 Own Your Intelligence
organization: Sequoia Capital
talk_id: "05"
speaker: Gabe Pereyra
speaker_org: Harvey
session_type: workshop
video: https://youtube.com/watch?v=MGouk8W51v0
tags: [applied-research, benchmarks, synthetic-data, rl-environments, post-training, model-serving, legal-ai, neolabs, open-source]
timestamp: 2026-08-24T00:00:00Z
---

# How Harvey Built a Research Lab on a Budget

**Conference:** Own Your Intelligence (Sequoia Capital)
**Speaker:** Gabe Pereyra (co-founder & president, Harvey; previously research scientist at DeepMind and Meta)
**Video:** [YouTube](https://youtube.com/watch?v=MGouk8W51v0)
**Format:** ~14 min talk + ~15 min Q&A

## TL;DR
Pereyra's framing is *Moneyball*: it's an unfair game competing with frontier labs, who have more money, talent, compute infrastructure, and data — "there are rich teams, there are poor teams, and then there's us in the application layer." The answer is to **use the frontier ecosystem**, which didn't exist when Harvey started four years ago (they had to build everything themselves or focus elsewhere, like GTM and product). His playbook has three stages. **Build a benchmark first** — if you don't have one you can't train models, and if you can't train models you don't need to serve them. Harvey released three datasets this year: Legal Agent Bench (a taxonomy of associate tasks across practice areas), a contracting/negotiation dataset, and a large diligence dataset he calls one of the largest RL environments released, with data rooms up to **80 million tokens**. The central constraint: **Harvey cannot train on customer data** — it's privileged and can't go into generic models or even Harvey's own. The unlock is **domain experts guiding synthetic data generation**: his younger brother, a lawyer at Harvey, got very good at using coding models and trained the other lawyers to do it. The clever trick is **starting from the rubric** — plant the issues you'll check for (contracts that don't tie together, a missing contract), then generate the data room around them, so you know ground truth by construction; Mercor and Snorkel then scale it and make contracts look realistic. He also **open-sourced** datasets, controversially: you can't know a dataset is good until many people train on it (ImageNet, CIFAR, MNIST were open), and it brings pull requests, lab benchmarking — "and most importantly, we had Elon retweet it." **Stage two: post-train with the neolabs.** Post-training used to be pointless because pre-training gains absorbed it, but strong open bases (Kimi K3, GLM 5.2, NeMo-Megatron, Inkling) now make specific-task frontier performance reachable. Harvey deliberately works with *multiple* neolabs — Fireworks, Baseten, Engram, Trajectory, Applied Compute — because they have more projects than bandwidth, each lab takes a different bet, and the more they work with, the more they learn. The goal, inspired by Cursor, is Harvey's own Composer. **Stage three: serving, which is non-trivial** — 60 countries, multiple product surfaces, customer model preferences, multi-model families with cross-provider fallbacks for SLAs. Crucially, **this infrastructure is model-agnostic and should exist before you consider post-training**: generic automated evals plus human side-by-sides, per-surface critical user journeys and product tests, then cost/latency/region heuristics; in production, A/B tests, engagement, uptime, token efficiency, and "product feedback, which I call angry customer emails." Before serving your own models, do the **simple open-source switches** (citation generation doesn't need the largest model) to build the muscle, then **model routing** for queries where a naive swap won't work. Q&A is unusually candid: hiring frontier researchers was an early mistake against $100M+ pay packages, but the talent pool opened up once Tinker-like APIs removed the need to build training and serving infrastructure; benchmarks are designed for *realism*, not to be model-discriminating, because a genuinely realistic top-firm client matter still defeats frontier models; and the endgame isn't Harvey building the best legal model but **every law firm continually customizing its own system on its own matters while client data stays protected**.

## Key Takeaways
- **The competitive framing:** frontier labs have more money, more talent, more compute infrastructure, and more data. "There are rich teams, there are poor teams, and then there's us in the application layer."
- **The answer is the frontier ecosystem.** Four years ago most of these vendors didn't exist, so Harvey had to build everything or focus elsewhere (GTM, product). Today the ecosystem makes competing on frontier intelligence feasible.
- **Benchmark first, and the dependency is strict:** no good benchmark → can't train models → don't need to serve them.
- **Three datasets released this year:** Legal Agent Bench (a taxonomy of tasks associates do at a large firm, across multiple practice areas — drafting complex fund formation documents, case law research); a **contracting dataset** for teaching agents in-house-style negotiation; and a large **diligence dataset**, described as one of the largest RL environments released, with the largest data rooms at **80 million tokens**, enabling long-context research.
- **The binding constraint: Harvey can't train on customer data.** They work with the largest law firms and enterprises whose legal data is incredibly sensitive and privileged — it can't go into generic models, and not even into Harvey's own.
- **The unlock: domain experts guiding synthetic data generation.** Echoing Brendan's analogy that engineers now guide coding models rather than writing code, Harvey's lawyers do the same. Pereyra's younger brother is a lawyer at Harvey who became very good at using the coding models and trained the other lawyers, and they generate incredibly realistic datasets for both training and evaluation.
- **Why legal is uniquely hard to source:** at a large firm you're representing a company in an M&A and receive a **data room** — all the target's contracts, plus the emails and meetings about the negotiation. None of it is public; there's no open-source GitHub analogue. You can sometimes find the *final work product* publicly (a public purchase agreement) but never the *input data*.
- **The rubric-first generation trick.** It was awkward to ask lawyers to "make a fake data room" — these can be 10,000 contracts that all need to fit together. Instead, **start from the rubric**: plant all the issues you intend to check for ("these contracts don't tie together," "this contract is missing"), then generate the data room around them. Now you have input data *and* known ground truth: have the model produce a diligence memo and check whether it caught the planted issues.
- **This broke a chicken-and-egg deadlock.** Previously Harvey would tell firms "we can train a model on your client data," firms said "prove it," Harvey said "show us the data," firms said "no." Now they can prove it — and firms are approaching them asking to do it with their own data.
- **Synthetic data isn't good enough on its own** — it's a way to get started. Mercor and Snorkel scale the process and build larger training sets.
- **Efficient RL environments matter because evaluation gets expensive.** The diligence dataset has **over 1,000 unit tests** grading model outputs via LLM-as-judge; with the largest models and RL rollouts, cost explodes. Harvey did efficiency work with LangChain.
- **Open-sourcing datasets was controversial but deliberate.** You can't know your dataset is good unless a lot of people train on it — the best datasets in his Google Brain/DeepMind days were open (ImageNet, CIFAR, MNIST), and openness surfaces all the issues. Benefits: pull requests, suggestions, labs benchmarking new models on it, "and most importantly, we had Elon retweet it."
- **Why post-training is worth it now.** Previously pre-training improved so quickly that any post-training was absorbed by the next base model. With Kimi K3, GLM 5.2, NeMo-Megatron, and Inkling, you can post-train strong open bases to frontier intelligence — maybe not *general* frontier intelligence, but competitive on a specific task.
- **Start by working with the neolabs.** They have expertise, infrastructure, and recipes, and can validate your training data. If you work with them and still can't get better results, something is probably wrong with your dataset — a good way to bootstrap.
- **Concrete collaborations:** Fireworks (training GLM 5.1 to use Fable or Opus 4.8 as an *advisor model*), Baseten (KV compaction), Engram (enterprise search and firm knowledge), Trajectory (training NeMo-Megatron models), Applied Compute (their Vault product).
- **Why multiple neolabs rather than one:** more research projects than internal or single-partner bandwidth; each neolab takes a different bet and thinks about research differently; different open models to train; and the more partners, the more you learn.
- **Post-training is getting easier and is increasingly in-house**, via APIs like Tinker and infrastructure from Fireworks and Baseten, with growing available post-training talent.
- **The goal, inspired by Cursor: Harvey's own Composer** — packaging the synthetic data work, the Mercor scaling, and the neolab collaborations into a model served alongside the closed models.
- **Serving is non-trivial and under-appreciated.** People still imagine application companies calling a single model endpoint for a chat product. Harvey operates in **60 countries**, with multiple product surfaces and customers who have different model preferences — and for each model family they serve multiple models with **cross-provider fallbacks to hit SLAs**. Open-source models now join that mix via Fireworks.
- **The model-decision infrastructure is identical for post-trained and non-post-trained models — build it first.** Pre-production: the automated lab benchmark (quick read on whether a new model is frontier and which areas of legal it's good at), generic human side-by-side testing, per-surface **critical user journeys** and automated product tests (a model can be generically strong but a poor fit for a specific surface), and human product testing — combined with heuristics on cost, latency, and region availability.
- **In production:** A/B testing for large rollouts, engagement tracking, uptime, token efficiency, and "product feedback — I call it angry customer emails."
- **Before serving your own models, do the simple open-source switches.** Find places you can naively swap in an open model — citation generation doesn't need the largest model, so GLM 5.2 buys cost or performance. This **builds the muscle** of serving open alongside closed models.
- **Then model routing** for places where a naive swap fails but certain queries can be routed to open models.
- **Only then build the post-training flywheel** — and note the caveat: collecting feedback does *not* mean training on customer data; the signals come from user testing and similar sources that inform how future datasets are built.
- **The thesis:** every company will need to become an AI company and find some version of this playbook. Most people are still betting against the playbook, the application layer, and the frontier ecosystem.
- **The Moneyball close:** Billy Beane's "if we win, on this budget, with this team, we'll have changed the game."

**From Q&A**
- **Hiring frontier researchers early was a mistake.** He knew people from the labs and recruited them, but they were getting $100M+ pay packages and Harvey wasn't at the scale where that made sense. Harvey is only now reaching a size where it isn't competing head-on for frontier talent, and there are increasingly PhDs and people who don't want to work at large labs.
- **The talent bar dropped because the infrastructure burden did.** Early on you needed rare talent not just to post-train but to build the training *and* serving infrastructure — his old roommate ran post-training at OpenAI and was among the best researchers he's worked with. With Fireworks and Tinker-like APIs you no longer build that infrastructure, which opens up the talent pool.
- **Benchmarks are built for realism, not to be model-discriminating.** Asked how in-house lawyers can author rubrics that separate frontier models, he reframes: the goal is realistic representations of the work customers do. Part of why they chose legal is that **a genuinely realistic top-firm client matter still defeats frontier models**. Four years of his brother working with the models gives him excellent intuition, but the focus remains building a really realistic data room plus diligence rubrics — then running models reveals the gaps.
- **Where things break in the end-to-end pipeline:** no single layer. What makes it tractable is having found **product-market fit first, largely on closed models**, so the end-to-end system is known to work and can be monitored in production; then having built the muscle of evaluating and shipping each new model. With harness engineering and context management already in place, **post-training becomes one small input into a broader system** — you feed the post-trained model in as just another new model. The **stages act as gates**: fail the benchmarks and it won't go further. But benchmarks miss things — the best example being a model that scores well but has **overfit**, then falls apart out-of-distribution in a generic assistant-style product.
- **On open-sourcing benchmarks** (asked about the tension: open gets traction, but labs can hill-climb on it; closed raises "is this a real benchmark?"). He calls it a real tension. Even before open-sourcing they worked closely with the labs and shared data to improve their models, which improved Harvey's product. Two updates to his early intuition: he assumed they'd just build the best model and customers would be happy, but **every customer has different preferences and different models are good at different things**, so there's a big advantage in helping customers understand model quality across the industry. And he didn't anticipate **how big the frontier ecosystem would become** — many companies now approach with new techniques, and previously Harvey lacked bandwidth; with an open dataset they can say "go try it, and if it works, that's worth investing in." Strategically: the valuable data is **helping law firms train their own systems on private data**, while they help everyone improve with synthetic and open data.
- **Open problems he wants help on:**
  1. **Distribution mismatch.** Synthetic datasets, even human-augmented, don't match the production distribution — they're "somewhat future-facing." A model can ace a realistic data room and then underperform when someone uses it to draft an email. Because they can't look at customer data, bridging that gap is the biggest dataset-side question.
  2. **Long-context management.** With the largest data room at 80 million tokens, models don't manage that context well; how do you train models to operate in such complex environments? A big performance gap remains.
  3. **Continual learning.** They're making good progress post-training themselves, but **the endgame isn't Harvey building the best legal model — it's helping every law firm or enterprise customize to the work they do.** Operationalizing that, so a firm's AI system improves with every client matter *while protecting client data*, is a combined technical, operational, and AI challenge.
- **On competing with horizontal products** (Claude, etc.): the shift is from **individual productivity to organizational productivity**. A large firm's problem isn't making individual lawyers more productive; it's having 10,000 clients, running client projects for all of them, making sure they go well, and doing it profitably. Within a single client project the hard part isn't drafting one section — it's a six-month project with 20–30 people across the firm plus outside parties to coordinate, so it starts to look like **project management orchestrating humans and agents**. At the organization level, a thousand such projects raise resource allocation, billing, and pitching. For enterprises it's more complex still — a Fortune 500 working with a thousand law firms and a thousand internal people. His simple answer, and historically what enterprise software has done: **go hyper-vertical into your domain in a way horizontal products won't.**

## Detailed Notes

### 00:00 — Introduction
Pereyra is co-founder and president of Harvey, formerly a research scientist at DeepMind and then Meta, before showing his college roommates what GPT-3 could do — that duo became Harvey. The audience is framed as application companies thinking about doing their own research, post-training their own models, and creating their own labs, with Harvey as the example.

### 00:44 — Moneyball framing
The alternative title is "building a research lab on a budget." Competing with frontier labs as an application-layer company is an unfair game: "there are rich teams, there are poor teams, and then there's us in the application layer." The frontier labs have more money, more talent, more compute infrastructure, and more data.

The answer is **using the frontier ecosystem**. When Harvey started four years ago most of these companies either didn't exist or were just getting started, so they either built everything themselves or — mostly — focused on something different, like building the GTM org and a great product. Today, using the frontier ecosystem, he believes you can compete with frontier labs and build frontier intelligence. The talk is Harvey's high-level playbook: building benchmarks and training data, working with the neolabs on post-training, and serving these models in production.

### 02:04 — Start with a benchmark
If you don't have a good benchmark you can't train models, and if you can't train models you don't need to serve them.

Three datasets released this year:
- **Legal Agent Bench** — a taxonomy of tasks associates do at a large law firm, spanning multiple practice areas, with complex tasks like drafting complex fund formation documents and case law research.
- **A contracting dataset** — teaching agents to negotiate as you would in an in-house department.
- **A large diligence dataset** — the one he's most excited about, described as one of the largest RL environments released, with the largest data rooms at **80 million tokens**, enabling research on long context and very complex tasks.

### 03:08 — The customer data constraint
The most interesting thing is *how* they built these. A perennial Harvey challenge: **they can't train on customer data.** They work with the largest law firms and enterprises whose legal data is incredibly sensitive and privileged — you can't put it in generic models, and Harvey can't even put it in their own models.

### 03:36 — Domain experts guiding synthetic data
What started working really well this year: **using domain experts to guide synthetic data generation.** He cites Brendan's analogy that engineers now don't write code — they vibe code and guide coding models — and says they're doing the same. His **younger brother is a lawyer at Harvey**, has gotten very good at using coding models, and has trained the other lawyers to do it; they generate incredibly realistic datasets used both for training and for evaluating the product.

Synthetic data isn't good enough on its own, but it's a way to get started — and companies like **Mercor and Snorkel** let you scale the process and build larger sets, particularly for training.

### 04:33 — Making RL environments efficient
Datasets must be turned into efficient RL environments, because cost grows quickly as datasets get larger and evaluation gets expensive. In the diligence dataset there are **over 1,000 unit tests** grading model outputs using LLM-as-judge. With the largest models and RL rollouts this becomes very expensive, so there's substantial efficiency work — some done with LangChain.

### 05:06 — Why open-source the datasets
The last step, controversial at the time: open-sourcing some datasets. The motivation is that **it's very hard to know your dataset is good unless a lot of people train on it.** In his Google Brain and DeepMind days the best datasets were open — ImageNet, CIFAR, MNIST — everyone used them and all the issues surfaced. Harvey gets many pull requests and suggestions, and increasingly the labs benchmark new model releases on their dataset. "And then most importantly, we had Elon retweet it."

### 05:52 — Why post-training is finally worth it
Once you have a benchmark you have something to train against. What's exciting now is that **open-source models are getting competitive**. Previously post-training wasn't worth it because models improved so quickly from pre-training that any post-training was quickly absorbed by the next pre-trained model. With **Kimi K3, GLM 5.2, NeMo-Megatron, Inkling** and others, you can take very strong open bases and post-train them to frontier intelligence — maybe not general frontier intelligence, but competitive on a specific task.

### 06:36 — Working with the neolabs
The recommended way to start. They have expertise and infrastructure already in place to help ensure your training datasets are good, and they have recipes. Usually, if you work with them and still can't get better results, **something is probably wrong with your dataset** — a very good way to bootstrap.

Collaborations he cites:
- **Fireworks** — interesting results training GLM 5.1 to use Fable, or maybe Opus 4.8, as an **advisor model**.
- **Baseten** — work on KV compaction.
- **Engram** — enterprise search and firm knowledge.
- **Trajectory** — training NeMo-Megatron models.
- **Applied Compute** — work on their Vault product.

**Why multiple neolabs rather than one?** As they scale the research lab they have more research projects than bandwidth to run internally or with a single partner. Every neolab is taking a different bet and thinks about research differently; there are different open models they want to train; and the more partners they work with, the more they learn.

### 08:04 — Increasingly in-house
Post-training keeps getting easier. Beyond partnership learning, Harvey does more and more internally with APIs like **Tinker** and the infrastructure Fireworks and Baseten have built — it has never been easier to post-train and then serve these models — and there is increasingly more post-training talent available and being hired.

Inspired by Cursor, the goal is Harvey's own **Composer**: packaging all the synthetic data work, the Mercor scaling, and the neolab collaborations into a model they can serve alongside the closed-source models.

### 08:49 — Serving is non-trivial
He pushes back on the idea that application-layer companies just call a single model endpoint for a chat product. Over four years Harvey has solved: operating in **60 countries**, multiple product surface areas, and customers with different model preferences — and how to serve all this at scale even with only closed models. For each model family they need to serve multiple models, with **fallbacks across providers to hit SLAs**. With companies like Fireworks they can now add open-source models to that mix.

### 09:54 — The model decision framework
You need this infrastructure in place *before* you think about post-training. It governs how they decide whether to put a newly released model — open-source, closed-source, or post-trained — into production, and whether to keep it there.

**Pre-production.** Automated: the **lab benchmark**, which whenever a new model comes out gives a quick sense of whether it's frontier, how strong it is, and which areas of legal it's good at. Generic **human testing** via side-by-sides against other models. Then per product surface, **critical user journeys** and automated product tests — because a model can be generically very good but a poor fit for a specific surface — plus human product testing. Those signals, combined with heuristics around **cost, latency, and region availability**, determine whether it ships.

The important point: **this is the same for post-trained and non-post-trained models**, so the infrastructure is reusable and should exist before you think about post-training.

**In production.** Again model-agnostic: A/B testing when rolling out a large change, engagement tracking to see whether the model performs as expected, plus uptime, token efficiency, and "product feedback — I call it angry customer emails."

### 11:55 — The simple open-source switches
Even before serving your own models: look at all the places you serve models and find where you can **naively swap in an open-source model**. Harvey has parts of the product that generate citations and don't need the largest models, where swapping in GLM 5.2 yields cost or performance benefits. Doing this **builds the muscle** of serving open-source alongside closed-source models.

Second, now very popular: **model routing**. Where you can't naively swap, you can route certain queries to open-source models.

### 12:50 — The post-training flywheel
With all of that in place you can start building the post-training flywheel: serving models in production and collecting feedback. **Caveat, stated firmly:** collecting feedback does *not* mean training on customer data. Feedback signals come from user testing and similar sources, which inform how they build future datasets and improve models.

### 13:20 — Thesis and the Moneyball close
That's the playbook. He believes every company will need to become an AI company and find some version of it — and that despite this, most people are still betting against the playbook, against application-layer companies, and against the frontier ecosystem.

He plays the *Moneyball* scene where, after 20 straight wins, Billy Beane says it doesn't matter — if they don't win the championship nobody will appreciate what they've done — and delivers the line: **"But if we win, on this budget, with this team, we'll have changed the game."** With the frontier ecosystem, he says, the audience has the opportunity to do the same. "Go change the game."

### 14:49 — Q&A: What does expert-guided data generation actually look like?
The biggest challenge with legal work: at a large firm you might be representing a company doing an M&A, and you get a **data room** — all the contracts of the company being acquired, plus all the emails and meetings about the negotiation. **None of that is public**, so there's no analogue to open-source GitHub repos. You can sometimes find the final work product publicly — a public purchase agreement — but you don't have any of the input data.

Historically it was very awkward to ask a group of lawyers to "make a fake data room," because these can be **10,000 contracts that all need to fit together**. What Julio figured out is a clever inversion: **start from the rubric.** Plant all the issues — "here are all the problems in the data room and what I'm going to check for in a scenario" — and use that to generate the data room, planting issues like contracts that don't tie together or a missing contract. Then use **Mercor and Snorkel** to make all the contracts look realistic. Now you have an input dataset, you can have the model generate a diligence memo, and you can check whether it caught all the issues **you know are there because you planted them**.

He calls this the really big unlock, because it broke a chicken-and-egg problem: Harvey would tell law firms "we can train this model on your client data," firms said "prove it," Harvey said "show us the data," firms said "no." Now they can prove it — and there's a lot of interest from firms asking to do it with their own data.

### 17:09 — Q&A: How do you hire against the labs?
*Question: it's difficult to compete for researchers from Anthropic and the labs — do you play that game, or hire domain expertise and lawyers?*

He calls this one of his big early mistakes: having worked in the labs, he knew people and recruited them, but they were getting **$100M+ pay packages** and Harvey wasn't at a scale where that made sense. Harvey is only now reaching a company size where he'd say they're not competing for frontier talent — and increasingly there are PhDs and people who don't want to work at large labs, so the picture is changing.

The second factor: much of why you needed that talent early was that it wasn't just post-training — you had to build the **training infrastructure and the serving infrastructure**, and the combined skill set was very unique. (His old roommate ran post-training at OpenAI and was one of the best researchers he's worked with.) With Fireworks and Tinker-like APIs you no longer need to build training and serving infrastructure, which **opens up the talent pool** and makes hiring feasible.

### 18:37 — Q&A: How do experts write rubrics that separate frontier models?
*Question: rubrics have to challenge the frontier, but in-house legal experts may not know how to design a rubric for a model.*

He reframes the goal: **how do we make them realistic representations of the work our customers do?** Part of why they picked legal is that if you simply build a realistic client matter that top firms are working on, **the frontier model still can't do it**.

What they've built over four years helps — his brother was one of the first hires and has worked with the models for four years, giving him incredibly good intuition for how they work and how to generate these datasets, and he's trained a number of lawyers to do it. But the focus remains building a really realistic data room and diligence rubrics; running the models then reveals the gaps and room for improvement. He notes it depends on the domain.

### 20:08 — Q&A: Where does the end-to-end pipeline break?
*Question (Ross, Trolysis): across data generation/environments, the research/algorithm layer, and infra — operationally, in dollars, or in human hours, where does it usually break, and who orchestrates or debugs the whole pipeline?*

He says it's a whole other talk, and there's no single thing. What makes it easier for Harvey: **they found product-market fit** and have a product used in production, achieved largely with closed-source models to start. That built confidence the thing works end to end — people have been using it for years, they know how the models behave, and they can monitor whether they're working in production. That's the point of the serving section: you need a lot of this in place.

They've also built the muscle of **taking new models and putting them into the product**, closed or open. With harness engineering and context management already done, **post-training becomes one small input into a broader system** — the team post-trains a model and feeds it in as just another new model, then all the existing signals show what's going wrong.

Across the steps there are **easy ways to gate**: start with the benchmarks; if a post-trained model doesn't do well there it's unlikely to go further. If it does well and goes into the product but users say things feel weird, that's informative too — because the benchmarks definitely miss things. His best example: a model can do very well on their benchmarks but have **overfit to some degree**, and then fall apart out-of-distribution in a more generic assistant-like product. With all the stages and gates in place, it becomes fairly obvious where things are breaking.

### 22:50 — Q&A: Philosophy on open-sourcing benchmarks
*Question: open-sourcing gets traction but lets the labs hill-climb on it; closed-sourcing raises doubts about whether it's a real benchmark.*

He agrees it's a good tension. Even before open-sourcing, Harvey worked closely with the labs, sharing data to help them improve their models — which improved Harvey's product.

Two things reshaped his view. First, there's a **huge advantage in your industry**, particularly legal, in helping customers understand how good different models are at different things. When he started Harvey he assumed they'd just build the best model and customers would be happy — but it's now very clear that **every customer has different preferences and different models are good at different things**. Second, he didn't anticipate **how big the frontier ecosystem would become**: many companies now reach out with a new technique asking to try it. Previously Harvey lacked the bandwidth; with an open dataset they can say "go try this, and if it works, that's something interesting to invest in."

Strategically: the valuable data for Harvey will be **helping law firms train their own systems on private data**, while they help everyone improve these systems with synthetic and open data — with a balance, for the reasons raised.

### 24:51 — Q&A: What are the remaining open questions?
1. **Distribution mismatch.** They can generate very realistic synthetic datasets and augment them with humans, but **the distribution still doesn't match production**. These datasets are "somewhat future-facing": they can generate a really realistic data room, but the product isn't used purely for due diligence, so a model that does well there may underperform when someone uses it to draft an email. Because they can't look at customer data, bridging that gap is the biggest dataset-side question — and a challenging one.
2. **Long-context management.** With the largest diligence data room at **80 million tokens**, models don't do a good job of managing that context. How do you train models to operate in such complex environments? A big performance gap remains.
3. **Continual learning.** They're making good progress post-training their own models, but **the endgame is not for Harvey to build the best legal model — it's to help every law firm or enterprise customize it to the type of work they do.** Operationalizing that, so that every time a large firm works on a client matter their AI system gets better *while client data stays protected*, is a combined technical, operational, and AI challenge he finds super interesting.

### 26:57 — Q&A: How do you compete with horizontal products?
*Question: from a product perspective, how do you compete with general products like Claude's workflow offerings?*

The big shift: Harvey's original product, like Claude's work products, was **individual-focused** — about individual productivity. Increasingly the product Harvey builds is about **organizational productivity**.

For a large law firm, the problem isn't making individual lawyers more productive. It's: *I have 10,000 clients, I'm running client projects for all of them, I need to make sure all those projects go very well, and I need to do it profitably.* Much of the infrastructure Harvey builds is about **operating that machine**.

Within a single client project, most of the challenge isn't drafting one section — it's a **six-month project with a team of 20–30 people across the firm** plus outside parties to coordinate. A lot of it starts to look like **project management orchestrating humans and agents**, at the team level. At the organization level you have a thousand such projects and must think about resource allocation, billing, and pitching. With enterprises it's more complicated still: a Fortune 500 works with a thousand law firms and has a thousand people internally, raising the question of what systems coordinate all that work.

His simple answer, and what enterprise software has historically done: **go hyper-vertical into your domain in a way the horizontal products won't.**
