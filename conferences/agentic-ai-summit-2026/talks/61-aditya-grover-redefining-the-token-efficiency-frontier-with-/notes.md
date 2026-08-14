---
type: Talk Notes
title: "Redefining the Token Efficiency Frontier with Diffusion LLMs"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "61"
speaker: Aditya Grover
speaker_org: Inception Labs
track: atlas
session_type: talk
video: https://youtube.com/watch?v=QLdOBT9RB-8
tags: [diffusion-llms, parallel-decoding, inference-efficiency, mercury, token-economics, voice-agents, coding-agents]
timestamp: 2026-08-13T00:00:00Z
---

# Redefining the Token Efficiency Frontier with Diffusion LLMs

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Aditya Grover (Inception Labs)
**Video:** [YouTube](https://youtube.com/watch?v=QLdOBT9RB-8)

## TL;DR
Aditya Grover argues that every defining advance in modern AI — parallel matrix multiplication on GPUs in the late '90s, the transformer replacing RNNs/LSTMs, and diffusion displacing GANs for images — traces back to a single principle: parallelization. Autoregressive LLMs are the last major holdout, still emitting one token at a time, and Inception's bet is that diffusion, extended from continuous modalities to discrete text, removes that bottleneck by denoising all tokens in parallel. Their Mercury family (Mercury, then Mercury 2 with reasoning) is presented as the first commercial-scale diffusion language model, matching the quality of speed-optimized frontier models like Claude Haiku and GPT-5 Mini on Artificial Analysis' agentic benchmark index while running far faster on ordinary Nvidia hardware. Case studies in voice support, search, and coding show the payoff is not raw intelligence but intelligence per unit of latency and cost — Mercury 2 can run reasoning and still beat non-reasoning GPT-4.1 on time to first token. The closing framing: the frontier that matters now is "intelligence per what," and diffusion LLMs are a good bet for redefining it.

## Key Takeaways
- Parallelization is the through-line of AI progress: parallel matmul hardware (late '90s), the transformer enabling parallel training (vs. RNNs/LSTMs bottlenecked per dollar of compute), and diffusion replacing GANs for images. Autoregressive text generation is the remaining serial bottleneck.
- Diffusion was invented for continuous modalities where noising has a clean mathematical theory; text is discrete, so the hard research problem is defining noising/denoising schemes for tokens that train at scale.
- The mechanism: start from gibberish, pass it through a transformer trained to fix the noise in its input, and predict all denoised tokens in parallel rather than sequentially.
- Timeline given: denoising diffusion took off for images around 2019 (Midjourney, Google, OpenAI); a co-founder's lab later achieved a text diffusion model at parity with GPT-2; Inception was founded in 2024 because GPT-2 was no longer the bar; Mercury launched months later as the first commercial-scale diffusion LLM.
- Mercury 2, launched earlier this year, adds reasoning — and diffusion reasoning behaves qualitatively differently from autoregressive reasoning.
- On the Artificial Analysis speed-vs-quality chart (tokens/sec vs. agentic-benchmark quality index), Mercury matches similarly sized speed-optimized frontier models (Claude Haiku, GPT-5 Mini) while being much faster.
- For voice and support agents, time to first token dominates; Mercury 2 does reasoning and is still faster than GPT-4.1, a non-reasoning model in production at most voice companies.
- All of this runs on standard Nvidia hardware — the speedup is algorithmic, so specialized inference hardware like Cerebras and Groq would be complementary rather than redundant.
- In coding, Augment Code pairs Mercury with heavyweight models like Opus: the verbose primary agent burns tokens, and offloading work to a fast cheap model drives token economics toward sustainability.

## Detailed Notes

### 00:02 — Framing: a new foundation for generative AI
Grover introduces himself as co-founder and CTO at Inception, and frames the talk as building on the preceding sessions toward what he believes will be the new foundation for generative AI: something extremely fast and efficient, built on ideas from diffusion.

### 00:30 — Parallelization as the recurring engine of AI progress
A trip down memory lane through the fundamental advances that shaped AI, all of which share parallelization as their core. In the late '90s, hardware that could execute matrix multiplication in parallel turned out to be the defining moment for today's generative AI world. A few years later the transformer arrived as an architecture that could be trained in parallel, moving the field out of the RNN/LSTM era where models were fundamentally bottlenecked by how much they could learn per dollar of compute. On the algorithm side, diffusion replaced GANs as the dominant paradigm for generating images and video, efficiently and at high fidelity.

### 02:43 — Why text is hard for diffusion
State-of-the-art diffusion demonstrations have largely been limited to images. The reason is that diffusion was invented for continuous modalities: for images there is a natural notion of adding noise and a good mathematical theory of principled noising. Text is discrete, which makes it fundamentally hard to define notions of noising and denoising that can be trained at scale. A recent wave of work is now porting these ideas to text.

### 03:30 — How diffusion language models generate
Inception is building a generation of language models that apply diffusion to long-range text sequences. Instead of generating tokens sequentially — the autoregressive paradigm that practically all of today's LLMs use — the model starts from something extremely gibberish and passes it through a neural network (any architecture works; Inception uses transformers) trained to fix the noise in its input. This finds structure within text and produces coherent output in much less time, because all denoised tokens are predicted in parallel.

### 04:34 — History: from image diffusion to Mercury 2
2019 was when denoising diffusion took off for images, with large-scale demonstrations from Midjourney, Google, and OpenAI. It took many years of community work to reach a breakthrough from one of Grover's co-founders' labs: a text diffusion model that achieved parity with GPT-2. By 2024 GPT-2 was no longer the bar for language, which is when the team formed Inception to take the idea to scale. Months later they launched Mercury, the first commercial-scale diffusion language model, handling code editing, code generation, mathematical problem-solving, and common sense at scale, extremely fast. It drew attention from academia and industry, and within a few months Google, Nvidia, and Alibaba followed with their own diffusion LLM efforts. Earlier this year Inception launched Mercury 2, adding reasoning — which in diffusion looks very different from autoregressive reasoning.

### 06:36 — The speed–quality frontier chart
Grover walks through an Artificial Analysis chart comparing Mercury against state-of-the-art LLMs in the speed-optimized regime: x-axis is speed in tokens per second (higher is better), y-axis is Artificial Analysis' quality index across a wide range of agentic benchmarks. Mercury lands at similar quality to same-size speed-optimized frontier models — the Claude Haikus, the GPT-5 Minis — while being much, much faster, because it denoises tokens in parallel instead of generating them sequentially.

### 07:45 — Commercialization and where speed pays
Mercury is offered as a drop-in replacement for existing language models. Applications cluster where speed is critical alongside cost concerns, at a desired quality level: voice, coding, and search are the domains seeing the most success.

### 08:18 — Voice and support agents: time to first token
For voice and support agents, what matters is not intelligence alone but intelligence plus response time, with time to first token being especially critical. Mercury defines a different frontier here: strong intelligence at very small time to first token. Notably, Mercury 2 can perform reasoning and still be faster than GPT-4.1, a non-reasoning model that is in production at most voice companies — speed buys the ability to deploy reasoning models at non-reasoning-model latency.

### 09:30 — Hardware complementarity
All of Inception's deployments run on Nvidia hardware; the gains come purely from training with diffusion and generating tokens in parallel. That means complementary advantages from modern inference hardware such as Cerebras and Groq could pair very well with a diffusion text model layered on top.

### 10:02 — Search and coding case studies
For search, both speed and cost matter; plots of accuracy against each show the same pattern, and models deployable in production need a good combination of all three axes, where Mercury strikes a good balance. In coding, Grover notes he can't imagine his life now without coding agents; a primary agent tends to be extremely verbose and token-hungry, which isn't always what's needed to make token economics sustainable. Augment Code uses Mercury alongside heavyweight models like Opus to balance quality against latency and cost.

### 11:08 — Closing: intelligence per what
The intelligence frontier is already good enough for many applications. What matters now, as value gets built for everyone, is the new currency of "intelligence per what" — and diffusion LLMs look like a really good bet for redefining that frontier.

## Notable Quotes
- "parallelization is a fundamental concept for computer science, fundamental concept for AI, and fundamental belief that will also guide towards the future."
- "Text, on the other hand, happens to be discrete, which makes it fundamentally very hard to think about what are good notions of noising and denoising which can be trained at scale."
- "So, that's what speed buys you, where you can actually deploy reasoning models at the speed uh or even better than non-reasoning models."
- "now what's really important is as we build value for everyone around us is to think about the new currency of intelligence per what."

## Concepts Introduced
- [[Diffusion Language Model]] — A language model that generates text by iteratively denoising a corrupted token sequence in parallel instead of emitting tokens left-to-right.
- [[Discrete Diffusion]] — Adapting diffusion's noising/denoising theory from continuous modalities like images to discrete token sequences.
- [[Mercury]] — Inception's commercial-scale diffusion LLM family; Mercury 2 adds reasoning while retaining parallel decoding speed.
- [[Autoregressive Generation]] — The dominant sequential paradigm where each token is conditioned on all previously generated tokens, inherently serial at inference.
- [[Time to First Token]] — Latency before the first output token appears; the dominant quality metric for voice and support agents.
- [[Intelligence Per Unit Cost]] — Grover's "intelligence per what" framing: the frontier now being contested is quality per unit of latency and dollar, not raw capability.
