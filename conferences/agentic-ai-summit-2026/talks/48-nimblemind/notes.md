---
type: Talk Notes
title: "Nimblemind"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "48"
track: plenary
session_type: startup-spotlight
video: https://youtube.com/watch?v=d3G63vVIGL0
tags: [healthcare-ai, agentic-workflows, domain-specific-models, human-in-the-loop, clinical-nlp, pathology, startup-spotlight]
timestamp: 2026-08-13T00:00:00Z
---

# Nimblemind

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Video:** [YouTube](https://youtube.com/watch?v=d3G63vVIGL0)

## TL;DR
Nimblemind is a ~2.5-year-old venture-backed startup applying agentic AI to healthcare's administrative burden — the roughly 25% of US healthcare spending ($600B–$1T) consumed by tasks that are not the diagnostic clinician–patient relationship: coding, billing, prior authorization, and information retrieval across fragmented provider systems. The pitch argues that generic LLM co-pilots fail here because they lack three ingredients: predictable structured task execution, systematic human-in-the-loop escalation of low-confidence decisions, and objective-driven workflows. Nimblemind's answer is a "system of experts" built from small, specialty-specific models (oncology, pathology, radiology, nephrology, and more) that mirror how medicine is actually organized, automating what the speaker calls end-to-end healthcare knowledge work — find the relevant information, understand context and exceptions, complete the multi-step workflow, flag human review, and return a traceable output. The headline proof point is a published collaboration with SingHealth screening over 2 million pathology reports for missed H. pylori and gastritis cases, saving over 99% of the human time (a task benchmarked at ~82 hours per 1,000 reports) at accuracy above the internal acceptability threshold, delivered in under a week.

## Key Takeaways
- Administrative, non-care tasks account for about 25% of US healthcare spending — roughly $600 billion to $1 trillion annually — and the speaker frames agents as the best-suited solution to that cost inflation.
- The underlying constraint is capacity: there are not enough clinicians and trained staff worldwide to see and treat everyone, so the goal is freeing clinician hours rather than replacing diagnosis.
- Co-pilot and generic-LLM deployments in healthcare are missing three ingredients: predictable/structured/consistent task execution, systematic human-in-the-loop with low-confidence decisions escalated to experts, and objective-driven workflows.
- Nimblemind's product loop is four steps: find relevant information across the myriad systems inside a provider, understand context and exceptions, complete the multi-step workflow while highlighting items needing a human, and return a traceable output.
- The architecture is a system of experts composed of small, domain-specific models trained per medical specialty (oncology, pathology, radiology, nephrology, others) — deliberately mirroring how healthcare is practiced. The speaker cites agreement with Matt White (Linux Foundation), who spoke earlier at the summit, that small domain-specific models are the path forward.
- SingHealth case study: screening over 2 million pathology reports for missed H. pylori and gastritis cases. Manual baseline was roughly 82 hours per 1,000 reports; Nimblemind saved over 99% of that time, exceeded the internal accuracy acceptability threshold, and shipped in under a week. Paper to be presented October 8 at the DAI HC conference in San Francisco.
- The product is live with scalable APIs, is white-labeled to health tech companies, and a newer feature lets non-technical provider staff orchestrate and design their own workflows inside the safe model framework.
- Traction: ~100 customers worldwide including top academic medical centers; published/presented at NeurIPS and ML4H.
- Founding team: the speaker came from AWS and Stripe, having helped launch over 40 products including Alexa for Health and the first Epic deployment on AWS; co-founder and Chief AI Officer Naveen Kumar holds a Yale PhD and led data science for healthcare at New York City's Health + Hospitals system.

## Detailed Notes

### 00:02 — The healthcare capacity and cost problem
The talk opens by stepping outside the tech frame to the healthcare system everyone in the room interacts with. The core problem is global, not just American: there simply are not enough clinicians and trained staff to see and treat everybody on the planet. Layered on top of that capacity shortfall is a cost problem — in the US alone, spending on administrative tasks not aligned to delivering care between a clinician and a patient runs at about 25% of total spend, representing roughly $600 billion to $1 trillion. The speaker's thesis is that AI, and specifically agents, are the best-suited solution available to address this inflation in healthcare cost.

### 00:50 — Why the complexity grew: from one-to-one care to system knowledge work
Fifty or sixty years ago healthcare was a single one-to-one relationship between a doctor and a patient. Since then care pathways have changed and the information required to treat any individual has exploded — unique lifestyle, genetics, and treatment complexity — while back-end machinery (billing systems, adequate coding, obtaining the right authorizations from a payer) has accumulated. There are "a million and one tasks" a person or system must complete to deliver care that are not the diagnostic clinician–patient relationship. That non-diagnostic layer is what Nimblemind targets first: optimizing it with quality workflows that automate the tasks and free clinician hours for patients.

### 01:41 — Three missing ingredients in current co-pilots
The speaker argues that many teams have implemented co-pilots and brought LLMs into these workflows but are missing three key ingredients. First, the ability to perform predictable, structured, consistent tasks — determinism matters more than fluency. Second, systematic human-in-the-loop design, specifically exposing low-confidence decisions to human experts when appropriate rather than as an afterthought. Third, objective-driven workflows, of which healthcare has many and which are individually very complex. Pulling all three together is described as Nimblemind's "secret sauce."

### 02:14 — End-to-end healthcare knowledge work
The resulting product category is what the company calls end-to-end healthcare knowledge work, expressed as a four-step loop: find the relevant information across the myriad systems that exist inside a provider; understand the context and exceptions; complete the multi-step workflow while highlighting the items that might need a human in the loop; and return a traceable output to the user. Traceability is presented as a first-class requirement, not a reporting nicety — it is what lets a clinician accept the result.

### 02:36 — Specialty-specific models and the system of experts
The delivery mechanism is specialty-specific models. The speaker recounts agreeing in the green room with Matt White of the Linux Foundation — who spoke three or four sessions earlier at the summit — that small-scale, domain-specific models are the path forward. Nimblemind trains and builds its own models aligned to how healthcare is actually practiced, i.e. by specialty: oncology, pathology, radiology, nephrology, and a longer list not shown on the slide. Combining these into a system of experts is what makes the tasks high-quality, consistent, and durable enough to win the confidence of clinicians and drive the right patient outcomes.

### 03:16 — SingHealth pathology case study
The concrete proof point is a recently published paper with SingHealth, to be presented on October 8 at the DAI HC conference in San Francisco. SingHealth wanted to review over 2 million pathology reports to find missed cases of H. pylori and gastritis. The human baseline for this work is roughly 82 hours per 1,000 reports, which scales prohibitively across 2 million. Nimblemind saved over 99% of that time at an accuracy well above the internal team's acceptability threshold, while still surfacing the cases that needed human intervention — and stood the whole thing up in less than a week.

### 04:00 — Product status, workflow builder, and traction
The product is live; the company is about two and a half years old and venture backed. Rather than risk a live video, the pitch used still screenshots. Nimblemind builds scalable APIs for integration and white-labels the product to a number of health tech companies in the market. The feature the speaker is most excited about lets users orchestrate and build their own workflows — non-technical staff at provider organizations are designing workflows and taking them live inside a model framework that stays safe, consistent, and effective for the healthcare setting. About 100 customers worldwide use the product, including research partners among the world's top academic medical centers.

### 04:49 — Research record and founding team
The speaker invites the audience to read the company's papers, noting publication and presentation at NeurIPS and ML4H, with the upcoming DAI HC presentation. Closing with a founder background aimed at investors in the room: he came from AWS and Stripe and helped launch over 40 products including Alexa for Health and the first Epic deployment on AWS. Co-founder and Chief AI Officer Naveen Kumar has a PhD from Yale and was the data science lead for healthcare at New York City's Health and Hospitals system.

## Notable Quotes
- "There's a major capacity issue, right? There's not enough clinicians and not enough trained staff to actually see and treat everybody on planet Earth."
- "A lot of folks have kind of implemented co-pilots and brought LLMs into these types of workflows, but it's missing three key ingredients."
- "Him and I agree where the small-scale domain-specific models are the path forward and that's what we're doing."
- "We were able to save them over 99% of the time and do it at an accuracy that was well above the threshold for internal teams and acceptability."

## Concepts Introduced
- [[Healthcare Administrative Burden]] — the ~25% of US healthcare spending ($600B–$1T) consumed by tasks outside the diagnostic clinician–patient relationship.
- [[End-to-End Healthcare Knowledge Work]] — Nimblemind's four-step agentic loop: retrieve across provider systems, understand context and exceptions, complete the multi-step workflow, return a traceable output.
- [[Specialty-Specific Models]] — small domain-specific models trained per medical specialty (oncology, pathology, radiology, nephrology) rather than one general clinical LLM.
- [[System of Experts]] — combining specialty-specific models into one system so healthcare tasks are consistent and durable enough to win clinician confidence.
- [[Systematic Human-in-the-Loop]] — routing low-confidence agent decisions to human experts as a designed property of the workflow rather than an ad-hoc review step.
- [[Objective-Driven Workflows]] — goal-defined multi-step healthcare processes (coding, authorization, report screening) that agents execute predictably end to end.
- [[Traceable Output]] — returning results with provenance a clinician can audit, treated as a precondition for clinical adoption.
