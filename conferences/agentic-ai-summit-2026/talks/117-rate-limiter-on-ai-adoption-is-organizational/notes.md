---
type: Talk Notes
title: "Rate Limiter on AI Adoption Is Organizational"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "117"
speaker: Sunita Verma
speaker_org: Ironclad
session_type: talk
video: https://youtube.com/watch?v=OtcmVTamHW8
tags: [enterprise-ai-adoption, organizational-change, ai-enablement, agent-frameworks, evals, code-generation-harness, process-design]
timestamp: 2026-08-13T00:00:00Z
---

# Rate Limiter on AI Adoption Is Organizational

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Sunita Verma (Ironclad)
**Video:** [YouTube](https://youtube.com/watch?v=OtcmVTamHW8)

## TL;DR
Sunita Verma, CTO of Ironclad and formerly 18 years at Google building AI at
scale, argues that enterprise AI adoption is stalling not because the technology
falls short but because organizations — their skills, processes, and culture —
are the binding constraint. She traces a nine-month case study at Ironclad:
noticing wildly divergent feature estimates between an "AI-pilled" engineer and
one treating LLMs as a chatbot, she chose to upskill the entire company rather
than accept a two-speed engineering org, running a 20-day education program
across engineering, product, and design before a December 2025 hackathon. When
building velocity still lagged in January 2026, she diagnosed it as Amdahl's
law: the untouched waterfall handoff process had become the new bottleneck, so
the fix was front-loading cross-functional specification before handing work to
agents. Ironclad now runs a company-wide agent framework, automated LLM-judge
evals against rubrics, and a homegrown code-generation harness — and a Fortune
customer that ran the same enablement program saw comparable acceleration.

## Key Takeaways
- The gap between engineers wasn't seniority or codebase familiarity — it was
  whether someone was "AI-pilled" and knew how to steer the technology versus
  using it as a chatbot while believing they had already mastered it.
- Natural-language interfaces hide incompetence: unlike mobile or cloud, where
  errors pushed back visibly and forced learning, LLMs let you feel fluent
  without validating outputs or outcomes.
- Enabling only engineers is myopic — it unblocks one function and creates
  bottlenecks elsewhere. Ironclad deliberately enabled engineering, product, and
  design simultaneously.
- Guiding principle: building AI and building with AI must not be a bespoke act
  for a halo set of people; the hard parts (outcome validation, eval harnesses)
  are pushed into shared tooling so everyone benefits at once.
- The 20-day pre-hackathon program: day one was CTO-taught classes on LLM
  fundamentals, context, in-context learning, prompt optimization, tuning, and
  evaluation; days 2–20 were one engineer per day presenting what they built and
  what broke, with momentum sustained in Slack.
- Fluency alone didn't move product velocity — Amdahl's law struck. The waterfall
  handoff (product research → UX → engineering) left engineers finishing fast and
  then waiting on product answers.
- The process fix mirrors under-specification of requirements: relevant people
  now convene early, debate, iterate, and memorialize the solution as a markdown
  or Notion page before handing the fleshed-out spec to an agent.
- Ironclad's agent framework is built on OpenAI's Agents SDK and Vercel's AI SDK,
  wired to frontier models plus their own tuned models, with continuous context
  optimization, memory management, and continuous evals.
- Automated evals use LLM judges feeding an evaluation agent that compares output
  against a rubric and iterates without engineers in the loop, running after
  code is built, reviewed, and checked in.
- They evaluated the Codex and Claude harnesses, found none met their bar, and
  built their own code-generation harness on Temporal: it spins up a VM with a
  near-production environment, generates and tests code there, and produces a
  review-ready PR. Product managers now code with it.
- Ironclad's product agents run real contracts carrying billions of dollars of
  value; nearly all Silicon Valley companies including the frontier labs are
  customers.

## Detailed Notes

### 00:02 — The Claim: Adoption Is Stalling for Non-Technical Reasons
Verma introduces herself as CTO of Ironclad, following almost 18 years at Google
building and deploying AI technology at scale across many use cases. Her thesis
for the next 10–15 minutes: enterprise AI adoption is not stalling because the
technology doesn't work or isn't there — it stalls on processes and culture. The
reason the room should care is that all the excellent research presented at the
summit has to deliver value, and the eventual users are the people inside the
thousands of ordinary companies around us. Otherwise it is all for naught.

### 01:37 — The Estimate Experiment
Nine months earlier, a month or two after joining Ironclad, she ran a deliberate
experiment during a feature discussion: she asked two different engineers for an
estimate on the same feature. The estimates diverged so far apart that it gave
her pause. Digging in, the differentiator was not seniority or codebase
familiarity. One engineer was AI-pilled — they understood how to use, work with,
and steer the technology. The other was using AI mainly as a chatbot while
believing they had already mastered it. She faced a choice: accept a two-speed
engineering organization that would only compound as the technology advanced, or
do something about it.

### 02:54 — Why People Overestimate Their Own AI Fluency
Stepping back, she asks why people feel they have mastered the technology when
they haven't. Her assertion is that with prior technology waves — mobile, cloud —
errors were obvious. The technology pushed back, and you knew you had to learn
what was going wrong before you could make progress. With AI, because the
interface is natural language, simply talking to it makes you feel you know what
you're doing, without realizing that the outputs and outcomes still need to be
validated. It demands a very different mental model. Even if the summit audience
already knows this, there is a huge workforce that does not, and adoption depends
on reaching them.

### 04:07 — Enable Everyone, Not Just Engineers
From conversations with many large companies, including Fortune 500s, she found
most say they will "enable our engineers." She calls that myopic: enabling one
function creates bottlenecks elsewhere in the organization. Ironclad's deliberate
choice from the start was to enable everyone simultaneously — engineering,
product, and design getting enabled together — even though some already
AI-fluent people felt they didn't need it. The goal she set was a company where
building AI and building with AI is not a bespoke act reserved for certain
people. Three principles followed: no halo group dragging everyone else along;
the hard parts (outcome validation, evals, eval harnesses) delivered through
shared tooling so everyone benefits at the same time; and not a world where only
top people get to use AI — everybody has to and will.

### 05:41 — The 20-Day Program Before the December 2025 Hackathon
Three months into the company, she leveraged an upcoming December 2025 hackathon
as a forcing function, wanting the team to arrive prepared and produce AI-built
outcomes. She created a 20-day skill-building program run across the whole
organization ahead of it. On day one she personally taught classes — open to
anyone in the company — on LLM fundamentals, how LLMs work under the hood, how to
think about context, in-context learning, prompt optimization, tuning, and
evaluations. For the remaining days, one engineer per day presented what they had
built with the technology, how they built it, what problems they hit, and what
they learned. Momentum was kept alive through Slack channels and impromptu
engineer-organized get-togethers. The hackathon drew huge participation and
people built capabilities she hadn't believed the team could produce.

### 07:38 — January 2026: Fluency Achieved, Velocity Missing (Amdahl's Law)
By January 2026 the company was fluent, but feature development did not take off
at the rate she expected. Experimentation was there; shipping in the product was
not. Her diagnosis was Amdahl's law: you upgrade one part of the process and the
parts you didn't touch become the bottleneck. Every function was building AI and
building with AI, but the process hadn't shifted at all — still a waterfall model
where product did research, handed off to UX, then to engineering, where
engineers finished quickly and then spent most of their time waiting on answers
from the product team.

### 09:14 — Education as Infrastructure and the Process Shift
The remedy had two halves. Education-as-infrastructure meant a shared lexicon,
shared tooling, harnesses, and common systems for context management, RAG, and
memory, with all organizational memory consolidated into a single system. The
more interesting half was the process shift: relevant people now come together
early, discuss and debate the problem, converge on and iterate a solution, and
memorialize it as a markdown file or Notion page. She links this to Professor
Ion's talk from the previous day on why AI outcomes fall short of expectations —
under-specification of requirements. Fleshing out requirements up front, before
handing work to an agent to execute, has produced clearly better outcomes; she is
careful to say they aren't perfect at it, but specifying constraints, boundaries,
and the solution space before invoking an agent visibly helps. Third, they built
tools and guardrails — code review agents plus many custom skills — so agent
output on the coding side meets company quality standards and nobody has to
wonder whether their agent is doing the right thing.

### 11:34 — The Agent Framework
Where the company stands now (eight months past the January snapshot): a
company-wide agent framework, presented as a deliberately simplified cartoon
diagram with deep technical details omitted. It lets anyone create an agent very
quickly, built on the Agents SDK from OpenAI and the AI SDK from Vercel,
connected to all the frontier models. They have also started tuning their own
models, some of which are hooked up behind these agents. Surrounding
infrastructure covers continuous context optimization, memory management,
continuous evals, and prompting.

### 12:39 — Automated Evals with LLM Judges
Evals, she notes, tend to be one of the under-specified and under-invested parts
of these systems. Ironclad runs automated evals across large parts of the system:
LLM judges evaluate agent output, then pass it to an evaluation agent that
compares against a rubric and keeps running continuous evals until the result
converges on the rubric — with no engineer in the loop. Once something is built,
reviewed, and checked in, it enters this evaluation process automatically.

### 13:23 — Building Their Own Code Generation Harness
They evaluated everything available, including the Codex harness and Claude's
harness, and found none matched what they wanted. So they took those as
benchmarks and some open-source projects as substrate and built their own code
generation harness on top, using Temporal. Anyone — product managers included,
because it is now so easy to do the right thing — can give the harness a job:
a UI, a backend service component, or any other code. The harness spins up a VM,
sets up an environment almost equivalent to production, generates the code there,
tests it there, and produces a review-ready PR for a human or a review agent. The
web interface is shown with colors deliberately weakened to obscure proprietary
detail; it is in dogfood and producing very good results.

### 14:54 — Product Impact and Company-Level Results
Ironclad is a commercial legal tech product; almost all Silicon Valley companies
are customers, including the frontier labs. Many agents live inside the product
today, running real contracts carrying billions of dollars of value. Engineering
statistics show execution velocity in a very different place than a year ago —
she flags that the drop at the end of the curve is incomplete data, not a
regression.

### 15:41 — The Program Generalizes, and Education as the Adoption Barrier
One Fortune-list enterprise customer reached out asking to run the same program.
It hadn't been designed to run externally, but they supported the customer
anyway, and outcomes were very similar, with the customer seeing acceleration on
their side too. She closes by connecting to Andrew Ng's fireside chat from the
prior day and his worry about the lack of investment in education by people
building AI becoming a barrier to adoption — offering Ironclad's experience as a
supporting data point that education is an essential component of getting AI
deployed in enterprises.

## Notable Quotes
- "The adoption of AI in enterprises is not stalling because the technology is not working or is not there. It's stalling because of other reasons. And one of the other reasons tends to be processes, culture and so on."
- "Because the interface is natural language. Just by talking to it, you sort of feel you already know what you're doing without realizing that the outputs need to be validated."
- "You update one part of the process but now the parts of the process that you didn't touch actually become the bottleneck."
- "We want to make sure we are a company where building with AI and building AI is not a bespoke act for certain people."

## Concepts Introduced
- [[Organizational Rate Limiter]] — the thesis that enterprise AI adoption is bounded by skills, process, and culture rather than model capability
- [[AI-Pilled Practitioner]] — someone who understands how to steer and validate AI systems, as opposed to treating an LLM as a chatbot
- [[Education as Infrastructure]] — treating shared lexicon, tooling, harnesses, and consolidated organizational memory as first-class platform investment
- [[Amdahl's Law for Organizations]] — speeding up one function only shifts the bottleneck to the untouched parts of the process
- [[Front-Loaded Specification]] — cross-functional early convergence on a written spec before handing execution to an agent
- [[LLM-Judge Eval Loop]] — automated evaluation where LLM judges and an evaluation agent score agent output against a rubric without human involvement
- [[Code Generation Harness]] — an internal system that provisions a production-like VM, generates and tests code, and emits a review-ready PR
