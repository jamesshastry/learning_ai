---
type: Talk Notes
title: "Andrew Ng and Alfred Lin"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "28"
track: plenary
session_type: fireside-chat
video: https://youtube.com/watch?v=26a2jf1AXf8
tags: [agi-definitions, open-weight-models, regulatory-capture, ai-bubble, coding-agents, ai-and-jobs, moats, agency]
timestamp: 2026-08-13T00:00:00Z
---

# Andrew Ng and Alfred Lin

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Video:** [YouTube](https://youtube.com/watch?v=26a2jf1AXf8)

## TL;DR
Closing fireside chat between Andrew Ng (DeepLearning.AI) and Alfred Lin (Sequoia)
covering the deflation of AGI hype, the political fight over open-weight models,
bubble risk in the model layer versus inference demand, where the next agentic
value pools might sit, and why there will be no "AI job apocalypse." Ng argues
that the AGI goalposts were moved by commercial incentives (notably the
Microsoft/OpenAI contract definition of "50% of economically useful work"), that
open weights are if anything *safer* than closed weights, and that the battle for
open models has been won on social media but not in Washington. Both agree the
durable question for founders is moats: if a coding agent can replicate your
product in three months, classic SaaS economics break, and the winning patterns
are either genuinely hard deep tech or businesses that accumulate assets through
repeated cycles of fast-obsoleting products. On jobs, Ng's model is complement
economics — AI frees 30–50% of a role's time, the remaining work becomes more
valuable, and people broaden scope (back-end/front-end engineers becoming
full-stack; marketing coordinators becoming full-cycle marketers) — making
upskilling, not unemployment, the real bottleneck.

## Key Takeaways
- AGI timelines are definition-dependent: under the original "any intellectual task a human can do" bar (write a PhD thesis, drive a truck through a forest), Ng still thinks it is many decades away; under the "50% of economically useful work" bar we would have declared AGI decades ago as labor moved off farms.
- Ng attributes the softened AGI definition to a specific financial incentive in the Microsoft/OpenAI contract, which has since changed — and says the resulting reduction in AGI hype is a good thing.
- He says he was in the room two to three years ago when executives told regulators "frankly misleading, hyperbolic things about AI safety" to drive regulatory capture; open-source advocates flying to DC created broad awareness of those moves.
- His read: the sentiment battle over open weights is won on social media but *not* in Washington or state legislatures, so the defense cannot relent. He praised Jensen Huang's statement on open weights (Huang's first-ever X post).
- On bubble risk: Ng is confident there is "no practical ceiling" on inference demand and that built data-center capacity will be absorbed; his uncertainty is concentrated in the model layer, where intelligence-per-dollar-invested is a tough equation. He is "cautiously optimistic" but cannot rule out a bubble.
- Value pools mirror the internet: a horizontal information-discovery layer (ChatGPT and Gemini look hard to displace) plus verticals, where AI coding is by far the most valuable vertical so far, with data science and financial-services agent workflows following.
- Lin's framing for founders: the obvious "feed existing processes into AI" plays will get done by incumbents; the wins come from what is uniquely enabled by the new substrate — the mobile analogy being always-on connectivity, the camera, and GPS, which produced WhatsApp (international SMS cost), photo journalism, and location apps.
- No AI job apocalypse: the job most affected by AI is software engineering, and that market is healthy; Ng cites a recent Wall Street Journal report of large firms that expected AI-driven headcount reduction now hiring more. The challenge is upskilling, which is why he works on Coursera, Udemy, DeepLearning.AI, and the newly announced Learn Vector.
- Hiring signal: Ng's teams screen for high agency via behavioral interviewing (self-started weekend projects and cheap failures vs. "I did what my boss told me"), and he notes job descriptions are now literally asking for people who are "highly agentic."

## Detailed Notes

### 00:02 — Redefining AGI
Lin opens by asking whether Ng still holds his February claim that AGI is about
50 years away. Ng answers that the question is definitional: under the classic
definition — AI that can do any intellectual task a human can, including
spending five years writing a novel PhD thesis or learning in a few hours to
drive a truck through a forest — he thinks it is many decades out. Under the
"50% of all economically useful work" definition he says we would have declared
victory 30 to 50 years ago, when work shifted out of agriculture. He traces that
weaker definition to a financial incentive in the Microsoft/OpenAI contract to
lower the AGI bar, notes the incentive has since gone away, and says the
resulting decline in AGI hype is healthy.

### 01:42 — Open weights and regulatory capture
Asked about the open-model controversy and Jensen Huang's first-ever X post
defending open weights, Ng recounts being surprised by the intensity of the
attack on open-weight models two to three years ago, and explains the incentive:
if you spend billions training a model, an open-weight equivalent degrades that
investment. He says he personally sat in rooms where executives told government
regulators misleading, hyperbolic safety claims aimed at regulatory capture, and
credits the open-source community's trips to DC — Congress and the White House —
for creating broad awareness of those moves. His current read is that the
sentiment battle is won on social media but not in Washington or the state
houses, so advocates cannot relent.

### 03:38 — Open weights as a safety asset
Ng argues open-weight models look *safer* to him than closed ones and gives a
recent example: his team was running a security review of "open worker," an
open-source agent harness he released with Rohit Prasad. Frontier closed models
refused to cooperate past a certain point, so the team used open-weight models to
finish their own security review. He stresses he wants Anthropic and OpenAI to
succeed — joking he may be the only person who has worked for both Sam Altman and
Dario Amodei — but wants a path where those businesses thrive alongside a strong
open ecosystem so that there are no gatekeepers to AI.

### 04:52 — The venture case for open source
Lin agrees, framing open source as the historical mechanism that made internet
products cheap enough to build: without it, far more would cost more, take
longer, and be buildable only by a few companies. He credits open source for the
diversity of databases and browsers, and describes it for startups as a form of
distribution and of recruiting — a cheap way to demonstrate capability and pull
other developers in. His conclusion is pluralist: closed models have a place and
open models have a place, and the "open is less safe" objection was made about
open-source software too — you patch the holes, and in exchange you get up and
running fast.

### 06:56 — Bubble risk: inference vs. the model layer
Pressed on his comment about bubble risk in the model layer, Ng separates two
claims. The one he holds with confidence is that inference demand has no
practical ceiling — capital going into data centers will find use, and while some
people may lose money on overbuild, he rates that risk lower. The model layer is
where he is unsure: capital in is growing very fast, intelligence out is also
growing fast, and how that equation resolves he does not know. He is cautiously
optimistic there is no bubble but wishes he could rule it out. His supporting
argument for inference demand is agentic coding: penetration is very low today
while the speed and efficiency gains are obvious to users, so token demand should
grow vastly.

### 08:35 — Where the value pools are
Asked what could be as big as coding agents, Ng maps AI onto the internet's
structure: a horizontal information-discovery layer (Google/Bing then; ChatGPT
and Gemini now, in what looks like a hard-to-displace position) plus verticals
(Uber/Lyft, Travelocity/Expedia, retail). Among verticals, AI coding is the
single most valuable bucket so far. He adds that his team uses coding agents
heavily for data science work, and that his work with large banks surfaces many
useful agentic workflows in financial services — but says honestly he does not
know what the next category is.

### 10:13 — Building something that lasts a decade
Lin says it may be the best time ever to start a company, but flags the hard part
of accelerating change: what everyone discusses today was not discussed three
months ago, and will not be discussed three months from now — yet given compute
costs, founders raise substantial capital and need the company to last a decade.
His heuristic is that anything obvious will be built by incumbents and by many
others; the value is in the non-obvious. He uses mobile as the analogy: porting
the internet to mobile web/apps was not hard and everyone did it, so the durable
wins came from what the device uniquely added — always-on connectivity (messaging
and email exploding), the camera (everyone a photo journalist), and GPS. WhatsApp
won not by being another messaging app but by solving the cost of international
SMS. His critique of current pitches: taking existing contexts and processes and
feeding them into AI is obviously going to get done; nobody has pushed the
boundary on what is uniquely different in AI.

### 13:19 — New moats and disposable software
Ng picks up the moats question. If anything you build can be replicated by anyone
with a coding agent in three months, the traditional SaaS model of building
software and selling similar software for years has to change. He points to two
responses: analyzing which deep-tech capabilities are genuinely hard to
replicate, and a pattern he sees frontier labs already running — deliberately
building things that go obsolete in three to six months, where each short-lived
product accumulates some durable asset before dying, and the accumulated assets
compound into a more defensible moat.

### 14:33 — No AI job apocalypse
Ng calls the "AI puts 50% of people out of work and they riot in the streets"
narrative false, and links it to the same regulatory-capture fear cycle ("my
technology is dangerous; no, mine is more dangerous; regulate me harder"). He
cites a Wall Street Journal report from days earlier that large businesses which
expected AI to reduce labor are turning around and hiring more, and observes that
the job most affected by AI — software engineering, via coding agents — has a
very healthy market, with skilled AI engineers still hard to find.

### 15:59 — Complement economics and upskilling
His mechanism: when a back-end developer adopts a coding agent, perhaps 30–50% of
their time is freed, and the *complement* of the coding — the remaining work —
becomes more valuable. Freed-up people rise into broader scope, which is why he
no longer hires front-end or back-end developers, only full-stack. He expects the
same pattern in finance, marketing, HR, and administrative roles: a marketing
coordinator becomes a full-cycle marketer running campaigns end to end, doing the
data analysis and driving growth. The set of jobs where AI can do 100% of the
tasks — causing category collapse — will be very small. The real challenge is
upskilling, which is why he invests time in Coursera, Udemy, DeepLearning.AI, and
Learn Vector, announced that week.

### 18:00 — Problems don't run out
Lin adds the academic framing: every problem has a solution, and every solution
creates more problems, so we will not run out of problems. Two hundred years ago
80% of people farmed to feed themselves; automating that freed people to do other
things. Even if software engineers stop writing code, the ability to decompose
large problems into smaller ones and to choose which problems to solve remains
valuable. Ng agrees and adds a survey finding: software professionals are
confused about where to go and what to learn, and worried about learning things
that go obsolete in three months. He argues Silicon Valley's enormous effort on
accelerating AI development has an under-attended complement — accelerating human
development.

### 20:17 — Advice: agency, and building for fun
Asked what he would advise the audience 20 years after his own PhD, Ng first
corrects the credential list to include "father." He says this is the best time
ever to build: his teams can code faster with agents, yet their list of ideas
grows faster than they can deploy agents against it. Beyond technical skill, his
teams hire for high agency — people who don't wait to be told, who look around
and decide to do things safely and responsibly without asking permission where
none is needed. He notes job descriptions increasingly ask for people who are
"highly agentic." He screens for it with behavioral interviewing: contrast
someone whose last five years were "what my boss told me" against someone with a
string of weekend attempts, most failing and some working. He closes with his own
example — running Codex and Claude Code in parallel on the same prompt overnight
to see which did better, and kicking off another run in the car on the way over —
framing many very inexpensive failures as both fun and occasionally useful.

## Notable Quotes
- "There was a specific financial incentive to lower the bar for AGI, to make it easier to get there."
- "The battle for the sentiment of open weight models is one on social media, but it is not yet one in Washington, DC and in our state houses."
- "If whatever you build can be replicated by anyone with a coding agent in 3 months, then the traditional way of running SaaS businesses ... seems like that might have to change."
- "I see companies looking for people that are highly agentic."

## Concepts Introduced
- [[AGI Definition Drift]] — the gap between "any intellectual task a human can do" and commercially convenient bars like "50% of economically useful work"
- [[Regulatory Capture via Safety Narrative]] — using hyperbolic AI-danger claims with regulators to entrench incumbent model providers
- [[Open Weight Models]] — publicly released model weights, argued here to be both a hedge against gatekeeping and a practical safety tool
- [[Inference Demand Ceiling]] — the claim that there is no practical ceiling on inference consumption, so data-center buildout will be absorbed
- [[Coding Agent Moat Erosion]] — the collapse of software defensibility when a product can be re-created in three months by an agent
- [[Accumulating Asset Moat]] — deliberately shipping fast-obsoleting products that each deposit a durable asset that compounds into defensibility
- [[Complement Economics of Automation]] — when AI absorbs part of a role, the remaining complementary work rises in value and scope broadens rather than headcount collapsing
- [[High Agency Hiring]] — screening for self-directed builders who act without permission and learn from cheap failures
