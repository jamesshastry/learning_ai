# Databricks Weekend Crash Course — Detailed Plan

**Your profile:** SQL-strong, Spark-new · goal is broad literacy · one weekend · workspace access

> **▶ Start with `00-OVERVIEW.md`, not this file.**
> This is the *depth* plan (Pass 2). If you haven't done the concept ladder yet, read
> `00-OVERVIEW.md` first (1 h), then its Pass 1 breadth lap (~3.5 h), then come back here and
> work the blocks **in gap-list order rather than front to back.**

**Companion files in this folder**
- `00-OVERVIEW.md` — **read first.** The concept ladder, vocabulary decoder, and a 3-pass route
- `DOCUMENT-SUMMARIES.md` — a standalone summary of each of the 15 PDFs
- `extracted-text/` — plain-text extraction of every PDF, with `===== PDF PAGE n =====` markers.
  Faster to grep than opening the PDFs: `grep -n -i "materialized view" extracted-text/*.txt`

---

## 0. Before you start

### 0.1 How much time this actually takes — read this first

I sized the blocks honestly rather than to hit a round number. Full coverage here is
**~14.5 hours**, and with `00-OVERVIEW.md`'s Passes 0 and 1 in front of it the whole route is
**~19 hours**. Pick a path:

| Path | Time | What you get |
|---|---|---|
| **Spiral** *(recommended — you said budget is flexible)* | **~19 h** | Pass 0 concepts (1 h) → Pass 1 breadth (3.5 h) → all depth blocks in gap-list order (14.5 h). Best retention, because each block lands on an existing scaffold. |
| **Full, linear** | **~14.5 h** | This file front to back. Two long days, few breaks. |
| **Standard** | **~10 h** | Blocks 1–3, 5, 6 + GenAI trimmed (Block 4 core only) + consolidation |
| **Minimum viable** | **~6 h** | Blocks 1, 2, and 6-Slice-C. Lakehouse concepts + declarative SQL ETL + cost literacy. Genuinely useful on Monday. |

**The spiral path is the better use of extra hours than simply reading more pages.** The extra
4.5 hours up front is not additional content — it's the same content encountered twice at
increasing depth, which is what makes the depth blocks stick.

**Per-block cost, measured not guessed:**

| Block | Read | Lab | Total | In Minimum? | In Standard? |
|---|---|---|---|---|---|
| 0. Pre-flight | — | 15 m | **15 m** | ✅ | ✅ |
| 1. Platform map | 70 m | 20 m | **1 h 30** | ✅ | ✅ |
| 2. Data engineering core | 90 m | 45 m | **2 h 15** | ✅ | ✅ |
| 3. Governance | 70 m | 20 m | **1 h 30** | ❌ | ✅ |
| 4. GenAI and agents | 150 m | 40 m | **3 h 10** | ❌ | ⚠️ trimmed to 1 h 45 |
| 5. Lakebase | 60 m | — | **1 h** | ❌ | ✅ |
| 6. Ops, cost, depth | 130 m | — | **2 h 10** | ⚠️ Slice C only (45 m) | ✅ |
| 7. Consolidation | 45 m | — | **45 m** | ❌ | ✅ |
| 8. Classical ML & MLOps *(add-on, not in the totals)* | 170 m | 40 m | **3 h 30** | ❌ | ❌ |

**If you fall behind, cut in this order:** (1) Block 6 Slice D, (2) the Block 4 skim of
*New Architecture of Agentic AI*, (3) Block 4 Ch.5, (4) Block 5, (5) Block 3 Ch.2 skim.
**Never cut Block 2, Block 6 Slice C, or Block 7.**

### 0.2 An ordering warning

Block 6 (cost, observability, materialized-view diagnostics) is the most durably useful material
here *and* it sits last — so it's the first casualty of a slipping schedule. Two options:

- **Recommended:** move **Block 6 Slice C (cost, 45 min)** to Saturday evening, right after
  Block 3. It pairs naturally with governance (both are "how do I not get in trouble").
- Or just protect it: do Slice C before Block 4 on Sunday.

### 0.3 Page numbers

All page numbers below are **printed page numbers** — the number shown on the page itself,
matching each document's table of contents. I verified the offset to PDF page numbers for all
fifteen files:

| Document | Printed → PDF |
|---|---|
| `The-Data-Intelligence-Platform-For-Dummies` | **+6** (printed p.3 = PDF p.9) |
| `Lakebase-For-Dummies` | **+6** (printed p.13 = PDF p.19) |
| `Ebook-The-New-Architecture-of-Agentic-AI` | **+1** |
| `mittr-databricks-data-and-ai-2025-report` | **+1** |
| All other eleven | **0** — printed = PDF |

---

## Block 0 — Pre-flight workspace check (15 min) ⚠️ **do not skip**

The labs below assume capabilities that may not be enabled in your workspace. Several are new,
gated by edition/region, or need an admin to turn on. **Find out now**, not at 2pm Sunday.

### Check each of these and mark it

| # | Capability | How to check | If missing |
|---|---|---|---|
| 1 | **A SQL warehouse you can start** | SQL → SQL Warehouses. Start the smallest one. | Nothing works without this. Ask an admin. |
| 2 | **Serverless compute** | Look for "Serverless" as a compute option on a notebook or job | Labs still work on classic compute; startup is slower |
| 3 | **Unity Catalog** (not legacy Hive metastore) | Catalog Explorer shows a three-level `catalog.schema.table` tree, not just `default` | Blocks 1 & 3 labs are read-only instead |
| 4 | **A writable catalog + schema** | Can you `CREATE SCHEMA <catalog>.<yourname>_sandbox`? | Ask for a sandbox schema. Everything else stalls. |
| 5 | **Declarative pipelines** | Look for **Jobs & Pipelines** → Create → **ETL pipeline** (may be labelled DLT / Lakeflow / Spark Declarative Pipelines) | **Fallback:** do Block 2 as standalone `CREATE STREAMING TABLE` / `CREATE MATERIALIZED VIEW` in the SQL editor — the ebook's "second path" (p.30–31). Same engine, and you lose only the pipeline UI. |
| 6 | **Sample data** | Try `SELECT * FROM samples.nyctaxi.trips LIMIT 10`, and browse `/databricks-datasets/` | **Fallback:** upload any CSV to a UC Volume and read from there |
| 7 | **AI functions** | `SELECT ai_classify('this is great', ARRAY('positive','negative'))` | If it errors, skip that part of the Block 4 lab — it needs Foundation Model APIs enabled in a supported region |
| 8 | **Vector Search** | Compute → Vector Search, or search the workspace for it | Skip that lab step; read GenAI pp. 31–34 instead |
| 9 | **Agent Bricks** | Look for it in the left nav under AI/ML | **Likely missing** — it's new. Read GenAI pp. 23–24 and treat it as conceptual. |
| 10 | **Lakebase** | Look for it in the left nav, or Compute → Database instances | **Likely missing.** Block 5 is reading-only anyway, so no loss. |

### Cost guardrails for the labs — set these now

A plan that teaches cost discipline shouldn't quietly run up a bill. Before you build anything:

- **Use the smallest SQL warehouse** available and set **auto-stop to 10 minutes**.
- **Keep lab datasets tiny** — a few thousand rows. Nothing here needs scale to demonstrate.
- **Use Job Compute or serverless, never an all-purpose cluster left running.** (You'll learn
  why in Block 6: all-purpose is typically 2–3x the cost.)
- **Set auto-termination** on any all-purpose cluster you do create.
- **Put everything in one sandbox schema** so cleanup is one command.
- **At the end of Sunday:** stop/delete pipelines, drop the schema, stop the warehouse.
  A continuously-scheduled streaming table left running is a small bill that never stops.
- If you're on a shared work workspace, **tag your compute** with your name — you'll understand
  exactly why after Block 6.

### If the workspace turns out to be unusable

Do the reading-only variant: every block still works, and replace each lab with 10 minutes
writing out *how you would do it* — the SQL you'd write, the settings you'd pick. Weaker than
hands-on, but far from useless.

---

## 0.4 These are vendor documents

All 11 are published or sponsored by Databricks. Two (`mittr-databricks...`,
`making-ai-deliver...`) are editorially independent research *sponsored* by Databricks — their
survey data is the most trustworthy material here.

- **Trust them for:** architecture concepts, what each product is *for*, how pieces compose,
  vocabulary, and problem statements. The problem statements are genuinely useful and mostly
  vendor-neutral.
- **Discount:** any comparison to Snowflake/BigQuery/Fabric, all ROI figures, and every
  customer-quoted percentage. The case studies are real but selected.
- **Reading move:** each time a doc says "X is hard, Databricks makes it easy," write down
  *what X actually is*. That's the durable part.

## 0.5 Vocabulary — learn this table first

2026-era documents, current product names. Most of the internet still uses the old ones, so
searching will confuse you until you know both.

| Name in these PDFs | Formerly / also called | What it is |
|---|---|---|
| **Lakeflow** | — | Umbrella for data engineering: Connect + Pipelines + Jobs |
| **Lakeflow Connect** | — | Managed ingestion connectors (SQL Server, Salesforce, …) |
| **Spark Declarative Pipelines (SDP)** | **Delta Live Tables / DLT** | Declarative ETL framework |
| **Lakeflow Declarative Pipelines** | Delta Live Tables / DLT | Same thing, Databricks-branded |
| **Lakeflow Jobs** | **Databricks Workflows** | Orchestrator |
| **Lakeflow Designer** | — | No-code pipeline builder |
| **Unity Catalog (UC)** | — | Governance: catalog, permissions, lineage, audit |
| **Lakebase** | — | New: managed serverless Postgres (OLTP), built on Neon |
| **Agent Bricks** | — | New: agent building / eval / deploy surface |
| **AI/BI Genie** | — | Natural-language query over governed data |
| **Databricks SQL / DBSQL** | — | Serverless SQL warehouse |
| **Photon** | — | Vectorized engine (costs ~2–2.9x DBUs, often still cheaper) |
| **Enzyme** | — | Cost model choosing incremental vs. full MV refresh |
| **AUTO CDC** | `APPLY CHANGES` | CDC syntax; APPLY CHANGES is being replaced |
| **DatabricksIQ** | — | The knowledge engine behind the "data intelligence" claim |

**Watch out:** the governance ebook (p.9, p.20) still says "Delta Live Tables" — it's the most
dated document in the folder. Same product as SDP.

## 0.6 Reading-priority tiers

| Tier | Documents | Why |
|---|---|---|
| **Core — read properly** | ETL SQL guide; DIP For Dummies Ch.1–4; Governance Ch.1; GenAI Big Book | Highest concept density per page for your profile |
| **Targeted slices** | Big Book of DE (3 slices); Lakebase (Ch.1–2, 4) | Reference books — don't read cover to cover |
| **Skim** | New Architecture of Agentic AI; Agent Fleets | Executive framing, low technical content |
| **Cite, don't read** | State of AI Agents; Making AI Deliver; MITTR | Survey data. Useful stats, near-zero mechanics |
| **Block 8 (after the weekend)** | Big Book of MLOps (core); ML Use Cases and Data Science Use Cases (targeted chapters) | Classical ML and MLOps, the weekend's deliberate gap |
| **Skip** | Compact Guide to AI Agents | An early, shorter draft of the GenAI Big Book's agent chapters |

---

# SATURDAY (~6 h with the recommended reorder)

## Block 1 — The platform map · 1 h 30 (70 min read + 20 min lab)

**Source:** `The-Data-Intelligence-Platform-For-Dummies-2nd-Ed`

### Read

| Pages | Section | Why |
|---|---|---|
| 13–17 | Ch.2 opening → "Comparing Lakehouses with Legacy DWs and Data Lakes" | **The most important reading in the plan.** p.14–15 lists eight fragmented components (DW, data lake, GenAI, transactional DB, ETL, streaming, ML, BI) and what's wrong with each. This *is* the lakehouse argument, stated as a problem rather than a pitch. |
| 16–17 | Open / Unified / Scalable / Governance | Names the OSS foundations: Spark, Delta Lake, Iceberg, MLflow, Unity Catalog, Delta Sharing |
| 17–18 | GenAI vs. Classical AI | Short; clarifies a distinction the rest of the folder assumes |
| 23–25 | Ch.3 "Introducing the DIP" | The "data intelligence" pitch: platform learns your jargon from UC metadata, dashboards, notebooks, usage |
| **26–31** | **Ch.3 component tour** | **Slowly.** One short section each: Open Data Lake (26), Unity Catalog (26–27), Agent Bricks (27), Lakeflow + SDP (28), Databricks SQL (29), Lakebase (29), AI/BI (30), Databricks Apps (30), Data collaboration (31), Databricks Assistant (31) |

> **Short on time?** Read only **pp. 14–15 and 26–31** (18 min). That's 80% of the value.

**Skim:** pp. 3–12 (Ch.1) — benefits language; the only substance is the industry use-case list
on **pp. 11–12**. And pp. 34–36 (Ch.4 MLOps: refining, explainability, deploying, model
governance, data drift) — 3 pages, real content.

**Skip:** pp. 18–22 (repetitive), pp. 43–44 (Ch.5 "Ten Reasons", pure sales).

### Key concepts
- **Lakehouse** = one storage layer (open formats on cloud object storage) + one governance
  layer, serving DW, BI, ML, GenAI and now OLTP without copying data between systems.
- **Unity Catalog governs more than tables:** files, volumes, ML models, notebooks, dashboards,
  functions, agents.
- **Two** open table formats supported: **Delta Lake and Apache Iceberg**. Not Delta-only.
- The data-intelligence claim: one platform sees *how data is actually used*, and builds a
  semantic model of your business from that.

### Lab (20 min)
1. Catalog Explorer → find the `catalog.schema.table` namespace.
2. `SELECT` from a sample table (`samples.nyctaxi.trips` if present).
3. Note which compute served it: SQL warehouse vs. all-purpose vs. serverless. Find where that's
   configured. **This distinction costs real money** (Block 6).
4. Open **Databricks Assistant**; ask it to explain a table you don't know.
5. Create your sandbox: `CREATE SCHEMA IF NOT EXISTS <catalog>.<yourname>_sandbox;`

### Exit check (answers in Appendix A)
1. What can a lakehouse do that a warehouse + separate data lake can't?
2. What does Unity Catalog govern, beyond tables?
3. Name the three medallion layers and what each holds.
4. What are Lakeflow's three components?

---

## Block 2 — Data engineering core · 2 h 15 (90 min read + 45 min lab) ← **highest leverage**

**Source:** `ebook-guide-to-building-etl-pipelines-sql` (48 pp.)

Written for exactly your profile — its stated audience (p.7–8) is "SQL-native data engineers and
analytics engineers being asked to take on expanded ETL responsibilities." Thesis: declarative
SQL now covers most production ETL, so you can defer Spark entirely.

### Read

| Pages | Section | What you get |
|---|---|---|
| 4–8 | Introduction | The "production gap": analysts write logic in SQL, engineers rebuild it in Python/Scala. ~2/3 of orgs depend fully on data engineers for pipeline work. |
| **9–11** | **Imperative vs. declarative** | The mental shift. Cursor-loop running total vs. `SELECT sum(...)`. Summary table p.11. |
| **12–15** | **Declarative SQL Bronze→Gold** | Your first two statements. p.13 lists what the one statement replaces: file detection, watermark tracking, temp tables, retries. |
| **17–18** | **Streaming tables** | `CREATE STREAMING TABLE ... SCHEDULE EVERY 1 hour AS SELECT * FROM STREAM read_files('s3://...')`. Sources: S3, ADLS, GCS, Kafka, Pub/Sub, Kinesis. Serverless background compute. |
| **19–21** | **Materialized views** | `CREATE MATERIALIZED VIEW ... SCHEDULE EVERY 1 hour AS SELECT ... JOIN ... GROUP BY`. Perf quotes p.21–22. |
| **22–23** | **Incremental refresh internals** | **The most technically valuable pages.** A cost model takes the change data feed + your query plan and picks append / partition recompute / MERGE / full recompute. Best practices p.23: supported operators, **row tracking**, **deletion vectors**, cluster on grouping and join keys. |
| 24–25 | ST + MV together | The two-step bronze→silver pattern, complete and runnable |
| 26–29 | Lakeflow Declarative Pipelines | Auto DAG, retries, state recovery, checkpoints, observability, quality checks. Pipeline editor p.28–29. |
| 30–31 | Standalone ST/MV, no pipeline | Just SQL in DBSQL, same engine. **Your fallback if pre-flight #5 failed.** |
| **32** | **"When to use each approach"** | **The most practically useful page in the book.** Two-column decision table. |
| **34–36** | **CDC and SCD Type 2** | `APPLY CHANGES INTO ... KEYS (...) SEQUENCE BY ... STORED AS SCD TYPE 2`. Replaces 300+ lines of Scala. |

> **Short on time?** pp. 9–15, 17–23, and 32 (55 min). Skip the CDC section and come back.

### Deprecation note
pp. 35 and 36 both footnote: **`APPLY CHANGES` is being replaced by `AUTO CDC`.** Learn the
concept from the examples; write `AUTO CDC` for anything new.

**Skip:** pp. 38–45 (dbt appendix) unless your team runs dbt — in which case it's genuinely good.
pp. 46–48 (links).

### Key concepts
- **Streaming table** = append-oriented, incremental, exactly-once, checkpointing handled. **Bronze.**
- **Materialized view** = a query result the engine keeps fresh. **Silver/Gold.**
- **You don't choose batch vs. streaming up front.** Same code, both modes.
- **Incremental refresh is conditional, not guaranteed.** Non-deterministic functions and complex
  joins silently force full recomputes. (Block 6 Slice D shows how to detect this.)

### Lab (45 min) — build a medallion pipeline
Work in your sandbox schema. Keep it to a few thousand rows.

1. **Bronze:** a `STREAMING TABLE` reading from a UC Volume or `/databricks-datasets/`.
   If you have no source, write a small table and read from it.
2. **Silver:** a `MATERIALIZED VIEW` that cleans/types it, with
   `CONSTRAINT <name> EXPECT (<condition>) ON VIOLATION DROP ROW`.
3. **Gold:** an aggregate materialized view.
4. Run it. Add rows. **Run it again** — watch what recomputes and what doesn't.
5. Open the pipeline graph and the **event log**; find row counts and the quality-drop count.

*No declarative pipelines in your workspace?* Do steps 1–5 as standalone statements in the SQL
editor per pp. 30–31. You lose the DAG view, not the concepts.

### Exit check
1. When would you pick a streaming table over a materialized view?
2. What happens on re-run in each case?
3. Name two things that would prevent a materialized view refreshing incrementally.
4. Declarative Pipelines vs. standalone ST/MV — one reason for each.

---

## Block 3 — Governance and Unity Catalog · 1 h 30 (70 min read + 20 min lab)

**Source:** `comprehensive-guide-to-data-and-ai-governance` (39 pp.) — the most dated document
here (©2024, older product names). Concepts hold; names lag.

### Read

| Pages | Section | What you get |
|---|---|---|
| 5–6 | Key challenges | Four named problems: fragmented landscape, complex access management, inadequate monitoring, limited cross-platform sharing |
| 7 | Data management | Why the lakehouse shrinks the surface area you must govern |
| 8 | Ingestion | Four source categories; introduces **Auto Loader** |
| 9 | Persistence + integration | **Delta Lake: ACID, file statistics for skipping, change data feed, time travel.** Short but foundational. |
| 10 | Federation | **Lakehouse Federation** — query MySQL, Postgres, Redshift, Snowflake, BigQuery, Oracle, Synapse *in place*, governed by UC |
| **11–12** | **Metadata management** | The **metastore**. Catalogs = data domains. Metastores are region-bound, enforcing data residency. p.12: dev/staging/prod, business unit, team sandbox patterns. |
| 13 | Discovery | Search respects permissions — you only see what you can access |
| **14–16** | **Access management** | **Core of the chapter.** `<Principal> can/can't perform <Action> on <Resource>`. RBAC across SDLC and medallion layers. Plain **ANSI SQL `GRANT`**, plus REST API and Terraform. p.16: **ABAC**, tag-based and dynamic. |
| 17 | Auditing | Three questions an audit must answer. UC gives system tables + UI + API. |
| **18–19** | **Lineage** | **Automatic, real-time, column-level**, across SQL/Python/R/Scala, plus notebooks, workflows, dashboards. Four use cases: compliance, impact analysis, quality, debugging. |
| 20–21 | Quality and monitoring | **Expectations** (fail/drop/alert/quarantine) + **Lakehouse Monitoring**, auto-generated dashboards, PII detection |
| 22 | Data intelligence | **DatabricksIQ** — the knowledge engine that learns your business semantics from UC, dashboards, notebooks, pipelines |
| 23–25 | Sharing | **Delta Sharing** (open protocol; recipient need not be on Databricks or any cloud), **clean rooms**, **Marketplace** |

> **Short on time?** pp. 9, 11–12, 14–16, 18–19 (30 min). That's the load-bearing material.

**Skim:** pp. 26–35 (Ch.2 AI Governance) — read the 5-bullet list on p.26 and the headings. Come
back to **pp. 32–33** (concept drift, data drift, upstream changes, bias) during Block 4. Two
minutes on p.34: **DASF**, 55 risks across 12 components of an AI system.

**Skip:** pp. 36–37 (platform security), 38–39 (authors).

### Key concepts
- **The namespace is the security model.** `catalog.schema.table`, grants inherit downward.
- **Lineage is free and automatic** — you instrument nothing.
- **Federation vs. ingestion** is a real choice: query in place (fast setup, ongoing source
  dependency) vs. ingest (a copy, but self-contained).
- **Delta Lake gives you ACID, change data feed, time travel.** The CDF is what makes
  incremental materialized-view refresh possible (Block 2).

### Lab (20 min)
1. Pick a table your Block 2 pipeline created. **View its lineage graph**, upstream and down.
2. `GRANT SELECT ON SCHEMA <your_schema> TO <a group>`. Observe inheritance.
3. Find the **system tables** — `system.access.audit`, `system.billing.usage`. You'll use the
   billing ones next.
4. `DESCRIBE HISTORY <your table>` — that's the Delta transaction log.

### Exit check
Explain Unity Catalog to a colleague in four sentences: what it governs, the namespace, how
permissions inherit, what lineage gives you for free.

---

## ➡️ Recommended: do **Block 6 Slice C (cost, 45 min)** here, Saturday evening.

See Block 6 below. Doing it now protects the highest-value operational content from a slipping
Sunday, and it pairs naturally with governance.

---

# SUNDAY (~6.5 h, or ~4 h on the Standard path)

## Block 4 — GenAI and agents · 3 h 10 full / **1 h 45 trimmed** ← *scope this deliberately*

**Source:** `2026-03-eb-big-book-of-genai` (54 pp.) — the best-written document in the folder.

> **This block is where plans die.** Full coverage is 50 pages plus a 40-minute lab. On the
> Standard path, read only the **bolded rows** below (pp. 3–13, 14–20, 27–34) plus the lab —
> about 1 h 45. Chapters 4 and 5 are excellent but survive being deferred to next week.

### Read

| Pages | Section | Priority | What you get |
|---|---|---|---|
| **3–6** | **Introduction** | **Core** | 2023→2025: chatbots → agents, vibe-based → metric-based eval, one big model → optimized small models. **Three blockers: quality, governance, model choice.** |
| **7–10** | **Ch.1 + OfficeQA** | **Core** | OfficeQA: ~89,000 pages of US Treasury Bulletins. Frontier models without the corpus: **~2% correct** but confident (the "vibes deception"). With standard RAG: **<45% overall, <25% on the hard subset.** p.10 is the payoff: **data parsing affects accuracy more than model selection.** |
| 11–13 | Quality-cost Pareto frontier | Core | Optimized OSS models can match proprietary on specific tasks at ~90x lower serving cost. Three adaptation levers: prompt optimization (DSPy, GEPA), RAG, fine-tuning (TAO). |
| **14–18** | **Ch.2 agent anatomy** | **Core** | **Four components in a loop: LLM** (decides the next action; must be tuned for function calling), **Planner** (ReAct; multi-agent orchestration), **Tools** (retrieval + action; must be deterministic and governed), **Memory** (short-term = context window; long-term = vector DB or SQL). |
| 19–20 | MCP | Core | "USB for AI agents." Three types: managed, external (Marketplace), custom. |
| 23–24 | The agent stack | Useful | Agent Bricks (prebuilt blueprints) → Agent Framework (SDKs) → serverless GPU |
| 25–26 | ResponsesAgent | Optional | MLflow interface; wrap any third-party framework, inherit tracing/eval/monitoring |
| **27–34** | **Ch.3 Working With Data** | **Core — read it all** | The most differentiated chapter. 80% of enterprise knowledge is in PDFs/decks/scans. `ai_parse_document` does layout-aware parsing (3–5x cheaper than frontier APIs). **p.29–30: AI SQL functions** — `ai_query`, `ai_extract`, `ai_classify`, `ai_summarize`, `ai_gen` — LLM inference *inside a SQL query*, governed by table ACLs. **Most relevant page in the folder to you specifically.** p.31–34: RAG pipeline (parse → chunk → embed → index), hybrid search via reciprocal rank fusion (~20% recall improvement), metadata filtering, query rewriting, reranking, contextual chunking. |
| 35–45 | Ch.4 Evaluation | **Defer if short** | MLflow data model (p.36). Scorers vs. LLM judges (p.37). Tracing (p.38). TAO (p.39). **p.40–41: the 9-step continuous improvement cycle.** ALHF (p.44–45): 32 feedback records took adherence from 11.7% to ~80%. |
| 46–53 | Ch.5 Governance for agents | **Defer if short** | UC treats models/functions/tools as first-class. **p.48: on-behalf-of (OBO) auth** — the agent acts with the *user's* identity, not a service account. p.50–52: **AI Gateway** — rate limits, fallbacks, PII detection, safety filtering, traffic splitting. |

**Optional skim (~20 min), cut this first:** `Ebook-The-New-Architecture-of-Agentic-AI` — intro
plus the numbered question lists closing each chapter (pp. 6, 14, 18, 23, 28, 29–31). 21 MB for
34 pages; the checklists are the usable part. Stack diagram p.7 is a decent one-pager.

**Skip:** `operationalizing-agent-fleets-at-scale` — mostly re-states Ch.2/Ch.5. If curious, the
only new ideas are the **meta-harness / Omnigent** concept (p.10) and **Unity Gateway** (p.12).

### Key concepts
- **Quality is a property of the system you build, not the model you buy** (p.13).
- **Data parsing beats model choice.** Smaller model + clean parsing > bigger model + scrambled tables.
- **Agents = LLM + planner + tools + memory.**
- **Evaluation and governance separate a POC from production.**
- The SQL AI functions are the shortest path from your existing skills to real GenAI work.

### Lab (40 min) — ordered by value to *you*
1. **AI SQL function first** (5 min, biggest payoff for a SQL person):
   `SELECT review_text, ai_classify(review_text, ARRAY('positive','negative','neutral')) AS sentiment FROM <small table>;`
   *Failed pre-flight #7? Skip to step 3.*
2. Try `ai_extract` with a schema, or `ai_summarize`, on the same table.
3. **Vector Search** (15 min): index a small text table; run a retrieval query.
   *Not available? Read pp. 31–34 and sketch the four pipeline steps instead.*
4. **Agent Bricks** (15 min): walk one template end-to-end without customizing.
   *Not available? Skip — read pp. 23–24 as concept.*
5. Open an **MLflow trace** for anything you ran; look at the spans.

### Exit check
1. Why does a company already on Databricks have an advantage building agents? (Mention
   governance and where the data lives.)
2. What are the four components of an agent?
3. What does OBO authentication solve?
4. Name three things the AI Gateway does.

---

## Block 5 — Lakebase and the operational edge · 1 h (reading only)

**Source:** `Lakebase-For-Dummies` (44 pp.) — short, covers the newest and least-understood piece.

### Read

| Pages | Section | What you get |
|---|---|---|
| 3–5 | Evolution to Lakebase | Warehouse → lakehouse → lakebase. **p.5: five defining principles** — Postgres openness, compute/storage separation, serverless, branching, agent-scale. |
| **6–7** | **The split-stack problem** | **The motivating argument.** OLTP vs. OLAP and the pipeline tax: engineering time, failure cost, duplicated storage/compute, latency. |
| 7–8 | AI-driven surge | Neon telemetry: **agents create 80% of databases** (0.1% two years earlier) and **97% of dev/test environments**; multi-agent workflows +327% in under four months. |
| 9 | Why now | Agent explosion + compounding split-stack cost + real-time expectations |
| 13–14 | Compute/storage separation | The decision everything follows from. **Scale to zero**; read replicas share storage instead of duplicating it. |
| **15–17** | **Lakebase vs. OLTP vs. lakehouse** | **The key distinction.** Lakehouse = large reads over large datasets. Lakebase = low-latency reads/writes on individual records, on the *same storage layer*. Postgres compatibility means drivers/ORMs work unchanged; **pgvector** and **PostGIS** supported. |
| 18–19 | The layers | Object storage / serverless compute / governance+integration, each scaling and billing independently |
| 22 | Data integrity | Write-ahead log + **Safekeepers**; majority-commit before acknowledging |
| **24–25** | **Eliminating the sync problem** | **Synced tables** (lakehouse → Lakebase; snapshot / triggered / continuous) and **Lakebase CDF** (Lakebase → lakehouse, sub-second, via the Postgres WAL). Each is **one-directional**; use both for bidirectional. |
| 26–27 | Reliability, branching, perf | Copy-on-write branching (near-instant, metadata-only). Point-in-time restore. **Sub-10 ms latency, 10,000+ concurrent transactions.** Local File Cache between compute and object storage. |
| 31–32 | Agents and real-time data | What agents need: fresh data, isolation, machine-speed provisioning. Persistent agent memory. |
| 35–37 | Developer productivity | Branch-per-PR; branch-test-promote. p.37 customer results. |

> **Short on time?** pp. 6–7 and 15–17 (15 min) give you the whole argument.

**Then:** `Big-Book-of-Data-Engineering` **pp. 82–85, "Reverse ETL With Lakebase"** — the concrete
pattern tying Lakebase back to Block 2. A support portal: sync ML predictions
Lakehouse→Lakebase continuously, plus a *separate* state table for app writes so reverse ETL
stays unidirectional.

**Skip:** pp. 39–42 (Ch.5), 43–44 (Ch.6 "Ten Reasons").

### Exit check
1. When does data belong in the lakehouse, and when in Lakebase?
2. What does "branching" a database mean, and why is it near-instant?

---

## Block 6 — Operations, cost, and depth sampling · 2 h 10

**Source:** `Big-Book-of-Data-Engineering-4th-Edition` (123 pp.) — a reference. Four slices.

### Slice A — Introduction (pp. 4–15, ~25 min)
Reinforces Saturday; adds the **ingest / transform / orchestrate** frame (p.4). pp. 8–9: UC,
Assistant, Lakebase, ecosystem. **pp. 10–13 are the clearest statement of Lakeflow's three
components anywhere in the folder** — Connect (p.11, incl. **Zerobus** for direct event push
without a message bus, and **Auto Loader**), Spark Declarative Pipelines (p.12), Lakeflow Jobs
(p.13), Lakeflow Designer (p.13).

### Slice B — Observability (pp. 22–26, ~20 min)
**Every practitioner needs this; every crash course omits it.** Three pillars, with the feature
mapping summarized on **p.26**:
- End-to-end visibility: unified Jobs & Pipelines page, **system tables**, UC lineage
- Proactive monitoring: alerts (Slack, email, PagerDuty), **event hooks**
- Troubleshooting: matrix view, Gantt view, **Query Profiles**, **re-run failed tasks only**, Assistant

### Slice C — Cost maturity (pp. 27–45, ~45 min) ← **protect this; do it Saturday if you can**
The most useful chapter in the book. Four steps:

| Step | Pages | Contents |
|---|---|---|
| 1. **Attribution** | 28–33 | Tagging. **Classic compute inherits tags from the cluster definition; serverless uses Serverless Budget Policies.** Three propagation cases on p.32 for mixed jobs. Best practices p.33. |
| 2. **Reporting** | 33–36 | `system.billing.usage`. Import the **Account Usage dashboard** (v2.0, GitHub) and the **Jobs System Tables AI/BI Dashboard**. **Budgets ≠ Budget Policies** (p.36). |
| 3. **Controls** | 37–40 | Compute policies: `dbus_per_hour` (range), `max_clusters_by_user`, `cluster_type` (fixed), instance allowlists, `spark_version: auto:latest-lts`, spot-with-fallback (always `first_on_demand: 1`), `STATEMENT_TIMEOUT`, model rate limits |
| 4. **Optimization** | 41–44 | **Job Compute is typically 2–3x cheaper than All-Purpose** (p.42 has a system-tables query to find violators). **Photon costs 2.9x DBUs on job clusters, ~2x on all-purpose** (p.43) — usually still cheaper for jobs via shorter runtime, often *not* worth it for idle interactive clusters or 24/7 streaming. VM guidance p.41. |

Takeaways recapped on p.45.

**Do this while reading:** run the p.42 query against your own workspace. Finding real jobs on
all-purpose compute makes the lesson stick in a way reading can't.

### Slice D — pick ONE (~30 min) *(first thing to cut)*

| Option | Pages | Read if |
|---|---|---|
| **Optimizing MV recomputes** | 74–81 | **Best default given Block 2.** How **Enzyme** decides. Requires `delta.enableRowTracking` (+ optionally `enableDeletionVectors`). **Non-deterministic functions like `RANDOM()` or `CURRENT_DATE()` silently force full recompute** — p.78 shows the `PLAN_NOT_DETERMINISTIC` event-log entry. Query the event log for `planning_information`: `GROUP_AGGREGATE` = incremental, `COMPLETE_RECOMPUTE` = full. |
| **Production data quality** | 86–93 | Six named failure modes with SQL: invalid, incomplete, missing, inconsistent (statistical bounds), stale, inaccurate (rules table + quarantine). **Caveat p.89:** a DBSQL MV directly over a streaming table with `EXPECT` can't use CDF and re-scans fully every refresh. |
| **Asset Bundles** | 94–98 | If you care about CI/CD. DABs wrap the Terraform provider; the key trick is **per-user state isolation** in dev. |
| **Serverless migration** | 99–104 | If evaluating serverless. Billing model (no idle/startup charge, all-inclusive DBU rate), environment versions, three dependency-management options. |
| **Lakeflow Connect: SQL Server** | 46–61 | If ingesting from a relational DB. **Change tracking for tables with a primary key; CDC for those without.** Gateway + ingest pipeline pair; DAB YAML in the appendix. |
| **CDC + SCD Type 2** | 62–73 | Reinforces Block 2 with a full walkthrough, incl. `apply_changes_from_snapshot` and `__START_AT` / `__END_AT`. |

### Pick one case study (~10 min, pp. 106–121)

| Company | Pages | Headline |
|---|---|---|
| iFood (food delivery) | 106–109 | 10B events/day; 4,000 tables → 100; 67% cost cut, 70% less maintenance, 30% less coding |
| Navy Federal (finance) | 110–113 | 6 weeks zero-to-production; 9B events/9 months, ~zero maintenance; Enhanced Autoscaling |
| Cincinnati Reds (sports) | 114–116 | Serverless Lakeflow Jobs: 3–5x latency improvement, 65–80% VM cost reduction |
| Porsche Holding (auto) | 117–119 | Lakeflow Connect Salesforce connector; 85% faster development vs. homegrown |
| Hinge Health (healthcare) | 120–122 | 50% cost cut at 10x data; 300 TB; removing S3 as a pipeline hop cut latency 80% |

### Optional, 15 min max — the survey reports
Read **one** executive summary: `making-ai-deliver` **pp. 6–7** (best stats in the folder),
`State-of-AI-Agents-2026` **p.5** (platform telemetry), or `mittr-databricks` **pp. 3–4** (the
sobering one — 2% of orgs rate their AI performance highly). Don't spend weekend hours here; see
`DOCUMENT-SUMMARIES.md` instead.

---

## Block 7 — Consolidation · 45 min ⚠️ **never cut this**

Close every PDF and every browser tab. **Don't look at Appendix B until you're done.**

1. **(20 min) Draw the platform on one page from memory.** It must include, and correctly
   connect: source systems, ingestion, the three medallion layers, BI, AI/agents, Lakebase, and
   Unity Catalog. **Label every arrow with the product that does the work.**
2. **(10 min) Answer all the exit checks** from Blocks 1–5 in writing, from memory.
3. **(10 min) Mark your gaps.** Check against Appendix A and B. Anything you couldn't label or
   answer goes on a written gap list — that's next week's agenda, and it's the real output of
   the weekend.
4. **(5 min) Tear down your lab.** Stop/delete pipelines, `DROP SCHEMA <your_sandbox> CASCADE`,
   stop the warehouse. Practising cleanup is part of cost discipline.

---

## What you'll be able to do Monday

- Explain the lakehouse and Unity Catalog to a technical colleague without hedging
- Build a medallion pipeline in declarative SQL with quality expectations, no Spark
- Predict whether a materialized view will refresh incrementally, and check the event log
- Read a lineage graph and reason about who can see what
- Run LLM inference over a table from a SQL query
- Describe agent anatomy and why evaluation/governance gate production
- Distinguish Lakebase from the lakehouse and say when each applies
- Hold an informed opinion about compute cost (job vs. all-purpose, Photon, serverless)

## What this plan deliberately leaves out

- **PySpark / DataFrame API** — the declarative-SQL path defers it; you'll need it eventually
- **Structured Streaming internals** — watermarks, state stores, exactly-once semantics
- **Delta Lake internals** — the transaction log, `OPTIMIZE` / `VACUUM` / Z-Order / Liquid
  Clustering. You'll use Delta all weekend without learning how it works. **Biggest single gap.**
- **MLflow and classical ML** — not in the weekend. **Now covered by Block 8** (optional add-on)
- **Asset Bundles / CI/CD** — Big Book pp. 94–98, skipped for time (Block 8 covers ML CI/CD concepts: MLOps pp. 31–33)
- **Any neutral comparison** to Snowflake/BigQuery/Fabric — no source here can give you that

**Best next steps:** (1) Delta Lake internals. (2) The Databricks Data Engineer Associate exam
guide — a well-structured syllabus even if you never sit the exam. (3) PySpark basics, once you
hit the first thing declarative SQL can't express. (4) **Block 8**, classical ML and MLOps.

---

# AFTER THE WEEKEND — optional add-on

## Block 8 — Classical ML and MLOps · 3 h 30 (2 h 50 read + 40 min lab) *(added Dec 2026)*

**Why it's separate.** The weekend plan treats ML as a gap on purpose. This block fills that gap,
using three PDFs added later. Do it after Block 7 and Block 3: it builds on both the medallion
pipeline and Unity Catalog. **It is not part of any weekend path and is not counted in the
14.5 h total.**

**Sources:** `2023-10-EB-Big-Book-of-MLOps-2nd-Edition` (MLOps) ·
`2025-09-eb-big-book-of-machine-learning-3rd-ed` (ML) · `big-book-of-data-science-2ndedition`
(DS). All three are older than their covers. **Before you start, read the "Vintage note" for
each in `DOCUMENT-SUMMARIES.md` (§12–14).** You'll meet registry *stages*, DBFS paths, Feature
Store, Hyperopt and Mosaic, all of them superseded.

### Read — Slice A: the ML loop (60 min)

| Source | Pages | What you get |
|---|---|---|
| ML | **30–32** | **MLflow run anatomy**: params, metrics, artifacts, model. **pyfunc** (p.32): wrap any Python as a deployable model |
| ML | **37–44** | **The full supervised loop.** Spark ML Pipeline → CrossValidator → **PR not accuracy for a 4%-positive label** → undersampling. Starts from expert SQL rules, which is your world |
| DS | **33–43** | **Fairness.** SHAP, Fairlearn `MetricFrame`, and why *dropping demographic columns doesn't remove bias* (proxies). `ThresholdOptimizer` for equalized odds |

### Read — Slice B: MLOps (90 min) ← **the core of this block**

| Source | Pages | What you get |
|---|---|---|
| MLOps | 7–9 | Dev/staging/prod semantics. **Deploy code, not models**, and when the exception applies |
| MLOps | 10–12 | Models and features in Unity Catalog; a permission example |
| MLOps | **17–26** | **UC layout: environment-mirrored catalogs, medallion schemas plus a schema per use case.** Compare with Governance p.12 |
| MLOps | **31–33** | **The 8-step production flow.** The single most important diagram in the block |
| MLOps | 42–50 | Prod training job, validation tags, **aliases as deployment**, serving, rollout patterns (p.29), monitoring, alert-triggered retraining |

> **Short on time?** MLOps pp. 8–9, 20, 23–26, 31–33, 48–50 (35 min).

### Read — Slice C: scale patterns (20 min)

| Source | Pages | What you get |
|---|---|---|
| ML | **59, 62** | **Many models with `applyInPandas`**, plus the AQE gotcha |
| DS | 90–92 | Spark's join strategies, and why a non-equi join becomes a broadcast nested loop. Useful for SQL far beyond geospatial work |

**Optional, if relevant:** DS Ch.12 in full (pp. 96–105, spatial joins with grid indexing,
69× faster); DS Ch.6 (pp. 54–57, CDC in DLT SQL, which reinforces Block 2); MLOps pp. 51–58
and 67–73 (the LLMOps concepts; Block 4 has the current tooling).

**Skip:** ML Ch.3, Ch.4 Part 1, Ch.6, Ch.8 code; DS Ch.1, 5, 8, 10, 11, 14; MLOps pp. 59–66 and
74–77; the Compact Guide to AI Agents entirely (it repeats Block 4).

### Key concepts
- **Every ML pipeline is a data pipeline.** Features, training sets, inference logs and metrics
  are all Delta tables in Unity Catalog, so Block 3's grants and lineage apply unchanged.
- **Deploy code, not models.** The model that serves prod was trained in prod by CI-tested code.
- **An alias is a deployment.** `models:/prod.fraud_detection.fraud_clf@Champion`: move the
  pointer and every consumer picks up the new version without a code change.
- **Pick the metric for the class balance.** At 4% positives, accuracy and even AUC flatter a
  model that misses fraud.
- **Removing a sensitive column doesn't remove its signal.** Fairness is a constraint you
  enforce, not a column you drop.
- **One pandas function, thousands of models.** `groupBy(key).applyInPandas(fn, schema)`.

### Lab (40 min)
1. In your sandbox catalog, train any scikit-learn model on a table you built in Block 2, inside
   `mlflow.start_run()` with `mlflow.autolog()`. Open the run and find params, metrics and the
   model artifact.
2. Register it to UC: `mlflow.set_registry_uri("databricks-uc")`, then
   `mlflow.register_model(..., "<catalog>.<schema>.<name>")`. Find it in Catalog Explorer and
   **look at its lineage back to the training table.**
3. Set an alias: `MlflowClient().set_registered_model_alias(name, "champion", 1)`. Load it with
   `mlflow.pyfunc.load_model("models:/<name>@champion")`.
4. Score a table from SQL: `mlflow.pyfunc.spark_udf(...)` registered as a function, then
   `SELECT predict(...) FROM ...`. *(Or skip ahead: `ai_query` on a served endpoint, from Block 4.)*
5. Tear down: delete the model and drop anything you created.

### Exit check (answers in Appendix A)
1. A batch job reads `models:/prod.fraud_detection.fraud_clf@Champion`. A new version wins the
   Champion/Challenger comparison. What changes in the batch job's code?
2. Under "deploy code," where is the production model trained, on what data, and which catalog
   is it registered to?
3. Your fraud model shows 98% accuracy on data with 2% fraud. Why is that meaningless, and what
   do you look at instead?
4. You need a separate forecast for each of 50,000 SKUs. Which Spark construct do you use, and
   what config gotcha does the EDP chapter warn about?
5. A model trained without race or sex columns still shows a 19% gap in true-positive rate
   between groups. How is that possible, and which mitigation actually closed the gap in DS Ch.4?

---

# Appendix A — Answer key

*Don't read until you've attempted the questions.*

### Block 1
1. **Lakehouse vs. warehouse + lake.** One copy of the data in open formats on object storage,
   serving BI, ETL, ML, GenAI and (via Lakebase) OLTP — with one governance model. The
   alternative means duplicating data between systems, each with its own metadata, access
   controls, and licence costs, and no unified lineage. (DIP pp. 14–17)
2. **Unity Catalog governs:** tables, views, files, volumes, ML models, features, functions,
   notebooks, dashboards, and agents — across clouds and workspaces. (DIP p.26–27; Gov p.11)
3. **Medallion:** Bronze = raw ingestion and history, as it arrived. Silver = filtered, cleaned,
   conformed, often with SCD history. Gold = business-level aggregates for consumption.
   (ETL guide p.14)
4. **Lakeflow:** Connect (ingestion), Spark Declarative Pipelines (transformation), Lakeflow Jobs
   (orchestration). Lakeflow Designer is the no-code front end. (Big Book p.10)

### Block 2
1. **Streaming table when** the source is append-oriented and you want incremental ingestion with
   exactly-once handling — new files in cloud storage, Kafka topics. Bronze-layer work.
   **Materialized view when** you're expressing a transformation or aggregation whose *result*
   should stay fresh — joins, GROUP BYs, dashboard-serving layers.
2. **On re-run:** a streaming table processes only new data since the last checkpoint. A
   materialized view re-evaluates its definition and the engine picks a refresh strategy —
   incremental if it can, full recompute if it must.
3. **Prevents incremental refresh:** non-deterministic functions (`RANDOM()`, `CURRENT_DATE()`,
   `UUID()`); unsupported/complex joins (cross, full outer, semi, anti, or very many); row
   tracking not enabled on source tables; a changed MV definition; or Enzyme simply costing full
   recompute as cheaper. (ETL p.23; Big Book pp. 78–79)
4. **Declarative Pipelines** for multi-source, multistage, governed work needing audit trails,
   quality checks, and monitoring. **Standalone ST/MV** for speed, minimal setup, last-mile
   transformations, or an existing dbt workflow. Same engine — you can migrate later with minimal
   rewriting. (ETL p.32)

### Block 3
**Unity Catalog in four sentences.** It's the single governance layer for data *and* AI assets —
tables, files, volumes, models, notebooks, dashboards, functions, agents. Objects live in a
three-level namespace, `catalog.schema.table`, where a catalog typically maps to a data domain
and the metastore is bound to a cloud region (which is how data residency is enforced).
Permissions are granted with plain ANSI SQL `GRANT` and inherit down the hierarchy, with
attribute-based (tag-driven) policies layered on top. And you get column-level lineage and audit
logs automatically, across SQL, Python, R, and Scala, with no instrumentation.

### Block 4
1. **The advantage:** the data is already there and already governed, so you bring the model to
   the data rather than shipping data outside the security perimeter. Agents inherit UC
   permissions, lineage, and audit; retrieval runs over governed tables; and OfficeQA's finding
   applies — you control the parsing and grounding, which matters more than model choice.
2. **Four components:** LLM (reasoning engine deciding the next action; needs function-calling),
   planner (decomposes goals — ReAct, or a multi-agent supervisor), tools (retrieval and action;
   must be deterministic and governed), memory (short-term context window; long-term vector DB or
   SQL). (GenAI p.18)
3. **OBO authentication** solves the over-privileged-service-account problem: the agent executes
   tools using the *requesting user's* identity and permissions, so a sales agent only retrieves
   the revenue data that user could see. Enables ABAC on agent actions. (GenAI p.48)
4. **AI Gateway:** rate limiting (per user/endpoint, to cap runaway cost); provider fallbacks and
   retries; PII detection and masking; safety/toxicity filtering; traffic splitting for A/B
   rollout; usage logging. Any three. (GenAI pp. 50–52)

### Block 5
1. **Lakehouse** for large reads over large datasets — batch processing, ML training, BI,
   historical analysis; optimized for scanning. **Lakebase** for operational workloads — the
   low-latency individual-record reads and writes that power live applications, real-time
   decisioning, and agents. They share a storage layer, so Lakebase writes are visible to
   analytics near real-time. (Lakebase p.16)
2. **Branching** creates a full, isolated, writable copy of the database. It's near-instant
   because it's a **metadata operation using copy-on-write**: the branch starts as a pointer to
   the parent's data and only stores diffs. Branching a multi-terabyte database takes the same
   few seconds as a tiny one. (Lakebase pp. 26, 42)

---

### Block 8
1. **Nothing.** The deployment pipeline moves the `Champion` alias to the new version, and the
   next batch run loads it automatically. Deployment is decoupled from inference. (MLOps p.48)
2. In the **prod** workspace, by the CI-tested training job, on **prod-catalog data**. It's
   registered to the `prod` catalog, first with the `Challenger` alias, and moved to `Champion`
   only after it wins the comparison. (MLOps pp. 33, 44–45)
3. A model that predicts "not fraud" for everything scores 98%. Use **precision-recall** (PR
   curve or area under it), and check how many positives you miss. Undersample or reweight the
   training set. (ML pp. 41–43)
4. `df.repartition(n_keys, "sku").groupBy("sku").applyInPandas(train_fn, schema)`, which runs one
   pandas function per SKU in parallel. **Disable AQE for that job**
   (`spark.sql.adaptive.enabled=false`). Otherwise AQE may coalesce the partitions and undo the
   parallelism. (ML p.62)
5. **Proxy features.** Other columns, such as `priors_count`, correlate with the dropped
   attributes and carry the same signal. Subtracting SHAP contributions didn't help either.
   **Fairlearn's `ThresholdOptimizer` with `equalized_odds`**, which sets per-group decision
   thresholds, cut the gap to about 3–4%, at some cost in accuracy. (DS pp. 39–43)

---

# Appendix B — Consolidation diagram (check against this *after* drawing yours)

```
  ┌─ files / cloud storage ─┐
  ├─ message queues (Kafka) ─┤   Lakeflow Connect · Auto Loader · Zerobus
  ├─ databases (CDC / CT) ───┼──────────────► BRONZE  (streaming tables)
  └─ SaaS apps (Salesforce) ─┘                   │
                                                 │  Spark Declarative Pipelines
                                                 ▼     + expectations (quality)
                                              SILVER  (cleaned, conformed, SCD2)
                                                 │
                                                 ▼  materialized views (Enzyme)
                                               GOLD  (business aggregates)
                                                 │
                    ┌────────────────────────────┼──────────────────────────┐
                    ▼                            ▼                          ▼
          Databricks SQL / AI-BI         Agent Bricks / Vector        Lakebase  ──► apps,
          dashboards · Genie             Search · Model Serving       (Postgres)     agents
                                         · AI Gateway · MLflow             ▲  │
                                                                synced ────┘  │
                                                                tables        │
                                                    Lakebase CDF ◄────────────┘
                                                    (back to Delta/Iceberg)

  ╔══════════════════════════════════════════════════════════════════════════╗
  ║  UNITY CATALOG — spans everything above                                  ║
  ║  permissions (GRANT + ABAC) · column-level lineage · audit · discovery   ║
  ║  governs: tables, files, volumes, models, functions, notebooks, agents   ║
  ║  + Lakehouse Federation (query external sources in place, no copy)       ║
  ║  + Delta Sharing → Marketplace, Clean Rooms                              ║
  ╚══════════════════════════════════════════════════════════════════════════╝

  Orchestration across all of it: Lakeflow Jobs
  Observability: system tables · event logs · Query Profiles · lineage
```

**Scoring your own diagram.** Give yourself a point for each: the three medallion layers in
order; naming streaming tables for Bronze and materialized views for Gold; putting Unity Catalog
as a layer spanning everything rather than a box beside it; showing Lakebase as *bidirectional*
with the lakehouse (synced tables one way, CDF the other); and showing orchestration as separate
from transformation. **3/5 or better after one weekend is a good result.**
