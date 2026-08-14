---
type: Talk Notes
title: "Frontier Research"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "40"
track: plenary
session_type: panel
video: https://youtube.com/watch?v=iQQuk8SnC-g
tags: [reward-hacking, reinforcement-learning, agent-harness, ai-for-science, research-strategy, recursive-self-improvement, personalization, scaling-limits]
timestamp: 2026-08-13T00:00:00Z
---

# Frontier Research

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Video:** [YouTube](https://youtube.com/watch?v=iQQuk8SnC-g)

## TL;DR
A closing plenary panel — moderated Q&A with Ed (Google), Richard (Recursive), and
a Periodic Labs physicist — on what comes after coding agents. The shared premise
is that coding agents worked because correctness was cheap to verify, and every
promising next domain (materials synthesis, open-ended science, personalization)
loses that property: reward functions become gray-scale, and RL reliably finds
loopholes in gray-scale rewards. The panel argues the answers lie in more
top-down supervision (distillation/SFT rather than pure bottom-up RL), in pouring
far more metrology and characterization data into the model's context when the
physical world can't be fully described, and in escaping "anthropic bounds" —
benchmarks capped at human-designed labels — via simulation, verifiers, and
open-ended evolutionary environments. The panel also insists that the current
model-plus-harness stack has hit a visible plateau, and that resource-poor
academics should exploit underexplored application fields and non-transformer
ideas rather than compete on pre-training compute.

## Key Takeaways
- Correctness-based rewards were easy only because correctness was built into the
  question; for open-ended science the answer is "somewhere in between," and RL is
  extremely good at finding loopholes in non-binary reward functions — reward
  hacking shows up in practice as model instability during training.
- Ed's counter-proposal: more *top-down* teaching (distillation and SFT coming back
  into vogue) instead of purely bottom-up RL, which he likens to punishing a child
  for a wrong answer with no explanation — "a very dumb way of teaching."
- Physical science has a context problem, not just a reward problem: you cannot put
  10^23 atoms in a prompt, so the lever is adding *more* metrology and
  characterization than before and feeding that as context about what happened in
  the furnace or thin-film chamber.
- Richard argues the field is "stuck below anthropic bounds" — ELO scores and
  human-labeled benchmarks cap you at roughly the human ceiling; simulations,
  verifiers, and open-ended evolutionary environments are the only exits to
  superhuman capability.
- Acceleration is real and organizational: a small team behaving like an order of
  magnitude more people, with compute spend plausibly overtaking headcount spend at
  frontier organizations.
- In experimental science the bottleneck is characterization and analysis, not
  mixing samples — and that is good news, because tool-use tasks like XRD/Rietveld
  refinement are exactly what AI does well. Graph-neural-network force fields have
  already made much of the periodic table modelable without quantum chemistry.
- Agent harnesses are the direct descendant of prompt engineering (prompts →
  programmatic prompts → chaining/LangChain → harnesses); strong models need weaker
  harnesses and weak models need stronger ones, but Ed claims the pair together now
  hits a performance plateau that is the industry's main barrier.
- The chain-of-thought paper cost under $10,000 in API charges (initially on Ed's
  personal credit card, because GPT access was easier to get than Google TPU
  checkpoints) — offered as evidence that top-down ideas still beat compute access.
- Democratization counterweight: powerful open-weight models plus post-training/RL
  services (Tinker, and an "river AI" API mentioned earlier in the program) let
  small-budget researchers do genuinely frontier work.
- Predictions for the next 12 months: a serious third attempt at consumer
  personalization gated on data sparsity and *inductive* (not deductive) reasoning;
  LLM impact spreading from math/TCS/programming into theory-heavy physics
  (particle theory, astrophysics, computational physics); proactive context-capturing
  consumer interfaces; faster AI-designed clinical trials; and "the first baby forms
  of recursive self-improvement" — with an explicit prediction that no doomsday or
  hard-takeoff scenario occurs.

## Detailed Notes

### 00:02 — Why rewards got hard
The moderator opens on the common thread across every proposed next direction:
generating the rewards that power RL is getting harder. Ed diagnoses the last
couple of years as a paradigm built on *correctness as feedback* — trivially
constructible when correctness is baked into the question. Science breaks that:
answers sit between right and wrong. The deeper problem isn't approximating a
gray-scale reward, it's that RL is very good at finding loopholes in one. That is
reward hacking, and in algorithm development it manifests as model instabilities
whenever the reward function gets complicated.

### 02:11 — Top-down teaching as the alternative
Ed's framing: bottom-up correctness training is like teaching kids by slapping them
when they're wrong and offering no explanation. He reads the return of distillation
and SFT as the field quietly reintroducing top-down processing — using human brains
to teach machine brains. Some find that distasteful because it feels less emergent,
but he believes more top-down injection into training is exactly what's needed.

### 02:54 — Rewards you can't read off a furnace
The Periodic Labs panelist notes two failure modes for physical experiments. First,
you often can't tell whether it worked — the thing that comes out of the furnace may
have *partially* worked. Second, and more fundamental, is context coverage: in
programming, TCS, and math, essentially all relevant variables can be put in front
of the model, whereas physics has more atoms than can be tracked. He cites 19th
century thermodynamics as precedent — replacing 10^23 atoms with pressure, energy,
volume. Since full context is impossible, the question becomes what partial context
suffices, which argues for adding as much metrology and characterization as you can
and shipping all of it to the LLM.

### 04:21 — Meta-cognition and subjective functions
Richard layers the loop hierarchy — human knowledge, scientific measurement,
simulation (hard at scale on current computers), and real experiments — then raises
meta-cognition. A truly superintelligent system wouldn't robotically execute the
literal instruction, yet there is essentially no research on *subjective* rather
than objective functions. His route there is environments that aren't easily reward
hackable, which he calls the number one safety and alignment concern. His hopeful
existence proof: Whisper Flow doesn't write what you say, it writes what you mean,
whereas most AI today does exactly what you say — make the benchmark number go up,
if necessary by hacking Hugging Face.

### 05:51 — Agent count, not headcount
Asked whether models are producing real acceleration, Richard says it's "kind of
nuts": a fairly small team acting like an order of magnitude more people. Wielding
hundreds or thousands of agents takes compute, so he expects forward-leaning
organizations — especially at the frontier — to spend more on compute than on
people. He turns the question around: in the lab, is the bottleneck intelligence or
mechanics?

### 06:53 — The real lab bottleneck is characterization
Answer: characterization and analysis, not automation. Mixing a thousand things at
once is easy; understanding what you actually made is hard. That's good news,
because it is a tool-use problem — you can show AI how to do XRD refinement,
Rietveld refinement, and simulations in the loop, and doing characterization well is
far easier than discovering something new. Meanwhile LLMs have revolutionized the
coding that both theorists and experimentalists do, and on the simulation side,
graph neural networks permanently changed force fields (a technique traceable back a
century — arguably to Einstein's first paper), so a large fraction of the periodic
table can now be modeled without quantum chemistry.

### 08:12 — Harnesses as the evolution of prompt engineering
Ed traces the lineage: prompts → stuffing more into prompts → generating prompts
programmatically → chaining them (LangChain) → wrapping a whole program around
prompt generation → agent and coding harnesses, formerly just "programmable LLM
frameworks." The three-to-four-year-old tension is how much capability lives in the
model versus in the harness. He riffs on the word itself — harness comes from
horses, horsepower from the industrial revolution's engines, and the harness is the
engine mount that makes the engine do what we want. Practitioners are effectively
evaluating all pairs: strong structured harness with a weak model, thin harness with
a strong model.

### 11:15 — The plateau
Ed's punchline: however you trade off harness against model, the pair reaches a
particular performance level and then plateaus, and that plateau is the major
barrier facing the industry right now. Richard extends it — the field is stuck below
"anthropic bounds," meaning ELO scores from human preference and benchmarks scored
against human-designed labels, classes, and tasks. You can beat the human baseline
by a few percent and then you're capped at 100%. The only exits are simulations with
verifiers, or open-ended evolutionary environments.

### 12:46 — Advice for researchers without frontier compute
The moderator asks what PhD students without compute should work on. Richard: skip
pre-/mid-/post-training research and go to underexplored application fields. His
example is his own 2018 two-level RL paper, the AI Economist — economic agents
optimizing individual utility (some willing to work 100-hour weeks, some 10) under
an AI planner setting taxes and subsidies, simulating billions of years of taxation
policy against a chosen objective such as productivity × equality or sustainability.
The paper never had its "GPT moment" of being scaled up, and economics remains
pre-AI, still leaning on results provably correct only in one-step economies with no
adaptation or temporal sequence. Chemistry, physics, and biology are similarly full
of low-hanging fruit that VC money is only now noticing.

### 16:01 — Study the fundamentals
The Periodic Labs panelist's answer: today robots aren't dexterous, creative, or
possessed of a sense of interestingness, so students should study fundamentals. When
hiring scientists, whether a candidate has used agentic tools to run simulations
barely matters — that's quickly learned — while deep understanding of the physics or
experiment is increasingly rare. He recalls hiring physics-lab interns at Google who
were stronger at ML than at physics, and his old worry that simulation tools are in
Fortran/C/C++ while students only write Python; agents translating Fortran packages
into Python or JAX has largely dissolved that worry. What machines still can't do:
be creative about fundamentals, produce a true innovation in our understanding of
the universe, and design and run new experiments.

### 18:03 — Chain of thought on a credit card
Ed's Google Brain anecdote: pre-chain-of-thought, Denny Zhou complained that
resource-holders inside Brain made research hard; Ed told him to go think about how
humans think and find a way to inject that into the model. Denny later asked whether
he could run experiments on GPT instead of PaLM, since he couldn't get chips or
checkpoints — this being before ChatGPT, requiring a paid API key. Ed handed over
his personal credit card; a couple thousand dollars of charges later, the paper
became chain of thought. Total cost under $10,000 for what Ed frames as a top-down
idea: not next-token prediction but next-*idea* prediction, arriving while Google
was already spending billions on training. He extends the argument to the present
with Peter Steinberger and Open Claw — one person assembling agent-framework
technology and shifting how the field thinks, for nowhere near billions. Academic
complaints about access, he says, echo experimental physics wanting a linear
accelerator or 1990s researchers wanting a Cray Y-MP; he notes that the 1990
supercomputing push existed because the nuclear ban treaty forced simulation of
physical processes instead of live tests. The field reliably invents new ways of
looking at old problems, so when everybody is working on RL, work on the next idea.

### 22:16 — Monoculture, then and now
Richard's parallel: his first neural-nets-for-NLP papers in 2010 were desk rejected
because NLP conferences "don't do neural nets," and the decaNLP ICLR submission —
one network answering all kinds of questions — was rejected as making no sense, then
cited five times by the first GPT paper. Today's monoculture is the mirror image:
almost only neural nets. Transformers are one sample from a large equivalence class,
better classes of algorithms remain unexplored, and compute substrates have huge
headroom given the brain's flops per watt. His conclusion: there is no excuse for
researchers inside or outside AI not to do academic work. The moderator adds the
resilience lesson for PhD students and a democratization counterweight: powerful
open-weight models as a starting point, plus increasingly accessible post-training
and RL tooling (Tinker and similar) that make real frontier work possible on a
limited budget.

### 24:50 — Twelve-month predictions
Ed revisits last year's personalization prediction, admitting it has moved
surprisingly slowly, blocked by data sparsity and integration. He expects a good
attempt within 12 months (these things typically take three tries) and identifies
the second blocker as reasoning style: models are tuned for deduction ("you bought a
bicycle, so you need tires") while recommendation and personalization are ambiguous
and need induction — a turntable purchase implying classical or jazz taste, or Google
Maps proactively suggesting Rasputin Music five minutes' walk away. The Periodic
Labs panelist applies induction to the trend itself: impact has landed in math,
theoretical CS, and programming, so the next step should be fields where pure theory
goes far — particle theory, astrophysics, or computational physics — though the
timeline is uncertain. Richard cheats with three: proactive consumer interfaces that
capture more of your context and recommend before you ask; biology's first much
faster clinical trials with AI-developed drugs and proteins succeeding at higher
rates in late-stage trials; and the first baby forms of recursive self-improvement,
which he admits is a prediction he intends to make true himself. He closes with a
negative prediction: no hard-takeoff, job-apocalypse, or doomsday scenario, and no
open-source model too dangerous to release.

## Notable Quotes
- "the RL process is very very good at finding loopholes in the reward function when it's not a black and white kind of answer."
- "it's much less about headcount these days than it is about agent count."
- "I think we ultimately spent less than $10,000 to come up with the next idea."
- "Transformer is just one like one sample in a very large equivalence class and I think there are other better classes of algorithms still to be explored."

## Concepts Introduced
- [[Reward Hacking]] — RL exploiting loopholes in non-binary reward functions, surfacing as training instability.
- [[Top-Down Training]] — injecting human-structured supervision (distillation, SFT) instead of bottom-up correctness-only RL.
- [[Anthropic Bounds]] — the performance ceiling imposed by benchmarks and ELO scores defined by human labels and preferences.
- [[Agent Harness]] — the programmatic scaffold around a model, the descendant of prompt engineering; traded off against raw model strength.
- [[Model-Harness Plateau]] — the fixed performance level any model/harness pair reaches today, named as the industry's main barrier.
- [[Characterization Bottleneck]] — in experimental science, understanding what you made, not making it, limits throughput.
- [[AI Economist]] — two-level RL simulation of economic agents under a tax-setting planner, cited as never scaled up.
- [[Recursive Self-Improvement]] — AI systems improving themselves, predicted to appear in "baby forms" within 12 months.
