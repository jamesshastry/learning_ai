# Databricks learning materials — start here

Fifteen Databricks PDFs, plus three study guides built from them. (Four were added in December 2026:
three on classical ML and MLOps, one short agents primer.)

## Read in this order

| # | File | Time | What it's for |
|---|---|---|---|
| **1** | **`00-OVERVIEW.md`** | **1 h** | **Start here.** The concept ladder — every core concept in dependency order, plus the vocabulary decoder. Nothing else makes full sense without it. |
| 2 | `00-OVERVIEW.md` Part 5 | 3.5 h | Pass 1: one shallow lap across the whole platform |
| 3 | `LEARNING-PLAN.md` | 14.5 h | Pass 2: depth. Page-level reading plan, hands-on labs, exit checks, answer key |
| 4 | `LEARNING-PLAN.md` Block 8 | 3.5 h | Optional add-on: classical ML and MLOps (MLflow, Models in UC, aliases, monitoring) |
| — | `DOCUMENT-SUMMARIES.md` | reference | A standalone summary of each of the 15 PDFs. Use to decide whether to open one. |
| — | `extracted-text/` | reference | Plain text of every PDF, with `===== PDF PAGE n =====` markers |

**Total route: ~19 hours**, plus 3.5 h for Block 8. Shorter paths (6 h and 10 h) are in `LEARNING-PLAN.md` §0.1.

**Don't read `LEARNING-PLAN.md` front to back.** After Pass 1 you'll have a gap list; work the
blocks in that order instead.

## Searching the source PDFs

The `extracted-text/` folder is much faster than opening PDFs:

```bash
grep -n -i "deletion vectors" extracted-text/*.txt          # find a concept
grep -n "PDF PAGE 4[0-9] " extracted-text/Big-Book*.txt     # jump to a page range
```

## Two things to know before you start

**Page numbers.** Every citation in these guides uses the **printed** page number (the one on the
page). Verified offsets to PDF page number: **+6** for the two *For Dummies* books, **+1** for
`Ebook-The-New-Architecture-of-Agentic-AI` and `mittr-databricks-...`, **0** for the other eleven.

**Naming.** These PDFs are 2026-vintage and use current product names; most of the internet still
uses the old ones. **Delta Live Tables (DLT) = Spark Declarative Pipelines. Databricks Workflows
= Lakeflow Jobs.** Full decoder in `00-OVERVIEW.md` Part 3 — read it before searching for
anything.

## Source PDFs, ranked by value

| Document | Pages | Verdict |
|---|---|---|
| `ebook-guide-to-building-etl-pipelines-sql` | 48 | ★★★★★ Highest-value doc for a SQL-strong reader |
| `2023-10-EB-Big-Book-of-MLOps-2nd-Edition` | 78 | ★★★★☆ The ML lifecycle; ©2023 product names (Block 8) |
| `Big-Book-of-Data-Engineering-4th-Edition` | 123 | ★★★★★ Reference; 3–4 outstanding chapters |
| `2026-03-eb-big-book-of-genai` | 54 | ★★★★☆ Best-written doc here |
| `comprehensive-guide-to-data-and-ai-governance` | 39 | ★★★★☆ Core Unity Catalog concepts |
| `The-Data-Intelligence-Platform-For-Dummies` | 44 | ★★★★☆ Fastest platform map |
| `Lakebase-For-Dummies` | 44 | ★★★☆☆ Short; covers the newest piece |
| `2025-09-eb-big-book-of-machine-learning-3rd-ed` | 78 | ★★★☆☆ Two strong chapters; mostly 2019–21 blogs (Block 8) |
| `big-book-of-data-science-2ndedition` | 120 | ★★★☆☆ Two excellent chapters (fairness, spatial joins) (Block 8) |
| `making-ai-deliver-2026-report` | 60 | ★★★☆☆ Best survey data; zero mechanics |
| `Ebook-The-New-Architecture-of-Agentic-AI` | 34 | ★★☆☆☆ Skim; good checklists |
| `operationalizing-agent-fleets-at-scale` | 18 | ★★☆☆☆ Mostly redundant |
| `State-of-AI-Agents-2026` | 30 | ★★☆☆☆ Vendor telemetry; interesting numbers |
| `mittr-databricks-data-and-ai-2025-report` | 24 | ★★☆☆☆ Sobering stats, no mechanics |
| `2026-01-eb-compact-guide-to-ai-agents` | 15 | ★☆☆☆☆ Skip; repeats the GenAI Big Book |

Reasoning for each in `DOCUMENT-SUMMARIES.md`.

## A standing caveat

All 15 PDFs are published or sponsored by Databricks. Two (`mittr-...`, `making-ai-deliver-...`)
are editorially independent research that Databricks sponsored — their survey data is the most
trustworthy material in the set. For the rest: trust the architecture concepts, the vocabulary,
and the problem statements; discount the ROI figures, the customer percentages, and every
competitor comparison.
