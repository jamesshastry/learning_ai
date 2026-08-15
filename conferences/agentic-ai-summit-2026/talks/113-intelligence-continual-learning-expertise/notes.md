---
type: Talk Notes
title: "Intelligence + Continual Learning = Expertise"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "113"
speaker: Yu Su
speaker_org: Neocognition
session_type: talk
video: https://youtube.com/watch?v=VRWrA_KhHwU
tags: [continual-learning, language-agents, expertise, world-models, moravecs-paradox, enterprise-ai, agent-deployment, scaling]
timestamp: 2026-08-13T00:00:00Z
---

# Intelligence + Continual Learning = Expertise

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Yu Su (Neocognition)
**Video:** [YouTube](https://youtube.com/watch?v=VRWrA_KhHwU)

## TL;DR
Yu Su argues that the puzzling gap between frontier model intelligence and slow
enterprise AI diffusion is explained by a category error: intelligence and
expertise are different, largely orthogonal quantities, and continual learning is
the bridge between them. Intelligence is the capacity to solve a stated problem
by expansive search over a solution space; expertise is accumulated, situated
competence — effectively a world model of one particular micro-world that is
contractive, cutting search rather than expanding it. Because modern society is
millions of heterogeneous micro-worlds each with its own "local physics," no
static pretrained model can compress them all, which is why forward-deployed
engineers exist, why token bills explode, and why value accrues to the infra and
model layers rather than applications. He defines continual learning as adaptive
compression of experience into reusable structures for future behavior, and
projects a future of "unbounded expertise from bounded intelligence" that would
bifurcate the market between frontier intelligence and expertise scaling.

## Key Takeaways
- The AI frontier shows a paradox: models keep getting more intelligent (OpenAI
  announced solving 10 more major open math problems that morning) while
  enterprise diffusion lags far behind expectations.
- The explosion of forward-deployed engineers and deployment consultancies is
  itself evidence of the gap — if the models were truly capable, they would
  deploy themselves the way a competent human hire does not need an FDE.
- Roughly 90% of value in the AI stack accrues to the infra and model layers,
  under 10% to the application layer, with OpenAI running negative margins —
  Su calls this an unstable equilibrium for the ecosystem.
- Coding is the first mass market for language agents (visible in Anthropic's
  revenue ramp) because it is already a fully symbolic, well-recorded and
  well-maintained world; outside that privileged domain results are much weaker.
- This is a modern Moravec's paradox: 1980s AI found symbolic reasoning easy and
  perception/mobility hard; today's agents ace math and code but struggle with
  ordinary everyday digital work.
- Society is not one world but millions of micro-worlds — each profession and
  company has unique local physics (structures, constraints, affordances,
  dynamics) too heterogeneous and dynamic for any static compressed model.
- Intelligence is expansive (searches, spins up hundreds of sub-agents, burns
  tokens because it cannot accumulate from the past); expertise is contractive
  (forms shortcuts and effective domain structures that shrink the search space).
- Continual learning is defined as adaptive compression of experience into
  reusable structures for future behavior — four elements (what experience, how
  compressed, into what structure, how reused) that any such claim must specify.
- Plotting intelligence against expertise shows they are largely orthogonal:
  without continual learning a smarter model is just "the world's smartest
  novice," and the continual learning algorithm sets the slope of the curve.
- The speaker rejects the job-displacement narrative: the world suffers a
  shortage of expertise, and making expertise abundant would lower friction and
  push many currently-not-worth-doing problems over the threshold of viability.

## Detailed Notes

### 00:02 — Three concepts and the bizarre observations they explain
Su frames the talk as deliberately conceptual, covering intelligence, expertise,
and how continual learning bridges the two. He motivates it with anomalies at the
AI frontier: models have become extremely intelligent (OpenAI had that morning
announced solving ten more major open math problems), yet enterprise diffusion is
much slower than anyone expected. The proliferation of forward-deployed engineers
and deployment companies is the tell — if these systems are so smart, why do they
need FDEs to deploy them, when humans do not need an FDE to be taught a job?
Alongside that, roughly 90% of value in the AI stack flows to infrastructure and
model layers, under 10% to applications, and OpenAI runs a negative margin. That
is not a stable ecosystem equilibrium.

### 01:42 — Language agents and the privileged world of code
The current generation of agents are best called language agents, since language
use for reasoning and communication is their defining trait. They have found
their first mass market in coding, most visible in Anthropic's revenue ramp.
Su's explanation is that coding is already a "language-privileged" world:
everything is represented symbolically and is very well recorded and maintained,
which makes it a near-perfect substrate for language agents. Leaving that
privileged world, things go much worse — he cites the MIT NANDA report on
enterprise AI deployment failures, noting that one can argue with the exact 95%
figure but it is directionally correct about the difficulty, alongside the many
bizarre agent failure modes that led Karpathy on the Dwarkesh podcast to say 2025
was not the year of agents but the start of the decade of agents, specifically
naming computer use and continual learning as the open challenges.

### 03:18 — A modern Moravec's paradox and the micro-worlds hypothesis
Su reads all of this as a modern restatement of Moravec's paradox. The 1980s
version held that for AI, hard things are easy and easy things are hard: symbolic
reasoning was tractable while mobility and perception, effortless for humans, were
not. Today the same shape recurs — models are excellent at math and coding but
struggle at everyday digital work. His hypothesis is that modern society is not
one unified world but millions of micro-worlds. Every profession differs; every
company is special (that specialness is why it exists); each environment has its
own local physics of structures, constraints, affordances, and dynamics. That
landscape is too heterogeneous and too dynamic for any static model to compress
into a single representation, so an agent must continually learn on the job to
form specialized expertise.

### 04:39 — Intelligence vs. expertise
Restricted to the LLM context, intelligence is the capacity to solve problems:
given a problem statement and context, reason through a gigantic solution space —
possibly spinning up hundreds of sub-agents — and find a solution. Expertise is
different: accumulated and situated competence, the ability to act reliably,
efficiently, and with judgment to deliver superior performance on a particular
job in a particular environment. Drawing on cognitive science, Su describes
on-the-job learning as continually forming new mental representations of the
domain. These manifest in several ways: experts see differently (an expert
scanning a long crash report locates plausible failure points immediately where
an intern cannot), they see deep structure rather than surface patterns, they
know that everything is conditional — every rule carries preconditions for when
it holds plus exceptions where it can be bent against reality — and judgment and
taste, much discussed lately, also derive from expertise. Expertise is thus
essentially a world model of a micro-world, a foundation for perception,
reasoning, and decision making.

### 07:10 — Expansive vs. contractive
The comparison Su considers most interesting is directional. Intelligence, at
least in its current form, is expansive: it looks for context on the fly and
expands its search, and because it cannot accumulate from the past it consumes
enormous quantities of tokens — he notes Neocognition burns millions of dollars
in tokens. Expertise is contractive: it forms shortcuts and effective structures
of the domain that reduce the search process and shrink the search space.

### 08:04 — Defining continual learning
Acknowledging that continual learning is a confusing term, Su offers a unifying
definition: the process of adaptive compression of experience into reusable
structures for future behavior. All four elements matter and must be specified in
any concrete claim — what kind of experience, how it is compressed, into what
kind of structure, and how that structure drives future behavior. The adaptivity
requirement is that what was compressed in the past should determine how future
compression happens.

### 09:04 — Orthogonality and unbounded expertise from bounded intelligence
Plotting intelligence on the x-axis and expertise on the y-axis, the two are
largely orthogonal. A more intelligent model without continual learning becomes
the world's smartest novice, brute-forcing every problem with raw intelligence —
which is why token bills are exploding. Different continual learning algorithms
set the slope of the learning curve. This suggests the most interesting possible
future: unbounded expertise from bounded intelligence. If there is an intelligence
threshold — call it escape intelligence — then crossing it plus a strong continual
learning algorithm could yield essentially unlimited expertise, or at least enough
for 90-95% of jobs in the world. That implies a sharp market bifurcation: frontier
labs keep building more intelligent models for the use cases that need them, while
for the other 90-95% of jobs current models may already be good enough and the
remaining work is continual learning.

### 11:04 — Expertise as the next scaling dimension
Su closes by naming expertise the next dimension for scaling, but explicitly not
as labor replacement — he does not believe the job-displacement narrative. The
world is in a shortage of expertise: ideally everyone would have personal health
care, a personal financial advisor, personal tutoring and so on, and every company
would build its own local human-AI learning loop where knowledge and IP accrue.
Making expertise abundant would lower friction across many problems and push new
problems over the threshold of being worth doing, creating new opportunities in
society.

## Notable Quotes
- "So every environment has its unique local physics. The structures, the constraints, the affordances, the dynamics."
- "it will become what I call the world's smartest novice just tries to brute force its way through every problem using raw intelligence. That's why everyone's tokens bill is exploding"
- "continuous learning is the process of adaptive compression of experience into reusable structures for future behavior."
- "I don't believe in the job displacement narrative. I think we are in a great shortage of expertise."

## Concepts Introduced
- [[Expertise]] — Accumulated, situated competence: reliable, efficient, judgment-bearing performance on a particular job in a particular environment.
- [[Continual Learning]] — Adaptive compression of experience into reusable structures that drive future behavior.
- [[Micro-Worlds Hypothesis]] — Society is millions of heterogeneous environments, each with its own local physics, none compressible into one static model.
- [[Language Agents]] — The current agent generation, defined by using language as the medium of reasoning and communication.
- [[Modern Moravec's Paradox]] — Today's agents excel at symbolic math and code but fail at everyday digital work that humans find effortless.
- [[Unbounded Expertise from Bounded Intelligence]] — Past an "escape intelligence" threshold, strong continual learning yields near-unlimited expertise without further intelligence gains.
- [[Expansive vs. Contractive Systems]] — Intelligence expands search and burns tokens; expertise contracts search via learned shortcuts and domain structure.
