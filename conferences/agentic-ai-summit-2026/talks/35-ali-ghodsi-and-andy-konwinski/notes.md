---
type: Talk Notes
title: "Ali Ghodsi and Andy Konwinski"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "35"
track: plenary
session_type: fireside-chat
video: https://youtube.com/watch?v=aeaJ70BPutY
tags: [databricks, open-source, benchmarks, evals, agent-harness, open-science, ai-economics, berkeley]
timestamp: 2026-08-13T00:00:00Z
---

# Ali Ghodsi and Andy Konwinski

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Video:** [YouTube](https://youtube.com/watch?v=aeaJ70BPutY)

## TL;DR
A wide-ranging fireside chat between Databricks CEO Ali Ghodsi and Databricks co-founder / Laude Institute founder Andy Konwinski, tracing a line from the 2009–2012 Berkeley Mesos/Spark years to the current agentic moment. Ghodsi argues that open standards are both a public good and a business strategy — Spark, MLflow (still ~40M downloads/month), and now Omnigent, a "meta harness" that routes between Claude Code, Codex, and other coding harnesses so users aren't locked into any one of them. Both agree the center of gravity in agent engineering has shifted from hand-architecting agents (LangChain-style) to writing airtight specs and evals and letting optimizers hill-climb them; Ghodsi's Office QA eval showed frontier models scoring only ~20–40% on mundane enterprise document tasks that a purpose-built agent pushed to ~80%. Konwinski pitches Terminal-Bench 3.x as benchmarks-as-software (continuous minor releases that retire saturated tasks) and Open Frontier as a "lab of labs" attempt to keep open science viable against closed labs with 100x the funding. They close optimistically: the agentic transformation will take a decade or more, like the electric engine's 1880–1920 diffusion, so computer science students have more to build, not less.

## Key Takeaways
- Databricks treats open source as strategy, not charity: the company "would not have existed" without the Spark ecosystem, and MLflow still does ~40 million downloads a month.
- **Omnigent** is Databricks' new open-source "harness of harnesses" — a router that lets you switch between Claude Code, Codex, OpenCode and others. It drew ~1,000 GitHub forks and 100+ contributors within weeks of its summer launch.
- LLMs are uniquely non-sticky: Databricks' serving data shows users migrating to a new proprietary or open model within *days* — behavior unseen in any other software category. Harnesses, by contrast, lock users in through interface, memory, and shortcuts, which is the gap Omnigent targets.
- Frontier labs over-optimize for superintelligence evals like Humanity's Last Exam and under-serve mundane enterprise work. Databricks built **Office QA** from real internal tasks (4,000 engineers, ~11,000 employees submitting questions); frontier models got ~20% on the hardest items and ~40% on average, while a purpose-built PDF-parsing agent reached close to 80%.
- Konwinski's **K Prize** (announced at NeurIPS with a personal $1M check for the first team hitting 90%) used a contamination-free SWE-bench design: submissions frozen at a cutoff date, then evaluated on GitHub issues scraped over the following four months. Best results were ~10% — Ghodsi's reaction: everything is 90% saturated until you build a new benchmark.
- **Benchmarks should be maintained like software**, not rewritten from scratch. Terminal-Bench 2.1 fixed 5–10 unsolvable tasks that had created a "shadow culture" where insiders knew 83% was really 100%; Terminal-Bench 3 will ship 3.1/3.2/3.3 every few weeks, deleting saturated tasks and adding harder ones (e.g. tasks testing resilience to reward hacking). Ghodsi frames this as a defense against Goodhart's law.
- The agent-engineering paradigm has inverted: instead of humans architecting agents in LangChain/LangGraph, humans spend their brainpower building evals that capture the distribution of hard work, then unleash code, prompt, and weight optimizers to hill-climb them. This is the thesis behind the Harbor open-source team at Laude.
- **Open Frontier** convened ~100 top open-science researchers. Konwinski is blunt that nonprofits can't match Anthropic/OpenAI head-on, but argues academia must raise 1–2 orders of magnitude more and adopt a "lab of labs" model — Harbor (evals), Marin (pre-training, Percy Liang), Graham Neubig's agentic frameworks at CMU, prompt/context optimization from Matei Zaharia and Omar Khattab — looser than a single company, tighter than papers-only collaboration.
- Ghodsi rejects the "two more years of work left" sentiment: the electric engine existed in the 1840s–50s but took from 1880 to 1920 to show up in GDP. He expects trillion-dollar opportunities in personalized healthcare ("a doctor that has seen billions of patients") and education, and says far more software will be written in the future than in the past.

## Detailed Notes

### 00:02 — Berkeley origin stories
Konwinski opens with meeting Ghodsi around 2009–2010, when Scott Shenker emailed the Mesos group about an incoming visitor; Konwinski, Matei Zaharia, and Ben Hindman were mostly anxious about who'd get first author. Ghodsi went on to do the dominant resource fairness (DRF) work and became a de facto co-advisor. Ghodsi remembers 2009–2012 as Berkeley being at the frontier of "algorithms for the new computer" — the data center — amid heavy skepticism about machine learning.

### 01:44 — Should Databricks be in Berkeley or SF?
Ghodsi's favorite memory: the founding-team split over headquartering in Berkeley vs. San Francisco. They met the chancellor, who introduced them to the Berkeley mayor; the mayor and an entourage came to their unglamorous Berkeley office for a pitch on advanced scheduling algorithms. The mayor slept through it, then woke up, shook hands, and said he hoped one day there'd be "a data brick in every home." Still hasn't happened — though Ghodsi jokes Nvidia's latest rack might get there.

### 02:58 — What makes Berkeley special
Ghodsi, who did postdocs across nine countries and universities before arriving, credits Berkeley with an unusually wide aperture: an ingrained belief that you can question and change anything. It was a culture shock — work he'd assumed "wasn't research" was pursued anyway because it would have impact. The flip side is the occasional far-out project (he cites delay-tolerant networking for interplanetary internet), but the wide aperture is the point. Konwinski adds a naming anecdote: he lobbied for "BCD" (Berkeley Cluster Distribution) as an homage to BSD before the group settled on Mesos, with Zaharia and Hindman objecting that one edit distance from BSD was too lofty.

### 05:47 — Open source as Databricks strategy
Asked how the Berkeley "question norms" spirit carries into Databricks, Ghodsi says open standards and open interfaces build communities, and communities become powerful — Databricks wouldn't exist without the Spark ecosystem, which grew far beyond what the founders could have built. MLflow is his example of picking high-impact problems: in the ML era people obsessed over models but had no version-control-like way to iterate and track experiments; MLflow still does ~40M downloads/month. He also predicts a boom in open source generally, because vibe coding collapses the cost of writing software that historically required a Linus Torvalds-scale effort (and eventually a corporate salary) to sustain.

### 07:35 — Omnigent and the harness lock-in problem
Databricks' serving data across proprietary and open models shows users switching models within days of a release — unlike any other software, which decays and churns slowly. But *harnesses* behave like old software: interface, memory, and keyboard shortcuts create lock-in. Omnigent is the response — a meta harness that works with Claude Code, Codex, OpenCode, and others, giving users multiplexing and a shared community. Roughly 1,000 forks and 100+ contributors arrived within the first couple of weeks.

### 09:39 — Specs, PRs of prompts, and the future of software work
Konwinski floats a theory that a future GitHub will have pull requests containing prompts rather than code, with reviewers running the prompts and committers increasingly judging how much human effort went into a change. Ghodsi agrees the direction is: if you can specify what the program should do and have the testing foundation and harness, the implementation stops mattering — the AI finds the best one, possibly rewriting many times. The hard part becomes airtight specification.

### 10:58 — Office QA: evals for the mundane
Databricks scraped its own internal coding issues and business questions into a large eval dataset, drawing on ~4,000 engineers writing code daily and ~11,000 employees asking data-science and field questions. The motivation was contamination — with models shipping daily, Databricks wanted its own ground truth to answer "which model should we use?" Ghodsi's diagnosis: frontier labs are so focused on the march to superintelligence and RL-friendly math/physics evals like Humanity's Last Exam that ordinary enterprise tasks go unmeasured. A representative task — scan a 1940s US federal budget PDF and extract defense spending — is genuinely hard; frontier models hit ~20% on the hardest items and ~40% on average. Databricks named the benchmark **Office QA** (after *Office Space*'s TPS reports) and built an agent that reached ~80% correctness.

### 13:45 — Terminal-Bench, Ludwig Schmidt, and the K Prize
Konwinski describes teaming with Stanford's Ludwig Schmidt, whose group did CLIP and DataComp — the latter inverting the usual setup by fixing the model/agent and letting competitors change the dataset. He met Schmidt at the NeurIPS where he announced the **K Prize**: a personal $1M check to the first team reaching 90% on a contamination-free SWE-bench. The design froze agent submissions at a cutoff date, then scraped four months of fresh GitHub issues from popular repos (PyTorch, Spark) and ran the evaluation. Results landed around 10% success — strong for a new benchmark, and evidence for Ghodsi's observation that saturation is an artifact of contamination and age.

### 15:41 — Benchmarks as software, not a hamster wheel
Terminal-Bench went 1 → 2 → 2.1, where 2.1 mostly repaired 5–10 tasks the community had found unsolvable. Because most benchmarks skip minor releases, a shadow culture forms in which insiders know that 83% is effectively a perfect score. Konwinski argues 100% should be achievable but very hard, and that benchmarks should evolve like a codebase: delete saturated tasks, add harder ones, ship every two or three weeks. Ghodsi connects this to Goodhart's law — a continuously updated benchmark resists gaming, which is exactly why static benchmarks all read 90%. Terminal-Bench 3 will therefore ship 3.1, 3.2, 3.3 rapidly, letting maintainers steer toward frontier concerns like reward hacking, which almost nobody discussed a year ago.

### 18:14 — From agent architecture to eval engineering
Konwinski's larger claim: if you have good evals, the agent and harness code will increasingly be optimized automatically. That's a sharp break from the LangChain/LangGraph era of humans reasoning hard about agent architecture. The human's job becomes accurately capturing the distribution of hard tasks inside a company or government, then unleashing code optimizers, prompt optimizers, and weight optimizers to hill-climb the eval. Those two trends — benchmarks-as-software and eval-driven optimization — are what the Harbor open-source team at Laude is built around.

### 19:05 — Open Frontier and the funding gap in open science
Ghodsi asks whether open science stands a chance against closed labs. Konwinski describes an Open Frontier meeting a month prior that assembled ~100 top researchers still doing open science to discuss "the fate of science as we know it." The two forces pulling talent out of academia are compensation ($300–400k salaries vs. $10M–$100M packages) and resources (labs with $10–50M in funding vs. labs with hundreds of billions). Head-on competition is impossible — philanthropy plus US government funding will never match Anthropic or OpenAI — but academia needs one to two orders of magnitude more, which requires a new fundraising shape and a "lab of labs" architecture: looser than a centrally run frontier lab, tighter than reading each other's papers. Named nodes include Harbor (evals), Marin at Stanford under Percy Liang (pre-training), Graham Neubig at CMU (agentic frameworks), and Matei Zaharia and Omar Khattab (prompt and context optimization), plus small independent nonprofit labs. The operational questions are mundane but decisive: how often do you meet, how do you agree on artifacts, how do you partner with open-weight model efforts like Thinking Machines or Reflection. Konwinski notes momentum — Satya Nadella publicly calling for something like this, Databricks demonstrating that an open ecosystem is viable.

### 23:32 — Is it hopeless to study CS at Berkeley?
Konwinski relays real anxiety: after giving the commencement speech, worried students and families asked whether they should bail on computer science. Ghodsi calls the frontier-lab sentiment that there are "only two more years of work left" completely wrong. Societal transformation is slow: the electric engine existed in the 1840s–50s, replaced the steam engine between 1880 and 1920, and only then showed up in GDP; the PC revolution was similar. Even Databricks, at only 13 years old, finds it hard to re-examine every accumulated task with AI — organizations 50 or 100 years old face far more. He expects the agentic revolution to take a decade or more, and points to the internet-to-Airbnb gap (the internet existed by 2000; the idea arrived in 2009 with no new physical infrastructure required) as proof that ideas take time to percolate. His favorite untapped opportunities: a trillion-dollar healthcare company offering a personalized doctor "that has seen billions of patients," and education, which VCs have long written off despite elections turning on it. He'd rather be 20–25 now than have come up ten or twenty years ago, and expects far more software to be written in the future than in the past.

### 27:18 — Impact vs. comp packages
Konwinski, who works with PhDs at Laude in partnership with labs at Berkeley, Stanford, and MIT, says students who ship something — an open-source launch, a paper that lands — are still driven by impact the way his cohort was in the Patterson labs. He asks them why they'd turn down $2M–$10M/year packages to disappear into a closed lab where they'd shape how Claude works but couldn't talk about it; the answer is that working on the problem you see as the visionary one, plus a commitment to disseminating it, is more impactful than a paycheck, which is only a lagging indicator of impact. Ghodsi agrees: you can make a lot of money at a frontier lab, but during a transformation where assumptions are changing and new ideas can flourish, you will never again have this much chance at impact.

## Notable Quotes
- "I hope that one day I will have a data brick in every home."
- "Isn't it crazy that like everything is 90% saturated but like when you do a new one it's like 10%."
- "we should write benchmarks like software which is you don't throw away the code base every time you do a new version of Spark."
- "This big transformation is like the best time to be alive and be part of it."

## Concepts Introduced
- [[Meta Harness]] — A router layer above coding harnesses (Claude Code, Codex, OpenCode) that prevents harness lock-in; Databricks' Omnigent is the instance.
- [[Omnigent]] — Databricks' open-source meta harness, ~1,000 GitHub forks and 100+ contributors within weeks of launch.
- [[Office QA]] — Databricks' internally sourced eval for mundane enterprise document and business tasks, where frontier models score ~20–40%.
- [[Contamination-Free Benchmark]] — A benchmark whose test data is collected only after submissions are frozen, so agents cannot be trained on it; the K Prize's core design.
- [[K Prize]] — Konwinski's $1M prize for the first agent to hit 90% on a contamination-free SWE-bench; best results were ~10%.
- [[Benchmarks as Software]] — Maintaining a benchmark like a codebase — frequent minor releases that fix broken tasks, delete saturated ones, and add harder ones.
- [[Eval-Driven Agent Optimization]] — Shifting human effort from hand-architecting agents to writing evals, then letting code/prompt/weight optimizers hill-climb them.
- [[Open Frontier]] — A "lab of labs" initiative to coordinate and fund open AI science across academic and nonprofit labs at a scale closer to closed frontier labs.
