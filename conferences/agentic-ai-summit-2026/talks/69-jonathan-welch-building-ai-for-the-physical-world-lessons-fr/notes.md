---
type: Talk Notes
title: "Building AI for the Physical World: Lessons from Accelerating Discovery for Chemicals and Materials"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "69"
speaker: Jonathan Welcher
speaker_org: Albert Invent
track: nexus
session_type: talk
video: https://youtube.com/watch?v=I7RIwkqTl1s
tags: [industrial-chemistry, formulation-science, agentic-co-scientist, retrieval, embeddings, domain-alignment, contrastive-training, enterprise-ai]
timestamp: 2026-08-13T00:00:00Z
---

# Building AI for the Physical World: Lessons from Accelerating Discovery for Chemicals and Materials

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Jonathan Welcher (Albert Invent)
**Video:** [YouTube](https://youtube.com/watch?v=I7RIwkqTl1s)

## TL;DR
Albert is an AI-native operating system where AI agents and bench chemists collaborate on
industrial chemistry R&D for some of the world's largest chemical companies. Welcher argues
that in this domain the decisive feature is not raw capability or abstract accuracy but
*trust*, and that trust breaks not through dramatic reasoning failures but through quiet
misalignment with the chemist's domain — a bad retrieval that becomes a false belief the
agent then reasons from confidently. He demonstrates this with a real formulation-chemistry
patent query where a leading embedding model buries the correct passage past rank 300 with
essentially zero similarity-score separation from a plausible-but-wrong passage, showing the
model has no within-domain discrimination. The fix was not more chemistry text but
ontologically structured contrastive training that encodes how formulation chemists actually
distinguish materials — moving a near-zero production model to something meaningful at
enterprise scale. The broader thesis: scalable AI for the physical world must be domain-native,
and earning end-user trust is also the only route to the tacit, unpublished enterprise R&D
knowledge that these systems need.

## Key Takeaways
- Formulation science is the largest domain in industrial chemistry — more than half of the
  ~$200B annual R&D spend goes to formulated products (paints, coatings, adhesives, personal care).
- It is also the *least* accessible domain for agentic co-scientists, because the knowledge that
  determines success is tacit, unpublished, and proprietary — rarely surfaced publicly.
- Trust, not accuracy in the abstract, is the most important feature; trust means alignment with
  the chemist's domain, and it is easy to lose when building capability without clear problem
  selection criteria.
- Trust failure is transitive: once a system reasons in a "confidently wrong" way, users stop
  trusting not only the answer but the team building the agentic system, and winning either back
  is a steep climb.
- On a real formulation-chemist patent query, a leading embedding model ranked the correct passage
  beyond position 300 — well outside what production re-rankers examine — and the similarity-score
  gap between correct and incorrect passages was effectively zero.
- The two passages shared material ontology, function, and final application domain; the
  distinguishing signal was ontological, i.e. what a formulation chemist would actually use to
  tell them apart.
- On a benchmark built from the same public corpus across models, commercial embedding APIs score
  effectively zero on within-domain discrimination; open base models do better, but continued
  pre-training on chemistry text still does not fix it.
- What works is task-specific, ontologically structured contrastive training that teaches the model
  the *shape* of the domain — this took Albert from a near-zero production model to meaningful
  enterprise-scale performance.
- The public record of science is survivorship-biased; the missing knowledge lives inside enterprise
  R&D, so building end-user trust is the mechanism by which you gain access to that data.

## Detailed Notes

### 00:02 — Albert as a collaborative surface for chemists and agents
Welcher introduces himself as lead AI at Albert, an AI-native operating system built as a
collaborative surface where AI agents and chemists work together to accelerate discovery and bring
new materials to market faster. Albert serves as an R&D platform for some of the largest chemical
companies in the world. A recurring lesson from deploying AI at enterprise scale is how skeptical
bench chemists are: they expect a great deal from these tools and do not easily forgive even simple
mistakes, much less costly complex ones. The talk is framed as lessons learned and things to
consider if you are building agentic discovery tools for industrial chemistry.

### 00:51 — Industrial chemistry and the inaccessibility of formulation science
Industrial chemistry is characterized concretely: the paints and coatings on the walls, the
adhesives in phones, the coatings on eyeglasses, the personal care products used that morning —
all formulated products. Formulation science is the largest domain in industrial chemistry, taking
more than half of the ~$200B annual R&D spend. Paradoxically it is the least accessible domain for
agentic co-scientists, because the determining knowledge lives in tacit, unpublished, proprietary
form and is seldom surfaced publicly.

### 01:32 — Trust as the primary feature
Albert's co-scientists help partners invent products that over a billion people depend on daily.
That weight is what chemists carry into every decision, and it is why the central lesson is that
trust is the most important feature — not abstract accuracy, not raw capability, not impressive but
isolated results. Trust means alignment with the user's domain. Welcher acknowledges this sounds
obvious but notes it is easy to lose track of when building capabilities without clear problem
selection criteria. When a system starts reasoning in a confidently wrong way, users lose trust in
the builder, not just in the answer.

### 02:25 — How trust actually breaks: a retrieval failure
Trust does not collapse through some dramatic failure of complex reasoning; it breaks through
something simple and quiet — basic misalignment with the domain. The worked example is a real query
from a formulation chemist searching for a patent for the agent to reason over. Two passages both
look like they could answer it; only one is correct. A leading embedding model ranks the correct
answer beyond the 300th position, well outside what production re-ranking systems check. More
striking, the similarity-score difference between the two passages was essentially zero, meaning the
model has no within-domain discrimination for formulary chemistry. For an agentic co-scientist this
is worse than a bad retrieval — it becomes a false belief the agent reasons from confidently.

### 03:22 — Ontological signal and within-domain discrimination
Digging under the surface, both passages share similar material ontologies, similar function, and
the same final application domain. The route to separation is an ontological signal that surfaces
what a formulation chemist would actually use to tell them apart. That is the basis for domain
alignment and for constructing powerful training signals for within-domain discrimination.

### 03:43 — Benchmarking models on within-domain discrimination
Albert built benchmarks to locate where within-domain discrimination lives for industrial chemistry,
evaluating every model on the same public corpus. Commercial APIs score effectively zero. Open base
models do better, but continued pre-training on them does not really work either. What works is
task-specific, ontologically structured contrastive training that teaches the model the actual shape
of domain chemistry — aligning with how users think rather than merely exposing the model to more
chemistry text. This moved Albert from a near-zero production model to one meaningful at enterprise
scale.

### 04:27 — Domain-native AI and the second kind of trust
Reasoning and discovery under high uncertainty is only as good as the alignment between the system
and the problem space it is applied to, which is why Welcher expects the more scalable AI solutions
to be domain-native — echoing other talks at the summit on increasingly specialized domains. The
retrieval example restores trust in the *answer* by closing the gap on public data. The longer-term
and more important form is the second kind of trust: the trust of the actual users of agentic
systems. Because the public record of science is survivorship-biased, the knowledge that matters
sits inside enterprise R&D — and asking what you are doing to build end-user trust is how you gain
access to that data.

## Notable Quotes
- "Trust is actually the most important feature. It's not accuracy in the abstract, it's not right capability or amazing, but often isolated results. But trust is when you have alignment with their domain."
- "Once you reach a system and you begin to see that it's beginning to reason in a confidently wrong way, you don't just lose trust in the answer, you begin to lose trust in you, the one who's actually developing the agentic system."
- "For an agentic co-scientist, this isn't just a bad retrieval at this point. It becomes a false belief that it begins to reason from very confidently."
- "The public record of science is survivorship biased."

## Concepts Introduced
- [[Formulation Science]] — the largest domain of industrial chemistry, covering formulated products such as paints, coatings, adhesives, and personal care goods
- [[Agentic Co-Scientist]] — an AI agent that collaborates with bench chemists on discovery, reasoning over retrieved literature and experimental knowledge
- [[Within-Domain Discrimination]] — a retrieval model's ability to separate superficially similar in-domain passages that a domain expert would readily distinguish
- [[Domain Alignment]] — matching a system's representations and reasoning to how practitioners in the field actually think, treated as the substrate of user trust
- [[Ontologically Structured Contrastive Training]] — task-specific contrastive training using domain ontology signals to teach a model the shape of the domain
- [[Survivorship Bias in the Public Scientific Record]] — the fact that published science omits failed and proprietary work, leaving critical knowledge only inside enterprise R&D
