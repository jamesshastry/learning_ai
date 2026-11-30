---
type: Lecture Notes
title: "AI Supply Chains (Economics of AI)"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "19"
video: https://youtube.com/watch?v=lPx5PF1ttkc
slide_url: https://docs.google.com/presentation/d/1jCn1OV4H1HKzQ0PWzRn2_bfOWKw43eS33wyramBt2z8/edit
tags: [ai-economics, supply-chains, compute, data, model-distribution, general-purpose-technology, economic-growth, gdp]
timestamp: 2025-12-01T00:00:00Z
---

# AI Supply Chains (Economics of AI)

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=lPx5PF1ttkc)
**Lecture material:** [Slides: "Economics of AI"](https://docs.google.com/presentation/d/1jCn1OV4H1HKzQ0PWzRn2_bfOWKw43eS33wyramBt2z8/edit)

Guest lecture. Percy Liang introduces the speaker as Rishi (a Stanford PhD from last year, now a senior research scholar at HAI, lead of the paper that coined "foundation models"). The speaker then thanks Percy for the introduction, and the slides are credited to Rishi Bommasani, so the guest is Rishi Bommasani.

## TL;DR
Economists and technologists need a dual lens: AI as a class of technology and AI as a set of organizations whose choices (release timing, pricing, products, partnerships) decide who wins. The first half maps the current AI supply chain. Compute is concentrated in a few near-monopolies (ASML, TSMC, Nvidia) plus the big clouds. Data is more heterogeneous and is priced by how it is acquired. Models reach the economy through a closed-to-open distribution spectrum. The second half asks where AI is going. It argues AI plausibly qualifies as a general-purpose technology (with a J-curve of delayed gains), explains why GDP may understate its value, and walks through three growth scenarios (one productive sector, cheap labor, new ideas) using a simple production function.

## Key Takeaways
- **Capabilities alone do not determine economic impact.** Google, Anthropic and OpenAI score about the same on top benchmarks, yet they differ in release timing, pricing, product strategy and partnerships. Organizations shape the distribution of winners and losers, and non-AI organizations' adoption choices drive the aggregate effect.
- **Look at supply chains at two levels at once.** One is technical assets (datasets, GPUs, models, APIs). The other is the companies and relations that supply them. Monopolies and near-monopolies are the first-order object of study.
- **Compute is concentrated, data is not.** ASML (EUV lithography), TSMC (advanced fabrication) and Nvidia (chips) hold outsized positions. That raises questions of resilience, value capture and geopolitics. Data is less capital-intensive to produce, so its supply is more fragmented.
- **Data acquisition method determines price and legal exposure.** Synthetic data costs compute, usage data costs a service, annotation costs labor, and licensed archives cost negotiated deals. Anthropic's settlement implies about $3,000 per work.
- **Openness of model distribution shapes downstream markets.** Closed models enable vertical control and higher prices. Open weights create price competition, easier fine-tuning and distillation, and better privacy visibility.
- **AI looks like a general-purpose technology, so expect a J-curve.** Pervasiveness and improvement over time hold. The evidence for innovation complementarities is still uncertain. Gains may lag while organizations reorganize.
- **Growth forecasts follow from which mechanism you believe.** One productive sector yields muted GDP (Baumol's cost disease). Cheap labor helps if capital keeps up. New idea generation (non-rival) can change the growth rate itself.

## Detailed Notes

### Framing: AI and the Economy [00:00–07:30]
- Percy's recap: AI is not just "what's inside the box" (objectives, algorithms). Upstream are the resources used to make AI (compute, data) and downstream is where AI is used. Technologists should understand the wider ecosystem.
- Speaker's questions at different scales. Macro: the top seven AI companies by market cap are over a third of the S&P 500; which companies capture the value? Individual: AI and jobs.
- ADP payroll data (largest payroll company in the world; slide credits Brynjolfsson et al. 2025) shows a steep drop in junior software-development hiring after ChatGPT (2022). A call-center study (slide credits Brynjolfsson et al. 2023) found the largest gains from a generative-AI tool for the newest workers and much smaller gains for experienced ones.
- Recurring idea: payments are a key mechanism by which we can study the economy.
- Outline: (1) the dual lens of technologies and organizations, (2) current supply chains, (3) growth economics.

### Why Organizations Matter [07:30–12:15]
- Three reasons: the overall impact depends heavily on non-AI organizations choosing whether to adopt AI; technology trajectory does not say which firms benefit or lose; and firms face many decisions beyond the technology.
- Example: on a benchmark, Google, Anthropic and OpenAI sit at roughly the same top score, which could suggest they are substitutes. But each can choose when to release, how to price (affecting consumer and enterprise use), which products to build and how to vertically integrate downstream, and who to partner with.
- Supply chain abstraction (like Percy's graph): data and compute feed foundation models, which are distributed by various channels and built into AI systems used by people and enterprises. Describe it both technically (datasets, GPUs, coding tools, APIs) and as companies (news firms, clouds, AI labs, coding-tool companies).

### Compute Supply Chain [12:15–20:50]
- Semiconductor map: many companies, many playing several roles (Nvidia does chip design and CUDA). Three matter most (slide figures: valuations as given):
  - **ASML** (Netherlands): global monopoly on extreme-UV lithography, a dependency for all later chip steps (about $400B, the most valuable European company).
  - **TSMC** (Taiwan): top manufacturer of advanced chips, critical dependency for Nvidia (about $1.5T).
  - **Nvidia**: dominant share of the chip market (about $4.4T, the most valuable company).
- Why it matters: (a) resilience, since single players are bottlenecks for the next layer; (b) who accrues value from AI growth, since essential players capture it; (c) geopolitics, including TSMC in the US-China conversation and export controls on Nvidia chips.
- Clouds: Amazon, Microsoft and Google. Used for training (frontier labs have partnerships or dependencies on these three) and for inference (a more heterogeneous market with many newer companies).
- Compute is more than chips: data centers need land, electricity and water, which increasingly act as bottlenecks.

### Data Supply Chain [20:50–31:10]
- Data is less capital-intensive than compute, so the supply side is more heterogeneous and less concentrated.
- Six acquisition routes (slide cites Longpre et al. 2023):
  - Within the firm: synthetic data (e.g. post-training with RL or RLAIF) and usage data (ChatGPT interactions, Gmail, Facebook).
  - Public: public datasets (SQuAD, The Pile) and web crawling.
  - Third parties: new data (Scale, Mechanical Turk, Mercor) and old data (Reddit, New York Times), licensed or sold.
- Use differs by stage: some for post-training and safety, some for pre-training, tied to volume and ease of acquisition.
- Web crawling: over recent years, more sites restrict crawlers and fewer have no restrictions. Crawler-specific blocks in robots.txt are asymmetric (OpenAI crawlers are targeted more often than Anthropic's), which may differentiate models.
- Pricing differs by route: synthetic costs compute; usage data is paid for with the service (via terms of service); annotation is paid by worker hours; archives by large negotiated transactions; public data and crawling are currently free.
- Law interacts with price. Anthropic's settlement of the Bartz copyright case (described as the largest copyright settlement in history) was $1.5B for about 500,000 works, roughly $3,000 per work if all claim.
- Why care: (1) will we run out of data (need the current mix, generation rates and abundance per source); (2) compliance (copyright, piracy, child sexual abuse material, GDPR privacy); (3) competition (does exclusive access to data give an advantage?).

### Distribution of Models [31:10–36:50]
- Spectrum: no external access (models only inside products); then API access or other restricted options; then open weights, with further choices (license restrictions, releasing data and code, up to open-source-like releases).
- Closed end: more control and vertical integration into downstream markets, but cedes uses you do not invest in.
- Pricing: API providers that sell their own models tend to charge more than open models. If a lab such as Qwen/Alibaba releases weights, many firms can host inference, creating competition.
- Applications: open weights allow local or cloud use with better understanding of where data goes (privacy and security, important in regulated sectors) and enable fine-tuning and distillation that are harder for closed models.
- Upstream release decisions shape downstream usage patterns.

### Reading List and Scope of the Growth Discussion [36:50–41:00]
- Recent readings: Bharat Chandar on AI and labor markets (what we know and don't know), and four more on where things are headed (slide: Tom Cunningham, Boaz Barak, Phil Trammell, Pascual Restrepo).
- Micro vs macro: CS is micro (specific architectures, algorithms, datasets); macro reasons about the whole economy in aggregate and loses specificity.
- Scope: frontier AI/LLMs only (not autonomous driving, industrial robots or recommender systems); aggregate outcomes (not distribution or policy); not student use, leisure or misuse.

### Magnitude of Impact and Forecasts [41:00–45:00]
- "Impact" is unsigned (good or bad); "growth" has a positive connotation.
- Nate Silver's technological Richter scale ranks technologies on an exponential scale (credit cards as technology of a decade, electricity of a century). The Forecasting Research Institute surveyed AI professors, economists and superforecasters; the modal view is that AI is the technology of the century.
- Range of forecasts. Acemoglu (last year's Nobel laureate), "The Simple Macroeconomics of AI": a modest headline (the speaker cites 0.5 and 0.9). Narayanan and Kapoor, "AI as Normal Technology": somewhat more impactful. Dario Amodei, "country of geniuses in a data center": more. At the extremes, curing cancer versus "we might all die" (Altman, Yudkowsky).

### AI as a General-Purpose Technology [45:00–52:00]
- "Normal" means generic, not unimportant. The economics term is general-purpose technology (Bresnahan and Trajtenberg 1992). Bommasani, ..., and Liang (2021) argued foundation models satisfy three conditions:
  1. **Pervasiveness**: adoption across many sectors (Anthropic's Economic Index shows non-trivial usage across sectors).
  2. **Improvement over time**: capability rises (task length measured in human time) and price per capability level falls.
  3. **Innovation complementarities**: downstream applications (coding tools like Cursor) and organizational changes (workflow redesign, humans verifying AI outputs). Electricity analogy: gains came from light bulbs, motors, redesigned factories. The speaker says quantitative evidence for this condition is currently lacking.
- Productivity J-curve (Brynjolfsson et al. 2018): an initial trough while organizations learn, then growth. This may explain why observed effects are more muted than Bay Area expectations.

### GDP, the Productivity Paradox, and GDPB [52:00–58:00]
- World GDP per capita grows remarkably predictably (about 2% per year, a straight line on a log plot) over 150 years (Chad Jones 2023). Will AI break the trend, and in which direction?
- Solow's remark (slide: "You can see the computer age everywhere but in the productivity statistics"): free or ad-subsidized internet services do not appear because GDP is about payments.
- **GDPB** (Brynjolfsson and colleagues): measure consumer surplus via willingness to pay. A 2025 survey found about 40% of adults use generative AI, willing to accept about $98/month to stop; scaled to the US, roughly $100B per year (the slide says $97B).

### Three Growth Scenarios [58:00–01:08:40]
- **One sector becomes super productive.** GDP grows far less than that sector's productivity, because prices fall (illumination example from David Autor: candles to light bulbs shrank lighting's economic share and jobs). **Baumol's cost disease**: other sectors must match wages, so unproductive sectors (e.g. healthcare) get more expensive and dominate GDP share. Result: "good, cheap software, expensive healthcare".
- **AI as cheap labor.** Production function $Y = A\,K^{\alpha}L^{1-\alpha}$: $Y$ is output (GDP), $A$ total factor productivity, $K$ capital, $L$ labor, $\alpha$ the capital share. With constant returns to scale, grow $K$ and $L$ together. A one-time labor boost shifts the GDP curve up; sustained growth may raise the exponential rate, provided capital keeps pace. If $L$ far outpaces $K$ GDP lags. Labor in developed economies is plateauing (population and labor share), so what matters is which tasks AI can do and how much labor it adds.
- **AI generates ideas.** Following Romer, ideas are the basis of growth and are **non-rival** (linear algebra can be reused by everyone, unlike a computer). This likely changes the growth rate, possibly faster than exponential. What matters is AI's effect on R&D and science (Ben Jones 2025 for specific models).
- The speaker does not commit to one of the three; the point is that a belief about the mechanism lets you complete the analysis.

### Q&A [01:08:40–01:14:30]
- Personal view: closer to "technology of the century" than "of the decade". On GDP, most confident in the cross-cutting labor and substitution story. Whether AI augments or automates matters much for workers but less for aggregate GDP.
- GDP is a coarse lens for AI; new, more bespoke measurement methods (like GDPB) are needed.
- Resource limits: data-center build-out stresses supply chain parts once assumed fine. In the US the limiting factor may be transmitting power more than producing it (the speaker says he does not know these details well).
- J-curves in history: the J-curve result is theoretical, and he is not aware of a clean measured instance for a specific technology. Complementarities fall into two groups: building downstream infrastructure (grids, outlets), and slower organizational change, which is likely the slowest part.

## Notable Quotes
- "We need to think about AI as a class of technology and we need to think about a set of organizations that are developing and using and affecting society through AI." [06:59]
- "When we study supply chains, one thing we're often very interested in is monopolies or their approximations." [16:25]
- "That implies a rate of about $3,000 paid per work, if all of those works claim in the settlement." [28:34]
- "Maybe a better word is not normal, but generic." [45:28]
- "When you compute a GDP share, it's these sectors that will sort of dominate the share computation." [01:01:45] (on Baumol's cost disease)

## Concepts Introduced
- [[AI Supply Chain]] — the chain from compute and data through models and distribution to applications, viewed as both technical assets and companies
- [[Compute Supply Chain Resilience]] — bottlenecks at ASML, TSMC and Nvidia, cloud dependence and geopolitics
- [[Data Acquisition Routes]] — six ways a lab obtains data, each with its own pricing scheme
- [[Synthetic Data]] — data the firm produces itself (e.g. for post-training), paid for with compute
- [[Data Licensing]] — buying archives from owners such as Reddit or the New York Times, including copyright settlements
- [[Open vs Closed Model Distribution]] — spectrum from internal-only models to open weights, shaping control, pricing and applications
- [[Vertical Integration Advantage]] — greater control of downstream markets when a model is not distributed
- [[General-Purpose Technology]] — technology that is pervasive, improves over time and spawns complementary innovations
- [[Innovation Complementarities]] — downstream applications and organizational redesign needed to realize a technology's gains
- [[Productivity J-Curve]] — initial productivity trough before gains as organizations adapt
- [[GDPB]] — GDP-style measure built on consumer surplus from willingness to pay
- [[Baumol's Cost Disease]] — wage matching makes unproductive sectors costlier and dominant in GDP share
- [[Production Function]] — $Y = A K^{\alpha} L^{1-\alpha}$ linking GDP to productivity, capital and labor
- [[Non-Rival Ideas]] — ideas can be reused by everyone, making idea generation central to long-run growth

## Connections to Other Lectures
- **Lecture 18 (AI & Society):** direct continuation of the upstream/downstream picture of society around the AI "box".
- **Lecture 17 (Language Models):** the models whose supply chain, pricing and distribution are discussed here.
- **Lecture 01 (Course Overview and AI Foundations):** history and the general-purpose framing of AI.
- **Lecture 20 (Fireside Chat, Conclusion):** closes the course with broader reflections.
- **cme295 and cs336:** how pretraining data mixes, post-training and inference-serving are built, the technical side of the data and distribution nodes.
- **cs224r:** RL-based post-training is one source of synthetic data in the data supply chain.

## Open Questions
- Will high-quality data run out, and which sources (usage, licensed, synthetic) will fill the gap?
- Does exclusive access to data translate into durable model quality advantages?
- Which of the three growth channels (one sector, cheap labor, new ideas) will dominate, and can we measure it?
- Is the AI J-curve real and how long is the trough, given there is no clean measured historical instance?
- Which measures (GDPB or bespoke metrics) capture the value GDP misses?
- Will power transmission and other physical resources limit AI growth?
