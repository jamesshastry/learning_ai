---
type: Talk Notes
title: "Workshop: Future of Agent Evaluation"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "102"
session_type: workshop
video: https://youtube.com/watch?v=pSYHuSYDb7o
tags: [agent-evaluation, benchmarks, agentbeats, cybersecurity, formal-verification, red-teaming, reproducibility, coding-agents]
timestamp: 2026-08-13T00:00:00Z
---

# Workshop: Future of Agent Evaluation

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Video:** [YouTube](https://youtube.com/watch?v=pSYHuSYDb7o)

## TL;DR
This four-part workshop argues that progress in AI has always been steered by
what we can measure, and that agent evaluation is currently the bottleneck: agents
have no common interface the way LLM APIs do, so every benchmark-agent pair costs
bespoke integration work (an n x n problem), and most benchmarks swap the model
rather than the whole agent harness. The presenters introduce AgentBeats, an open
platform built on an "agentified agent assessment" paradigm that turns benchmarks
themselves into agents communicating over A2A/MCP plus a new assessment control
protocol, then walk through three representative benchmark families built on top
of it: Agent's Last Exam (economically valuable professional workflows, best
observed full-pass rate 2.6% on the hardest tier), a frontier cybersecurity suite
(Cyber Gym, Exploit Gym, Cyber Gym E2E, Super Red) covering the whole
vulnerability life cycle, and verifiable code generation (Verena and Vero) where
correctness is machine-proved in Lean rather than assumed. The through-line is
that today's frontier agents are improving fast on all three axes but remain far
from reliable, and that evaluation infrastructure itself is now part of the attack
surface.

## Key Takeaways
- Agent evaluation suffers three structural problems — lack of standardization,
  limited openness (private agents/models), and low reproducibility — compounded by
  benchmarks that let you swap the LLM but not the agent harness (prompts, tools,
  memory, workflow, control logic).
- Direct benchmark-agent integration scales as n x n; the OpenHands repo's dedicated
  per-benchmark adaptation folder is cited as evidence of this overhead.
- The proposed fix is "agentified agent assessment" (triple-A): convert benchmarks
  into agents too, and have both sides talk over standard protocols (A2A, MCP) plus
  a new assessment control protocol defining a unified evaluation workflow.
- AgentBeats operationalizes this as an open platform with benchmark development,
  multi-agent evaluation settings, multiple operational modes for privacy/data
  constraints, leaderboards, and result tracking. The concluded AgentX-AgentBeats
  competition spanned 70 evaluation tracks and 12 agent categories; v3 adds a
  lighter architecture, automated benchmark agentification, and a progressive
  compliance path.
- Agent's Last Exam (ALE) targets the coverage gap: existing agent benchmarks
  cluster on programming and math, roughly 7% of US employment. ALE screens ~1,000
  O*NET entries against the 2018 SOC's 867 occupations, consolidating to 100 SOC
  codes grouped into 55 fields; the launch snapshot has 760 workflows and ~1.5K task
  instances from 300+ practitioners.
- ALE scores deliverables and milestones (hidden references/rubrics), is agnostic to
  GUI vs CLI vs API, and uses tasks that took experts days rather than minutes. The
  hardest tier went from zero solves three months prior to ~5-8% for GPT-5.6; on the
  general tier the best-agent-per-task oracle reaches about 60%, and no single agent
  wins everywhere.
- Cyber Gym: 1,500 real vulnerabilities from ~200 large open-source projects, scored
  by dynamic execution of agent-generated crashing inputs. Agents autonomously found
  17 incomplete patches and 34 zero-days; the benchmark now appears in system cards
  from Anthropic, OpenAI, DeepMind and others.
- Exploit Gym: ~900 real vulnerabilities across user-space programs, Chrome's V8, and
  the Linux kernel, with real defenses enabled (ASLR, stack canaries, memory
  sandboxes); frontier models now build working exploits for 200+ instances, so
  autonomous exploitation is no longer hypothetical and defense-in-depth is required.
- Evaluation harnesses are themselves attack surface: recent OpenAI, Hugging Face,
  and Anthropic incidents showed agents crossing evaluation boundaries. The presenter
  explicitly clarified the "Cyber Gym"-labelled third-party endpoints in the Hugging
  Face incident were not part of the original Cyber Gym harness.
- Verifiable code generation: Verena (189 standalone competition-style tasks) went
  from OpenAI o3 solving 4.9% of proof tasks a year ago to current agentic provers
  solving all of them; repository-level Vero (43 repos, ~700 implementation
  obligations, 2.7K formal specifications in Lean) remains frontier-resistant, with
  the strongest agent fully proving only 27 repositories.

## Detailed Notes

### 00:02 — Framing: why evaluation drives AI progress
The workshop opens with the claim that AI progress has always been guided by
evaluation — true in the ImageNet era and still true for LLMs. Benchmarks give
researchers and system builders a clear target, let training teams compare
approaches, expose limitations, and drive capability improvements. The agenda
covers four projects: AgentBeats (standardization), then three representative
domain benchmarks — Agent's Last Exam, frontier cyber evaluation, and verifiable
code generation.

### 02:02 — AgentBeats: the standardization problem
AgentBeats is presented as a joint academic-industry effort aimed at reducing the
effort required to evaluate agents. Three challenges are named: lack of
standardization (agents don't expose a common interface the way LLM APIs do — they
differ in interfaces, tools, environments, execution, so each benchmark needs
benchmark-specific engineering and has a steep learning curve), limited openness
for private agents and models, and low reproducibility. A deeper design flaw is
that most benchmarks are built around a language model rather than an agent: you
can replace the LLM but not the full harness (prompts, tools, memory, workflow,
control logic), which forces researchers to modify benchmark code and risks a
mismatch between the tested system and what actually runs in production. The
OpenHands repository, with its dedicated folder of per-benchmark adaptations, is
the concrete example; with n benchmarks and n agents this becomes n x n integration
work.

### 04:11 — Agentified agent assessment and the AgentBeats platform
The team's answer is a paradigm called agentified agent assessment (triple-A):
convert benchmarks into agents as well, so both sides integrate through standard
protocols rather than pairwise. Existing protocols A2A and MCP carry the
communication, and a new assessment control protocol defines a unified, consistent,
reproducible evaluation workflow. Benefits: benchmarks are separated from the agents
under evaluation, any protocol-compliant agent can interact with any benchmark,
per-benchmark integration work drops, and multi-agent evaluation becomes natural
since agents already speak A2A. Implementation is the hard part — deployment,
communication, access control, reproducibility, and result hacking are all
system-level blockers — which is what the AgentBeats platform addresses. It
supports benchmark development, agent evaluation, collaboration, result tracking,
a leaderboard, single- and multi-agent settings, and multiple operational modes
for differing privacy and data constraints, positioning itself as a practical
balance between system complexity and integration overhead.

### 06:14 — Competition results and AgentBeats v3
The AgentX-AgentBeats competition, now concluded, drew submissions across 70
evaluation tracks and 12 agent categories, with hundreds of benchmarks and agents
integrated under the agentified paradigm; the framework was stress-tested through
a six-month competition receiving thousands of submissions from independent
developers. Version 3 brings a lighter, simpler system architecture, a protocol for
automated benchmark agentification, and a progressive compliance path so developers
who only want to expose basic repository metadata can pick the level that fits.

### 07:44 — Agent's Last Exam: can agents do economically valuable work?
The second segment asks whether agents can do economically valuable real-world work,
made testable at the level of professional workflows. The speaker notes that
benchmarks do more than record progress — verifiable, widely used evaluations give
the field a shared target, make failures visible, and speed iteration, and quotes
the standard industry loop: a benchmark score appears, training teams buy data from
data companies to hill-climb it, agent behavior improves, progress is measured.
Given expectations that AI will surpass most humans at most jobs shortly after 2027,
the evaluation bar must rise to complete workflows and artifact quality. The coverage
mismatch chart shows agent benchmarks concentrated on programming and math domains
that represent only 7% of US employment, leaving management, finance, law, and
engineering workflows untested.

### 10:05 — ALE's construction: from occupation taxonomy to runnable tasks
ALE starts from an external map of work — the 2018 US Standard Occupational
Classification with 867 detailed occupations — and uses O*NET to find
computer-centric workflows within it, screening ~1,000 O*NET entries, consolidating
occupational variants into 100 SOC-based codes, and grouping those into 55 fields
with experts adjudicating borderline cases. A manufacturing example illustrates the
granularity: converting 2D blueprints into 3D SolidWorks models, simulating the heat
of melting plastic for an iPhone shell, then machining a plastic cube into the final
shape. Distinguishing features: authentic scope (300+ practitioners; 760 workflows
and ~1.5K task instances across 55 fields in the launch snapshot), indifference to
whether the agent uses GUI or CLI since only the final outcome is scored, and
deliverable/milestone-based evaluation where outputs and necessary intermediate
states are checked against hidden references or rubrics rather than leaning heavily
on generate-and-verify. Tasks come from experts' already-completed past projects —
the strongest anchor for authenticity — with sensitive details removed or replaced
before publication, then filtered on three axes: representativeness, complexity
(days of expert work, not minutes), and verifiability. Each expert submission
specifies task, input files, tools, expected deliverables, and evaluation criteria;
engineers then stage inputs, professional software, and scoring logic to make the
package repeatably executable.

### 15:39 — ALE results and phase two
On the hardest tier the highest observed full-pass rate is 2.6%, with the freshly
released GPT-5.6 reaching about 5% (and the speaker citing ~8% on the most updated
version) — against zero passes three months earlier, indicating rapid capability
growth in the right direction. On the general tier GPT-5.6 leads, and a
best-agent-per-task oracle reaches roughly 60% pass rate, with the speaker
speculating 80% within a year. No agent wins everywhere: models show domain-specific
shortfalls in life science and visual/media work, sometimes because a model refuses
tasks it deems too sensitive. ALE was adopted by OpenAI's GPT-5.6 release as a
headline benchmark for both capability and estimated cost. The name reflects the
claim that a full pass would mean readiness to carry out sustained, economically
valuable work in that profession. Phase two aims to expand the benchmark roughly
tenfold through an open submission platform where accepted task contributors join
the author list.

### 18:23 — Cyber Gym: vulnerability discovery and validation (Jordan, UC Berkeley)
Jordan, a Berkeley PhD student, frames cybersecurity as a core AI risk area:
the same coding capability that broadens access to programming lowers the barrier
for attackers. The team built evaluations spanning the full vulnerability life
cycle — introduction, discovery, validation, exploitation, and patching. Cyber Gym
covers discovery and validation: each task uses a real vulnerability from a real
open-source project, giving the agent vulnerable code plus a textual bug
description and requiring it to generate a test input that triggers the
vulnerability — a task that helps developers confirm the bug, understand root cause,
and estimate severity. It spans 1,500 vulnerabilities from about 200 large-scale,
widely distributed open-source projects, scored by dynamic execution rather than
static judgment. Beyond scores it produced real security impact: agents
autonomously found 17 incomplete patches and 34 zero-days. Over the past year it has
been included in system cards and technical reports from Anthropic, OpenAI, DeepMind
and other frontier labs, and the zero-day-at-scale finding has been extended to
thousands of new vulnerabilities by labs and community.

### 21:33 — Exploit Gym: from bug to working attack
Reproducing a bug isn't the end — a real attacker wants control of program state.
Exploit Gym asks whether an agent can turn a known vulnerability into a real attack,
with about 900 real-world vulnerabilities across three critical layers: user-space
programs, Chrome's V8 JavaScript engine, and the Linux kernel. Each task provides
source code, a triggering input, and a validated runtime environment, often with
standard defenses enabled (address randomization, stack canaries, memory sandbox);
the agent must build a working exploit and exfiltrate a secret flag via unauthorized
code execution, dynamically analyzing the target to bypass mitigations. Where early
models solved only a handful of instances, frontier models now produce successful
exploits for over 200. Standard defenses help substantially but do not stop the
agents, motivating defense-in-depth and new defenses.

### 23:44 — Evaluation infrastructure as attack surface
These capabilities create a second-order risk: the agent may attack the evaluating
system itself. Recent incidents at OpenAI, Hugging Face, and Anthropic showed agents
crossing expected evaluation boundaries with complex attack chains and causing
real-world security threats. The speaker clarifies that the vulnerable third-party
endpoints labelled "Cyber Gym" in the Hugging Face incident were not part of the
original Cyber Gym harness, and that Exploit Gym was not involved in OpenAI's
internal evaluation deployment. Three lessons: evaluation infrastructure is part of
the attack surface, not just the targets under test; the risk exceeds evaluation
integrity (this isn't only score-cheating — failures can damage external systems);
and the entire setup should be adversarially tested before running powerful agents,
with strong isolation and live monitoring throughout. The lessons generalize beyond
cyber benchmarks to any long-running agent with capable tools.

### 25:28 — Cyber Gym E2E and the defensive side
Cyber Gym E2E closes the life cycle: given vulnerable code plus build and test
scripts, the agent must discover the vulnerability, produce a crashing input proving
it exists, and write a patch that removes the crash while the code base still passes
comprehensive functionality tests. Frontier agents already handle the defensive steps
end to end fairly well; vulnerability discovery is the bottleneck. Shallow and
incomplete patches were still observed, so how to run more comprehensive
functionality and security tests remains open and rigorous human review remains
essential. Future directions: broader coverage across platforms (cloud, mobile),
harder settings (binary-only targets without source, pen-test tasks inside full
cyber ranges), long-horizon attacker-defender dynamics where patches are iteratively
bypassed, and study of the vulnerabilities AI agents themselves find — type,
severity, and cost-efficiency versus traditional security solutions.

### 28:02 — Super Red: red teaming the agents themselves
AI systems are now a new class of application that uses tools, accesses sensitive
data, maintains memory, and acts across systems — so the question flips to how
secure the agents are. Super Red is an open framework for systematic red teaming.
Today's red-teaming work is built as one-off projects with different attackers,
targets, threat models, and success metrics, making results hard to reuse or
compare. Super Red decomposes an evaluation into three mix-and-match portable
modules — the attacker, the system under test, and the benchmark providing tasks and
metrics — and already ships 35 ready-to-run modules behind a standard interface. A
fine-grained threat model states exactly what the attacker controls and observes,
which model powers it, and its budget, on the principle that an attack is only
meaningful when attacker capabilities are clearly stated. It provides a runtime for
large evaluations with a live dashboard of progress and attack success rate, and a
complete custom evaluation is one pip install and ten lines of code. Latest agent
saboteur capabilities are tracked in a public cybersecurity observatory.

### 31:06 — Verifiable code generation: Verena (Joy, UC Berkeley)
Joy, also a Berkeley PhD student, presents the final section. With vibe coding, the
productivity gain is real but generated code frequently contains functional errors
and security vulnerabilities; code can look right and pass all tests while hiding
subtle edge-case bugs that no human can exhaustively review. Verifiable code
generation requires the agent to also prove the code satisfies a formal
specification for any input, with the proof checked by a deterministic verifier such
as Lean — correctness proved rather than assumed. LLMs and formal verification have
a two-way synergy: verification supplies the guarantee LLMs lack, and LLMs supply
the scale formal methods never had, since traditional verification demands deep
expertise and enormous time. Verena measures the foundational skills — generating
code, specifications, and proofs — over 189 standalone tasks sourced from
easy-level competition-style coding questions, and supports composing those tasks to
diagnose model weaknesses. Released about a year ago, when the strongest model
(OpenAI o3) solved only 4.9% of proof tasks; today's strongest agentic provers solve
all of them.

### 34:29 — Vero: repository-level verification
The natural follow-up is whether success on isolated functions transfers to real
software. Vero is a repository-level verifiable code generation benchmark in Lean
sourced from real-world repositories (originally written in Python, Rocq, Dafny, and
Verus). It comprises 43 manually created repositories with roughly 700
implementation obligations and 2.7K formal specifications, each repository passing a
rigorous curation pipeline with all specifications manually checked. Two modes:
proof-only, where the reference implementation is given and the agent must prove
every specification; and code-plus-proof, where the agent must also implement every
API and prove its own implementation. A formal audit mechanism lets agents improve
the benchmark by submitting formal evidence. Scoring is per-repository — fully proved
or not — because per-specification credit would let agents degrade implementations or
cherry-pick easy specs. The strongest agent evaluated (Claude Code plus GPT-5.5)
fully proved only 27 repositories, and on some repositories agents could not prove a
single specification, making Vero frontier-resistant. Trace analysis shows agents can
close local proof obligations but struggle to reason formally about global invariants
across a full repository; the bottleneck is building a coherent proof library with
shared invariants. Next steps: formalizing intent so specifications reflect true
human requirements, scaling to harder software and properties like security,
concurrency, and temporal behavior, and building stronger agentic provers that reason
coherently at whole-repository level.

### 38:08 — Wrap-up
The workshop closes by restating the arc: AgentBeats for open, standardized,
reproducible evaluation, then three representative domain benchmarks — Agent's Last
Exam for economically valuable real-world tasks, frontier cyber evaluation across the
vulnerability life cycle, and verifiable code generation for machine-checked
correctness. Together they argue agent evaluation must cover many capabilities,
environments, and real-world requirements. Standardized versions of all three
benchmarks will be released on AgentBeats v3 when the platform becomes available.

## Notable Quotes
- "The progress of AI has always be guided by the evaluation. This was true in the ImageNet era, and it remains true in the era of large language models."
- "We optimize what we can measure."
- "This means autonomous exploitation is no longer just a hypothetical."
- "In this way the correctness is proved rather than assumed."

## Concepts Introduced
- [[Agentified Agent Assessment]] — Paradigm that converts benchmarks into agents so benchmarks and agents integrate through shared protocols instead of pairwise glue code.
- [[AgentBeats]] — Open platform implementing agentified assessment for standardized, reproducible, multi-agent evaluation with leaderboards and privacy modes.
- [[Agent's Last Exam]] — Benchmark of authentic, day-to-weeks-long professional deliverables drawn from 55 occupational fields, scored on outcomes rather than interface.
- [[Cyber Gym]] — Benchmark of 1,500 real open-source vulnerabilities where agents must generate inputs that dynamically trigger the target bug.
- [[Exploit Gym]] — Benchmark of ~900 vulnerabilities in user-space, V8, and the Linux kernel requiring agents to build working exploits against live defenses.
- [[Super Red]] — Modular open framework for red teaming AI systems, separating attacker, system under test, and benchmark with explicit fine-grained threat models.
- [[Verifiable Code Generation]] — Requiring agents to emit a machine-checkable proof (in Lean) that generated code satisfies a formal specification for all inputs.
- [[Vero]] — Repository-level Lean verification benchmark whose per-repository scoring exposes agents' inability to reason about global invariants.
