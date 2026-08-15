---
type: Talk Notes
title: "Agent Learning Requires Compressing Info into an Executable Reasoning Structure"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "108"
speaker: Nilou Salehi
speaker_org: Across AI
session_type: talk
video: https://youtube.com/watch?v=Bf10wSA0JfY
tags: [reasoning-graphs, agent-architecture, multi-agent-systems, enterprise-automation, invoice-matching, long-horizon-learning, agent-harness, explainability]
timestamp: 2026-08-13T00:00:00Z
---

# Agent Learning Requires Compressing Info into an Executable Reasoning Structure

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Nilou Salehi (Across AI)
**Video:** [YouTube](https://youtube.com/watch?v=Bf10wSA0JfY)

## TL;DR
Salehi argues that everything the field has been building — models, harnesses, agent frameworks — is fundamentally the same act: compressing large amounts of information into a format that is *executable*. The open research question is therefore matching process types to optimal architectures, and she presents one architecture Across AI has had strong results with: the **reasoning graph**, a layered graph of agents (data-understanding layer → reasoning layer → action layer) where every bottom-to-top path is a candidate reasoning path. Critically, these graphs are not hand-engineered; an **architect agent** designs the wiring, per-agent instructions, model choices, and memory, and its weights compound in capability with each new use case it builds for. On a real Fortune 500 invoice-matching workload, this took accuracy from ~40% for a baseline agent harness to 99.9%, with correct explanations in 96% of cases and per-invoice cost falling from $5 to 10 cents.

## Key Takeaways
- The unifying frame: a model and a harness are both mechanisms for compressing information into an executable form — a transformer compresses into next-token prediction; a harness compresses process knowledge into runnable structure.
- The near-term research agenda is a taxonomy problem: enumerate the types of processes and find the optimal architecture/harness for each.
- A **reasoning graph** is a layered graph of agents: a bottom layer connecting to and understanding raw data in source systems, middle layers doing reasoning, and a top layer taking the right action at the right time. Any bottom-to-top path is one possible reasoning path, and paths can be run in parallel or optimized.
- Reasoning graphs suit processes that are repeated, non-deterministic but must be highly consistent and explainable — financial close, supply chain, and similar enterprise workflows.
- Graph construction is done by an **architect agent**, producing a "handshake" between an agent trained to work with a specific harness and that harness. No custom code is written anywhere in harness generation, so new use cases launch in weeks.
- The most important property is **compounding intelligence in the model weights**: each use case the architect builds a reasoning graph for makes it better at building the next one.
- Invoice matching case study: large companies process millions of invoices monthly, must match each to a PO and normalize across unit, currency, and tax exceptions — including a domain rule that liquid shipments may fall up to 5% short of the PO during summers due to evaporation.
- Learning here is long-horizon (weeks to months) and exception-driven, not one-shot or single-session — every new exception must be absorbed.
- Results: baseline agent harness ~40% accuracy (with strong models cited at 40–70% on such benchmarks) versus 99.9% for the generated reasoning graph; first graph live in a week; 96% of decisions correctly explained; processing cost at one Fortune 500 dropped $5 → $1.50 → 10 cents per invoice.

## Detailed Notes

### 00:02 — Framing: everything is information compression
Salehi introduces herself as co-founder and CEO of Across AI and a professor, then sets the thesis: the problem the whole field has been solving for years is compressing information. That is what a model does and what a harness does — different mechanisms for taking large amounts of information and squeezing it into a format that is *executable*, in the same sense that a transformer is executable and predicts the next token. Over the coming years, more architectures will do this in more complicated ways, so an early problem to solve is cataloguing the varieties of processes and identifying the optimal architecture or harness for each.

### 00:47 — Reasoning graphs
She presents one architecture that has worked well: the reasoning graph, literally a graph whose nodes are agents. Its value shows up for processes that must be run repeatedly and with very high consistency. Structurally it is layered: the bottom layer of agents connects to all the different systems where raw data lives and does nothing but understand that raw data; middle layers do the reasoning; a final layer takes the right action at the right time. Any path from bottom to top is one possible reasoning path, and Salehi notes flavors of the same idea appeared in other talks that day — paths can be run in parallel or optimized in various ways.

### 01:39 — The architect agent and the agent–harness handshake
The natural next question is how such a graph gets created, and the answer she and other speakers converge on is that it must be created by an agent. She predicts increasingly tight "handshakes" between an agent and a harness, where the agent is specifically trained to know how to work with that harness, and different architecture pairings will suit different process classes. Across AI's version is an architect agent aimed at processes that run consistently and highly accurately — financial processes, supply chain, anything a company needs to keep running over and over that is non-deterministic and must still be intelligent, but also highly consistent and explainable.

### 02:25 — Results, speed, and compounding intelligence
The reported payoff is routine accuracy above 95% on processes where benchmarks show even strong frontier models reaching only about 40–70%. Speed is high because no custom code is written at any point in generating the harness — it is entirely the architect agent working with the harness — so new use cases launch in a matter of weeks. Salehi calls out compounding intelligence in the model weights as the most important part of the architecture: every time the architect takes on a new use case, builds a reasoning graph, and learns how to do it, it gets better at doing that.

### 03:09 — Invoice matching as a worked example
Very large companies receive enormous volumes of invoices and face a deceptively simple binary decision: pay or don't pay. They cannot pay everything because some fraction is fraud, and they cannot sit on invoices too long because late payment ripples through the supply chain. At the millions-per-month scale, each invoice must be matched to a purchase order and normalized against a long tail of exceptions — differing units, differing currencies, regional tax rules. Her favorite example: for liquids, an invoice amount up to 5% below the purchase order is acceptable, but only during summers, because some of the product evaporates and nothing can be done about it. Rules like this are why the agent must keep learning rather than learning once: the process spans long horizons of weeks and months, and every exception encountered is a learning event. A baseline agent harness on this task gets only about 40% right.

### 04:22 — Outcome on real data
The reasoning graph the architect agent built for invoice matching is made up of many agents plus their wiring, their instructions, the model each agent should use, and a long-term memory per agent — all of those engineering decisions made by the agent, not a human. On real data it reached 99.9% accuracy. The first graph was up and running within a week, and in 96% of cases the system not only returned the right decision but correctly explained why. At one Fortune 500 customer, per-invoice processing cost fell from $5 to $1.50, and more recently that same week down to 10 cents. Salehi closes by tying it back to the thesis: these are the advances available when you can take learning and compress it into a reusable structure.

## Notable Quotes
- "We are finding different ways to take lots and lots of information and compress it into a format that is executable."
- "So, any path that goes from the bottom all the way to the top is one possible reasoning path."
- "The most important part of this architecture is the compounding intelligence in the weights of that model."
- "It's okay if the amount on the invoice is up to 5% less than what was on the purchase order, but only during summers because some of it evaporates and there's nothing you can do."

## Concepts Introduced
- [[Information Compression as Executable Structure]] — The framing that models and harnesses alike compress large information into a runnable form.
- [[Reasoning Graph]] — A layered graph of agents (data → reasoning → action) where each bottom-to-top path is a candidate reasoning path.
- [[Architect Agent]] — An agent that designs a reasoning graph's topology, instructions, model assignments, and memory without human-written code.
- [[Agent-Harness Handshake]] — The pairing of an agent trained specifically to operate a given harness architecture.
- [[Compounding Intelligence]] — Improvement accumulating in the architect's weights as it builds graphs for more use cases.
- [[Long-Horizon Exception Learning]] — Continual learning over weeks and months driven by each newly encountered process exception.
- [[Invoice Matching]] — The enterprise pay/don't-pay process used as the talk's worked example.
