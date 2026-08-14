---
type: Talk Notes
title: "Startup Spotlight - Ludo Robotics"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "56"
speaker_org: Ludo Robotics
track: plenary
session_type: startup-spotlight
video: https://youtube.com/watch?v=lnB-nx2pzJQ
tags: [social-intelligence, robotics, vision-language-models, vla, tool-calling, agentic-systems, humanoid-robots, startup-pitch]
timestamp: 2026-08-13T00:00:00Z
---

# Startup Spotlight - Ludo Robotics

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Video:** [YouTube](https://youtube.com/watch?v=lnB-nx2pzJQ)

## TL;DR
Ludo Robotics, a research team split between Palo Alto and Seoul, pitches a
deliberately contrarian bet in robotics: rather than racing to improve physical
dexterity, invest in *social* intelligence and unlock value from the physical
capability robots already have. A robot that can walk, carry, and manipulate at
today's level — but that can also converse, read a household's social context,
and explain itself — could already walk dogs or pick kids up from school. The
team's first research product, Ludi 0.1, is an agentic system in which a 4B
parameter local vision-language model does perception and reasoning and then
dispatches tools: a VLA action tool for body movement, plus navigation, person
finding, pick/place, and speech. Two lab demos show the system handling a
socially-loaded errand (a husband correcting his wife's drink preference
mid-task) and a multi-part status check (water boiling, laundry done), with the
robot narrating why it is doing what it does. A natively multimodal
conversation-plus-action foundation model, Ludi 1.0, is promised later in the year.

## Key Takeaways
- The framing is a 2x2 of physical vs. social intelligence, and the claim is that
  robots today have **neither**. A physically smart but socially dumb robot is
  useful mainly in caged factory settings.
- Ludo's bet is the underexplored axis: hold physical capability constant, add
  social intelligence, and new consumer use cases (dog walking, school pickup with
  conversation) open up immediately.
- Ludi 0.1 is an agentic system, not a monolithic policy: a **4 billion parameter
  local vision-language model** handles perception and reasoning and chooses which
  tool to invoke.
- The **VLA is demoted to a tool**, not the controller — calling it makes the robot
  use its body (e.g. `place` as an input argument). Other tools cover navigation,
  looking up/finding people, pick and place, and speech.
- Demo 1 shows social context handling: asked to bring Chloe a Coca-Cola, then
  corrected ("her preference wrong, bring her Pepsi"), the robot re-plans, finds
  the recipient, places the can, and *explains attribution* — "Jake asked me to
  bring you this."
- Demo 2 shows multi-goal errand decomposition: check whether the water is boiling
  and whether the laundry is done, then return and report both results accurately.
- Tool traces are surfaced visibly during the demos, making the agent's plan
  auditable rather than opaque.
- Roadmap: **Ludi 1.0**, a foundation model natively designed to unify conversation
  and action in one model, targeted for release later this year. Hiring in both
  Palo Alto and Seoul.
- Team provenance cited as evidence: PUBG, PUBG Lite (described as the first AI
  agent that plays games with players over voice), a state-of-the-art speech
  language model at its size class, and coding-agent work.

## Detailed Notes

### 00:02 — Who Ludo Robotics is
The presenter opens by introducing Ludo Robotics as a startup building AI for
"socially intelligent robots," with a research team based in Palo Alto and Seoul.
Credibility is established through prior work: PUBG, one of the most successful
video games in history; PUBG Lite, pitched as the first AI agent that plays games
alongside players with voice communication; a speech language model claimed to be
state of the art among models of its size; and technology underlying coding agents.

### 00:42 — The two axes of robot intelligence
The core framing: robots can be smart physically or socially, and right now we
have neither. A physically capable but socially unaware robot is confined to
factory floors and cage setups — genuinely useful, but bounded. The interesting
inversion is to take robots at their *current* physical capacity — they can walk
around and carry things — and add strong social intelligence on top.

### 01:19 — Why social intelligence unlocks value now
With conversation, understanding of people, and a model of the surrounding social
situation, existing hardware becomes capable of things that matter: a humanoid
that walks your dogs, or picks your kids up from school, carries their heavy bags,
and has a fun conversation on the walk home. Everyone wants the top-right quadrant
where robots are smart in both dimensions, but if you must pick a path, Ludo has
chosen the path fewer others are taking.

### 01:55 — Ludi 0.1 architecture
The first research product is an agentic system for raising the social intelligence
of current robots. A 4 billion parameter local vision-language model sits at the
center, handling perception and reasoning and deciding which tool to call. The VLA
is one of those tools — invoking it makes the robot use its body. Additional tools
cover navigation and speech, so the robot can talk to people as a first-class
action.

### 02:31 — Demo 1: the drink errand
In a lab video, two people interact with the robot in different ways. A woman asks
the robot to bring Chloe a Coca-Cola; the robot agrees. A man doing the dishes
interjects that her preference is wrong and to bring Pepsi instead. The robot
re-plans through its tool stack — visible tool traces show VLA, looking up and
finding people, navigating, and picking up and placing — locates the recipient,
and uses the VLA action with a `place` argument to set the can on the table. It
then explains the provenance of the delivery unprompted.

### 03:36 — Demo 2: status check and a joke
A second clip: a user asks the robot to check whether the water is boiling yet and
whether the laundry is done, rather than walking to the kitchen herself. The robot
navigates to the kitchen, inspects both the pot and the washer, returns, and
reports the compound result correctly — laundry finished, water not yet boiling.
When the user muses about folding the laundry, the robot declines and jokes that
if the company closes its next funding round, it might be pretty good at folding.
The presenter highlights the joke as an instance of social behavior, not just task
completion.

### 04:17 — Roadmap and hiring
Everything shown is achievable with existing robot hardware plus Ludi 0.1. Next up
is a foundation model natively designed to fuse conversation and action into a
single model — Ludi 1.0 — slated for release later in the year. The team is
actively hiring in both the Palo Alto and Seoul offices.

## Notable Quotes
- "Robots could be smart in two different ways, physically smart, socially smart. Right now we don't have either."
- "Even with the current level of physical capacity, by giving them a social intelligence, we can enable much more interesting things."
- "Sorry, I can't help with the folding yet. If we close our next funding round, I might actually be pretty good at it."

## Concepts Introduced
- [[Socially Intelligent Robot]] — a robot whose differentiator is understanding people and social context rather than physical dexterity
- [[Ludi 0.1]] — Ludo Robotics' agentic system layering social intelligence onto existing robot hardware via a 4B local VLM orchestrating tools
- [[VLA as a Tool]] — architectural choice of demoting the vision-language-action policy to one callable tool under a reasoning VLM, rather than the top-level controller
- [[Physical vs. Social Intelligence Quadrant]] — the 2x2 framing Ludo uses to argue for prioritizing the social axis
- [[Ludi 1.0]] — planned foundation model unifying conversation and action natively in one model
