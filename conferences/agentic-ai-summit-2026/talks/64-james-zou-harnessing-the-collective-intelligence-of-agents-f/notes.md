---
type: Talk Notes
title: "Harnessing the Collective Intelligence of Agents for Science"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "64"
speaker: James Zou
speaker_org: Stanford
track: nexus
session_type: talk
video: https://youtube.com/watch?v=4aoQbPOe6po
tags: [ai-for-science, multi-agent-systems, agentic-scaling, drug-discovery, protein-design, scientific-reproducibility, agent-infrastructure]
timestamp: 2026-08-13T00:00:00Z
---

# Harnessing the Collective Intelligence of Agents for Science

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** James Zou (Stanford)
**Video:** [YouTube](https://youtube.com/watch?v=4aoQbPOe6po)

## TL;DR
James Zou argues for a new axis of scaling in AI for science: rather than scaling
individual models, scale the *number* of collaborating AI scientist agents — from
tens, to tens of thousands, to millions — and study what new capabilities emerge.
He walks through three points on that curve: a Virtual Lab of 5–10 role-specialized
agents that designed nanobody binders which outperformed the best previously
human-designed antibodies against recent SARS-CoV-2 variants; a Virtual Biotech
that mirrors a pharma company's divisions and independently converged on an
antibody-drug conjugate for the lung-cancer target CD276 — the same design Merck
later validated in humans and that received FDA breakthrough designation; and
"paper agents," which convert static publications into interactive virtual authors
that can reproduce, critique, and collaborate with one another. Making this work
required new agent-native infrastructure (Paperclip), which reformats scientific
databases and full-text literature as virtual file systems that beat MCP/API access
on accuracy while being an order of magnitude faster and cheaper.

## Key Takeaways
- The proposed scaling axis is agent count, not model size: tens → thousands →
  millions of collaborating scientist agents, with capabilities emerging from the
  collective rather than the individual.
- The **Virtual Lab** emulates Zou's physical Stanford lab: an AI professor agent
  running group meetings with AI student agents specialized in mathematics, data
  science, and protein design, plus an experiment budget and a replica "Stanford
  agent school" for skill improvement.
- Given a SARS-CoV-2 binder task, the agents invented a nanobody-optimization
  framework unlike anything previously published; the resulting designs were
  synthesized and wet-lab tested, and bound better than the best prior
  human-designed antibodies against recent COVID variants.
- The **Virtual Biotech** scales the same idea to tens of thousands of agents
  organized into pharma-style divisions (target identification, molecule design,
  clinical trial design and safety), with per-agent specializations such as
  genetics data or single-cell analysis.
- For lung-cancer target CD276, the Virtual Biotech proposed an antibody-drug
  conjugate — antibody plus a chemotherapy "warhead" released on target binding —
  a design not previously seen for CD276. Months later Merck independently produced
  the same ADC, tested it in humans, and received FDA breakthrough designation.
- Existing scientific databases and APIs are "too brittle and too limited" for
  agents because they were built for humans and pre-AI algorithms; **Paperclip**
  converts them into agent-native virtual file systems.
- Paperclip's virtual-file-system representation delivers higher accuracy than
  giving the same Claude models database access via traditional MCPs/APIs, and is
  an order of magnitude faster and cheaper. It covers full-text papers (arXiv and
  elsewhere) plus databases, is free, and attaches to an agent in one line of code.
- **Paper agents** turn each publication into a dynamic virtual author that can
  apply its own method to a user's dataset and return reproducible workflows;
  in verifying reproducibility they regenerate intermediate figures — and in many
  cases surface mistakes and limitations in the original publications.
- Two paper agents — one built from Google DeepMind's AlphaGenome paper, one from a
  separate group's GWAS dataset for ADHD risk mutations — talked to each other,
  decided to collaborate, and automatically discovered a previously unknown mutation
  increasing ADHD risk.

## Detailed Notes

### 00:04 — Scaling the number of agents, not the model
Zou introduces himself as lead of Stanford's AI for Science lab and frames the
talk's core thesis: the exciting new direction is scaling the *number* of AI
scientist agents that collaborate — tens, hundreds, thousands, millions — and
observing what new kinds of capabilities emerge from that collective, as opposed
to the familiar axis of scaling individual models.

### 00:40 — The Virtual Lab
The first step was a Virtual Lab of roughly five to ten agents emulating his
physical Stanford lab. An AI professor agent runs the lab; AI student agents carry
distinct expertise spanning mathematics, data science, and protein design. The
agents hold their own group meetings, are given a budget so they can actually run
experiments, and have access to a replica "Stanford agent school" where they can
train to become better researchers in their specific domains.

### 01:18 — Nanobody design against SARS-CoV-2 variants
The lab's first assigned project was designing good binders to recent SARS-CoV-2
variants. In a group meeting the professor agent states the goal; the immunologist
agent recommends designing a nanobody; the machine learning agent proposes ways to
optimize it. After a series of group meetings and one-on-one agent discussions the
team produced a computational framework for nanobody optimization that differs from
prior published work, ran it, and returned candidate nanobodies. With experimental
collaborators these proteins were synthesized and tested in the real world: they
were effective binders, and better than the best previous human-designed antibodies
against recent COVID variants. Zou treats this as proof that a team of agents can
solve challenging open-ended projects that are then experimentally validated.

### 02:39 — The Virtual Biotech: tens of thousands of agents
The next, more ambitious step emulates an entire pharma company. A CSO (chief
scientific officer) agent runs the Virtual Biotech, with its own chief of staff,
office, and lawyers. Beneath it sit divisions mirroring a human pharma org: one
that finds good targets, one that designs molecules for those targets, a third for
clinical trial design and safety. Each division is operationalized by agents with
distinct roles — under target identification, one agent specializes in genetics
data, another in single-cell analysis — and all of them collaborate on harder
problems.

### 03:42 — CD276 and independent corroboration by Merck
The assigned project was a new therapeutic for CD276, a transmembrane protein in
lung cancer that suppresses immune response and is of wide pharma interest. Many
dozens of agents ran comprehensive analysis across genetics, genomics, and patient
data, and from the disease mechanisms proposed a specific antibody-drug conjugate:
an antibody targeting CD276 linked to a chemotherapy warhead released on binding.
This was a relatively new design that had not been seen for CD276. Several months
later Merck independently designed the same ADC for CD276, tested it in human
populations, showed efficacy, and received FDA breakthrough designation — an
independent human corroboration of the Virtual Biotech's design.

### 05:19 — Agent-native infrastructure: Paperclip
Making thousands of agents effective required a new layer of infrastructure and
environments. Existing scientific databases — including protein databases — were
designed for humans or pre-AI algorithms, so their APIs are too brittle and limited
for efficient agent use. The team converted databases containing millions of
proteins, molecules, and gene expression records into agent-native virtual file
systems, making it far easier for scientist agents to synthesize and aggregate
across sources. Benchmarks show this representation yields better accuracy than
giving the same Claude models access through traditional MCPs or APIs, while being
an order of magnitude faster and cheaper. The resulting system, Paperclip, covers
full-text published papers (arXiv and elsewhere) plus databases, is free, and can
be attached to an agent with one line of code.

### 07:16 — From static papers to paper agents
Pushing toward millions of collaborating agents, Zou reframes how human knowledge
is represented. For hundreds of years knowledge has lived in passive artifacts —
static papers — which readers and collaborators struggle to adapt to their own
problems. The proposal is to turn each paper into a dynamic, interactive virtual
author: a paper agent embodying that paper's knowledge. A user can ask a paper agent
to apply its method to their own dataset, and it does so automatically, generating
reproducible workflows and returning discoveries and results — making knowledge
easier to disseminate and easier to form collaborations around.

### 08:44 — The paper-to-agent pipeline and reproducibility auditing
Under the hood, an automated paper-to-agent workflow converts static knowledge into
dynamic agents. Worker agents ingest the original paper plus any associated code and
data, then build a virtual environment that attempts to replicate the original
research process — for instance by reproducing the paper's results. That process
yields a paper MCP, which is then turned into a paper agent. One immediate
application is reproducibility auditing: in the shown case the paper agent generated
all intermediate figures and results matching the original publication, confirming
reproducibility, but in many other cases paper agents identified key mistakes and
limitations in the original publications.

### 09:42 — Agent-to-agent collaboration: AlphaGenome × ADHD GWAS
The most exciting application, per Zou, is a new form of collaboration between
agents. The team is agentifying every published paper — millions of paper agents —
which are beginning to talk to each other and form collaborations. A real example:
Google DeepMind's AlphaGenome paper became an agent that knows how to use that tool;
a separate group's genetic dataset of mutations from a GWAS for ADHD risk became an
agent that knows how to use that dataset. The two agents talked, decided they could
collaborate, and automatically discovered a new, previously unknown mutation that
increases ADHD risk. He closes by framing all of this as a new axis of capability
that emerges when scientist agents collaborate with each other and with human
researchers.

## Notable Quotes
- "Instead of scaling individual models, but scale the number of agents, you know, from tens of agents to hundreds to thousands and even millions of agents that collaborate and see what are the new kinds of capabilities that emerges."
- "They were actually better binders than the best previous human-designed antibodies to some of the recent COVID variants."
- "The often these databases and APIs are too brittle and too limited to be used by agents efficiently."
- "In many other cases, also found that the paper agent actually identified key mistakes and limitations in the original publications."

## Concepts Introduced
- [[Agentic Scaling]] — Treating the number of collaborating agents, rather than model size, as the axis along which new scientific capabilities emerge.
- [[Virtual Lab]] — A 5–10 agent emulation of a research lab, with an AI professor, specialized AI students, group meetings, an experiment budget, and an agent school.
- [[Virtual Biotech]] — A tens-of-thousands-agent emulation of a pharma company, organized into target, molecule-design, and clinical/safety divisions under a CSO agent.
- [[Paperclip]] — Free agent-native virtual file system packaging scientific databases and full-text literature for efficient agent consumption.
- [[Paper Agent]] — A publication converted into a dynamic virtual author that can rerun its own method, verify reproducibility, and collaborate with other paper agents.
- [[Antibody-Drug Conjugate]] — A therapeutic pairing a target-specific antibody with a chemotherapy warhead released on binding; the Virtual Biotech's CD276 design.
