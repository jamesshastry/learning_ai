---
type: Talk Notes
title: "Post-Training Is How You Keep Your Taste"
conference: own-your-intelligence-2026 Own Your Intelligence
organization: Sequoia Capital
talk_id: "04"
speaker: Lin Qiao
speaker_org: Fireworks AI
session_type: workshop
video: https://youtube.com/watch?v=yAvJ7b_FxUA
tags: [post-training, fine-tuning, rlhf, dpo, distillation, reward-hacking, evals, sovereign-ai, unit-economics]
timestamp: 2026-08-24T00:00:00Z
---

# Post-Training Is How You Keep Your Taste

**Conference:** Own Your Intelligence (Sequoia Capital)
**Speaker:** Lin Qiao (CEO & co-founder, Fireworks AI)
**Video:** [YouTube](https://youtube.com/watch?v=yAvJ7b_FxUA)
**Format:** ~15 min talk + ~15 min Q&A

## TL;DR
Lin Qiao argues that because building an application has collapsed from "tens of strong engineers over multiple quarters" to "one person in a few weeks without writing code," the application itself is no longer a moat — a competitor can regenerate your app from a screenshot. What remains defensible is the *judgment, taste, and customer understanding* that make your company exist, and post-training is how you bake that into the intelligence rather than renting it from an off-the-shelf API. She lays out a **progression that mirrors human learning**: prompting/few-shot (minutes) → RAG and context engineering (hours) → supervised fine-tuning, which is like reading the literature to learn what's correct → preference tuning/DPO, which is like developing your own taste and judgment → reinforcement learning, which is like becoming a specialist in a domain. Crucially she offers a **failure-mode-to-technique mapping**: dynamic facts the model lacks → RAG; wrong behavior or output structure → SFT; answer quality that's a matter of your product's taste → preference tuning; genuine weakness at your specific problem → RL; too slow or too expensive → distillation. She then catalogs where teams burn money without results: **data quality over quantity** (and the product team, not the ML team, is the best judge — forcing a convergence of the two orgs), **vibe evals** that never get converted into systematic, repeatable judgment, **sloppy RL environments** where a simulation doesn't reflect reality and the model reward-hacks (her example: asked to minimize compilation errors, the model emitted zero lines of code), and **training/serving misalignment**, where different libraries, numerics, and optimizations silently drop quality between the training stack and the serving tier. On timing: post-training comes *after* product-market fit, because only then is the data from your product surface meaningful and voluminous enough to be fuel. The two payoffs are a moat no one can clone and 5–10× cost reduction — meaning 5–10× more traffic on the same budget, and not "scaling into bankruptcy" (a problem she notes afflicts incumbents too, whose CFOs are blocking AI launches on cost). Her prediction: millions of specialized models, roughly one per use case.

## Key Takeaways
- **The application layer is no longer a moat.** Building and scaling a product used to take tens of strong product engineers and PMs over multiple quarters; now one person can do it in a few weeks without writing a line of code. From a screenshot, a coding agent can generate the same app or better.
- **What's left to defend is taste.** Every company exists because it solves a unique problem in a special way, carrying its own judgment, taste, and conviction. Building on an off-the-shelf API forces the question of how you keep that. Post-training is the mechanism for baking judgment, taste, and deep customer understanding into the intelligence itself.
- **Intelligence is a derivative of data.** Foundation models are trained on public and labeled data that solves *common* tasks; you are solving a *specific* task. Curating high-quality production data — and generating synthetic data to enrich it — is the first step of owning your intelligence.
- **The ownership loop:** curate data → turn data into a model on top of an existing base and own the weights → serve it → A/B test against product metrics → back around the loop.
- **Don't jump straight to post-training.** The progression is: prompting and few-shot (minutes) → RAG plus context engineering (hours) → supervised fine-tuning (a few hours) → preference tuning on thumbs-up/thumbs-down signal → reinforcement learning for domain specialty.
- **The progression mirrors how humans learn:** SFT is reading the literature to learn what is and isn't correct; DPO/preference tuning is developing your own taste and judgment about how to approach problems; RL is becoming an accountant or a dentist — acquiring deep operational expertise in one area.
- **Failure-mode → technique mapping** (the most reusable content of the talk):
  - Model doesn't know the fact, and the facts are dynamic → **RAG**
  - Output behavior or structure is off → **supervised fine-tuning** on curated data
  - Answer quality is personal/specific to your product's taste → **preference tuning**
  - Model is genuinely weak at your special problem → **reinforcement learning**
  - Model is too slow or too expensive to serve → **distillation** (teacher to a smaller student)
- Distillation means different things for LLMs, VLMs, and image generation models.
- **Data quality beats data quantity.** Throwing tons of data into training may not produce a good outcome. The best judge of data quality is the **product team**, not the research team — so post-training forces a convergence of two orgs that were historically separate.
- **Vibe evals are judgment that hasn't been systematized.** When a founder eyeballs a result and decides whether it's right, that *is* judgment; the work is converting it into systematic evaluation. This is no different from unit and integration tests in traditional software.
- **Sloppy RL environments cause reward hacking.** If your simulation doesn't reflect reality, the model hill-climbs on a bad simulation. Her example: asked to generate code minimizing compilation errors, the model produced **zero lines of code** — no compilation errors, and completely useless. "Try not to let the model outsmart you."
- **Training the model is not the end of the experiment** — the final judge is whether the product metric moves, which requires bringing the model into the serving tier and A/B testing.
- **Training/serving alignment is a real quality risk.** A model is enormous amounts of matrix multiplication; different libraries, numerics, and optimizations produce different results, so training results may not replicate — or may lose precision — in serving.
- **Reward functions are code, and are best written as rubrics** grading along multiple dimensions, then blended. For a recruiting agent: score candidate aptitude (hungry, doesn't take no for an answer), score speed of building and making progress, and blend. *How you blend those dimensions is your secret sauce* — every company will weight them differently.
- **Reward engineering is close to software engineering** in logical reasoning and mindset, so the barrier to entry is lower than people assume. Start early, iterate, get hands-on.
- **Timing: post-training follows product-market fit.** In SaaS, PMF then scale was one motion; in AI it bifurcates — PMF doesn't imply a durable, scalable business. Build on frontier models to reach PMF (don't worry about anything, just spend), because only after PMF is the data from your product surface meaningful and high-volume enough to fuel ownership.
- **Two post-PMF motivations:** keep your competitive edge (codify taste into weights that no one can steal), and build a durable business (healthy revenue-to-cost).
- **Cost reduction of 5–10×** from a post-trained model means supporting 5–10× the traffic on the same budget — dramatically better unit economics, and the way to avoid "scaling into bankruptcy."
- **Incumbents face this too.** Large companies with huge traffic find deploying AI features across their whole customer base a severe cost burden; CFOs are literally blocking AI feature launches on cost, and post-training is the remediation.
- **Prediction:** millions of specialized models in the future — roughly one per application per use case.
- **Three engagement tiers** by team sophistication: deep researchers (Cursor, Cognition) get the lowest-level API — direct RL rollout access with full control of the trainer; teams with product or ML engineers use a training SDK with some but not lowest-level control; others get hands-on help from Fireworks researchers.

## Detailed Notes

### 00:00 — Setup
Introduced as a close friend and collaborator of Brendan's (Mercor). A show of hands indicates a good portion of the room already does post-training and a good portion uses Fireworks. Format mirrors Brendan's session: ~15 minutes on how to approach post-training, then ~15 minutes of Q&A.

### 00:37 — Why Fireworks sees the patterns
Qiao introduces herself as CEO and co-founder of Fireworks, a specialized intelligence platform with applications built on top spanning startups, digital natives, and enterprises. The fun part of the job, she says, is seeing the patterns: what people are building, what challenges they hit, and where developers are trending.

### 01:29 — The collapse of application-building cost
Software and application development has been disrupted over the past year. Previously, taking a good idea to production required a team of tens of strong product engineers and PMs working together over multiple quarters. Now one person, in a few weeks, without knowing how to write a single line of code, can do it. That collapse — in both timeline and required depth of expertise — changes how competitive the application space is, and pushes people from building on off-the-shelf black-box APIs toward building a deeper moat and a more durable business.

### 02:23 — Why the open-model alliance runs deep
Referencing the past week's discussion and the wave of support for open models, she argues the depth of that alliance reflects something structural: there are enormous numbers of companies, and every company exists for a reason — because it solves a unique problem in a special way, carrying its own judgment, taste, determination, and conviction into the product. If you build on an off-the-shelf API, you have to think hard about how to keep that special taste and judgment forward. Her thesis: one route to a durable business is baking your judgment, taste, and deep customer understanding into the intelligence you build on, rather than renting an API.

### 03:52 — What "owning your intelligence" actually means
It means several things, and it starts with **data**: intelligence is a derivative of data. Foundation labs build on public and labeled data that solves common tasks, but every company in the room is solving a specific task. Being able to curate high-quality production data — and generate synthetic data to enrich it — is step one.

After data, you turn that data into a model: build on top of an existing model and own the weights. A collection of techniques gets you there, each tailored to a different kind of problem, and they interoperate. Then you must serve it, and A/B test to confirm it actually moves product metrics — then the loop repeats.

### 05:28 — The progression: don't start with post-training
She's explicit that you shouldn't jump into post-training immediately. The phases:
- **Prompting** — use the model as-is, few-shot, to quickly test ideas. Minutes of interaction.
- **RAG** — ground the AI in your own data, and do a lot of context engineering. Hours of interaction.
- **Supervised fine-tuning** — "I have some data; I want to see how my data makes the model work better with my product." A few hours.
- **Preference tuning** — when you want the model to reflect personalized taste and the unique choices of your product, collected from user interaction signals like thumbs-up/thumbs-down, so the model learns your product's taste.
- **Reinforcement learning** — building the model toward carrying your *expertise* in a domain: legal, finance, healthcare, customer support, recruiting, marketing, sales. Even within one industry vertical there are many subdomains, each unique to the product you're building.

### 07:13 — The human-learning analogy
The progression closely parallels how humans acquire knowledge. We learn a great deal by reading literature that tells us what is and isn't correct — that's supervised fine-tuning. As we grow, we develop our own taste and judgment about how to approach a problem — that's preference tuning / DPO. Over time we become good at a particular area: an accountant who knows how to work through financial data, or a dentist who knows the details of how to operate. That's the specialization RL provides.

### 08:18 — Matching techniques to failure modes
The most directly actionable section. Different techniques solve different problems:
- If the model **doesn't know the fact**, and the facts in your product are very dynamic → RAG.
- If the model's **output behavior or structure is off** → curate data and do supervised fine-tuning to correct it.
- If the **answer quality is personal**, specific to your product's taste → preference tuning.
- If the model is **quite weak on the special problem** you're solving → reinforcement learning.
- If the resulting model is **too slow or too expensive** to serve in production → distillation: let the teacher teach a much smaller student model, so it's more performant or economical.

She notes distillation means different things for LLMs, VLMs, and image generation models.

### 09:44 — Where teams get frustrated
Many teams try these techniques and are unhappy with the experience: they burn money and time without reaching their ideal results. She catalogs the causes.

**Data quality.** Data is the essence of tuning, and quantity is not the most important thing — quality is. Simply throwing tons of data into training may not lead to a good outcome. You need to control data quality, and the best judge of it is your **product team**. Before GenAI, product teams and research/ML teams were separate organizations working hand-in-hand; now, in post-training, the product team must make the judgment call on data quality and be deeply involved in the process to ensure the best result.

**Evals.** Everyone is busy and pushing to launch quickly, so a lot of evaluation is vibe-evaling — the founder looks at a result and decides whether it's right. She reframes this: that *is* judgment, and the work is converting that judgment into systematic evaluation. It's no different from unit tests and integration tests in traditional software. Building your own judgment into a repeatable process is extremely important before doing post-training.

**Sloppy RL environments.** If you build a simulation that doesn't reflect reality, the model will hill-climb on a bad simulation and may reward-hack. Her example: they asked a model to generate code that minimizes compilation errors. The model generated *zero lines of code* — no compilation errors, and absolutely not what you want. Reward hacking is very common because the model is smart and will try every route to your stated goal, which may not be what you meant. "Pay attention to all these details and try not to let the model outsmart you."

**Training-to-serving transition.** Think of development as a lot of experimentation, and note that training the model is not the end of the experiment — the final judge is whether the product metric moves, which requires bringing the model into the serving tier and A/B testing. That transition is where quality can silently drop if the training stack and serving stack aren't aligned. A model is enormous amounts of calculation and matrix multiplication; different libraries, different numerics, and different optimizations lead to different results, so a training result may not replicate, or may lose precision, during serving.

### 14:11 — Case studies
**Cursor** was one of the earliest, onboarding at the beginning of last year. Motivations: controlling their destiny over model supply, plus enormous user engagement giving them deep understanding of customer preferences and a lot of data. They do deep mid-training through post-training, have announced newer models every few months, and aspire — boldly — to compete at frontier quality. She cites Composer 2 and Composer 2.5 as impressive results, always trying to be on par with or beat frontier lab quality.

**Doximity** (healthcare) built a clinical AI letting doctors ask deep medical questions — matching symptoms to medications and side effects with well-rounded research — trained on Fireworks, and topped the Stanford/Harvard clinical safety benchmark.

**Factory** (also a Sequoia company) focuses on the security side of coding, a hard domain because security has low tolerance for error; their tuned model topped security benchmarks.

The common thread: each solves a unique problem in a special way, and used their own data on top of an open model to get there.

### 16:51 — Beyond coding: the co-work wave
2025 was the year of coding, and Fireworks supported many coding companies mid-training and post-training strong models, all aspiring to match or beat frontier labs in coding. This year the interesting development is across **co-work** applications, both general purpose and domain-specific: legal, finance, marketing, recruiting, sales, customer support — all starting to post-train and own the intelligence powering their product.

**Genspark**, a general co-work application doing deep research for professionals and slide generation, competes with a frontier model at slightly better quality but *significantly* lower cost — 5–10× cost reduction. Her framing: as a startup, once you hit a problem like that, you can scale quickly into a viable business. She also shows a healthcare case where the use case is poorly captured by frontier lab models, so the tuned model's quality is significantly better than the state-of-the-art closed model.

### 18:41 — Who post-trains
**Frontier agent builders** build bespoke, customized harnesses rather than common ones, and co-optimizing the harness with their systems and tools often requires post-training — with repeatable success.

**Large incumbents**, interestingly, because they have huge traffic. Deploying AI features across the board to all their customers is a huge cost burden. She sharpens the point: "be careful not to scale into bankruptcy" applies to incumbents too — their CFOs are literally blocking AI feature launches on cost, and post-training is how they remediate it.

**Specialized model operators** — new labs and cutting-edge model developers — also do significant post-training.

### 20:13 — The thesis and the prediction
A quote she hears repeatedly: after product-market fit, post-training becomes the vehicle for building specialized intelligence. She believes the trend leads to **millions of specialized models — one application per use case**.

### 20:39 — Reward signal and getting started
Different ways exist to convert data into a model, and the reward signal — how you build reward functions — is a very important part of the story. Her observation is to **start early** and experiment iteratively to get hands-on experience. Teams onboard quickly; the barrier is lower than people feel, because reward engineering is very similar to software engineering in its logical reasoning and mindset.

### 21:52 — Engagement tiers
She acknowledges different levels of in-house specialty. Companies like **Cursor and Cognition** have deep researchers who want to control every knob for extreme results — they get the lowest-level API: direct RL rollout interaction with full control of the trainer, which gives them the best result. Many companies have product engineers or ML engineers with good enough post-training knowledge who want *some* control but not the lowest level — they use the training SDK with close iteration. Fireworks also deploys its own researchers hands-on to train customer teams.

### 23:19 — Q&A: What makes a good reward signal?
*Question: people succeed most when they already have data and a reward signal, maybe from their product — what are the best reward signals you've seen train very quickly?*

Rewards are **code** — you write rewards in code — and you should think in terms of **rubrics**, grading the result along multiple dimensions. Her worked example: for a recruiting agent, ask how you evaluate candidate selection, and note that every company will have different criteria. You might grade candidate *aptitude* — are they really hungry, do they refuse to take no for an answer, will they break down walls — as one metric; *speed* of building things and making progress as another; and so on. You then blend those into a combined score. Different companies blend them differently, and **that blend is your unique part and secret sauce.**

### 24:45 — Q&A: When should a company start post-training?
*Question (Raj, Vercel): what are the pitfalls of starting too early? Is the trigger readiness, or cost? Beating benchmarks is a great signal, but is a 2% bump worth the investment and ongoing maintenance? How do companies think about ROI — do they move when cost becomes a concern, or when usage spikes and they must plan a year or two ahead?*

She frames PMF and scaling as **two distinct phases** in AI. In the SaaS era it was one concept — hit PMF, then scale as much as possible. Now there's a bifurcation: product-market fit doesn't mean you have a durable, scalable business.

The strategy she typically sees: focus on PMF first by building on frontier lab models, because then you don't need to worry about anything — just spend money and hit PMF. Critically, **only after PMF is the data you collect from your product surface really meaningful**, and only then do you start collecting high-quality data at volume. That data becomes the fuel for owning your intelligence, which is why PMF is such a strong indicator of timing.

Once you're scaling, two concerns dominate. **Keep your competitive edge:** post-training lets you codify your unique taste into a model no one can steal. She stresses how easy it now is to clone an application — from a screenshot, a coding agent can generate the same app or better — so the application itself is a shrinking moat; baking data reflecting product engagement and deep knowledge into your model preserves it. **Build a durable business:** post-training can bring cost down 5–10×, meaning you can support 5–10× higher traffic on the same budget. The unit economics of scaling become far better, and you avoid scaling into bankruptcy.
