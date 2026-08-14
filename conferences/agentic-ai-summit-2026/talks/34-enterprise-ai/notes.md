---
type: Talk Notes
title: "Enterprise AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "34"
track: plenary
session_type: panel
video: https://youtube.com/watch?v=TmZ-hCytbPg
tags: [enterprise-ai, agentic-adoption, evals, roi-measurement, data-governance, sovereign-ai, model-routing, change-management]
timestamp: 2026-08-13T00:00:00Z
---

# Enterprise AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Video:** [YouTube](https://youtube.com/watch?v=TmZ-hCytbPg)

## TL;DR
A five-person practitioner panel — including Duncan (HubSpot), Anita (Snowflake),
a Google panelist, Sergey (an AI-employees platform vendor), and a panelist focused
on agentic evaluations and data-for-labs work — stress-tests Gartner's claim that
under 10% of businesses run agentic AI today and 80% will by 2030. The panel
broadly accepts the trajectory while rejecting the metric: agent counts and token
consumption are vanity numbers, and real adoption means end-to-end workflow
automation with measurable business outcomes. Their consensus diagnosis is that
the blocker has shifted from technical capability to organizational readiness —
roughly 70% of stalled adoption is change management, security fear, and trust,
not model quality — with high-quality agentic evals (task, trajectory, context,
artifact, verifier) as the shared prerequisite for confidence. On architecture,
the panel converges on model pluralism: no single point of failure, model
fusion/routing layers under the agentic orchestrator, and a mix of frontier and
open-weight models chosen per workflow on the cost/performance/latency curve.
Sovereign AI is treated pragmatically — most enterprise-specific value lives in
context and harness rather than weights, so much data can stay put.

## Key Takeaways
- Panelists split on the Gartner 10%/80% framing: one called adoption "underwhelming
  so far," another argued 10% is roughly right for true end-to-end workflow automation
  but that 80% could arrive before 2030; all agreed the percentage itself is the wrong
  metric versus realized business value.
- "Token maxing" and personal-assistant usage were explicitly disqualified as enterprise
  adoption — those projects are the ones failing or delivering low ROI.
- Roughly 70% of where adoption stalls is organizational (change management, security/InfoSec,
  fear of the unknown), not technical, per the panelist arguing the technical barrier fell
  in the last couple of years.
- ROI is measured through leading indicators at the workflow level rather than bottom-line
  attribution: Snowflake cited quarterly reporting compressed from two weeks to 48 hours,
  earnings prep from weeks to hours, and customer prep from weeks to minutes.
- HubSpot anchors measurement on concrete go-to-market outcomes — new qualified lead,
  closed-won deal, support ticket resolved — on the logic that unmeasurable outcomes
  can't be scored for success.
- A Wipro deployment of "AI employees" across the hire-to-retire cycle covered ~70 use
  cases for 250,000 employees in 65 countries in three to four months, halved HR ops
  headcount from ~1,000 to ~500, cut question resolution from 5 days to 5–10 seconds,
  and raised employee satisfaction ~20% — yet 30% of employees still re-asked a human
  to confirm the agent's answer.
- Agentic evals were named the common prerequisite: task, trajectory, context, artifact,
  and verifier, all checked before production. Duncan warned evals are not "the new QA" —
  writing good golden sets is a distinct skill enterprises must learn.
- Trust decomposes into accuracy (a "what was my Q1 revenue" question has exactly one
  correct answer, which is nontrivial for a non-deterministic technology) and governance
  (row/field-level access so an AE sees only their revenue and a manager only their reports).
- Architecture consensus: avoid single-model dependence. One vendor blends 100+ frontier
  and open-source models via model fusion; Snowflake routes queries per model at query
  level; Google offers Gemini Pro/Flash/Flash-Lite tiers on a cost-performance-latency
  Pareto chart.
- On sovereign AI, Google's position was that data can live in prompts and context rather
  than weights — "the best context is the smallest context that gets the job done" — enabling
  frontier models in sovereign environments; open source removes training cost but not
  inference cost, capex, or the need for in-house expertise.

## Detailed Notes

### 00:00 — Is Gartner's 10%-to-80% Curve Believable?
The moderator opens with Gartner's projection that under 10% of businesses have agentic AI
deployed today, rising past 80% by 2030, and asks each panelist whether that matches their
vantage point. Duncan (HubSpot) calls the last two years "a lot of pilots, a lot of
experimentation, maybe one or two agents in production," with enterprises struggling to scale
in breadth and depth — because a good model alone is insufficient — but sees acceleration
making 80% achievable. The Google panelist notes his cohort is self-selected but reports strong
adoption specifically where organizations have settled their data governance and security
posture, with the remaining work being training people and training internal compliance teams
on where risk is acceptable. Anita (Snowflake) frames 2025 as the year of experimentation
(hallucination rates, accuracy, trust) and 2026 as the year of proving ROI at scale, moving
toward true business transformation.

### 03:01 — Underwhelming So Far, But Two Reasons That Change
A fourth panelist argues enterprise AI adoption has been underwhelming for two reasons.
The first is willingness: a decade of automation pitches — BPO, task mining, process mining —
left "a big graveyard of failed pilots," making executives hesitant. The second is capability:
models simply weren't good enough until recently. The shift he identifies is the agentic
paradigm — models as co-workers managing multiple stakeholders and data sources and
delivering economically valuable work output, rather than as chat-based personal assistants.

### 04:06 — Defining Adoption, and Where It Actually Stops
Sergey attacks the definition of adoption itself: much of what is counted is "token maxing"
and personal-agent usage, which he declines to call enterprise adoption since those projects
largely fail or return low ROI. Measured as true end-to-end workflow automation, he thinks
10% is about right — but growing faster than expected, with real appetite in the Fortune 2000
to agentically transform. He is more optimistic than the Gartner curve and expects 80% before
2030. His central claim: where adoption stops is no longer technical; roughly 70% of the
reason is organizational — change management, security and InfoSec, and fear of the unknown.
Crossing that chasm of organizational resistance is the unlock.

### 05:26 — How Enterprises Actually Measure ROI
Anita reduces ROI to two paths — help customers make more money or spend less — while noting
bottom-line measurement is extremely difficult, pushing companies toward a variety of proxy
metrics. Duncan says HubSpot stays focused on outcomes ("here comes the new boss, same as the
old boss"): identifying specific business outcomes across the go-to-market journey — a new
qualified lead at the top of funnel, a closed-won deal, a support ticket resolved successfully —
which both clarifies what agents should be built to do and converts into a metric, since what
can't be measured can't be scored. Returning after a mic failure, Anita details the shift from
adoption and token consumption (which she and the panel dismiss as bad ROI proxies) to workflow
length: agents that took Snowflake's quarterly reporting from two weeks to 48 hours, earnings
prep from weeks to a couple of hours, and customer preparation from weeks to minutes. Full
bottom-line impact, she expects, arrives with full workflow transformation.

### 08:28 — Why Half of GenAI Projects Fail
Asked why Gartner reports 50% of GenAI projects failing, the evals-focused panelist gives two
causes. First, enterprises lack robust *agentic* evaluations — evals covering the task, the
trajectory, the context, the artifact, and the verifier across all of it, so you know the agent
does what you want before it touches production. Second, deployment isn't a software handoff:
it requires change management and cultural change. He notes this is exactly why the frontier
labs are standing up their own deployment teams with forward-deployed engineers and consulting
partners, and predicts more involved end-to-end full-stack deployment efforts will raise the
rate of successful pilots.

### 10:02 — The Wipro Hire-to-Retire Deployment
Sergey gives the panel's most concrete case: a global professional services company (named as
Wipro) with ~250,000 employees across 65 countries deployed AI employees across the entire
hire-to-retire cycle — sourcing, recruiting, onboarding, ITSM, payroll questions and actual
payroll management — roughly 70 use cases delivered in three to four months, driven top-down.
HR ops headcount fell from ~1,000 to ~500; average employee question resolution fell from five
days to 5–10 seconds; employee satisfaction on employee-issue handling rose about 20%. The
anecdote he highlights is the friction: 30% of employees re-asked a human even after an agent
had resolved the ticket. Surveys and focus groups found employees didn't trust that agents
could actually do it and wanted human confirmation — evidence that adoption needs sustained
education, not just capability.

### 12:16 — Trust, Verification, and the Sales Workflow
The Google panelist answers the trust question with "trust but verify," observing that coding became a
breakout agentic domain precisely because output can be verified programmatically or by a
second agent — and that generate-plus-verify solution shapes are where adoption accelerates.
His example is sales: a customer whose goal is that the sales team does nothing but sell, with
everything before and after automated — research, meeting-prep summarization, NotebookLM
turning prep into a podcast for the drive to the customer site, and post-meeting CRM updates.
Trust, he adds, is also a personal journey: users accept risk once the value is evident.

### 13:58 — Old Security Frameworks, New Eval Skill
Duncan gives the security perspective from HubSpot. On one hand, models "as sophisticated as
they are are just weights and code," so existing trust, safety, and security practices carry
over — including matching trust levels to outcome severity. On the other hand, all roads lead
back to high-quality evals, and he thinks the difficulty of that is underestimated: unlike
cloud or mobile, this transformation is much harder to intuitively grasp, and evals are not
simply the new version of QA and test coverage. Writing good evals and constructing
high-quality golden sets is a distinct skill (he credits Mercor's work in the space) that
people must be taught for deployments to succeed.

### 15:32 — Where AI Is Working, and Model Fusion
Sergey lists where success clusters today: customer support and employee support, finance
operations (invoice processing, AP), and generally any document-heavy use case involving data
extraction — with surface area expanding continuously. On architecture, he argues depending on
a single model is not the way to go, given a war of attrition among models, commoditization of
the model layer, and improving open source. His company uses a fusion layer blending 100+
models, both frontier and open source, and he expects model fusion to become the standard
architectural choice.

### 17:27 — Well-Defined Workflows, Accuracy, and Governance
Anita agrees on the functional map — customer support and finance (quarter close, month close)
are highly automatable because the workflows are well defined — and adds go-to-market: sales
because efficiency there drives top line, and marketing because of budget size. She then splits
trust into two non-negotiables. Accuracy: "if I ask an agent what was my Q1 revenue, there's
only one correct answer," which is not a trivial ask of a non-deterministic technology, so
guardrails, evals, and shared definitions must guarantee that answer 100% of the time — otherwise
employees fall back to dashboards. Governance: ensuring the right people access only the right
data when financial, compensation, and performance data are opened up — each account executive
sees only their slice of revenue, each manager only their own reports and not their peers'.

### 19:34 — The Google View: Surface, Then Act
The Google panelist describes Google's enterprise customers seeing productivity gains that stem from finding
the right information at the right time, then crucially taking the action — not just surfacing
"what's the benefit policy on something" but completing the enrollment, which Gemini Enterprise
automates extensively. At the other extreme, CIOs are going deep on single roles, automating
every task a sales role performs and then measuring sales productivity directly: more
conversations, more deals closed faster, alongside employee delight.

### 20:43 — Sovereign AI: Idiosyncratic Enterprises and Commodity Workflows
On whether enterprises should share data with frontier labs, the evals panelist argues every
enterprise is "definitionally idiosyncratic" — McKinsey and Bain each have processes that make
them distinct, or one would subsume the other. The hardest part of deployment is therefore
encoding that unique secret sauce — workflows, processes, organizational context — into model
weights or the harness: an insurer's underwriting logic, or a résumé-screening agent that must
know the company's talent philosophy and how its hiring managers screen. On data sharing, his
firm works with companies that share *commodity* workflows with the labs: an IT function's data
can be anonymized, identity-scrubbed, and packaged into an RL environment useful for training,
typically at no cost to the company and generating seven or eight figures by monetizing that
data. On open weights, he expects use cases for both private and open-source models — open source
hits the price-performance curve better — and says the only way to determine which is right is eval.

### 23:38 — Context Over Weights, and the Real Cost of Open Source
Put on the spot as the model provider, the Google panelist says data given to the agent doesn't always need
to be in the model — it can arrive via prompts and context, and "the best context is the
smallest context that gets the job done." That makes it possible to do a great deal in a
sovereign environment while still using a frontier model, with enterprise agreements under
which Google does not see customer data. He frames model choice as a Pareto chart of cost,
performance, and latency, with Gemini Pro, Flash, and Flash-Lite matching model to use case.
On open source, his warning is economic: it eliminates the cost of training but not the cost
of inference, which carries a much higher marginal cost than CPU workloads — so the enterprise
must ask whether it is willing to invest the capex and build the people and capabilities.
Open source does not solve everything.

### 25:56 — Closing: Open vs. Closed, and Model Portability
Duncan argues enterprise customers care about trust and reliability rather than open versus
closed, which implies no single point of failure anywhere in the critical path — treating it
as an engineering and business system — so a mix will persist alongside more sophisticated
tooling to manage it. Anita, speaking for Snowflake, which ships its own open models and works
with frontier providers, says frontier models remain ahead and push the boundary while open
source improves cost, competition, auditability, and visibility under the hood; summarizing an
email doesn't need the most advanced reasoning model, so the future is offering both and
dynamically routing queries per model at the query level. Sergey closes by reframing the whole
debate: the strategic question isn't open versus closed but whether you can change your model —
whether the stack falls apart and needs recoding when you do. Build with a model blender or
model selector underneath the agentic orchestrator so you can absorb model-world innovation
without retraining the agent layer. That, he argues, is the core architecture going forward.

## Notable Quotes
- "for AI adoption to be successful, you just can't hurl software over the fence."
- "every enterprise is definitionally idiosyncratic"
- "the best context is the smallest context that gets the job done"
- "the question is about the strategic question is can you change your model? It's not open source versus closed source."

## Concepts Introduced
- [[Agentic Evaluation]] — Production-gating evals spanning task, trajectory, context, artifact, and verifier.
- [[Token Maxing]] — Measuring AI adoption by token consumption or personal-agent usage rather than business outcomes.
- [[Model Fusion]] — An orchestration layer blending many frontier and open-source models behind one interface.
- [[Sovereign AI]] — Keeping enterprise data inside its own boundary while still using frontier models via context rather than weights.
- [[Organizational Resistance]] — The change-management, security, and trust barrier that now accounts for most stalled AI adoption.
- [[Workflow-Level ROI]] — Measuring AI value by compression of workflow cycle time as a leading indicator of bottom-line impact.
- [[Data Governance for Agents]] — Enforcing per-user data access so agents expose only what each employee is entitled to see.
