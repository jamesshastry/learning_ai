---
type: Talk Notes
title: "AI for Data and Data for AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "18"
speaker: Dan Roth
speaker_org: Oracle
track: plenary
session_type: talk
video: https://youtube.com/watch?v=xXf9z-ie8wM
tags: [enterprise-data, nl2sql, retrieval, semantic-data-layer, agent-data-access, data-governance, evaluation]
timestamp: 2026-08-13T00:00:00Z
---

# AI for Data and Data for AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Dan Roth (Oracle)
**Video:** [YouTube](https://youtube.com/watch?v=xXf9z-ie8wM)

## TL;DR
Dan Roth argues that the relationship between generative AI and data runs in
both directions: AI can finally let people work with data at a conceptual level
in their own terms and metrics ("AI for data"), but agents themselves are
bottlenecked by the quality, structure, and governance of the data layer
underneath them ("data for AI"). His central premise is that general-purpose
data has already been swallowed by model providers, so the data that still
matters — corporate, financial, government, medical, personal — will remain
outside the models, will be dynamic, and must be accessed at runtime. Getting
that access right is much harder than commonly assumed: retrieval only works
when the information need is lexically close to the documents, structure
transformation (NL2SQL) depends on retrieval, rich documents hide their content,
planning across sources is unsolved, and conflicting information is everywhere.
He grounds this with NL2SQL benchmark numbers (Archer ~55%, Spider 2 in the low
70s) and a live tennis-earnings example where a top model produced a plausible
but wrong, inconsistent, and silently incomplete answer — making the point that
visibility of failure is the precondition for using these systems on anything
that actually matters.

## Key Takeaways
- General-purpose data has largely been absorbed into model parameters; the
  remaining valuable data belongs to corporations, financial institutions,
  government agencies, individuals, and medical centers, will stay outside the
  models, and is dynamic — so orchestrating external data access is a core
  GenAI use case.
- The AI/enterprise-data relationship is two-directional: AI unlocks value from
  existing data, while the quality, structure, and governance of that data
  determines what agents can actually do. Understanding both sides is "the
  difference between AI that works and AI that disappoints."
- Information retrieval only works when the expressed information need is
  lexically close to how the target documents are represented — which typically
  doesn't happen. Roth's test: try searching your own email.
- The proposed remedy is a **semantic data layer** spanning heterogeneous
  knowledge sources, so that representations move closer to how information
  needs are expressed and the consumer no longer cares which source the data
  came from.
- Agentic capabilities need far more than documents: 17-plus kinds of
  documentation plus trajectory data, operation data, and tool-use traces.
  Coding agents in particular need design docs, tickets, and correspondence
  about prior software generations.
- NL2SQL is nowhere near solved in absolute terms. Oracle teams lead
  leaderboards on Spider 2 and Archer, but the absolute numbers are ~55% on
  Archer and low 70s on Spider 2.
- The tennis-income demo showed four distinct failure modes from a top model in
  one answer: incorrect sort order (it should have called a sorting tool), a
  missing player (Carlos Alcaraz), two players with earnings identical to the
  dollar, and — after being corrected — a regenerated list where Andrey Rublev
  vanished entirely and dollar figures shifted.
- Cross-source query planning is a genuine optimization problem with no generic
  answer: enumerate players then find tournaments and prize money, or enumerate
  tournaments (far fewer, but noisier data) then find who played. Choosing
  correctly requires understanding the data and the domain.
- Beneath the core difficulties sit governance, policy enforcement, reliability,
  consistency, and auditability, plus cost optimization — what to process
  offline vs. at runtime, how to cache computation, how to exploit query logs
  and history.

## Detailed Notes

### 00:03 — Framing: from messy data to conceptual access
Roth opens by shifting gears from the rest of the program to talk about how we
use and access data. Today's world is messy: many data types and
representations, requiring people to learn the domain, learn how data is
represented, transform between formats, and understand how to fuse diverse
sources. The promise of GenAI is a cleaner world where we work with data at a
conceptual level, in our own terms and our own metrics.

### 00:52 — Why external data is the story
What makes this exciting is that a large amount of the world's data will remain
outside language models. Models have swallowed a lot of data — which is why we
have powerful agents today — but there is essentially no more general-purpose
data to swallow. What remains belongs to corporations, financial institutions,
government agencies, individuals, and medical centers, and it will stay
external and dynamic. Orchestrating and supporting access to and use of that
external data is, in Roth's view, one of the key GenAI use cases. This matters
for human consumption but equally for agents: coding agents need design
documents, tickets, and correspondence about previous software generations, and
must access heterogeneous knowledge sources and do something with them.

### 02:23 — The core difficulty and the myth of retrieval
Reliably supporting decisions on retrieving and using data is harder than people
think. Roth punctures "the myth that information retrieval works" — try
searching your email. Understanding information needs, understanding the stored
data, and using the data are all extremely challenging today, which makes the
whole business of knowledge access and use hard.

### 03:03 — Both sides of the equation
Most discussion is about *AI for data* — how AI helps humans use data ("ask what
AI can do for you"). But we really care about *data for AI*, because agents need
access to many kinds of data. The relationship is not one-dimensional: AI
unlocks value from data you already have, while the quality, structure, and
governance of that data determines what AI can actually do. The data layer
underneath agents is crucially important and very difficult to build. The data
inventory for agentic capabilities includes the 17 different types of
documentation an organization keeps, plus trajectory data, operation data, and
tool-use traces.

### 04:33 — A taxonomy of why it's hard
Roth enumerates the core difficulties. **Retrieval**: fails unless the
information need is lexically close to the documents, motivating a semantic data
layer across heterogeneous knowledge sources — both to bring representations
closer to how needs are expressed and so consumers need not care which source
data comes from. **Structure**: NL2SQL and NL-to-other-formal-representations
are hard partly because they depend on retrieval. **Multi-source expertise**:
agents need access to multiple knowledge sources and per-source expertise.
**Rich documents**: papers, figures, video, images increasingly dominate storage
and their internal information is simply not exposed to retrieval without
preprocessing. **Planning**: deciding how to access data, in what order, and how
to filter one source by another. **Conflict**: file systems and email are full
of contradictory data that agents must resolve. **Reasoning**: in many cases
beyond general-purpose model capabilities. Underneath all of it sit governance,
policy enforcement, reliability, consistency, and auditability, and then cost —
offline vs. runtime processing, caching computation, exploiting query logs and
history.

### 07:18 — NL2SQL benchmarks: leaderboards vs. absolute numbers
Roth offers a "shameless plug" for Oracle teams leading on the Spider 2 and
Archer NL2SQL competitions, then immediately redirects attention to the absolute
results: roughly 55% on Archer and low 70s on Spider 2. His point is that even
the state of the art leaves us far from being able to access and use data
properly.

### 08:08 — The tennis example: the promise
Using tennis as a running example, Roth asked a top model a few weeks earlier
for a list of European male tennis players sorted by tennis income only. This is
a genuinely complex query: identify players, determine nationality and whether
it is European, find 2025 tournaments played, and total prize money per
tournament. The model exposed its reasoning — which sources, tables, and text
passages it consulted — and returned a clean table. Roth pauses to insist on how
remarkable this is: an information need expressed in natural language, a plan
devised, structured, unstructured, and web sources accessed, parametric
knowledge used to resolve which countries are in Europe, conflicting information
reconciled, results aggregated and summarized.

### 09:30 — The tennis example: the failures
Then the details. Two entries are not sorted correctly — the most surprising
error, since the model should have called a tool to sort. More interesting,
Carlos Alcaraz is missing entirely. Two players show income identical to the
dollar despite each earning millions, which cannot happen. When Roth reminded
the model about Alcaraz, it added him — but Andrey Rublev at number seven
disappeared from the new list and dollar figures shifted, with a player
previously above $6 million now below it. The answers are not consistent across
turns.

### 10:16 — Planning across sources is an unsolved optimization
Roth explains the underlying problem: the model must optimize access across
knowledge sources. It can start from a list of players and then determine
country, tournaments, and per-tournament winnings; or start from the list of
tournaments and work out who played and what they earned. There are far fewer
tournaments than players, suggesting the second route, but tournament data is
noisier. Doing this right depends on understanding the data and the domain,
which is possible for tennis and mostly impossible elsewhere. Agents do this
faster than humans, but are prone to errors and high cost.

### 11:39 — Visibility of failure
The concluding argument: tennis doesn't matter, and Roth already knows the
correct answers, so he can audit the output. Ask the same shape of question
about a company's financial analysis or other sensitive information and there is
no such check. **Visibility of failure** is the essential missing property —
without it these systems cannot be used reliably and consistently. He closes by
reiterating that real-world data is multimodal, temporal, multilingual, and
heterogeneous, and that understanding both sides of the equation — AI for human
consumption over data, and data for agent consumption — is the difference
between AI that works and AI that disappoints.

## Notable Quotes
- "There is a myth that information retrieval works, but you know, try to search your email and tell me whether it does work."
- "While AI unlocks value from the data you already have, the quality, the structure, the governance of your data really determines what the agents, what AI can actually do."
- "While agents are doing this faster than we can, they're prone to errors and high cost."
- "Real-world data is multimodal, temporal, multilingual, heterogeneous, and we really have to do a lot of work in order to unlock this information."

## Concepts Introduced
- [[AI for Data vs. Data for AI]] — The two-directional framing: AI helping humans consume data, versus data infrastructure determining what agents can do.
- [[Semantic Data Layer]] — A unifying representation across heterogeneous knowledge sources that aligns stored data with how information needs are expressed and hides source provenance.
- [[NL2SQL]] — Translating natural-language information needs into SQL or other formal query representations; benchmarked by Spider 2 and Archer and still far from solved.
- [[Cross-Source Query Planning]] — Deciding which knowledge sources to access, in what order, and how to filter one by another to answer a compound question efficiently.
- [[Visibility of Failure]] — The property of a data-access system that lets a user detect when its answer is wrong; prerequisite for reliable use on high-stakes data.
- [[Agent Trajectory Data]] — Operation logs and tool-use traces produced by agents, treated as first-class training and grounding data alongside documentation.
