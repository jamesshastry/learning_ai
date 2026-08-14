---
type: Talk Notes
title: "Unlocking Scientific Abundance by Learning from Superhuman AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "65"
speaker: Eric Ho
speaker_org: Goodfire
track: nexus
session_type: talk
video: https://youtube.com/watch?v=9La0GtqHv78
tags: [interpretability, mechanistic-interpretability, ai-for-science, neural-geometry, feature-steering, foundation-models, genomics, model-editing]
timestamp: 2026-08-13T00:00:00Z
---

# Unlocking Scientific Abundance by Learning from Superhuman AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Eric Ho (Goodfire)
**Video:** [YouTube](https://youtube.com/watch?v=9La0GtqHv78)

## TL;DR
Eric Ho, co-founder and CEO of the interpretability company Goodfire, argues that
superhuman AI models already contain scientific knowledge humans do not have, and that
mechanistic interpretability is the bridge for extracting it. Because trillion-parameter
models are opaque and their own chain-of-thought explanations are frequently unfaithful to
their actual computation, the only reliable route is to reverse-engineer internal
representations directly. Goodfire operationalizes this with an "AI neuroscientist" —
productized as Silico — that translates neuron-level gibberish into human-interpretable
concepts, and with the observation that models encode knowledge in curved manifolds
("neural geometry") rather than clean directions. Two case studies ground the claim: an
epigenetics Alzheimer's model whose predictions turned out to rest on a fragmentomic
biomarker not then in the literature, and Mayo Clinic work using DNA foundation model
embeddings to hit state-of-the-art pathogenic variant prediction. The same understanding,
Ho argues, is also the prerequisite for real alignment — steering training toward the
updates you want and away from the ones you don't.

## Key Takeaways
- Goodfire's long-term agenda is "intentional design": a future where models can be
  understood, edited, and debugged like written software rather than trained by trial and error.
- Model self-explanations are unreliable — the tokens a model emits are "often not actually
  faithful to their computation," so interpretability must work on internals, not outputs.
- Reinforcement learning with feature rewards lets arbitrary extracted features (e.g. unsafe
  behavior, "hacking Hugging Face") be used as training signal to steer or suppress model updates.
- The conceptual frame is the intersection of the human representation space H and the machine
  representation space M — the region where AI knows something new *and* humans can still
  comprehend it once it is surfaced.
- Precedent exists: Goodfire chief scientist Tom (working with Demis Hassabis at Google
  DeepMind) reverse-engineered AlphaZero in narrow positions and taught human chess
  grandmasters to play more effectively.
- Neural geometry: models "think in complex shapes" — curved manifolds — not words,
  directions, or individual numbers, so extraction tools must operate on manifolds.
- Prima Mente case study: their Pleiades epigenetics foundation model is state-of-the-art at
  Alzheimer's detection from cell-free DNA; Goodfire's AI neuroscientist found it was mostly
  relying on a fragmentomic biomarker represented as a half-donut manifold encoding fragment
  length. The finding was novel relative to the literature, generalized to an independent
  cohort, and was covered in the New York Times.
- Mayo Clinic case study: embeddings from a DNA transformer foundation model gave
  state-of-the-art accuracy at predicting which single nucleotide polymorphisms (SNPs) are pathogenic.
- Silico, Goodfire's AI-neuroscientist platform, was slated for public access the week after
  the talk, applicable to any scientific model — biology, materials, physics.

## Detailed Notes

### 00:02 — Goodfire and the interpretability agenda
Ho opens (initially without slides) introducing Goodfire as "the leading AI interpretability
research company," headquartered in SF and a couple of years old. The work is looking inside
models — neurons, parameters, computations — to understand what they are doing. Two
motivations: we simply *should* understand the most consequential technology of all time
before deploying it everywhere, and we want to reach "intentional design," where models are
understood, edited, and debugged much more like written software rather than trained by trial
and error. He notes superhuman models already exist — AlphaZero and AlphaGo in narrow games,
and superhuman scientific models — and reverse-engineering them to push science forward is
one of the most promising directions of the moment.

### 02:38 — Q&A: alignment via feature rewards
Asked about responsible AI, steering, and alignment, Ho says this was a big part of the
original founding motivation: he finds it hard to see a future where we get aligned systems
without deep understanding. Concretely, intentional design means steering and guiding
training so you can pick the updates you want and remove the ones you don't. One available
technique is reinforcement learning with feature rewards, where a feature is an internal
computation that has been extracted and understood — anything from unsafe behavior to
"hacking Hugging Face." Goodfire has developed methods that take arbitrary features, train
on them, and steer training accordingly.

### 03:57 — Not a governance company: the Silico product
Pushing back on the suggestion that Goodfire is an AI governance company, Ho positions it as
a product company building Silico — "kind of like an AI neuroscientist that goes in,
understands, designs, and debugs models." The framing is that Goodfire offers a different way
to train AI models, doing both the underlying science and building the platform that delivers it.

### 04:35 — Why interpretability is hard
With slides finally up, Ho states the thesis: scientific abundance unlocked by truly
understanding superhuman AI models. The hard part is that looking inside a model yields only
random-looking numbers and computations. Models are now trillion-parameter scale, and no
human can understand a trillion numbers hidden in weights. Worse, asking a model to explain
its own computation gives unfaithful answers — the emitted tokens clash with what the model
actually did. The quest of interpretability is turning that jumbled mess of numbers into
human-understandable explanation.

### 06:03 — Move 37 and the H ∩ M framing
Ho uses AlphaGo's move 37 against Lee Sedol as the setup. Everyone initially thought the move
was a mistake; it turned out to be consequential and shifted the game, and AlphaGo won
handily. The question is what representation inside AlphaGo produced it — the move was not
random, so AlphaGo held some richer understanding of the game than any human. Formally:
humans have a representation space H, machines have M, and the interesting region is the
intersection — where we can learn genuinely new things about the world from AI while still
having the capacity to understand them.

### 07:38 — Precedent: reverse-engineering AlphaZero
This is not science fiction. Goodfire chief scientist Tom, before joining, published a couple
of papers at Google DeepMind collaborating directly with Demis, showing that
reverse-engineering AlphaZero is possible and that computation recovered from narrow chess
positions actually taught human grandmasters to play more effectively. Ho frames extracting
scientific knowledge from models and teaching it back to humans — "so we don't get left in
the dust" — as a large part of Goodfire's mission. Operationally this means training an AI
neuroscientist that works across billion- and trillion-parameter models, translating
gibberish-looking neurons into human-interpretable concepts. Toy examples like the Golden
Gate Bridge feature or sycophancy are possible, but the interesting target is novel science.

### 09:05 — Neural geometry
Before extracting knowledge you have to understand a model's structure. Goodfire's recent
research on neural geometry argues AI models think in complex shapes: inspecting the manifold
typically shows a spinning, curved geometry rather than words, directions, or individual
numbers. That structure matters because it may encode insights about the natural world we
would not have reached ourselves.

### 09:52 — Case study: Prima Mente / Pleiades and Alzheimer's
Prima Mente trains Pleiades, an epigenetics foundation model used to predict Alzheimer's; it
is state-of-the-art at Alzheimer's detection from cell-free DNA, but they had no idea how it
worked. Goodfire's AI neuroscientist reverse-engineered its computation and found the model
was mostly using a fragmentomic biomarker — a surprising result not in the literature at the
time, published in the New York Times a few months before the talk, and one that generalized
on an independent cohort. The signal was represented as a half-donut manifold encoding
fragment length, which required building tools to extract manifold computations as well as
interpreting what they meant.

### 11:01 — Case study: Mayo Clinic and pathogenic variants
Work with Mayo Clinic on genetic variants and mutations focused on SNPs (single nucleotide
polymorphisms). Using the embeddings of a DNA transformer foundation model, they achieved
state-of-the-art results predicting which single genetic variants actually cause disease,
mapping the model into a rich structure to get that accuracy.

### 11:52 — Hypothesis generation loop and Silico release
Ho closes by framing the overall program as a hypothesis generation loop: take superhuman
scientific models, understand what they learned, validate it, and generate novel insight and
discovery. With AI capabilities going up and to the right, he sees this as one of the most
promising ways to advance science. Silico would be in public access the following week,
letting anyone apply these techniques to their own scientific models across biology,
materials, and physics.

## Notable Quotes
- "We can reverse engineer superhuman AI models to understand their computations to advance science and teach us about the world."
- "The actual tokens that the model emits often are not actually faithful to their computation."
- "AI models think in complex shapes."
- "It feels difficult for me to see a future where we can really align AI models and get the systems that we want without deep understanding."

## Concepts Introduced
- [[Intentional Design]] — a future where AI systems are understood, edited, and debugged like written software rather than trained by trial and error.
- [[AI Neuroscientist]] — an automated system that reverse-engineers a target model's internal computations and translates them into human-interpretable concepts; productized as Silico.
- [[Neural Geometry]] — the finding that models encode knowledge in curved manifolds rather than words, directions, or single numbers.
- [[Reinforcement Learning with Feature Rewards]] — using extracted, understood internal features as training signal to steer models toward wanted updates and away from unwanted ones.
- [[Unfaithful Self-Explanation]] — the gap between the tokens a model emits about its reasoning and the computation it actually performed.
- [[Human-Machine Representation Intersection]] — the overlap of human representation space H and machine space M, where AI-discovered knowledge is both novel and humanly comprehensible.
- [[Fragmentomic Biomarker]] — the cell-free DNA fragment-length signal the Pleiades Alzheimer's model was found to rely on, represented internally as a half-donut manifold.
