---
type: Talk Notes
title: "Startup Spotlight - Keenable AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "54"
speaker: Andrey Stiskin
speaker_org: Keenable AI
track: plenary
session_type: startup-spotlight
video: https://youtube.com/watch?v=ju2uhv2sfkQ
tags: [web-search, agentic-search, search-api, retrieval, web-query-language, grounding, startup-pitch]
timestamp: 2026-08-13T00:00:00Z
---

# Startup Spotlight - Keenable AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Andrey Stiskin (Keenable AI)
**Video:** [YouTube](https://youtube.com/watch?v=ju2uhv2sfkQ)

## TL;DR
Keenable AI is building web search infrastructure and a "web query language" purpose-built for AI agents rather than humans. Stiskin's framing: LLMs give confident but *average* answers on any topic you actually know well, because they are summarization machines trained over averaged content — his running example is asking "what is the best search API?" and getting a tidy comparison table with no benchmarks and no data. The fix is for models to search far more aggressively at both training and inference time, but that loop is economically blocked: ChatGPT issues roughly one query per three messages (~one query per 5,000 generated tokens), costing on the order of 20 cents per dollar of generation, and it is slow. Compounding this, every existing web index was optimized for lazy human query traffic, while agents issue goal-directed, highly specific queries with quotes, site restrictions, and date filters. Keenable's answer is new index structures plus a self-learning loop that adapts to how agents seek information, exposed as search/fetch API endpoints and a web query language that treats the internet as a database.

## Key Takeaways
- The failure mode of LLMs is not being wrong but being *average*: ungrounded, confident recommendations on nuanced topics where the asker is an expert.
- Root cause given: LLMs are summarization machines trained over a variety of content, so per-topic depth regresses to the mean of that content.
- The proposed remedy is simply more search — much more search at both runtime and training time — to surface best-in-class rather than average content, then reason over it.
- The bottleneck is economic, not conceptual: ~1 search query per 3 ChatGPT messages ≈ 1 query per 5,000 generated tokens ≈ 20 cents of search per $1 of generation, plus latency.
- Agents search unlike humans: humans are lazy, agents are goal-directed and generate very specific queries using quotes, site filters, and date filtering.
- Every existing web index in the world was optimized for human query traffic, creating a structural mismatch with agent traffic.
- Keenable is innovating index structures and building a self-learning loop that continuously improves its model of how agents seek information.
- Products: a web search API (search and fetch endpoints) plus Web QL, a web query language for operating on the internet as if it were a database.
- Credibility claim: this is the founders' third search engine — Stiskin was CEO of Yandex Search; co-founder Matias was the main scientist behind Amazon web search.
- Worked example of Web QL: "what is the cheapest available H100?" — a single prompt/query that scans sources, extracts prices, extracts feedback, and finds dated evidence that someone actually obtained GPUs from a provider, which addresses the "always contact sales" availability problem.

## Detailed Notes

### 00:02 — The "average answer" problem
Stiskin opens with a universal experience: ask an AI a random question and the answer looks perfect; ask a question in a domain you genuinely understand and the answer is not wrong, just very average. His favorite test case is "what is the best search API?" The model returns an amazing table with use cases, a clear winner, and justification — it "just went to business school." What is missing is benchmarks and data. The output is an absolutely ungrounded and absolutely confident recommendation.

### 00:58 — Why it happens
The diagnosis is training-data-shaped. LLMs are trained on exactly this kind of averaged content and are amazing summarization machines over a variety of data; for any specific nuanced topic the result is therefore the average, not the frontier.

### 01:16 — The fix: models should try harder
The path to expert-level outputs is that models should search much more — during runtime *and* during training — in order to retrieve the best rather than average content, reason over it, and only then produce answers. This sounds easy, so the talk pivots to what actually blocks it.

### 01:41 — The economic bottleneck
Running that search-heavy loop is economically extremely hard today. Stiskin cites ChatGPT as issuing roughly one query per three messages, which he converts to about one query per 5,000 generated tokens, or roughly 20 cents of search cost per dollar of generation — "huge." It is also slow.

### 02:10 — Agents search differently than humans
Beyond cost, there is a distributional mismatch. Humans are lazy searchers; agents have a goal and a purpose, are not lazy, and generate very specific questions using quotes, site restrictions, and date filtering to achieve that goal. Yet all the indexes that exist in the world were optimized for human query traffic.

### 02:38 — What Keenable is building
Keenable addresses this bottleneck by giving models and agent builders frictionless access to information. Two technical pillars: innovating index structures, and a self-learning loop that continuously improves the system's understanding of how agents ask for and seek the information they need. On top of that sit a web search API with search and fetch endpoints, and a web query language — literally the concept of operating on the internet as a database.

### 03:15 — Team
The founders' credibility pitch: this is their third search engine. Stiskin was CEO of Yandex Search; co-founder Matias was the main scientist behind Amazon web search.

### 03:30 — Web QL worked example: cheapest available H100
The demo question is "what is the cheapest available H100?" — deceptively simple but nuanced because of the conjunction of *cheapest* and *available*; availability is usually the hard part since pricing pages say "contact sales." Expressed in web query language, the system scans relevant sources, extracts prices, extracts feedback, and finds dated evidence that someone actually obtained GPUs from a given provider — the date being an important signal for whether the path will still work. All of this from one prompt and one query.

### 04:18 — Call to action and closing gag
A QR code offers free access to the web search API and a waitlist for Web QL through the end of August. Stiskin closes by returning to his opening question — "what is the best web search API?" — and answering it the way he said the models should have: "here are benchmarks."

## Notable Quotes
- "It is absolutely ungrounded and absolutely confident recommendation."
- "They are amazing summarization machines that train on variety of the data and for this specific, for each specific nuanced topic, the result is average."
- "In comparison to humans who are lazy, agents, they have a goal. They have a purpose. They are not lazy."
- "All the indexes that exist in the world were optimized for human query traffic."

## Concepts Introduced
- [[Web Query Language]] — a query language that treats the internet as a database, letting one prompt scan sources and extract structured, evidence-backed answers.
- [[Agent Search Traffic]] — the goal-directed, highly specific query patterns agents produce, distinct from lazy human search behavior.
- [[Search-Grounded Reasoning]] — raising answer quality by having models search much more at training and inference time and reason over the retrieved best-in-class content instead of averaged training data.
- [[Search Cost Bottleneck]] — the economics that block search-heavy agent loops: roughly one query per 5,000 generated tokens, about 20 cents of search per dollar of generation, plus latency.
- [[Agent-Optimized Index]] — index structures and a self-learning loop designed for agent query distributions rather than human ones.
