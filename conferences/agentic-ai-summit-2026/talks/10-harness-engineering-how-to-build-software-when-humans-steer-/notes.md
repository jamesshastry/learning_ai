---
type: Talk Notes
title: "Harness Engineering: How to Build Software When Humans Steer and Agents Execute"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "10"
speaker: Ryan Lopopolo
speaker_org: Agentic Google Cloud Platform
track: plenary
session_type: talk
video: https://youtube.com/watch?v=kJXtLXMA4eo
tags: [harness-engineering, capability-overhang, agent-autonomy, context-engineering, human-agent-collaboration, agentic-software-development, organizational-design]
timestamp: 2026-08-13T00:00:00Z
---

# Harness Engineering: How to Build Software When Humans Steer and Agents Execute

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Ryan Lopopolo (Agentic Google Cloud Platform)
**Video:** [YouTube](https://youtube.com/watch?v=kJXtLXMA4eo)

## TL;DR
Lopopolo argues we are living in a "capability overhang": today's models are far more intelligent than they are able to act on, not because of raw ability but because they lack the tools, context, guardrails, coaching, and trust needed to side-effect safely into a real organization. Closing that gap is what he calls *harness engineering* — the human work of constructing the environment around the agent rather than writing the code itself. He backs the claim with a lived experiment: since June 2025 neither he nor anyone on his teams has written code, because writing code is not a permitted activity — the only permitted activity is getting the agent to do the job. The talk's central design frame is three near-term scarce resources (human time, model context window, and both human and model attention) and a ruthless self-improvement loop in which humans track what they keep doing manually and engineer it away, permanently accruing autonomy to the agent. The recurring analogy: building good parallel agentic systems is the same problem as building good organizations and onboarding new hires who don't yet know what "good" looks like here.

## Key Takeaways
- **Capability overhang is the core diagnosis:** holding the model and its harness constant, models are already more capable than their ability to side-effect into the world; they don't know what local and global good looks like to their operators, and lack the context for full autonomy inside the organizations where they're deployed.
- **The speaker stopped writing code in June 2025** and made it a non-permitted activity for his entire team; the only permitted work is getting the agent to do the parts of the job that need doing.
- **When models were weaker (June–July 2025), the method was recursive decomposition** — "double-click" into a task repeatedly until you bottom out on something the model can actually do, then reassemble upward. Each pass permanently accrues capability to the agent, and teams collaborating on one shared agent capture the best parts of everyone.
- **Implementation is now abundant, so scarcity moved elsewhere.** Code is effectively free to produce; what remains scarce is whatever makes an agent cohere over long timelines. You still can't say "make me a billion-dollar business" and get something coherent out the other end.
- **Three near-term scarce resources frame all design:** (1) human time, (2) model context window, (3) human *and* model attention.
- **Human time scarcity mirrors classic org design** — platform teams and central dashboards exist to concentrate scarce human labor into high-leverage artifacts, and the same constraint holds for agents.
- **Longer context windows and better auto-compaction won't solve coherence** over long-horizon work within a single trajectory; that must be designed around.
- **Practical heuristic: more than three interventions in a run means the run is going badly.** Sometimes he lets it fail anyway, to learn where the agent lacked the right context, then back-propagates that learning into the provisioned environment so the next reroll pulls the right context just in time.
- **Harness engineering = surfacing non-functional requirements + curating context.** Onboarding a generally capable human who doesn't know your local standards is the same problem as harnessing an agent; you constrain the latent and physical space the machine is permitted to explore.

## Detailed Notes

### 00:02 — Framing and disclaimer
Lopopolo opens with a personal update — as of two weeks before the talk he is at Google — and offers the standard disclaimer that the views are his own and not spoken on behalf of Google. He then backs up to define terms before diving in.

### 00:30 — What harness engineering is
Harness engineering is defined as a mindset: even with the model and its containing harness held constant, we are in a *capability overhang*. Models are far more capable and intelligent than they are able to side-effect into the world. Two specific deficits are named: they don't know what local and global good looks like to their operators, and they lack the context needed for full autonomy inside the organizations where they're deployed. The human role is stewardship — supplying tools, context, guardrails, coaching, and trust so the agent can fulfill the fullness of the job we want it to do.

### 01:24 — Not writing code since June 2025
He explains his credibility for the claim: more than a year ago he believed the earliest reasoning models were capable of doing his full job, and he put his money where his mouth was by simply not doing his job starting June of the prior year. He has written no code since, and neither has anyone on his teams — it is not a permitted activity. The only thing humans are permitted to do is get the agent to do the parts of their job that need doing.

### 01:58 — Recursive decomposition and accrued capability
Back in June–July 2025 the models were substantially less capable and this was a much harder proposition; he could not, for example, get a model to read Slack and respond to pages on his behalf, because the tool usage and complex orchestration weren't there. The method was to "double-click" into a task repeatedly until bottoming out on something the model could actually do, then pop back up the stack reassembling those capabilities. Crucially, the value accrued is *permanent* — the agent's ability to reliably and safely side-effect into the world improves and stays improved. When teams of people collaborate on a single agent this way, the agent captures the best parts of everyone. This, he says, is what he means when he says the way we build software has changed.

### 03:01 — Abundant implementation, scarce coherence
Code is free to produce now; models spike very highly on code production. But in a world where implementation is abundant, a few scarce areas still demand continued investment so the agent can cohere over long timelines. Even with today's advanced models, "make me a billion-dollar business" does not yield something coherent — he notes wryly that agents are still struggling to operate vending machines. Human expertise in human-agent systems exists precisely to constrain the regions of latent and physical space the machine is permitted to enter, so that work tracks continuously in the right direction. He poses the open question of what it means to continuously evolve an artifact — a code base, a Word document, or a Confluence-sized wiki of an organization's knowledge.

### 04:04 — Scarce resource 1: human time
The first of three near-term scarce resources is human time, which he calls foundational to how organizations have been built. Platform teams and central dashboards are attempts to concentrate a scarce pool of human labor into high-leverage things that empower an organization; the same constraint holds with agents. His prescription is ruthlessness about time tracking: humans must identify what they find themselves repeatedly doing — going back and forth one-on-one with an agent to build a plan, reviewing code, rejecting slop — and then engineer it so they no longer have to do it. This self-improvement loop steadily increases the autonomy of the agent side of the system, permitting more complex, more autonomous, and more parallel work over time.

### 05:24 — Scarce resource 2: context window
The model context window is a foundational limitation of what it means to assemble a model. Context windows may grow and auto-compaction may improve, but coherence over long-horizon work within a single trajectory remains something you must actively design around rather than wait out.

### 05:45 — Scarce resource 3: attention
Both human and model attention are constrained — a necessary fact of the world — which means the way tasks and work are structured must account for the ability of humans and models to focus and avoid scattering attention across many competing concerns. His operational heuristic: if he needs to intervene more than three times with an agent, he's probably going to have a bad time. Sometimes he lets the bad run continue anyway, in order to learn where the agent failed to account for what was needed, then back-propagates that reflection into the environment he provisions for the agent — so that on the next reroll the agent pulls the right bits of context just when it needs them.

### 06:42 — Agentic systems as organizational design
He closes by returning to the analogy: building good parallel autonomous agentic systems keeps reducing to the question of how to build good organizations, because the principles for empowering humans in a complex organization apply to empowering agents. Onboarding is the sharpest case — you hire generally capable humans who nonetheless don't know what good looks like in your context. Surfacing the collection of non-functional requirements that constitute good local work is, he says, the name of the game of harness engineering; curating context in the background and via tools to constrain the agent's ability to work is what chasing a well-constructed agent harness means.

## Notable Quotes
- "The models are far more capable and far more intelligent than they are able to side effect into the world today."
- "I haven't written any code since then and neither have anyone who are on my teams. It's just not a permitted activity."
- "They are still struggling to operate vending machines, so I hear."
- "If I find I need to intervene more than three times with an agent, I'm probably going to have a bad time."

## Concepts Introduced
- [[Harness Engineering]] — the discipline of building the tools, context, guardrails, and coaching around a model so it can act safely and usefully in a real organization.
- [[Capability Overhang]] — the gap between how capable models already are and how much they can actually side-effect into the world.
- [[Agent Harness]] — the curated environment (tools, background context, constraints) that bounds where an agent is permitted to operate.
- [[Scarce Resources in Human-Agent Systems]] — human time, model context window, and human/model attention, the three near-term constraints that shape task design.
- [[Ruthless Time Tracking Loop]] — the self-improvement practice of identifying repeated human interventions and engineering them away to accrue agent autonomy.
- [[Context Back-Propagation]] — reflecting a failed agent run's missing context back into the provisioned environment so the next reroll succeeds.
