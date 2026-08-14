---
type: Talk Notes
title: "Agentic AI in Capital Markets"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "27"
track: plenary
session_type: panel
video: https://youtube.com/watch?v=NtWNpxhREl8
tags: [quantitative-finance, agentic-ai, alpha-research, evaluation, talent-and-hiring, compute-cost, trust-calibration, backtesting]
timestamp: 2026-08-13T00:00:00Z
---

# Agentic AI in Capital Markets

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Video:** [YouTube](https://youtube.com/watch?v=NtWNpxhREl8)

## TL;DR
A Wall Street Journal-moderated panel of quantitative finance leaders (Two Sigma, D. E. Shaw, Susquehanna, and a Microsoft/Citadel veteran) on how agentic AI is landing inside quant firms. The consensus: adoption among engineers and researchers is near-universal and fast — Two Sigma took Claude from first use to general availability in roughly six weeks — but finance differs from software in that the cost of a mistake is money and systemic risk, so trust must be earned and continually re-earned as models, data, and markets shift. The panel's deepest technical claim is that naive scaling does not transfer to finance: the input signal is barely above noise and the output signal is noisier still, so the leverage lies in evaluation and feedback-loop design rather than bigger models, and in markets the act of trading changes the environment in a way high-tech systems never face. Agentic workflows also threaten an explosion in compute demand — a quarter of a million agents behind 1,800 employees — forcing hard ROI and fail-fast discipline. On talent, coding tests are gone, PhD requirements have loosened dramatically, and the open question is how the next generation develops judgment when AI runs the experiments that used to teach it.

## Key Takeaways
- Two Sigma is ~1,800 people with just under 1,000 in engineering and 400-500 in modeling; it began using Claude within weeks of its February 2025 availability and reached general availability in about six weeks. Employees who adopt sooner are measurably more productive across code branches, work output, and publications.
- The defining difference from a software company is the cost of mistakes: a bad model output in software gets caught by unit tests, whereas in finance it costs money and can carry broader societal risk — hence the panel's insistence on human-in-the-loop for selected workflows.
- Trust in a model is not a one-time grant but must be *regained*: models change, data changes, markets shift, and something trustworthy six months ago may not be trustworthy today.
- Scaling laws are viewed as not transferring to finance. Susquehanna/Citadel-lineage experience is that years of scaling attempts never produced emergent capability, because financial signal is extremely noisy on both input and output; after residualizing returns the data looks like a random walk.
- The panel's proposed alternative to scaling: make evaluation part of the research loop rather than a step bolted on at the end, and use agentic methods to close a self-improvement loop that minimizes human engineering effort.
- Compute cost is the coming constraint of agentic workflows — if 1,800 employees each sit behind a quarter of a million agents generating their own compute demand, ROI and "failing fast" become survival disciplines when alpha research already drills many dry wells.
- Hiring has shifted hard: coding tests have been eliminated ("we'd be testing LLMs and not people"), one firm went from rejecting non-PhD CVs unread to more than half of new hires lacking PhDs, and senior undergraduate interns can do agentic work faster than full-timers.
- The open worry is judgment formation: judgment traditionally came from trying, failing, and learning, but if AI performs most experimentation, it is unclear how the next generation acquires it.
- A widely held belief the panel rejects: that AI means you need fewer people. New roles are expected to be generated instead, as with every prior major invention.
- Markets are reflexive in a way high-tech systems are not — every order you place changes how people react and therefore changes the environment, which is why a speech-recognition-style system design fails when transplanted into finance.

## Detailed Notes

### 00:02 — Panel framing and introductions
Brad Olsen, deputy bureau chief for technology at the Wall Street Journal, opens by asking each panelist for a recent "wild moment" with AI or a moment AI disappointed them. Jeff Wecker introduces himself as head of engineering at Two Sigma, previously partner and first chief data officer at Goldman Sachs and before that at Bridgewater Associates renovating their investment engine; his anecdote is that an LLM was "absolutely terrible" at parenting advice a few years back and impressively good when retried recently. Jen Allen, co-head of one of the AI teams at D. E. Shaw, describes using AI as an executive coach for the precise-communication norms D. E. Shaw is known for, valuable for timely, actionable, qualitative and quantitative feedback "as long as you give it the right context."

### 02:57 — The bottleneck moves, it doesn't disappear
Ali Nazari, who runs the deep learning research team at Susquehanna and previously founded a deep-learning hedge fund after working as an information theorist, offers a disappointment rather than a wow. A month prior he asked a frontier model to help with a research problem and it produced roughly 30 plausible solutions, each of which would have taken him months or quarters to generate. The catch: the hard part had merely relocated. Instead of generating ideas, he now spent his time deciding which of the 30 were worth his time — the lesson being that bottlenecks migrate rather than vanish.

### 04:20 — Three wow moments: deep learning, ChatGPT, agentic reasoning
Deli Tang recounts 18 years at Microsoft, then Citadel, and now an investment firm. Coming from academia where neural networks "just never worked," he spent his first decade at Microsoft doing Bayesian networks and deep generative models with standard statistical methods on speech recognition and translation. His first wow came in 2010 when, inspired by Geoffrey Hinton, the first two or three neural network experiments cut error rates by a third to a half; they built 13-14 layer networks that early, at a time most people at Microsoft did not believe it. The second was ChatGPT, which he assumed must be an error — the same "you mixed training and test data" reflex people had used against his speech results — until a former report leading a reasoning team at Google explained the decoding techniques that made it real. The third and smaller wow is agentic AI: not pattern matching but reasoning, composition, and knowledge management.

### 07:27 — Adoption curves inside finance vs. software
Asked how adoption in finance differs from a technology organization, Wecker frames Two Sigma as "a technology firm that invests" and notes engineers readily accept a new tool in the toolbox. The ambition is for *everyone* at the firm to be AI-first, not just engineering, and metrics already show earlier adopters becoming substantially more productive. People with no technical background are running Claude in auto mode or in-house workbenches in auto mode, and the rate of innovation is the highest in recent memory. Nazari adds the counterweight: quant finance has historically been an early adopter of statistical and machine learning methods, but the cost of a mistake here is far higher than in software, so agentic systems demand care, human involvement in selected workflows, and continuous re-earning of trust as models, data, and markets drift.

### 11:59 — Experimentation as institutional DNA
Allen argues that an underappreciated quality of firms like D. E. Shaw is that they operate as innovation businesses with a relentless need to innovate, so the DNA and history for experimentation already exist. As a federated business running multiple strategies, D. E. Shaw can run experiments across the organization and let value be found bottoms-up. The policy she describes is deliberately maximalist — build, buy, and everything in between — optimizing for rate of learning and rate of discovery, then observing "what catches fire" before deciding where, for whom, and how to scale.

### 13:11 — Noisy signals and why evaluation is the hard part
Tang maps the quant workflow onto the high-tech one: extract features (alpha), fit a forecasting model, then run experimentation and evaluation — backtesting where high-tech says validation, paper trading or online trading where high-tech says online testing. The critical difference is noise: the input signal is noisy and the output signal noisier still. He moved from Microsoft to Wall Street expecting the problem to be effectively unsupervised, but found it is a mix — pure unsupervised learning goes nowhere, yet the available supervision is extremely noisy. Seeing residualized returns for the first time, he thought he had been given the wrong data because it looked like random noise. Referencing the earlier Google DeepMind talk on recursive self-improvement pipelines, he says they have been through all those pipelines but weight evaluation far more heavily, because with noisy evaluation output you cannot even know what signal to predict or what feedback would improve your features.

### 15:34 — Abandoning scaling; agentic loops instead
Tang states plainly that the past few years of AI work in his world has not been about making models bigger in hopes of emergent capability. They tried it and, given the noisy input-output nature of the domain, judged the required scale far beyond reach, so they "gave up on that part." The focus shifted to making the whole system form a correct self-loop, with agentic methods as the key mechanism for minimizing engineering effort inside that loop.

### 16:30 — The compute cost horizon
Wecker traces Two Sigma's modeling arc across 26 years: low-dimensionality statistical models, then low-to-mid machine learning, then ensembles, then training their own transformers, then — with GPT-3.5 — the ability to use publicly available models where frontier labs had absorbed the training cost. Agent-centric workflows now threaten the reverse. He offers the panel's most concrete warning: 1,800 employees today, but a quarter of a million agents behind them each generating compute demand, forces a hard look at return on investment. Alpha-seeking always drills dry wells, but firms must apply a maturity model to their alpha investments and ask whether they are failing fast enough to contain compute spend.

### 18:13 — Hiring in the AI era
Allen frames AI as an opportunity creator and says D. E. Shaw's long-standing bar — curiosity, lifelong learning, critical and systems thinking — matters more now, especially since people commit to decades-long careers and will hold multiple roles internally, so adaptability is weighted alongside functional expertise. Nazari agrees the core qualities persist but says the interview process was designed for an era when implementation was the hardest part; now candidates must adapt to the tools and, crucially, detect when an AI system is confidently wrong. He raises the judgment question: judgment historically came from making and learning from mistakes, and if AI now runs the experiments, how the next generation develops it is an open problem. Tang reports a dramatic profile shift at his firm — two-thirds of the PhD-heavy team of two years ago is gone, CVs without a PhD used to be discarded unread, and now more than half of hires lack one, with senior undergraduate interns often doing agentic work faster than full-timers. Wecker interjects that they are hiring, that coding tests have been eliminated because they would test LLMs rather than people, and that what matters is decomposing problems into components, prompting for desired outcomes, and designing agents that exercise judgment across feature generation, model generation, order placement, and portfolio construction.

### 23:29 — Designing a quant firm from scratch
Asked what they would build differently today, Nazari splits quant trading into research (creating knowledge) and trading (using knowledge) and says he would weight research far more heavily. Three design choices: make every experiment — especially the failures — part of organizational knowledge rather than something that walks out the door with departing staff; make evaluation part of the research loop rather than an end-stage add-on; and hold human research and AI research to the same process and the same evaluation standard, with knowledge from both flowing into the organization. His framing is that research is not a collection of tasks but a process of continuous learning. Allen adds that D. E. Shaw builds a great deal internally but partners widely, and that enterprise readiness — delivering product in a regulated space with deep security and IP concerns — plus sharper thinking about the value proposition of new products relative to know-how firms already possess, is where vendors should focus.

### 26:09 — Wildcard: which widely held AI belief is wrong?
Wecker names the belief that you need fewer people. Some roles will not exist, but the idea that a world of systemic decision support needs fewer technologists, scientists, and mathematicians will prove false; new roles will be generated, as with every prior major invention, and markets grow. Tang names scaling: possibly true for robotics, but he does not believe a third wave of scaling applies to finance, where years of scaling work never produced emergent capability. What carries weight instead is the systematic design of the full system — the integration between machine learning components, especially at the output side, evaluation, and feedback. He closes with the story of his Citadel hiring: his boss told him they were not hiring him for his speech-recognition expertise, because a recognition or translation system may work today and only need adaptation years later when language or coding standards shift. In financial markets, by contrast, every order you place changes how people react and changes the environment far more than in high-tech, so transplanting that system-design mindset means failing — and most of what the audience heard at the summit may not be applicable to finance.

## Notable Quotes
- "Then I realized actually the hardest part didn't disappear, it just moved."
- "I would say that trust is something that needs to be gained... And then the other thing is that I think trust needs to be regained. Like, you know, model change, data change, market change, market shift, everything happens and then something that you were trusting 6 months ago might not be like trustable right now."
- "We've eliminated coding tests, of course, because we'd be testing LLMs and not people."
- "In financial market, every time you put order into the market, people react that differently. It changes the environment much more so than the high-tech world."

## Concepts Introduced
- [[Bottleneck Migration]] — the observation that AI removes one constraint (idea generation) only to relocate it elsewhere (idea triage and judgment)
- [[Trust Regain]] — treating model trustworthiness as a perishable property that must be re-established as models, data, and markets drift
- [[Evaluation-in-the-Loop Research]] — making evaluation a first-class part of the research cycle rather than a terminal validation step
- [[Noisy-Signal Regime]] — the quant finance condition where both input and output signals sit barely above noise, defeating naive scaling
- [[Agent Compute Demand]] — the ROI problem created when hundreds of thousands of agents each generate independent compute requests
- [[Market Reflexivity]] — the property that placing an order changes participant behavior and therefore the environment being modeled
- [[Institutional Experiment Memory]] — capturing every experiment, especially failures, as durable organizational knowledge
