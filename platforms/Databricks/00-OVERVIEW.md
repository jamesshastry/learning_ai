# Pass 0 — The Concepts, First

**Read this before any PDF.** ~60–75 minutes, straight through, no note-taking, no looking things up.

Synthesized from the documents in this folder (11 originally; Rung 8b draws on 3 added later), because none of them contains it. The closest
thing to a concept overview is `The-Data-Intelligence-Platform-For-Dummies` Ch.2–3 (pp. 13–31),
and it's organized as a product tour rather than a concept ladder.

Every concept below carries a **↗ pointer** to where it's explained properly, so this doubles as
an index you'll come back to.

---

## The method: why concept order matters more than document order

Databricks concepts **stack**. A flat alphabetical glossary fails here, because half the terms
are defined in terms of the other half:

> You can't understand *incremental materialized-view refresh* without the *change data feed*.
> You can't understand the *change data feed* without the *Delta transaction log*.
> You can't understand why *Delta* exists without *object storage* and *ACID*.

So the fastest route to conceptual fluency is **not** to read a document front to back — it's to
climb the dependency ladder once, shallowly, then re-climb it with depth. Three passes:

| Pass | Time | What you do | Goal |
|---|---|---|---|
| **0. Concepts** *(this file)* | 1 h | Read the ladder straight through | **Recognition.** Every term in the folder feels familiar, even if fuzzy |
| **1. Breadth** | ~3.5 h | One shallow lap across all five layers (Part 5 below) | **A working model.** You can hold a conversation |
| **2. Depth** | 8 h+ | `LEARNING-PLAN.md` blocks, ordered by your gap list | **Fluency** in the parts you'll use |

**One warning for your profile specifically.** You're SQL-strong, so your instinct will be to
dive straight into the ETL material — it's the most legible thing here. Resist for one hour. That
material lands far better once you know *why* Unity Catalog is drawn around everything rather
than beside it, and where Bronze/Silver/Gold sit in the larger picture.

---

# Part 1 — The map: five layers

Almost every detail in these 11 documents hangs off one of five layers. Learn the layers and
everything else has somewhere to attach.

```
  ╔═══════════════════════════════════════════════════════════════════════╗
  ║  5. CONSUMPTION   BI dashboards · Genie · agents · apps · Lakebase     ║
  ╠═══════════════════════════════════════════════════════════════════════╣
  ║  4. INTELLIGENCE  AI/ML · agents · vector search · model serving       ║
  ╠═══════════════════════════════════════════════════════════════════════╣
  ║  3. PROCESSING    ingest → transform → orchestrate   (Lakeflow)        ║
  ╠═══════════════════════════════════════════════════════════════════════╣
  ║  2. GOVERNANCE    Unity Catalog — spans 1–5; not a layer between them  ║
  ╠═══════════════════════════════════════════════════════════════════════╣
  ║  1. STORAGE       open formats (Delta, Iceberg) on cloud object storage║
  ╚═══════════════════════════════════════════════════════════════════════╝
```

The one drawing error everyone makes: putting **Unity Catalog** in a box *between* storage and
compute. It isn't a layer in the stack — it's a control plane spanning all of it. Draw it as a
border around the whole diagram.

### The two-sentence version
*A lakehouse is one copy of your data, in open formats on your own object storage, under one
governance layer — serving warehousing, BI, ML, GenAI and now transactional workloads, instead of
copying data between a warehouse, a lake, a vector store and an OLTP database. The 2025–26 bet
layered on top is that the same platform can ground AI agents in your business context, because
it already knows your schemas, semantics and permissions.*

---

# Part 2 — The concept ladder

**Read top to bottom.** Each rung uses only terms defined above it. Don't stop to look anything
up; the pointers are for Pass 2.

---

## Rung 1 — Storage primitives *(nothing depends on anything else)*

**Cloud object storage** — S3 / ADLS / GCS. Cheap, effectively infinite, but just files in
buckets. No transactions, no schema, no guarantee two writers won't corrupt each other. Every
problem in Rung 2 exists because of that last sentence.

**Open file format** — the data sits in formats any engine could read (Parquet underneath), not
inside a proprietary database. This is the entire "no lock-in" argument and it's why Databricks
can claim your data is still yours. ↗ DIP p.26

**Data warehouse vs. data lake** — the historical split. Warehouses: structured, fast, governed,
expensive, can't hold unstructured data. Lakes: cheap, hold anything, unreliable and hard to
govern. Most organizations ran both and copied data between them. ↗ DIP pp. 14–15

---

## Rung 2 — Making object storage behave like a database

**Delta Lake** — an open *table* format layered over those files. It adds the things object
storage lacks. ↗ Gov p.9

**ACID transactions** — atomic, consistent, isolated, durable writes. Concurrent writers don't
corrupt readers. This is what makes a lake trustworthy enough to build on.

**Transaction log** — Delta persists every change alongside the data. Three capabilities fall
out of this one mechanism, and they matter later:

- **Time travel** — query the table as it existed at a past version
- **Change data feed (CDF)** — a queryable stream of what changed, per transaction
- **File statistics** — per-file min/max, so queries skip files they don't need

> **Remember CDF.** It's the single most load-bearing mechanism in the folder — incremental
> pipeline refresh (Rung 6) is built directly on it.

**Apache Iceberg** — the other supported open table format. The point is simply that you're not
locked into Delta. ↗ DIP p.26

---

## Rung 3 — The lakehouse

**Lakehouse** — warehouse reliability and performance on lake economics and scale, in one system.
Structured and unstructured data together; one copy; SQL, BI, ML and AI all reading it.
↗ DIP pp. 13–17 · Gov p.6

**Why it matters conceptually:** every architectural claim downstream — unified governance, no
ETL between systems, AI grounded in your data, even Lakebase — depends on there being *one copy*
in *one place*. If you only take one idea from Rung 3, take that.

---

## Rung 4 — Governance *(the keystone — most under-learned by analysts)*

**Unity Catalog (UC)** — one governance layer for data *and* AI assets, across clouds and
workspaces. It governs far more than tables: files, volumes, ML models, features, functions,
notebooks, dashboards, and agents. ↗ Gov pp. 11–19

**Three-level namespace** — `catalog.schema.table`. **This hierarchy is the security model**, not
just an organizing convention. Grants inherit downward. ↗ Gov pp. 11–12

**Metastore** — the centralized metadata store holding all of that. Bound to a cloud region,
which is how data-residency requirements get enforced structurally. ↗ Gov p.11

> **Legacy caveat you may hit on day one:** many workspaces still have tables in the older
> **Hive metastore** rather than Unity Catalog. They coexist. If Catalog Explorer shows only
> `default` and no three-level tree, you're looking at Hive, and most of this rung doesn't apply
> until those tables are upgraded. ↗ Big Book p.47

**Volumes** — UC-governed storage for *non-tabular* files: PDFs, images, CSVs. Matters more than
it sounds, because 80% of high-value enterprise knowledge sits in documents (Rung 8).
↗ Big Book p.48

**Catalog** — the top level. Typically one per data domain, business unit, or environment
(dev/staging/prod). ↗ Gov p.12

**RBAC via `GRANT`** — permissions are plain ANSI SQL grants on those objects. Also available via
REST API and Terraform. ↗ Gov pp. 14–16

**ABAC** — attribute/tag-based policies layered on top, for when thousands of resources × hundreds
of groups makes pure RBAC unmanageable. ↗ Gov p.16

**Lineage** — automatic, real-time, **column-level**, across all languages, extending to
notebooks, dashboards and jobs. You instrument nothing. Four uses: compliance, impact analysis,
quality assurance, debugging. ↗ Gov pp. 18–19

**Audit + system tables** — Databricks-managed tables containing your own telemetry: who accessed
what, billing usage, job runs, query history. You'll query `system.billing.usage` yourself in
Rung 7. ↗ Gov p.17 · Big Book pp. 33–34

**Lakehouse Federation** — query Snowflake, Postgres, BigQuery, Oracle, Redshift **in place**, no
ETL, still governed by UC. The conceptual point: *ingesting is not the only option.* ↗ Gov p.10

**Delta Sharing** — an open protocol for sharing live data; the recipient needn't be on Databricks
or even on a cloud. It's what **Clean Rooms** and **Marketplace** are built on. ↗ Gov pp. 23–25

---

## Rung 5 — The shape of data work

**Ingest → transform → orchestrate** — the three verbs of data engineering, and Databricks has
exactly one product for each. ↗ Big Book p.4

**Medallion architecture** — the transformation pattern underneath every diagram in this folder:

| Layer | Holds | Typically built as |
|---|---|---|
| **Bronze** | Raw ingestion and history, as it arrived | Streaming table |
| **Silver** | Filtered, cleaned, conformed; often SCD history | Streaming table or MV |
| **Gold** | Business-level aggregates for consumption | Materialized view |

↗ ETL guide p.14

**Lakeflow** — the umbrella name. Three components: **Connect** (ingest), **Spark Declarative
Pipelines** (transform), **Jobs** (orchestrate). ↗ Big Book pp. 10–13

---

## Rung 6 — Declarative pipelines *(your highest-leverage rung)*

**Imperative vs. declarative** — imperative says *how*: loop, check, accumulate, manage state,
schedule. Declarative says *what*: describe the desired result and let the engine choose
execution, refresh strategy, retries and recovery. ↗ ETL pp. 9–11

**Streaming table** — append-oriented, incremental ingestion. Exactly-once delivery, checkpointing
and file detection handled for you. **Bronze work.** ↗ ETL pp. 17–18

**Materialized view** — a query result the engine keeps fresh, refreshing incrementally when it
can. **Silver/Gold work.** ↗ ETL pp. 19–21

> **The core judgement in all of pipeline design** reduces to picking correctly between these two
> per layer. ↗ ETL p.32

**Incremental refresh** — rather than recomputing from scratch, the engine reads the **change data
feed** (Rung 2!) plus your query plan, and picks the cheapest strategy: append, partition
recompute, MERGE, or full recompute. ↗ ETL pp. 22–23

**Enzyme** — the name of that cost model. ↗ Big Book pp. 74–75

**Row tracking / deletion vectors** — table properties you must *enable* for efficient incremental
refresh. Easy to miss; expensive to miss. ↗ ETL p.23

> **The trap worth internalizing now:** incremental refresh is *conditional, not guaranteed*.
> Non-deterministic functions (`RANDOM()`, `CURRENT_DATE()`) and complex joins silently force full
> recomputes, and full recomputes are where the money goes. ↗ Big Book pp. 78–79

**Expectations** — declarative data quality. SQL boolean constraints on rows, with four policies:
fail, drop, alert, quarantine. Quality is declarative too. ↗ Big Book pp. 86–92

**CDC (change data capture)** — propagating inserts/updates/deletes from a source system.

**SCD Type 2** — keeping *history* rather than overwriting: each version of a row gets validity
timestamps (`__START_AT` / `__END_AT`). Classically hundreds of lines of code; here, one
statement. ↗ ETL pp. 34–36

**Auto Loader** — incremental file ingestion from object storage with schema inference and
evolution. ↗ Gov p.8

**Orchestration** — scheduling, dependencies, retries *between* pipelines and tasks. Distinct from
transformation, and a distinct product (Jobs). ↗ Big Book p.13

---

## Rung 7 — Compute and cost *(the concept analysts skip and then regret)*

**Compute is decoupled from storage.** You choose an engine per workload; the data doesn't move.
That's why one dataset can serve BI, ML and pipelines simultaneously.

**DBU (Databricks Unit)** — the billing unit for Databricks itself. On classic compute your cloud
provider bills VMs *separately*; on serverless the DBU rate is all-inclusive. ↗ Big Book pp. 99–100

**The four compute types — the distinction that actually costs money:**

| Type | For | Cost note |
|---|---|---|
| **SQL warehouse** | BI, ad-hoc SQL | Most efficient for SQL-only work |
| **Job compute** | Scheduled pipelines | **Typically 2–3x cheaper than all-purpose** |
| **All-purpose** | Interactive notebooks | Expensive; idles unless auto-terminated |
| **Serverless** | Anything | No idle or startup charge; fast start |

↗ Big Book pp. 41–43

**Photon** — vectorized query engine. Costs **2.9x DBUs on job clusters, ~2x on all-purpose**, but
often lowers total cost by shortening runtime. Frequently *not* worth it for idle interactive
clusters or 24/7 streaming. A good example of a cost concept that isn't a simple "on is better."
↗ Big Book p.43

**Tagging and budget policies** — how spend gets attributed. Classic compute inherits tags from
the cluster definition; **serverless needs Serverless Budget Policies** instead, because classic
cluster policies don't apply to it. ↗ Big Book pp. 28–33

**Observability** — three pillars: end-to-end visibility (system tables, unified views, lineage),
proactive monitoring (alerts, event hooks), troubleshooting (Query Profiles, matrix/Gantt views,
re-run-failed-tasks-only). ↗ Big Book pp. 22–26

---

## Rung 8 — Intelligence

**Classical AI vs. GenAI** — predict/classify numerically vs. generate new content. Both are
first-class here, and the docs move between them without always flagging it. ↗ DIP pp. 17–18

**Grounding** — making a model answer from *your* data rather than its training data. The whole
enterprise-AI problem in one word.

**RAG (retrieval-augmented generation)** — retrieve relevant content from your data, then
generate. Four pipeline steps: **parse → chunk → embed → index**. ↗ GenAI pp. 31–34

**Embeddings and vector search** — text as numeric vectors; nearest-neighbour retrieval by
meaning. Databricks Vector Search auto-syncs with Delta tables. ↗ GenAI p.32

**Hybrid search** — vector (semantic) + keyword (lexical), fused by reciprocal rank fusion.
Pure vector search fails on exact strings like part numbers; this fixes it. ↗ GenAI pp. 33–34

**Document parsing** — converting PDFs/decks/scans into layout-aware, semantically faithful text.
`ai_parse_document` uses vision models to preserve tables and reading order.

> **The most empirically grounded claim in the folder:** parsing quality affects accuracy *more
> than model choice*. A smaller model with clean parsing beats a bigger model with scrambled
> tables. Evidence: the OfficeQA benchmark. ↗ GenAI pp. 8–10

**AI functions in SQL** — `ai_query`, `ai_classify`, `ai_extract`, `ai_summarize`, `ai_gen`. LLM
inference applied to table rows from inside a SQL query, governed by existing table permissions.
**Given your background, this is your shortest path from "I know SQL" to "I've done real GenAI
work."** ↗ GenAI pp. 29–31

**Agent** — four components in a loop: **LLM** (decides the next action), **planner** (decomposes
the goal), **tools** (retrieval and action functions it can call), **memory** (short-term context
window; long-term store). ↗ GenAI p.18

**Multi-agent / supervisor** — one agent orchestrating specialists. ↗ GenAI pp. 21–22

**MCP (Model Context Protocol)** — open standard for connecting agents to tools. "USB for AI
agents." ↗ GenAI pp. 19–20

**Evaluation** — LLM judges, scorers, traces, evaluation datasets. The claim throughout: *quality
is a property of the system you build, not the model you buy.* ↗ GenAI pp. 36–41

**AI governance** — model drift (data drift, concept drift, upstream change), **AI Gateway**
(rate limits, fallbacks, PII filtering), **OBO authentication** (the agent acts with the *user's*
identity, not a broad service account). ↗ Gov pp. 32–33 · GenAI pp. 48–52

### Rung 8b — Classical ML and its lifecycle *(added Dec 2026; depth in Block 8)*

**MLflow run** — one tracked training attempt that records **params, metrics, artifacts,
model**, so attempts can be compared side by side. ↗ ML pp. 30–32

**pyfunc** — MLflow's universal model wrapper: any Python that takes a DataFrame and returns
predictions becomes a deployable model, or a UDF you can call from SQL. ↗ ML p.32

**Choosing the metric** — with 4% positives, accuracy and even AUC look great while the model
misses fraud. Optimize precision-recall. ↗ ML pp. 41–43

**Proxy bias** — dropping a sensitive column leaves its signal in correlated columns. Fairness
is a constraint you enforce (e.g. per-group thresholds for *equalized odds*), not a column you
delete. ↗ DS pp. 39–42

**Many-models (`applyInPandas`)** — `groupBy(key).applyInPandas(fn, schema)` runs an ordinary
pandas function once per store, SKU or meter, in parallel. The standard way to train thousands of
small models. ↗ ML pp. 59, 62 · DS pp. 78–79

**Models in Unity Catalog** — the model registry lives in UC: three-part names
(`prod.fraud_detection.fraud_clf`), the same GRANTs and lineage as tables. **Rung 4 applies to
models unchanged.** ↗ MLOps pp. 10–12, 20

**Alias (Champion/Challenger)** — a movable pointer to a model version
(`models:/...@Champion`). **Moving the alias is the deployment**; consumers need no code change.
Replaces the old registry *stages*. ↗ MLOps pp. 20, 48

**Deploy code, not models** — only code moves dev→staging→prod; training re-runs in prod on
prod data. Environments map 1:1 to `dev` / `staging` / `prod` catalogs with identical schemas.
↗ MLOps pp. 8–9, 23–26

**Inference table → metric table → alert** — Model Serving logs every request to a Delta table;
monitoring computes metric tables from it; a SQL alert can trigger retraining. The whole
monitoring loop is tables and SQL. ↗ MLOps pp. 15–16, 49–50

**Grid-indexed join** — a spatial (or any non-equi) join has no equality key, so Spark falls back
to a broadcast nested loop. Mapping both sides to H3/grid cell IDs turns it into an equi-join.
↗ DS pp. 90–92, 99–105

---

## Rung 9 — The operational edge

**OLTP vs. OLAP** — transactional (many small fast reads/writes) vs. analytical (few large scans).
Genuinely different optimization targets, which is why they were historically separate systems.

**The split stack** — running one database for transactions and another for analytics, joined by
pipelines. The pipelines are the problem: engineering time, breakage, duplicated storage, latency.
↗ Lakebase pp. 6–7

**Lakebase** — serverless Postgres for OLTP, sharing the *same storage layer* as the lakehouse. So
operational writes are visible to analytics near-real-time with no ETL. ↗ Lakebase pp. 15–17

**Compute/storage separation (again)** — the decision everything in Lakebase follows from:
scale-to-zero, instant provisioning, read replicas that share storage instead of copying it.
↗ Lakebase pp. 13–14

**Database branching** — a copy-on-write clone of a database in seconds, regardless of size,
because it's a metadata operation. Branch production data like you branch code. ↗ Lakebase p.26

**Synced tables / Lakebase CDF** — lakehouse→Lakebase and Lakebase→lakehouse respectively. **Each
is one-directional**; use both for bidirectional. ↗ Lakebase pp. 24–25

**Reverse ETL** — pushing curated lakehouse data back out to operational systems so applications
can act on it. ↗ Big Book pp. 82–85

---

# Part 3 — The vocabulary decoder

**Read before searching for anything.** These PDFs use 2026 names; most of the internet uses the
old ones, and you'll think you're reading about a different product.

| Current name | Old / also called | Note |
|---|---|---|
| **Spark Declarative Pipelines (SDP)** | **Delta Live Tables (DLT)** | Most search results say DLT |
| **Lakeflow Declarative Pipelines** | Delta Live Tables | Same thing again |
| **Lakeflow Jobs** | **Databricks Workflows** | The orchestrator |
| **Lakeflow Connect** | — | Managed ingestion connectors |
| **`AUTO CDC`** | **`APPLY CHANGES`** | Old syntax still works; write the new one |
| **Lakeflow** | — | Umbrella over Connect + Pipelines + Jobs |
| **DatabricksIQ** | — | The engine behind "data intelligence" claims |
| **Models in Unity Catalog** | **Workspace Model Registry** | The ML books (2019–23) use the old one |
| **Model aliases** (`@Champion`) | Registry **stages** (`/Production`, `/Staging`) | Stages don't exist in UC |
| **Feature Engineering in UC** | **Feature Store** | Any UC table with a primary key is a feature table |
| **Mosaic AI Gateway** | **MLflow AI Gateway** | MLOps book p.71 uses the old name |
| **UC Volumes** | DBFS mounts (`/mnt/`, `dbfs:/FileStore`) | Old paths throughout the ML anthologies |
| **Built-in H3 / `ST_*` SQL functions** | **Mosaic** (Labs), GeoSpark (now Apache Sedona) | Geospatial chapters predate them |

**Why this happened:** the ML anthologies are 2019–23 blog posts, the governance ebook is ©2024 and says "Delta Live Tables"; the ETL guide
and Big Book are 2025–26 and say "Spark Declarative Pipelines." Same product, three names. When a
document's terminology looks unfamiliar, **check its vintage before concluding it describes
something different.**

---

# Part 4 — The twelve ideas that actually matter

If you retain nothing else, retain these. Ranked by recurrence across all 11 documents and by how
much they change a decision.

1. **One copy of data, open formats, one governance layer.** The whole thesis.
2. **Unity Catalog spans everything** — models, notebooks, dashboards, agents. The namespace *is*
   the security model.
3. **Medallion: Bronze → Silver → Gold.** Every pipeline diagram here is this.
4. **Declarative beats imperative for ETL.** State the outcome; the engine handles orchestration,
   refresh and recovery.
5. **Streaming table for ingestion; materialized view for transformation.** Most pipeline design
   reduces to this choice, per layer.
6. **Incremental refresh is conditional, not guaranteed** — and full recomputes are where the
   money goes.
7. **Lineage is automatic and column-level.** You will underuse it at first.
8. **Compute choice is the main cost lever:** job vs. all-purpose (2–3x), Photon (2–2.9x DBUs but
   often shorter), serverless (no idle charge). Tag everything.
9. **Data quality is declarative too** — `EXPECT` with fail/drop/alert/quarantine.
10. **For AI, data preparation beats model selection.** The best-evidenced claim in the folder.
11. **Agents = LLM + planner + tools + memory**, and evaluation plus governance is what separates
    a demo from production.
12. **Lakehouse for large scans; Lakebase for single-record low latency.** Same storage, different
    access pattern.

---

# Part 4b — What this overview deliberately simplifies

An overview that doesn't name its own distortions is a liability. Five places where the clean
model above is cleaner than reality:

1. **"Delta and Iceberg are interchangeable."** The documents state format parity and never
   mention a caveat — which is itself a tell. In practice, feature support and performance differ
   between the two, and some capabilities land on Delta first. Treat "no lock-in" as directionally
   true, not as "swap freely tomorrow."
2. **"Unity Catalog governs everything."** Only once your assets are *in* UC. Legacy Hive
   metastore tables coexist and are governed differently; migration is real work. Check which one
   your workspace is on before assuming Rung 4 applies.
3. **"SQL is enough."** True for a large share of pipeline work, and true for longer than you'd
   expect — but not forever. You'll reach for Python at: non-tabular processing, custom UDFs,
   ML training, custom agents, and metadata-driven dynamic pipelines.
4. **"Serverless, just use it."** Availability varies by cloud, region, and workspace
   configuration, and it changes the governance model (classic cluster policies don't apply to it).
   Not a pure upgrade.
5. **The five-layer model is a teaching device, not an architecture diagram.** Real deployments
   blur layers — Lakebase sits in both storage and consumption; Genie spans intelligence and
   consumption. Use the model to organize your learning, then let it dissolve.

**None of these should change what you do this weekend.** They're here so that when reality
contradicts the model, you recognize it as an expected simplification rather than concluding you
misunderstood something.

---

# Part 5 — Pass 1 (breadth), ~3.5 hours

### First: check that Pass 0 landed
Before starting Pass 1, close this file and answer three questions out loud. If you can't, re-read
the ladder — don't push on.

1. What are the five layers, roughly?
2. What is the change data feed, and what is it used for later?
3. What's the difference between a streaming table and a materialized view?

That's the gate. Recognition, not recall — fuzzy is fine at this stage.

### The lap
Take **one shallow pass over the whole platform** before any deep dive. Deliberately wider and
thinner than Block 1 of `LEARNING-PLAN.md`.

> **Yes, you will read some of these pages twice.** Pass 1 and the Pass 2 depth blocks overlap
> by design — that repetition is the mechanism, not waste. The overlap is heaviest on ETL guide
> pp. 9–15 and Governance pp. 14–19. Second time through they'll read three times faster.

| # | Read | Pages | Time | Rungs |
|---|---|---|---|---|
| 1 | DIP For Dummies — Ch.2 problem statement | 14–17 | 15 m | 1–3 |
| 2 | DIP For Dummies — Ch.3 component tour | 26–31 | 25 m | all |
| 3 | Big Book of DE — Lakeflow overview | 4, 10–13 | 20 m | 5 |
| 4 | ETL SQL guide — declarative concept + Bronze→Gold | 9–15 | 25 m | 6 |
| 5 | ETL SQL guide — the decision table | 32 | 5 m | 6 |
| 6 | Governance — metastore, access, lineage | 11–12, 14–16, 18–19 | 35 m | 4 |
| 7 | GenAI Big Book — OfficeQA + agent anatomy | 7–10, 14–18 | 35 m | 8 |
| 8 | GenAI Big Book — AI SQL functions | 29–31 | 15 m | 8 |
| 9 | Lakebase — split stack + the distinction | 6–7, 15–17 | 20 m | 9 |
| 10 | Big Book of DE — cost maturity, skim the four steps | 27–28, 41–45 | 20 m | 7 |

**Total ≈ 3 h 35.** Finish with the Block 7 consolidation exercise in `LEARNING-PLAN.md` — draw
the platform from memory. Whatever you can't label becomes your Pass 2 ordering.

### Pass 2 (depth)
Work `LEARNING-PLAN.md` **in gap-list order, not front to back.** Since you're fine exceeding a
weekend, the natural sequence for your profile:

**Block 2** (declarative SQL ETL — your leverage) → **Block 6 Slice C** (cost — protects you in
practice) → **Block 3** (governance — the conceptual keystone) → **Block 4 full** (GenAI, not the
trimmed version) → **Block 6 Slice D** (MV recompute diagnostics — only lands *after* Block 2) →
**Block 5** (Lakebase) → **Block 6 Slices A/B + one case study** → **Block 8** (classical ML and
MLOps — optional; after Blocks 2 and 3, since every ML asset is a UC table or model).

---

# Part 6 — Self-test *(do this after Pass 1, not now)*

From memory, in writing:

1. Draw the five layers; name two things in each.
2. Explain the change data feed, and name two capabilities built on it.
3. What does "Delta Live Tables" mean in a blog post from 2024?
4. Name Lakeflow's three components and their verbs.
5. When does a materialized view refresh incrementally, and when does it fully recompute?
6. What's the difference between Lakehouse Federation and ingestion — and when would you pick each?
7. Where does Lakebase sit relative to the lakehouse, and what are the two sync mechanisms?
8. Why do these documents claim data parsing matters more than model choice?
9. Name three ways compute choice changes your bill.
10. What does Unity Catalog govern that surprised you?

### Answer key

1. **Storage** (open formats on object storage) · **Governance** (Unity Catalog, spanning
   everything) · **Processing** (ingest/transform/orchestrate = Lakeflow) · **Intelligence**
   (ML, agents, vector search, serving) · **Consumption** (BI, Genie, apps, Lakebase).
2. **CDF** = Delta records what changed in each transaction, queryably. Two things built on it:
   **incremental materialized-view refresh** (the engine reads CDF + your query plan to pick the
   cheapest strategy) and **CDC pipelines**. Its sibling capabilities from the same transaction
   log are time travel and file-skipping statistics.
3. **Delta Live Tables = Spark Declarative Pipelines.** Renamed. A 2024 post about DLT is
   describing the product these documents call SDP or Lakeflow Declarative Pipelines.
4. **Lakeflow Connect** → ingest. **Spark Declarative Pipelines** → transform. **Lakeflow Jobs**
   → orchestrate. (Plus Lakeflow Designer, the no-code front end.)
5. **Incremental when** the query uses supported operators, row tracking is enabled on sources,
   and the definition is unchanged. **Full recompute when** the query contains non-deterministic
   functions (`RANDOM()`, `CURRENT_DATE()`, `UUID()`), uses complex joins (cross/full outer/semi/
   anti or very many), the MV definition changed, or Enzyme costs a full recompute as cheaper.
6. **Federation** queries the external system in place — no copy, fast to set up, but you inherit
   its performance and availability, and it stays an ongoing dependency. **Ingestion** copies data
   into the lakehouse — self-contained, faster to query, but it's another pipeline to run and a
   second copy to govern. Federate for exploration, low-volume, or sources you don't own; ingest
   for anything hot, high-volume, or load-bearing.
7. Lakebase is the **OLTP layer on the same storage as the lakehouse**: low-latency single-record
   reads/writes, versus the lakehouse's large scans. Two sync mechanisms, each **one-directional**:
   **synced tables** (lakehouse → Lakebase; snapshot / triggered / continuous) and **Lakebase CDF**
   (Lakebase → lakehouse, via the Postgres write-ahead log).
8. Because a model can't reason over a table whose rows and columns were scrambled during
   extraction. OfficeQA evidence: frontier models score ~2% without the corpus, and still under
   45% with standard RAG over the raw PDFs — while layout-aware parsing moves the curve more than
   switching models does. *A smaller model with clean parsing beats a bigger model with bad parsing.*
9. **Job compute vs. all-purpose** (~2–3x). **Photon** (2.9x DBUs on job clusters, ~2x
   all-purpose — often still cheaper via shorter runtime, often not for idle or 24/7 streaming).
   **Serverless vs. classic** (no idle or startup charge; all-inclusive DBU rate). Bonus:
   full vs. incremental materialized-view refresh, and auto-termination on idle clusters.
10. No wrong answer — but the common surprises are that UC governs **ML models, notebooks,
    dashboards, functions and agents**, not just tables; that **lineage is column-level and free**;
    and that the **metastore's region binding** is what enforces data residency.

Deeper answers for the pipeline questions are in `LEARNING-PLAN.md` Appendix A.

---

# Appendix — Which *programming* language for which surface

Not what you asked about, but a 60-second read that removes a common source of confusion, since
these docs switch surfaces without flagging it.

| Surface | Language | Your position |
|---|---|---|
| Databricks SQL warehouse | **SQL** | ✅ Fluent |
| Declarative ETL (streaming tables, MVs, pipelines) | **SQL** or Python | ✅ **SQL is enough** — the key finding |
| AI inference over data (`ai_classify`, …) | **SQL** | ✅ Fluent |
| Governance (`GRANT`, `CREATE CATALOG`) | **SQL** (also REST, Terraform) | ✅ Fluent |
| Notebooks / general compute | **Python (PySpark)**, SQL, R, Scala | ⚠️ The real gap — deferrable |
| Custom agents | **Python** (MLflow) | ⚠️ Python needed |
| Lakebase | **Postgres SQL** | ✅ Standard Postgres |
| Asset Bundles / policies / IaC | **YAML / JSON / HCL** | ⚪ Config, not programming |
| Genie, Assistant, Designer | **Natural language** | ✅ Free |

**Two dialect traps:** *Databricks SQL* (analytical, over lakehouse tables) and *Postgres SQL*
(transactional, over Lakebase) are different engines for different workloads — don't conflate
them. And the declarative extensions cluster into **four construct families** — `STREAMING TABLE`
(with `FROM STREAM read_files(...)`), `MATERIALIZED VIEW` (with `SCHEDULE EVERY`), `EXPECT`
constraints, and `AUTO CDC` (with `KEYS` / `SEQUENCE BY` / `STORED AS SCD TYPE 2`). A handful of
keywords each, covering most pipeline work. That's the whole syntactic lift on top of the SQL you
already write.
