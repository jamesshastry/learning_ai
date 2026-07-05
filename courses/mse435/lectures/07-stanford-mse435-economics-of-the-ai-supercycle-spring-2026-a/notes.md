---
type: Lecture Notes
title: "Inference: Building the Inference Cloud"
course: MSE435 Economics of the AI Supercycle
university: Stanford
lecture_id: "07"
video: https://youtube.com/watch?v=Qh7Oxvo5sJI
tags: [inference, gpu-economics, baseten, latency, cost-per-token, post-training, open-source-models, heterogeneous-compute]
timestamp: 2026-07-05T00:00:00Z
---

# Inference: Building the Inference Cloud

**Course:** Economics of the AI Supercycle
**Video:** [YouTube](https://youtube.com/watch?v=Qh7Oxvo5sJI)

## TL;DR
Tuhin Srivastava, CEO and co-founder of Baseten, explains the economics and engineering of building an inference cloud. Baseten runs production inference for the fastest-growing AI application companies (Whisper Flow, Abridge, Cursor), stitching compute together across 20 clouds and 87 clusters to make GPUs fungible. His core thesis: inference is the COGS of AI value, and while ~90-95% of inference spend today goes to frontier models, scaled application companies must move to custom, post-trained open-source models to become viable, defensible businesses with real gross margins — you have to "own your intelligence." Open-source models run 70-90% cheaper and trail frontier by ~90 days, but the best open-source models today come from China, which Tuhin frames as a national security concern. Baseten's three existential bets/risks: (1) an independent application layer exists, (2) open source stays good enough to post-train, and (3) access to enough compute. Compute scarcity is "10x worse" than people say — a B200 cluster renewal quoted a doubling from $2.63 to $5.10/hour — driving Baseten to shift from renting to owning (~30% cheaper). Projecting their 30 trillion tokens/day forward, they'll need ~150,000 B200-equivalents (~$7B of compute) in two years. Scarcity will never normalize because demand is going up a "billion x" as apps get more agentic and models get bigger.

## Key Takeaways
- Baseten runs production inference for top AI app companies (Whisper Flow, Abridge, Cursor); every model in those products runs on Baseten
- Inference is "the COGS of AI value being delivered" — the sticky, mission-critical part of the stack ("if your inference is down, your product's down")
- ~90-95% of inference spend today goes to frontier models, ~5% to open-source / post-trained models — Baseten bets that share shifts toward custom models
- Open-source models are ~90 days behind frontier and 70-90% cheaper to run; post-training makes them "better, faster, cheaper"
- Scaled app companies must "own their intelligence" via post-training or risk feeding frontier labs the workflows/user signal that make them defensible (the "East India Company" analogy)
- The best open-source models today come from China (Moonshot, Alibaba, MiniMax); America lacking great open source is framed as a national security issue
- Baseten's three bets/risks: an independent application layer, open source staying good enough, and access to enough compute
- Baseten makes GPUs "fungible" by stitching compute across 20 clouds and 87 clusters; they run mostly Nvidia because of CUDA and a fleshed-out supply chain
- Compute scarcity is "10x worse" than advertised — a B200 cluster renewal was quoted to double from $2.63 to $5.10/hour; new GPU orders are ~12-15 months out
- Shifting from renting to owning compute: ~30% cheaper and the only way to guarantee access to ~$7B of compute (~150K B200-equivalents) needed in two years
- Baseten does ~30 trillion tokens/day — reportedly bigger than OpenAI's API and Gemini in token volume
- Compute markets resemble an immature "drug market" traded by "guys" on phones; will never normalize because demand is going up a "billion x"
- If you weren't building Baseten, the next best play is energy/power and modular ("containerized") data centers — an "API for compute"

## Detailed Notes

### [00:09-06:00] Baseten's Origin and Its Customer Index
Framing: inference is about to go up a "billion x." Tuhin's journey: from finance (Macquarie, privatizing toll roads/airports in NYC) to machine learning research in Boston (2011-12, tracking neuromuscular disease prognosis) to early-stage engineering in San Francisco. Founded Baseten in 2019 with co-founders Phil and Amir on the thesis that ML would be big and they should build the infrastructure business alongside it "to capture the index of it." For the last four years: production inference powering the fastest-growing AI companies. Two example customers: Whisper Flow (speech-to-text voice-typing app running 3-4 language models + 2 audio models, all on Baseten, optimized for minimal latency) and Abridge (healthcare ambient scribe integrated with EMRs, running ~20 models across almost every US health system, all on Baseten).

### [06:15-11:50] The Custom-Model Thesis and "Own Your Intelligence"
Thesis: AI will be massive, and inference is "the COGS of AI value being delivered." Today ~90-95% of inference spend goes to frontier models, ~5% to custom/open-source. Baseten believes app companies build profitable, defensible companies via custom models. Why do app companies come to Baseten instead of AWS/GCP/Azure or neoclouds (CoreWeave, Nebius)? Performance (you're "on your own" for optimizations elsewhere), reliability/fault-tolerant cross-cloud compute, multicloud access, and the developer platform. The two reasons to post-train open source: viability (open source is ~90 days behind frontier and 70-90% cheaper — critical for moving from product-market fit to a scale business with 40-70% gross margins) and the "cynical" reason — if you keep feeding frontier labs your workflows and user signal, they'll post-train against the workflows sacred to you (the "East India Company" analogy). To stay defensible you must "own your intelligence."

### [11:53-16:35] Scale Dynamics, Business Model, and Pricing
The larger you get, the more existential the move to open source / post-training becomes — "if you're just trading tokens" at massive scale it gets very expensive and you need a path to profitability. Leading coding companies (non-frontier) are still rumored to be negative gross margin, making the shift existential. On Cursor swapping its "engine" (e.g., Composer): performance should improve as models are post-trained on their own signals, plus latency and reliability gains from more control. Baseten's business today: mostly a compute markup — you bring your models, load them onto Baseten's inference stack, and choose compute; a "Baseten B200" costs more than a raw B200 (the premium is the software stack). Some customers use token pricing; app companies (coming from Anthropic/OpenAI) appreciate token pricing for like-for-like cost comparisons. Baseten is moving toward token-based pricing as it unlocks more post-training workflows.

### [16:38-19:50] The Post-Training Workflow and Trust
A post-training workflow, end to end: the customer defines their utility function (what to optimize — Baseten can't do this because it doesn't know the product/users), supplies data, and chooses an open-source base model; Baseten provides the scaffolding to turn it into a post-trained specialized model and owns the integration into inference. Concrete example: a medical speech-to-text model where the utility function is minimizing transcription errors, using a base like "Kimi K2.5," fed a dataset, producing a post-trained specialized model running on Baseten. On handing over "the keys to the kingdom": Tuhin jokes Baseten is "the West India Company" / "the rebellion" — an intense internal security posture, boundaries between competing customers to prevent leakage, and brand/track record. App companies move fast and care more about solving the user problem than doing everything from scratch.

### [19:50-25:37] The Open-Source Bet and China vs. America
Baseten's two big bets: an independent application layer exists, and open source stays good enough to post-train. The business model of open-source frontier labs is "TBD"; Meta has swung away from open-sourcing its latest models. The best open-source models today come from China (Moonshot, Alibaba, MiniMax) — driven by a market opportunity to take the "counter position" to closed models and to be relevant. Tuhin frames American open source as a matter of national security: if intelligence is 70-90% cheaper in the East, that's a bad outcome. American players are increasingly aligned around open source (Google's Gemma, Nvidia's Nemotron, Reflection AI). American open-source velocity was decreasing until ~a year ago but is now upticking. On Anthropic's post arguing America either leads (and shuts China down) or is neck-and-neck (a "war," recommending shutdown): Tuhin counters with Baseten's "world of many models" — intelligence shouldn't be owned by two profit-motivated companies acting as "arbiters of morality."

### [25:37-29:20] Heterogeneous Hardware and the CUDA Moat
Baseten runs the majority of its fleet on Nvidia. On the heterogeneous compute ecosystem (Trainium ~$20B revenue run rate, TPUs, Cerebras, Groq, and a long tail: Etched, MatX, Positron, d-Matrix, SambaNova): diversity is philosophically consistent with "a world of many models." But Nvidia's advantages are a fleshed-out supply chain, low cost of capital, a strong TSMC relationship, and above all CUDA and its developer ecosystem ("there's nothing like CUDA"). Inference has two core parts — prefill and decode — and the future is heterogeneous architectures that separate concerns (memory-bound work on one chip, compute on another) rather than running everything on one chip. But for now Baseten optimizes for speed via CUDA, Nvidia GPU availability, and Nvidia-native runtimes/frameworks (TRT-LLM, vLLM, SG Lang).

### [29:31-36:42] Multicloud Compute, Scarcity, and Rent vs. Own
Baseten works across 20 clouds and 87 clusters, stitching different GPUs together to make GPU "fungible" — the core technology, driven by access (GPUs are very hard to find, harder with cloud constraints) and abstraction from customers. Inference is very sticky — "it resembles the way people used to buy databases" and "if your inference is down, your product's down." On rent vs. own: Baseten rents "for now" but will build ownership. Scarcity is "10x worse" than people say (Google Cloud reportedly has a ~10x backlog); ordering ~1,000 GPUs now means Q2 next year (12-15 months out). A B200 cluster at $2.63/hour was quoted to renew at $5.10 — a doubling Tuhin calls egregious and won't accept. Baseten does ~30 trillion tokens/day (reportedly bigger than OpenAI's API and Gemini in token volume); projecting forward means ~150,000 B200-equivalents (~$7B of compute) in two years. Renting can't guarantee that, and owning is ~30% cheaper (vs. a scaled cloud like Oracle's ~30% gross margins) — so owning is about controlling their destiny across the three core risks (open source, app layer, compute access).

### [37:13-42:54] Compute Markets, Next Best Idea, and Student Advice
Compute scarcity will "never normalize" — demand is going up a "billion x" as apps get more agentic and models get bigger, with no "reset period" (the JFK-airport-line analogy; unlike JFK it never closes, and demand shifts geographically — "it's 5 PM somewhere"). If not building Baseten, Tuhin would go the Crusoe route — energy and power — and is most excited about modular ("containerized") data centers that standardize the unit of compute, creating "an API for compute" around which an industry can form. Long/short: long any part of the buildout; short companies that aren't innovating (enterprises are "fine" if they post-train their unique data and do inference). Student advice: study whatever is fun — you can become an expert in anything in six months — and note that data-center project financing is "pretty nifty."

### [43:01-49:08] Q&A — Compute Futures, the Antithesis, and Quicksand
On compute futures markets: interesting but immature — compute deals resemble a "drug market" traded by "guys" on phones all day; there will be markets but it's inefficient, more akin to electricity markets with slippage. The antithesis (bear case) to Baseten: (1) only two players can get compute and own everything, (2) not enough good open-source models, and (3) if you fully believe the AGI thesis, humans have nothing to do — but then inference might be "the only market left." On funding US open source: the government is getting involved; Nvidia, Microsoft, and Google are investing heavily, but it "hasn't borne fruit yet"; artificial incentives and alliances may be needed (contrast: the Chinese government just invested in DeepSeek). On why OpenAI doesn't open-source lagging models: they do somewhat, but investing in post-training means giving up on the AGI thesis where "every dollar should go to pre-training" and pushing the capability gap. On modular data centers vs. VMs: a VM sits several layers higher; modular data centers are about making it cheaper to physically stand up compute. Closing: "everything is quicksand" — the entire stack is changing, and Ilya "might come out with a new architecture" that puts everything up for grabs again.

## Notable Quotes
- "Inference is about to go up a billion x. Not a thousand x, not a million x, a billion x."
- "Inference is the COGS of AI value being delivered."
- "To be defensible against this and keep the thing that makes you special, you need to own your intelligence."
- "We're the West India Company... we're the rebellion. We're trying to arm the rebellion."
- "No matter how much people tell you that there's a supply problem, it is 10 times worse."
- "If your inference is down, your product's down. You don't want to mess with that."
- "It's like a drug market... you have a guy at our office who kind of just sits in the corner and calls people all day asking for compute."
- "Everything is like quicksand — you throw everything away... Ilya might come out with a new architecture and everything is up for grabs again."

## Concepts Introduced
- [[Inference as COGS]] — Inference is the cost of goods sold for delivering AI value; the sticky, mission-critical layer
- [[Own Your Intelligence]] — App companies must post-train custom models to stay defensible rather than feed frontier labs their workflows
- [[Open-Source Lag and Cost Advantage]] — Open source trails frontier ~90 days but runs 70-90% cheaper, enabling viable margins
- [[GPU Fungibility]] — Stitching compute across many clouds/clusters to abstract and make GPUs interchangeable
- [[Compute Scarcity Never Normalizes]] — Demand rises a "billion x" with agentic apps and bigger models; no reset period
- [[Rent vs. Own Compute]] — Owning compute is ~30% cheaper and the only guarantee of access at multi-billion-dollar scale
- [[World of Many Models]] — Intelligence should not be owned by two firms; diversity across models and chips is essential
- [[Modular Data Centers]] — Standardizing the unit of compute ("an API for compute") to industrialize buildout

## Connections to Other Lectures
- Lecture 05: Sachin Katti (OpenAI) says compute is the bottleneck and inference is the majority of compute; Tuhin operationalizes this as an inference cloud and confirms scarcity is "10x worse"
- Lecture 05: Sachin's heterogeneous compute thesis (GPUs + Cerebras + memory-optimized chips) matches Tuhin's view that inference will separate prefill/decode across chips
- Lecture 06 (Yash): The post-training / specialized-model narrative Tuhin builds on is attributed directly to the prior week's speaker
- Chase Lochmiller / Crusoe: Tuhin explicitly contrasts Baseten's rent-for-now strategy with Chase's own-the-data-center economics, and cites energy/power as his next best idea

## Open Questions
- Will open-source models stay within ~90 days of frontier, or will Western open source close the gap with China?
- Can Baseten actually secure ~$7B / 150K B200-equivalents of owned compute in two years given 12-15 month lead times?
- At what point does the compute market mature from a "drug market" into an efficient futures/electricity-style market?
- If the full AGI thesis plays out, is inference truly "the only market left"?
- Does token-based pricing become the industry standard over compute markup for inference clouds?
