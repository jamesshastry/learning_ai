---
type: Talk Notes
title: "Information Retrieval in the Age of Agentic AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "106"
speaker: Tanya Roosta
speaker_org: AMD
session_type: talk
video: https://youtube.com/watch?v=OyWElYcMPj0
tags: [information-retrieval, agentic-ai, rag, evaluation, deep-research, multi-hop, benchmarks]
timestamp: 2026-08-13T00:00:00Z
---

# Information Retrieval in the Age of Agentic AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Tanya Roosta (AMD)
**Video:** [YouTube](https://youtube.com/watch?v=OyWElYcMPj0)

## TL;DR
A short remote talk arguing that information retrieval has shifted from the classic
single-shot pipeline (query → retrieve → rank → re-rank → present) to an agentic loop
where the agent plans, infers intent, searches, gathers, critiques, and only then
answers — turning retrieval from a lookup into "an ongoing conversation with the world"
that can run 20 or more turns. The uncomfortable gap is that evaluation has not moved
with it: the field still grades only the final answer with surface-overlap scores like
BLEU and ROUGE, which cannot capture an interactive, multi-turn, evidence-driven
process. Roosta's proposal is trace-level evaluation — score every hop for correctness
and adequacy, and account for cost in tokens and latency. She closes with where the
field is heading: reasoning-aware retrieval, hop-aware multi-turn benchmarks such as
M-TRACK, GraphRAG, Self-RAG, adaptive RAG, and token count treated as a first-class IR
metric.

## Key Takeaways
- Classic IR/RAG is a straight line — user query, document retrieval, ranked list,
  re-rank, present. Agentic IR replaces it with a loop of planning, intent inference,
  search, gathering, analysis, and critique before the final answer.
- The unit of work has moved "from lookup to an ongoing conversation with the world."
- Deep research agents (e.g. in ChatGPT) are the visible instance: a question like which
  cholesterol medication to take triggers tool use across websites, pricing information,
  and drug interactions, with the answer grounded in retrieved evidence.
- Agentic IR sessions now routinely reach roughly 20 turns — retrieval has become
  genuinely multi-hop.
- Evaluation lags badly: BLEU and ROUGE on the final answer are still the default, even
  though the process is interactive, multi-turn, and evidence-driven.
- The fix is trace-based evaluation: assess correctness and adequacy at every hop, not
  just at the end.
- Cost belongs in the metric — number of tokens and latency are part of whether an
  agentic retrieval was good, not a separate engineering concern.
- Directions named: reasoning-aware retrieval that conditions on the agent's reasoning
  trace rather than just query keywords; hop-aware multi-turn benchmarks like M-TRACK;
  GraphRAG for relationships between entities; Self-RAG to reduce hallucination; and
  adaptive RAG to route queries by complexity and effort.

## Detailed Notes

### 00:02 — Framing
Tanya Roosta, director of AI at AMD, presents remotely over Zoom. The talk is scoped
tightly: an evaluation framework for agentic information retrieval, delivered in a few
minutes.

### 00:22 — The shift from classic RAG to agentic IR
Traditional IR and classic RAG are a straight line: a query arrives from the user, the
search engine retrieves documents, produces a ranked list, re-ranks it, and presents
the list. Agentic flow breaks that line. The agent plans, tries to figure out the
intent behind the query, performs the search, gathers results, analyzes and critiques
them, and only then presents a final result. Roosta's summary of the consequence is
that the unit of work has moved from lookup to an ongoing conversation with the world.

### 01:13 — Deep research agents as the concrete case
The everyday manifestation is the deep research agent, familiar from ChatGPT and
similar products. Her worked example is a question about cholesterol medication: the
agent interprets intent, then uses various tools to gather websites, pricing
information, drug interactions and related evidence, grounds its answer in that
retrieved evidence, and presents the result. The payoff is saved hours that a user
would otherwise spend reading documents and blog posts to piece the answer together
themselves. These sessions can now run to something like 20 turns, making the
interaction multi-hop by default.

### 02:28 — The uncomfortable gap in evaluation
Despite this, evaluation still looks at the final answer alone, scored with BLEU and
ROUGE for correctness. Roosta calls this the uncomfortable gap. Information seeking is
now interactive, multi-turn, and evidence-driven, so grading only the terminal string
does not work well — it says nothing about whether the intermediate retrieval steps
were sound.

### 03:03 — Evaluating the trace
Her answer is to evaluate the trace instead of the endpoint. That means assessing the
correctness of every hop and asking whether each hop was adequate to answer the user,
alongside cost measured in tokens and latency. Evaluation becomes a per-step audit of
the retrieval process rather than a single end-of-run score.

### 03:26 — Where the field is heading
Five directions. Reasoning-aware retrieval conditions retrieval not just on query
keywords but on the agent's reasoning traces. Multi-turn, hop-aware benchmarks such as
M-TRACK are being developed to test the process rather than the answer. GraphRAG brings
relationships between retrieved entities into play. Self-RAG targets hallucination.
Adaptive RAG routes queries according to their complexity and required effort. Finally,
token count itself should be tracked and optimized as a metric for information
retrieval.

### 04:20 — Closing
The closing thesis: agents have changed how we get information, so we have to change
how we assess whether those agents are doing the right thing and achieving the goal
they set out to accomplish.

## Notable Quotes
- "The unit of work has ... moved from lookup to an ongoing conversation with the world."
- "Simply grading the final answer doesn't work very well."
- "The agents have changed how we get information, and that means that we have to also change the way we assess if these agents are doing the right thing."

## Concepts Introduced
- [[Agentic Information Retrieval]] — retrieval reframed as an agent loop of planning, searching, gathering, and critiquing rather than a one-shot ranked list.
- [[Trace-Based Evaluation]] — scoring every hop of an agent's retrieval trace for correctness, adequacy, and cost instead of only the final answer.
- [[Reasoning-Aware Retrieval]] — retrieval conditioned on the agent's reasoning trace, not just the surface keywords of the query.
- [[M-TRACK]] — a multi-turn, hop-aware benchmark for evaluating agentic retrieval processes.
- [[Adaptive RAG]] — routing queries to different retrieval strategies based on their complexity and required effort.
- [[Self-RAG]] — self-critiquing retrieval-augmented generation aimed at cutting hallucination.
- [[GraphRAG]] — graph-structured retrieval that exploits relationships between retrieved entities.
