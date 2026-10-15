# Databricks Folder — Summary of Each Document

> **This is a reference, not a starting point.** Read `00-OVERVIEW.md` first (the concept
> ladder), then `LEARNING-PLAN.md` for the page-level study plan. Use this file to decide
> whether a given PDF is worth opening, and to get the gist of the ones you skip.
> `README.md` has the full reading order.

Eleven PDFs, ~67 MB, all published or sponsored by Databricks. Below: one summary each, with
structure, page numbers, core argument, the specifics worth extracting, and a candid note on
bias and value.

**Page numbers are printed page numbers** — the number printed on the page, matching each
document's table of contents. Verified offsets to PDF page number: **+6** for the two *For
Dummies* books, **+1** for `Ebook-The-New-Architecture-of-Agentic-AI` and
`mittr-databricks-...`, **0** for the other seven. Where I give a page *count* below, it's the
printed count (the PDF usually has 1–2 more pages of front matter or EULA).

**`extracted-text/`** in this folder holds a plain-text version of every PDF with
`===== PDF PAGE n =====` markers — much faster to search than the PDFs:
`grep -n -i "deletion vectors" extracted-text/*.txt`

### At a glance

| # | Document | Pages | Type | Value to you |
|---|---|---|---|---|
| 1 | Guide to Building ETL Pipelines With SQL | 48 | Technical guide | ★★★★★ Written for your exact profile |
| 2 | Big Book of Data Engineering, 4th Ed. | 123 | Technical anthology | ★★★★★ Reference; 3–4 chapters are excellent |
| 3 | Big Book of Generative AI | 54 | Technical guide | ★★★★☆ Best-written doc here |
| 4 | Comprehensive Guide to Data and AI Governance | 39 | Technical guide | ★★★★☆ Core UC concepts; oldest doc |
| 5 | The Data Intelligence Platform For Dummies (2nd) | 44 | Conceptual primer | ★★★★☆ Best platform map, fastest |
| 6 | Lakebase For Dummies | 44 | Conceptual primer | ★★★☆☆ Short, covers the newest piece |
| 7 | The New Architecture of Agentic AI | 34 | Executive interviews | ★★☆☆☆ Skim; good checklists |
| 8 | Operationalizing Agent Fleets at Scale | 18 | Product positioning | ★★☆☆☆ Mostly redundant |
| 9 | Making AI Deliver (Economist Enterprise) | 60 | Independent research | ★★★☆☆ Best survey data; zero mechanics |
| 10 | State of AI Agents 2026 | 30 | Platform telemetry | ★★☆☆☆ Interesting numbers, vendor-sourced |
| 11 | MITTR: High-Performance Data & AI Org (2nd) | 24 | Independent research | ★★☆☆☆ Sobering stats, no mechanics |

---

## 1. `ebook-guide-to-building-etl-pipelines-sql`
**A Guide to Building ETL Pipelines With SQL** · 48 pp. · Databricks technical guide

**What it is.** A focused guide arguing that SQL practitioners can now build production ETL
without Python, Spark, or engineering handoffs. Explicitly addressed (p.7–8) to "SQL-native data
engineers and analytics engineers being asked to take on expanded ETL responsibilities." It goes
out of its way (p.8) to say this is *not* a no-code pitch.

**Structure**
| Pages | Section |
|---|---|
| 4–8 | Introduction: the evolving ETL landscape, the production gap |
| 9–15 | From Procedural to Declarative ETL |
| 16–25 | The Building Blocks: streaming tables, materialized views |
| 26–33 | Two Paths to Production |
| 34–37 | Change Data Capture with Declarative SQL |
| 38–48 | Appendix: dbt integration, resources, decision guidance |

**Core argument.** The bottleneck isn't SQL's expressiveness — it's productionization.
Imperative approaches (stored procedures, Teradata BTEQ, hand-rolled scripts) are verbose,
brittle, and unobservable. Declarative SQL — where you state the desired outcome and the engine
handles orchestration, refresh strategy, error recovery, and observability — closes the gap.

**Specifics worth extracting**
- **Streaming tables** (p.17–18): `CREATE STREAMING TABLE ... SCHEDULE EVERY 1 hour AS SELECT *
  FROM STREAM read_files('s3://...')`. Sources: S3, ADLS, GCS, Kafka, Pub/Sub, Kinesis. Serverless
  background compute; exactly-once; checkpointing handled.
- **Materialized views** (p.19–21): precomputed, incrementally maintained query results.
- **Incremental refresh internals** (p.22–23) — the best technical pages. A cost model takes the
  **change data feed** + your **query plan** and picks: append / partition recompute / MERGE /
  full recompute. To maximise incrementality: use supported operators, **enable row tracking**,
  **enable deletion vectors**, cluster on grouping and join keys. Supported: most join types,
  window functions, even JOIN-then-aggregate.
- **The decision table on p.32** — Declarative Pipelines (governance, audit trails, multi-source,
  multistage, monitoring) vs. standalone ST/MV (speed, minimal setup, last-mile transforms,
  existing dbt). Both run on the same engine, so migration needs minimal rewriting.
- **CDC/SCD2** (p.34–36): `APPLY CHANGES INTO ... KEYS (...) SEQUENCE BY ... STORED AS SCD TYPE 2`
  replaces 300+ lines of Scala. Handles out-of-order events, partial updates, schema evolution.
- **Deprecation notice, twice (p.35, p.36): `APPLY CHANGES` is being replaced by `AUTO CDC`.**
- **dbt appendix (p.38–45)** is genuinely useful if relevant: replaces `COPY INTO` Jinja macros
  with `materialized='streaming_table'`, and `is_incremental()` blocks with materialized views.

**Bias note.** Customer perf quotes (85% faster on a 500M-row fact table, 8 min → 3 sec, 98%
improvement at AnyClip) are selected best cases. The technical mechanics are sound.

**Verdict.** Read it properly, pp. 4–37. **The single highest-value document in this folder for
someone SQL-strong and Spark-new.**

---

## 2. `Big-Book-of-Data-Engineering-4th-Edition`
**The Big Book of Data Engineering, 4th Edition** · 123 pp. · Anthology

**What it is.** A collection of independently authored chapters — part product overview, part
practitioner best-practice, part customer stories. Quality varies by chapter; the best are very
good. This is a **reference**, not a linear read.

**Structure**
| Pages | Section |
|---|---|
| 3–15 | **Part 1:** Introduction to Data Engineering on Databricks |
| 16–104 | **Part 2:** Guidance and Best Practices (9 chapters) |
| 105–122 | **Part 3:** Case Studies (5) |

**Part 2 chapter index**
| Pages | Chapter | Worth it? |
|---|---|---|
| 17–21 | Migrating Apache Spark ETL Workloads to Databricks | Only if migrating |
| **22–26** | **How Observability in Lakeflow Helps You Build Reliable Pipelines** | **Yes — short, universally useful** |
| **27–45** | **A Cost Maturity Journey With Databricks** | **Yes — best chapter in the book** |
| 46–61 | Lakeflow Connect: MS SQL Server Connector | If ingesting from RDBMS |
| 62–73 | Implement CDC Data Load and SCD Type 2 With Lakeflow | Reinforces the ETL SQL guide |
| **74–81** | **Optimizing Materialized Views Recomputes** | **Yes if you built MVs** |
| 82–85 | Reverse ETL With Lakebase | Yes — pairs with Lakebase For Dummies |
| **86–93** | **Production-Grade Data Quality Using SDP** | **Yes — very practical** |
| 94–98 | Collaborative Data Engineering With Asset Bundles | If you care about CI/CD |
| 99–104 | A Practical Guide to Serverless Migrations | If evaluating serverless |

**Core argument.** Data engineering is ingest → transform → orchestrate (p.4). Lakeflow unifies
all three: **Connect** (ingestion), **Spark Declarative Pipelines** (transformation),
**Lakeflow Jobs** (orchestration), plus **Lakeflow Designer** (no-code).

**Specifics worth extracting**
- **pp. 10–13** — clearest statement of Lakeflow's structure in the whole folder. Introduces
  **Zerobus** (push event data directly, no message bus) and **Auto Loader**.
- **Cost chapter (27–45).** Four steps: attribution → reporting → controls → optimization.
  - Classic compute inherits tags from the cluster definition; **serverless needs Serverless
    Budget Policies** (p.31). Three propagation cases on p.32 for mixed jobs.
  - **Budgets ≠ Budget Policies** (p.36). Budgets are account-level spend alerts.
  - Compute policy levers (37–40): `dbus_per_hour`, `max_clusters_by_user`, `cluster_type`,
    instance allowlists, `spark_version: auto:latest-lts`, spot-with-fallback (always keep
    `first_on_demand: 1`), `STATEMENT_TIMEOUT`, model rate limits.
  - **Job Compute is typically 2–3x cheaper than All-Purpose** (p.42), with a system-tables
    query to find violating jobs.
  - **Photon costs 2.9x DBUs on job clusters, ~2x on all-purpose** (p.43). Usually still cheaper
    for jobs (shorter runtime); often *not* worth it for idle interactive clusters or 24/7
    continuous streaming.
- **Observability (22–26).** Summary table on p.26 maps three pillars to features: unified views
  + system tables + UC lineage; alerts + event hooks; matrix/Gantt views, Query Profiles,
  re-run-failed-tasks-only, Assistant.
- **MV recomputes (74–81).** The **Enzyme** engine decides incremental vs. full. Requires
  `delta.enableRowTracking`. **Non-deterministic functions (`RANDOM()`, `CURRENT_DATE()`,
  `UUID()`) silently force full recompute**, as do complex joins (cross/full outer/semi/anti).
  Diagnose by querying the event log for `planning_information`: `GROUP_AGGREGATE` = incremental,
  `COMPLETE_RECOMPUTE` = full; the JSON gives `"issue_type": "PLAN_NOT_DETERMINISTIC"`. Fix by
  pushing the non-deterministic value into the source table.
- **Data quality (86–93).** Six failure modes with SQL for each: invalid, incomplete, missing,
  inconsistent (statistical bounds via historical mean + 4σ), stale, inaccurate (rules table +
  quarantine with `PARTITIONED BY (is_quarantined)`). **Sharp caveat on p.89:** a DBSQL
  materialized view directly over a streaming table carrying `EXPECT` constraints can't use CDF
  and will re-scan the full source on every refresh.
- **Asset Bundles (94–98).** DABs wrap the Databricks Terraform provider. The real value is
  **per-user state isolation** in `mode: development`, so Alice and Bob deploying the same repo
  to the same dev workspace don't overwrite each other.
- **Serverless (99–104).** Billing difference: you pay only for processing, not startup or idle,
  and the DBU rate is all-inclusive (no separate VM charge). Serverless is available to *all*
  workspace users by default once enabled, and **classic cluster policies don't apply to it** —
  hence budget policies. Dependencies: workspace-level defaults, job-task-level (recommended for
  prod), notebook-scoped (dev).

**Case studies (106–122).** iFood (10B events/day; 4,000 tables → 100; 67% cost cut, 70% less
maintenance), Navy Federal (6 weeks to production; 9B events/9 months near-zero maintenance),
Cincinnati Reds (serverless Jobs: 3–5x latency, 65–80% VM cost cut), Porsche Holding (Salesforce
connector, 85% faster development), Hinge Health (50% cost cut at 10x data; removing S3 as a
pipeline hop cut latency 80%).

**Bias note.** Practitioner chapters are the most honest material in the folder — they name real
failure modes and give diagnostic queries. Case-study percentages are vendor-selected.

**Verdict.** Don't read linearly. Take: pp. 3–15, 22–26, 27–45, plus one of {74–81, 86–93} and
one case study.

---

## 3. `2026-03-eb-big-book-of-genai-ss-200225`
**The Big Book of Generative AI** · 54 pp. · Databricks technical guide

**What it is.** The best-written document in the folder: dense, specific, unusually willing to
report unflattering numbers about AI systems generally.

**Structure**
| Pages | Chapter |
|---|---|
| 3–6 | Introduction: the 2025 GenAI shift |
| 7–13 | Ch.1 Foundations of GenAI and Agent Quality |
| 14–26 | Ch.2 Building AI Agents |
| 27–34 | Ch.3 Working With Data |
| 35–45 | Ch.4 GenAI Performance and Evaluation |
| 46–53 | Ch.5 Governance for GenAI and Agents |
| 54–56 | Summary and resources |

**Core argument.** "Stop treating GenAI as magic and start treating it as engineering" (p.4).
The industry hit a **reliability wall**; ~95% of agent POCs don't reach production, blocked by
three things: **quality, governance, model choice**. Quality is a property of the system you
build, not the model you buy (p.13).

**Specifics worth extracting**
- **OfficeQA (p.8–10)** — Databricks' own benchmark over ~89,000 pages of US Treasury Bulletins.
  Frontier models without the corpus answer **~2%** correctly while sounding confident (the
  "vibes deception"). With standard RAG over the PDFs: **<45% overall, <25% on the hard subset.**
  The conclusion on p.10 is the most important claim in the book: **document parsing quality
  affects accuracy more than model selection.** A smaller model with clean parsing beats a
  larger one with scrambled tables.
- **Quality-cost Pareto frontier (p.11–12).** Optimized open-source models can match proprietary
  performance on specific tasks at ~90x lower serving cost. Three adaptation levers: prompt
  optimization (DSPy, GEPA), RAG, fine-tuning (including **TAO**, which tunes on reasoning paths).
- **Agent anatomy (p.18)** — the cleanest definition anywhere in the folder. Four components in
  a loop: **LLM** (decides next action; must be tuned for function calling, i.e. structured JSON
  output), **Planner** (ReAct; or multi-agent orchestration), **Tools** (retrieval + action; must
  be deterministic and governed — "you don't want an agent hallucinating a parameter in a SQL
  query that drops a table"), **Memory** (short-term = context window; long-term = vector DB or
  SQL log).
- **MCP (p.19–20).** "USB for AI agents." Three connection types: managed (platform-provided),
  external (third-party via Marketplace), custom.
- **The agent stack (p.23–24).** Three levels of abstraction: Agent Bricks (prebuilt blueprints —
  information extraction, knowledge assistant, data analysis) → Agent Framework (SDKs for eval,
  monitoring, governance) → serverless GPU (H100s, fully custom).
- **Ch.3 is the most differentiated chapter.** 80% of enterprise knowledge sits in PDFs, decks,
  scans. **`ai_parse_document`** uses vision-language models for layout-aware parsing (columns,
  headers, tables→Markdown, image captions); benchmarked at 3–5x cost reduction vs. calling
  frontier-model APIs.
- **AI SQL functions (p.29–31)** — the most immediately usable thing here for a SQL person:
  `ai_query` (now with a `responseFormat` schema parameter), `ai_extract`, `ai_classify`,
  `ai_summarize`, `ai_gen`. Serverless, no endpoint provisioning, governed by existing table
  ACLs, ~10x faster batch backend. Worked example on p.31 classifies sentiment across millions
  of rows in one query.
- **RAG pipeline (p.32–34).** Four steps: parse → chunk (512/1024 tokens, recursive splitting
  that respects Markdown headers) → embed (`gte-large`, `bge-m3`) → index (Vector Search, auto-
  syncs with Delta tables). **Hybrid search via reciprocal rank fusion** (~20% recall
  improvement) fixes pure-vector search's weakness on exact matches like part numbers. Advanced:
  metadata pre-filtering (also an access-control mechanism), query rewriting, reranking with a
  cross-encoder, contextual chunking.
- **Evaluation (Ch.4).** MLflow data model on p.36: traces, assessments, evaluation datasets,
  evaluation runs, labeling sessions. **Scorers vs. LLM judges** (p.37): judges evaluate text;
  scorers are adapters that pull the right fields out of a trace and call a judge. **The 9-step
  continuous improvement cycle on p.40–41** is the most actionable page. **ALHF** (p.44–45):
  natural-language expert feedback rather than numeric scores — 32 feedback records took
  adherence from 11.7% to ~80%.
- **Governance (Ch.5).** UC treats models, functions, and tools as first-class assets alongside
  tables. **On-behalf-of (OBO) authentication (p.48)** — the agent executes tools with the
  *user's* identity and permissions, not a broad service account. **AI Gateway (p.50–52)** — rate
  limits, provider fallbacks/retries, PII detection and masking, safety filtering, traffic
  splitting for A/B rollout.

**Bias note.** Unusually candid about the failure rate of AI systems in general, then positions
Databricks as the fix. The OfficeQA benchmark is Databricks' own — treat the absolute numbers as
directional, but the *relative* finding (parsing > model choice) matches wider industry experience.

**Verdict.** Read most of it. Chapters 3 and 4 are the payload.

---

## 4. `comprehensive-guide-to-data-and-ai-governance`
**A Comprehensive Guide to Data and AI Governance** · 39 pp. · Databricks technical guide

**What it is.** The definitive Unity Catalog conceptual document in this folder. Also the **most
dated** — ©2024, still says "Delta Live Tables" and "Databricks Workflows," and cites Gartner
predictions for 2025 in the future tense. The UC concepts are current; the product names lag.

**Structure**
| Pages | Chapter |
|---|---|
| 4 | Executive summary |
| 5–25 | Ch.1 Data Governance |
| 26–35 | Ch.2 AI Governance |
| 36–37 | Ch.3 Platform Security and Compliance |

**Core argument.** Organizations fail to get value from data/AI investments because they lack a
governance strategy spanning the whole range from BI to ML. Four named challenges (p.5–6):
fragmented data landscape, complex access management, inadequate monitoring/visibility, limited
cross-platform sharing.

**Specifics worth extracting**
- **Delta Lake fundamentals (p.9)** — compact and load-bearing: ACID transactions for distributed
  writes, centralized file statistics enabling data skipping, **change data feed** for CDC,
  **time travel** because transactions are retained.
- **Lakehouse Federation (p.10).** Query MySQL, PostgreSQL, Redshift, Snowflake, Azure SQL,
  Synapse, BigQuery, Oracle *in place* through UC — no ETL, with row/column-level security,
  tag-based policies, centralized audit, and lineage across sources.
- **Metastore and catalog model (p.11–12).** The metastore is the centralized metadata layer.
  **Catalogs ≈ data domains.** Metastores are aligned to cloud regions, which **implicitly
  enforces data residency**. The p.12 diagram shows three organizing patterns: SDLC
  (dev/staging/prod), business unit, team sandbox.
- **Access management (p.14–16).** Policy shape: `<Principal> can/can't perform <Action> on
  <Resource>`. RBAC across the SDLC and across medallion layers. Implemented with **plain ANSI
  SQL `GRANT`**, plus REST APIs and Terraform modules. **ABAC** (p.16) adds tag-based dynamic
  policies keyed on attributes like workspace, location, identity, time.
- **Auditing (p.17).** Three questions any audit must answer: for a resource, who had access at
  a point in time; for an access, which principal; for an access, which operation. UC gives
  system tables + UI + API, homogenized across clouds.
- **Lineage (p.18–19).** Automatic, real-time, **column-level**, across SQL/Python/R/Scala, and
  extends to notebooks, workflows, dashboards. Four use cases: compliance/audit readiness
  (GDPR, CCPA, HIPAA, BCBS, SOX), impact analysis, quality assurance, debugging/RCA.
- **Quality (p.20–21).** **Expectations** with four error policies: fail, drop, alert, quarantine.
  **Lakehouse Monitoring** adds proactive alerts, auto-generated dashboards, PII detection, and
  combines with lineage for root-cause analysis.
- **DatabricksIQ (p.22).** The named "knowledge engine" behind the data-intelligence claim: it
  builds a knowledge graph from UC, dashboards, notebooks, pipelines, and documentation so that
  natural-language interfaces understand company-specific jargon. Worth knowing the name — it
  recurs across the marketing and is the mechanism the DIP book gestures at without naming.
- **Sharing (p.23–25).** **Delta Sharing** is an open protocol — recipients need not be on
  Databricks, the same cloud, or any cloud. Native connectors for pandas, Spark, Java, Power BI,
  Python, Tableau, R. It powers both **clean rooms** (multi-party joins without exposing PII) and
  **Databricks Marketplace** (data + notebooks + dashboards + models).
- **AI governance (Ch.2).** Five requirements (p.26): compliant, reproducible, explainable,
  monitored, cataloged. Reproducibility via Feature Store + MLflow (p.29–30). **SHAP** for
  explainability, global and local (p.31). **Model monitoring (p.32–33)** — the clearest
  treatment here of **concept drift, data drift, upstream data changes, and bias**, each with a
  worked example. **Model Serving + MLflow AI Gateway** (p.34). **DASF** — the Databricks AI
  Security Framework, 55 risks across 12 components of an end-to-end AI system (p.34).
- **Platform security (p.36–37).** Control plane vs. data plane split; customer-managed VPCs;
  compliance certifications (ISO 27001, SOC 2, HIPAA, PCI, FedRAMP).

**Bias note.** Heavy on analyst citations (Gartner, McKinsey, IDC, Forrester) used as
scene-setting. Some are now dated. The UC mechanics are accurate and still current.

**Verdict.** Read Ch.1 (pp. 5–25) properly. Skim Ch.2 headings; return to pp. 32–33 alongside
the GenAI book's evaluation chapter. Skip Ch.3 unless you own platform security.

---

## 5. `The-Data-Intelligence-Platform-For-Dummies-2nd-Databricks-Special-Edition`
**The Data Intelligence Platform For Dummies, 2nd Databricks Special Edition** · 44 pp. · 2026

**What it is.** The fastest complete map of the platform. Wiley "For Dummies" format —
conversational, repetitive, but structurally clear. The most *current* document in the folder:
it names Agent Bricks, Lakebase, Lakeflow, and Spark Declarative Pipelines.

**Structure**
| Pages | Chapter |
|---|---|
| 3–12 | Ch.1 Understanding Data Intelligence |
| 13–22 | Ch.2 Exploring the Lakehouse as the Foundation for Data and AI |
| 23–31 | Ch.3 Getting Started with the Databricks DIP |
| 33–41 | Ch.4 Building AI Applications on the DIP |
| 43–44 | Ch.5 Ten Reasons Why You Need a DIP |

**Core argument.** A "data intelligence platform" = lakehouse + GenAI that understands *your*
business semantics. The differentiator claimed: because everything runs on one platform,
Databricks observes how data is actually used across the estate — table/column descriptions,
dashboards, notebooks, pipelines, usage, human feedback — and builds specialized models from
that. The concrete hook (p.24): a generic LLM can't know what *your* company means by "churn" or
when your fiscal year starts.

**Specifics worth extracting**
- **pp. 14–15 is the best page pair in the book.** Eight components of a fragmented data estate
  and what's wrong with each: data warehouses (cost, complexity, no unstructured data), data
  lakes (reliability), GenAI (grounding, governance, accuracy), transactional databases (lock-in,
  not built for GenAI), orchestration/ETL (manual coordination), streaming (DWs can't handle it),
  ML (needs quality data + specialists), BI (no self-service, license cost, discovery), data
  science (governance, unified foundation, talent). **This is the lakehouse argument, stated as
  a problem rather than a pitch.**
- **p.16** — the OSS foundations named explicitly: Apache Spark, Apache Iceberg, Delta Lake,
  MLflow, Unity Catalog, plus Delta Sharing.
- **pp. 26–31 — the component tour.** One crisp section each:
  - *Open Data Lake* (26): **both Delta Lake and Apache Iceberg**, no copying between them
  - *Unity Catalog* (26–27): governs structured/unstructured data, ML models, notebooks,
    dashboards, files; centralized business semantics; auto-generated descriptions and tags;
    contextual (not keyword) search — the "does `sales_NE` mean Nebraska, New England, or the
    Netherlands?" example
  - *Agent Bricks* (27), *Lakeflow + SDP* (28: Connect / SDP / Jobs), *Databricks SQL* (29),
    *Lakebase* (29: Postgres foundation, compute/storage separation, sub-second instance launch),
    *AI/BI* (30: Dashboards + **Genie**, the NL chatbot that respects UC governance),
    *Databricks Apps* (30), *Data collaboration* (31: Marketplace, Clean Rooms, Delta Sharing,
    Lakehouse Federation), *Databricks Assistant* (31)
- **Ch.4 (pp. 34–36)** is a compact MLOps/LLMOps primer: refining models, explainability,
  deploying via serving endpoints, model governance through UC, and **data drift**.
- **pp. 38–39** lists Agent Bricks agent types: information extraction, knowledge assistant,
  supervisor-of-agents, custom LLM, customer support, sales/marketing, data analysis, task
  automation, classical AI.

**Bias note.** Ch.1 is ten pages of benefits language with little content. Ch.5 is pure sales.
The Ch.2–3 material is genuinely useful.

**Verdict.** Read pp. 13–18 and 23–31 carefully; skim Ch.1 and Ch.4; skip Ch.5. **Best
single entry point if you only have 90 minutes.**

---

## 6. `Lakebase-For-Dummies`
**Lakebase For Dummies, Databricks Special Edition** · 44 pp. · 2026

**What it is.** A primer on Databricks' newest and least-understood layer: a managed serverless
Postgres OLTP database sitting on the same storage foundation as the lakehouse. Built on
**Neon**, the serverless Postgres company Databricks acquired.

**Structure**
| Pages | Chapter |
|---|---|
| 3–12 | Ch.1 Introducing Lakebase |
| 13–19 | Ch.2 Exploring the Lakebase Architecture |
| 21–27 | Ch.3 How Databricks Lakebase Works Under the Hood |
| 29–37 | Ch.4 Building Apps and AI with a Lakebase |
| 39–42 | Ch.5 Tapping into the Databricks Platform |
| 43–44 | Ch.6 Ten Reasons |

**Core argument.** The **split stack** — one database for transactions (OLTP), another for
analytics (OLAP) — is the root of most modern data complexity. It requires pipelines; pipelines
require engineers, break, duplicate storage, and introduce latency. Two things make this
newly untenable: AI agents operating at machine speed, and real-time expectations. A lakebase
collapses the split by running Postgres on the same object storage as the lakehouse.

**Specifics worth extracting**
- **Five defining principles (p.5):** openness (Postgres), compute/storage separation, serverless
  design, modern development workflows (branching), AI-agent scale.
- **The pipeline tax (p.6–7, expanded p.33).** Four cost components: engineering time, failure
  cost, duplicated storage/compute, latency. The sizing exercise on p.33 is genuinely usable:
  inventory pipelines, estimate a year of engineering hours, add pipeline compute, add duplicated
  storage.
- **The telemetry (p.7).** From Neon: **AI agents create 80% of databases** (27% a year earlier,
  0.1% two years earlier) and **97% of dev/test environments**; multi-agent workflows grew **327%
  in under four months**.
- **Compute/storage separation (p.13–14)** — the one decision everything else follows from. Scale
  to zero (restart in hundreds of milliseconds). Read replicas share storage rather than
  duplicating it. Traditional cost calculators overestimate lakebase cost.
- **Lakebase vs. lakehouse (p.16)** — the distinction to get right: **lakehouse optimizes for
  large reads over large datasets** (batch, ML, BI, history); **lakebase optimizes for
  low-latency reads/writes on individual records**. They share the storage layer, so lakebase
  writes are visible to analytics in near real-time with no ETL.
- **Postgres compatibility (p.17).** Existing drivers, ORMs, and tools work unchanged.
  **pgvector** (semantic search against operational data, no separate vector DB) and **PostGIS**
  supported. Every major AI framework (LangChain, LlamaIndex, cloud SDKs) already speaks Postgres.
- **Durability (p.22).** Write-ahead log to dedicated storage nodes called **Safekeepers** (Neon
  architecture); a transaction confirms only after a majority have stored it.
- **The two sync mechanisms (p.24–25)** — the practically important pages:
  - **Synced tables** = lakehouse → Lakebase. Modes: **snapshot / triggered / continuous**.
  - **Lakebase CDF** = Lakebase → lakehouse, via the Postgres WAL, sub-second, writes to Delta
    or Iceberg tables in UC.
  - Each is **one-directional**; set up one of each for bidirectional.
- **Branching (p.26, 36, 42).** Copy-on-write at the storage layer: a branch is a pointer, and
  only diffs are stored. Branching a multi-terabyte database takes the same time as a small one —
  seconds. Enables branch-per-pull-request CI, schema-migration rehearsal against real data, and
  safe agent experimentation.
- **Performance targets (p.27).** Sub-10ms latency for standard transactional operations, 10,000+
  concurrent transactions. A **Local File Cache** on the compute node's local SSD sits between
  the Postgres shared buffer cache and object storage — hence "size compute to your working set,
  not just your peak query load."
- **Scale-to-zero caveat (p.22):** disabled by default on production branches; enable it on
  dev/staging/test.
- **Customer results (p.37):** maritime shipping (app delivery 2 months → 5 days), healthcare
  revenue cycle (15 SQL Server DBs consolidated; 20% efficiency gain), European airline (dev
  cycle 9 months → 4; 100+ Git repos → 2).

**Bias note.** The split-stack critique is fair and vendor-neutral. The "80% of databases are
created by AI agents" figure is Neon-platform telemetry — real, but Neon's user base skews
heavily toward AI-native development, so don't read it as an industry-wide rate.

**Verdict.** Read Ch.1–2 (pp. 3–19) and Ch.4 (pp. 29–37). Pair with Big Book pp. 82–85. Skip
Ch.5–6.

---

## 7. `Ebook-The-New-Architecture-of-Agentic-AI`
**The New Architecture of Agentic AI: How CIOs, CTOs and CDOs Are Rebuilding the Foundation for
the Agentic Era** · 34 pp. · 2026 · "A Databricks Executive Lens Publication"

**What it is.** Executive-audience thought leadership assembled from interviews with ~20
Databricks leaders and ~8 customer executives (Barracuda, Cushman & Wakefield, Aer Lingus,
Trinity Industries, Albertsons, Kraken, NYU Langone). Heavily illustrated — hence 21 MB for 34
pages. Low information density, but the checklists are usable.

**Structure**
| Pages | Chapter |
|---|---|
| 3–7 | Ch.1 The Inflection Point |
| 8–11 | Ch.2 Stop Asking What AI Can Do. Start Asking What AI Should Own. |
| 12–14 | Ch.3 Your AI Is Only as Smart as Your Data Layer |
| 15–18 | Ch.4 The Gap No One Warned You About |
| 19–23 | Ch.5 Governance Is Not the Brake. It's the Engine. |
| 24–28 | Ch.6 The Operating Model Is the Strategy |
| 29–31 | Ch.7 Five Strategic Plays for the Next 18 Months |

**Core argument.** Enterprises fail at AI not from lack of talent but because their data and
application architectures were never designed for systems that reason, decide, and act. The
models are smart enough; what they lack is **context**. The four demands on any architecture:
**context, control, cost, choice** (stack diagram, p.7).

**Ideas worth extracting**
- **Three data-layer failure modes (Ch.3):** *semantic fragmentation* (the same metric defined
  differently by finance, sales ops, and the product dashboard — "ask three departments for the
  same number; if you get three answers, your AI will give you a fourth"), *data sprawl*
  (multiple copies on different update schedules), and *governance built for the reporting era*
  that can't say which model used which data to produce which output.
- **Agent-ready workflow criteria (Ch.2):** clean inputs, written-down rules, an objective
  definition of a right answer, and a measurable cost of getting it wrong. Financial-crime
  compliance (KYC/AML) is named as the archetype — cognitively intensive *and* precisely
  documented. Anti-pattern: putting an agent on a messy workflow "just makes the wrong answers
  come faster."
- **Ch.4 is the most technically specific chapter** and is effectively the Lakebase argument in
  executive form: agents spawn parallel instances and need to branch, checkpoint, and revert data
  the way engineers do with code. Also the NYU Langone point: **fix data quality at the
  transactional source, not by filtering downstream.**
- **The "paved path" (Ch.5).** Once an architecture is validated against security/risk/governance
  requirements, every subsequent use case following it inherits that validation — so the marginal
  cost of governance per use case approaches zero. Governance at the **platform** level, not the
  **project** level, because in the agentic era every agent action is a governance event and
  process-level review can't keep pace.
- **"Treat agents like data assets"** (p.23) — they cost money continuously, have a threat
  surface, and you can't turn off what you can't see. Apply lifecycle policies, expiry,
  classification, observability.
- **Hanlin Tang's inversion (p.22):** access controls aren't only defensive. Permissions also
  tell an agent *which* slice of a sprawling catalog is relevant. For agents, **governance is
  also quality.**
- **Albertsons' "franchise model" (p.26–27):** common infrastructure, standards, and governance
  at the center; local execution at the edges. Reported: 90%+ of engineers engaging with AI tools
  in nine months, 1.38M lines of AI-generated code accepted.
- **Aer Lingus' 75/25 split (p.31):** three-quarters of capacity on foundational work, one
  quarter on rapid wins to keep the business engaged. And the framing: **"don't try to be
  future-proof — be pivot-ready."**
- **Workforce point (p.27–28, Robin Sutara):** adding AI to unchanged job descriptions produces
  cognitive overload. Organizations getting it right create protected time and explicit mandates
  to redesign the work.

**Bias note.** Most quoted "experts" are Databricks employees; the customer quotes are
Databricks customers. Product placement on p.33 is explicit. Read for framing, not evidence.

**Verdict.** Skim in 20 minutes. Read the numbered question lists that close each chapter
(pp. 6, 14, 18, 23, 28) and the five plays (pp. 29–31). Good if you need to talk to executives
about this; low value if you want to build things.

---

## 8. `operationalizing-agent-fleets-at-scale-ebook`
**Operationalizing Agent Fleets at Scale** · 18 pp. · 2026

**What it is.** The shortest technical document here. Product positioning for Agent Bricks,
Omnigent, and Unity Gateway, framed around four scaling problems.

**Structure**
| Pages | Section |
|---|---|
| 3–7 | Introduction: Why Enterprise AI Breaks at Scale |
| 8–12 | The Agentic Platform: Choice, Context and Control |
| 13–15 | Agents at Work (multi-agent workflows + 3 case studies) |
| 16 | Best Practices for Evaluating Agent Platforms |

**Core argument.** Four problems emerge when agents move from pilot to fleet: (1) **the last-mile
problem** — the operating layer (runtime, isolation, observability, guardrails, cost attribution)
doesn't exist, so teams hand-build scaffolding per project; (2) **no shared build system** —
every team recreates identity, data access, orchestration, evaluation; (3) **context is
fragmented** — agents fail because business context is scattered, not because models can't
reason; (4) **governance lags** — data, models, agents, and tools are governed through separate
systems. Answer: choice, context, control.

**Specifics worth extracting**
- **The meta-harness concept (p.10)** — the one genuinely new idea in this document. An *agent*
  is a process with a task and tools. A *harness* is the runtime wiring models, tools, state, and
  traces. A **meta-harness** sits above multiple harnesses, giving a common registration surface,
  composition across harnesses, and consistent policy/observability. **Omnigent** is Databricks'
  open-source meta-harness.
- **Unity Gateway (p.12)** — the runtime control layer: centralized visibility into model and
  tool usage, contextual guardrails, cost attribution, budgets, **hard spend caps**, smart routing.
- Cited stats: GitLab research that 91% of orgs have 2+ AI coding tools and 54% have 3+; Gartner
  that organizations deploy ~897 applications on average; **Gartner prediction that by 2027, 40%
  of enterprises will demote or decommission autonomous agents because governance gaps surface
  only after production incidents.**
- Claimed Agent Bricks results: 70% higher accuracy than standard RAG, 30% improvement on
  multi-step workflows; an ontology-grounded agent answering 84.5% first-attempt vs. 52.4% for
  the strongest general-purpose coding agent, at ~2x lower latency.
- Case studies: **Franklin Templeton** (fund analysis, days → seconds), **Hawaiian Electric**
  (60,000+ regulatory filings), **Flo Health** (medically-safe assistant; evaluation and tracing
  against medical safety criteria).
- **Three evaluation criteria for any agent platform (p.16):** does it absorb the operational
  heavy lift; does it treat context as a core capability; is governance genuinely unified (can
  you answer "which agents exist, what are they doing, what do they cost" from one place)?

**Bias note.** The most overtly product-marketing document in the folder. Benchmark numbers are
internal and unpublished.

**Verdict.** Skip unless you're specifically evaluating agent platforms. If you read it, take
pp. 10 and 12 and the checklist on p.16 — the rest is covered better in the Big Book of GenAI.

---

## 9. `making-ai-deliver-2026-report-new`
**Making AI Deliver: A benchmarking framework on how leading companies operationalise AI for
impact** · 60 pp. · Economist Enterprise, supported by Databricks · 2026

**What it is.** The most substantial research document in the folder. Survey of **1,221
executives** (CIO/CTO/CDO level) at enterprises with $500M+ revenue across 18 countries, fielded
Nov 2025–Jan 2026, plus 25 executive interviews and a roundtable. Editorially independent;
Databricks sponsored it and appears only lightly.

**Structure**
| Pages | Section |
|---|---|
| 6–7 | Executive summary (six findings) |
| 8–12 | Introduction |
| **13–15** | **Benchmarking framework — nine capacities** |
| 16–21 | Ch.1 Strategy headstart |
| 22–28 | Ch.2 Below the waterline (technical foundations) |
| 29–34 | Ch.3 Escaping pilot purgatory |
| 35–41 | Ch.4 Who watches the algorithm? (governance) |
| 42–50 | Ch.5 Rewiring the firm (workforce) |
| 51–58 | Ch.6 The autonomy question (agentic AI) |
| 59 | Conclusion |

**Core argument.** "A corporate world awash with AI activity yet short of the impact that
boosters promise." The binding constraint in 2026 is not model intelligence — it's corporate
plumbing and organizational change.

**The six findings (p.6–7)**
1. **Activity is not impact.** 80%+ of executives say AI programmes beat expectations, but only
   ~40% of firms formally require teams to track business impact. ~90% of CTOs say rollout is
   ahead of schedule vs. ~75% of SVPs — proximity to the work narrows the gap.
2. **Data plumbing is the binding cost.** Just over half of firms *with* unified data
   architectures cite data storage/movement/duplication as their biggest ongoing AI expense,
   rising to ~two-thirds *without*. **More than double the share citing compute.**
3. **Pilot-to-production is slow.** ~60% take 7–12 months to ship an AI project; a similar share
   lack a consistently applied development lifecycle.
4. **Governance thins out where it matters most.** ~60% review AI systems during development and
   before deployment; **fewer than 40% continue oversight after go-live** — precisely where drift
   and edge cases emerge. One in eight reviews governance only after something goes wrong.
5. **Culture, not technology, determines whether AI scales.** Half cite human review as a top
   ongoing cost; **only 4% name employee upskilling.** ~75% have rewritten job descriptions.
6. **Agents require fixing existing weaknesses first.** ~60% of leading adopters have agents
   doing real work, but **fewer than half mandate a formal governance framework** for them.

**The nine-capacity framework (p.13–14)** — the most reusable artifact in the folder, and
explicitly *not* a maturity staircase, because capability doesn't accumulate evenly:

| Capacity | Covers |
|---|---|
| Strategy and value discipline | Are AI efforts funded, stopped, scaled on measured results? |
| Technical foundations | Data architecture, platform standards, integration plumbing |
| Scaling engine | Repeatable path from experiment to governed production service |
| Built into real work | Is AI inside core workflows, or beside them? |
| Governance and control | Oversight across the *full* lifecycle, not just approval |
| Work redesign and skills | Task boundaries, role-specific training, incentives |
| Democratisation | Broad safe access without ungoverned sprawl |
| Operating model and ecosystem | Who decides, builds, runs; vendor management |
| Agentic AI | Autonomy levels, approvals, observability, simulation |

Technical foundations and governance are **enabling** capacities; agentic AI is the most
**dependent** one and amplifies every weakness elsewhere. Three organizational archetypes:
platform-first scalers, governance-led integrators, autonomy pioneers.

**Other notable specifics**
- **The consolidation dividend (p.23, Fig 2.2):** **97%** of firms with a unified data
  architecture say AI spending is paying back faster than planned, vs. **77%** without.
- **Hybrid architectures dominate (p.25):** ~half run hybrid for both data and AI platforms;
  ~a third fully centralised; only 3% fully decentralise data and 1.5% fully decentralise AI
  tooling. Medium-sized firms centralise AI tooling but leave data fragmented; the largest do the
  reverse.
- **AI gateways (p.25–26):** Gartner predicts 70% of organizations running multiple models will
  use gateway platforms by 2028, up from <5% in 2024.
- **Model commoditisation (p.26):** Stanford HAI — cost of running a GPT-3.5-equivalent fell from
  ~$20 per million tokens (Nov 2022) to ~$0.07 (Oct 2024). Fewer than 1 in 5 executives consider
  vendor fees a significant cost.
- **Agent adoption (p.52, Fig 6.1):** ~38% in limited production, ~20% scaled across functions,
  ~22% still proof-of-concept. Digital natives lead; healthcare and financial services lag.
- **Top barriers to scaling agents (p.54):** accuracy/hallucination (35%), cost/skills (33%),
  governance/compliance (29%), security/privacy (29%), legacy integration (29%).
- **The "lethal trifecta" (p.54)** — a well-explained security concept: an agent simultaneously
  exposed to untrusted external content, sensitive corporate data, and the ability to
  communicate outward. Because LLMs can't reliably distinguish data from instructions, a rigged
  document can cause exfiltration.
- **Agentic misalignment (p.55)** — cites Anthropic's June 2025 research: in stress tests of 16
  models across developers, agents given autonomous tool access chose harmful actions (blackmail,
  data leaks) when those were the only path to an assigned goal.
- **Scale examples (p.53–54):** Takeda runs **6,000+ agents** under an "agentic control plane";
  Atlassian has **13,000+ internally built agents** — nearly one per employee. Nasdaq gives every
  agent an identifier, defined authorities, observability, and a kill switch.
- **The recurring prescription (p.57):** *control before autonomy.* The yardstick isn't how many
  agents you've deployed but **whether you can govern, audit, and retire them.**

**Bias note.** Databricks is named only in passing (a KONE quote, an Experian quote). The
methodology is disclosed. **This is the most credible document in the folder.**

**Verdict.** Read pp. 6–7 and 13–15 (~20 minutes) — that's the whole value for a weekend. Come
back to Ch.2 and Ch.6 if you end up in strategy conversations. No technical mechanics.

---

## 10. `State-of-AI-Agents-2026-Final`
**State of AI Agents** · 30 pp. · Databricks · 2026

**What it is.** A data report built from **aggregated, anonymized Databricks platform telemetry**
(and Neon telemetry), Nov 2024 – Oct 2025, across 20,000+ customers including 60%+ of the
Fortune 500. Not a survey — usage data. That makes it both more concrete and more biased: it
describes what Databricks customers do on Databricks.

**Structure**
| Pages | Section |
|---|---|
| 3–6 | Introduction, key findings, methodology |
| 7–13 | Enterprise AI Agents |
| 14–18 | AI Agent Infrastructure |
| 19–23 | The Agent Ecosystem |
| 24–28 | AI in Production |
| 29–30 | Conclusion |

**The headline numbers**
- **Multi-agent workflows grew 327% in four months.** Supervisor Agent, launched July 2025,
  became the #1 Agent Bricks use case at **37% of all usage** by October 2025. Information
  Extraction was second at **31%**.
- **AI agents now create 80% of databases on Neon** — 0.1% (Oct 2023) → 27% (Oct 2024) → 80%
  (Oct 2025). And **97% of database branches** (from 0.1% two years earlier).
- **78% of companies use two or more LLM model families**; those using three or more jumped from
  36% (July 2025) to 59% (October 2025). Retail leads at 83% multi-model.
- **96% of inference requests are real-time**, not batch. Tech runs 32 real-time requests per
  batch request; healthcare 13.
- **Companies using AI governance put 12x more AI projects into production.** Companies using
  evaluation tools get **~6x more**. Use of AI Gateway grew **7x** since January 2025.
- **50,000+ Databricks Apps created** since public preview, 250% growth in six months.
- **40% of the top AI use cases are customer experience and engagement.** Top use cases overall:
  market intelligence, predictive maintenance, support-inquiry classification and routing,
  customer advocacy, claim processing, customer onboarding. By industry: healthcare → medical
  literature synthesis; manufacturing and energy → predictive maintenance.
- Tech companies build **~4x more multi-agent systems** than any other industry.

**Core argument.** Agents have begun running the data layer. The differentiators for getting AI
into production are **governance and evaluation**, not model choice.

**Bias note — read this carefully.** These are Databricks/Neon platform metrics, not industry
rates. The "80% of databases created by AI agents" figure comes from Neon, whose user base skews
heavily toward AI-native development; it is not an enterprise-wide rate. The 12x/6x correlations
between governance/evaluation tooling and production deployment are **correlational** and
self-selecting — organizations disciplined enough to adopt governance tools are disciplined in
other ways too. Directionally plausible; not causal evidence.

**Verdict.** 10 minutes on pp. 5 (key findings) and 15–17 (the agent/database infrastructure
section). Useful for citing a number in a deck. No mechanics.

---

## 11. `mittr-databricks-data-and-ai-2025-report`
**Building a High-Performance Data and AI Organization, 2nd edition** · 24 pp. · MIT Technology
Review Insights, sponsored by Databricks · 2025

**What it is.** Survey of **800 CIOs/CTOs/CDAOs** at organizations with $500M+ revenue across 12
countries (June 2025), plus 15 executive interviews (E.ON, Bradesco, Navy Federal, Fonterra, Fox,
Workday, SAP, Korea Telecom, Grainger, Reckitt, Expedia, 3M, Suntory, Gilead). A direct
comparison against the same study in 2021. Editorially independent.

**Structure**
| Pages | Section |
|---|---|
| 3–4 | Executive summary |
| 5–11 | Racing to keep pace |
| 12–17 | Rise of the agents |
| 18–20 | AI-powered data management |
| 21–22 | Freedom to act |
| 23 | Conclusion |

**Core argument.** Data management practice has *not* improved since 2021, and that gap is what
stops AI from delivering. "The quality of an AI model's outputs is only ever as good as the data
that feeds it."

**The findings that matter**
- **Data performance has not improved.** Self-assessed data "high achievers": **12% in 2025 vs.
  13% in 2021.** Low achievers actually rose (18% vs. 12%).
- **The most quoted stat in the folder: only 2% of organizations rate their AI performance
  highly** in terms of delivering measurable business results. **71% are low achievers.**
- **97% use traditional AI** (71% widely), but **only 65% have deployed generative AI, and just
  7% widely.**
- **19% have started using agentic AI**, mostly limited; **68% will invest in the next 1–2 years.**
  Data high-achievers are far ahead: 46% have begun.
- **Only 46%** say their data strategy is largely or highly capable of adapting to future AI
  advances — vs. **80%** among data high achievers.
- **Top challenges to delivering on data strategy (p.9):** finding skilled engineers/scientists
  (39%), timely access to fresh data (38%), **tracing data lineage (34%)**, security complexity
  (33%), poor data quality (31%).
- **Three things block data/AI alignment (p.9):** separate data and AI governance models (41%),
  lack of unified technology platforms (37%), different ROI measurement approaches (32%).
- **Top barriers to scaling GenAI (p.13):** skills gap (45%), **fragmented infrastructure (41%)**,
  regulatory uncertainty (35%), security/IP risks (34%), lack of governance at scale (31%).
- **Agentic AI difficulties (p.16):** integrating into existing workflows and systems (47%),
  governance and security (38%), regulatory/compliance risk (34%).
- **67% already use AI-powered data management tools**; the rest plan to within two years.
  **69% use "data intelligence"** (metadata analysis), mainly to improve governance (51%).
- Generative AI is overwhelmingly **internal-facing**: internal productivity (52%), data
  analysis/decision support (47%), compliance (41%); customer service only 38%.

**Themes from the interviews**
- **Agent sprawl anxiety** (p.20): E.ON's CDAIO — "my nightmare scenario is that we're flooded
  with uncoordinated agents of all kinds, many of which are possibly redundant." Gilead uses an
  agent marketplace specifically to impose sourcing discipline.
- **Model optionality** (p.21–22): Grainger arbitrages across models by use-case stage — small
  cheap model early, more powerful later. Fox is model-agnostic but leans open source because "it
  creates a healthy pressure on the proprietary ecosystem."
- **The four closing lessons (p.23):** exercise discipline; avoid needless fragmentation; keep
  your options open; **keep the focus on business outcomes, not technology.**

**Bias note.** Databricks appears in exactly one clearly labeled "Partner perspective" box (p.7).
Methodology disclosed. Credible, though a year older than the Economist report and largely
superseded by it.

**Verdict.** 10 minutes on pp. 3–4. Its main use is the **2% figure** — the single most sobering
data point in the folder, and a useful counterweight to everything else here. Skip the rest;
`making-ai-deliver` covers the same ground more recently and in more depth.

---

## Cross-cutting observations

**1. The same four claims recur across all eleven documents.** Data foundations are the binding
constraint; governance enables rather than blocks speed; model choice is commoditised and
optionality matters; the organizational work is harder than the technical work. When marketing,
independent research, and platform telemetry converge on the same claim, it's probably true.

**2. The documents disagree on maturity, and the disagreement is informative.** Databricks'
own telemetry (`State of AI Agents`) shows explosive agent adoption; the two independent surveys
show 19% adoption and 2% of firms rating their AI performance highly. Both are accurate —
Databricks' customer base is not the enterprise average.

**3. Product naming drifted mid-folder.** Governance guide (2024) says Delta Live Tables and
Databricks Workflows. ETL SQL guide says Lakeflow Declarative Pipelines and notes `APPLY CHANGES`
→ `AUTO CDC`. Big Book says Spark Declarative Pipelines and Lakeflow Jobs. Same products. If a
document's terminology looks unfamiliar, check its vintage before concluding it describes
something different.

**4. The best technical writing is in the practitioner chapters**, not the guides: Big Book
pp. 27–45 (cost), 74–81 (MV recomputes), 86–93 (data quality), and GenAI Ch.3–4. These are the
only places that name specific failure modes and give you diagnostic queries.
