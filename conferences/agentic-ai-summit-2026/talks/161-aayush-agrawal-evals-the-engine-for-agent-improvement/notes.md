---
type: Talk Notes
title: "Evals: The Engine for Agent Improvement"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "161"
speaker: Aayush Agrawal
speaker_org: Uber
session_type: talk
video: https://youtube.com/watch?v=UTcKagbKp4A
tags: [evals, agent-platform, tracing, observability, llm-as-judge, production-agents, voice-agents]
timestamp: 2026-08-13T00:00:00Z
---

# Evals: The Engine for Agent Improvement

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Aayush Agrawal (Uber)
**Video:** [YouTube](https://youtube.com/watch?v=UTcKagbKp4A)

## TL;DR
Aayush Agrawal, who manages Uber's agent platform, describes a year of work aimed at closing the gap between evals as a compliance checkbox and evals that actually change product direction. Teams across Uber were rationally deferring evals to chase product-market fit first, then getting trapped retrofitting them while trying to reconstruct why an agent broke; the platform's answer was to remove two specific friction points — turn tracing on in every environment from the first day of development, and push starter-kit evaluator recommendations directly to builders in Slack, phrased in terms they already understand like "tool contradiction" rather than "LLM judge." Just as important was a non-technical intervention: replacing the question "is your eval above 90%?" with "do you trust your evals, what did you change on your roadmap because of them, and how stale is your dataset?" A concrete payoff came from Uber's upcoming rider voice booking feature, where a 95%-plus offline eval hid a production problem that only surfaced as an abnormally high turns-per-session metric. The endpoint Agrawal is building toward is evals as an engine: traces feed automatically categorized failures, which are proposed as updates to the agent and its evaluators for teams to accept or reject.

## Key Takeaways
- The distinction that framed the whole talk: evals as a checkbox versus evals that actually change your product direction — Uber spent over a year making the latter possible for every agent team.
- Uber ships agents both externally (booking a ride by voice) and internally, all running on the Uber agent platform Agrawal manages, which handles infrastructure so agent teams don't have to.
- Teams universally said "let me ship the agent and think about evals later," which was rational for proving product-market fit but produced an endless loop of retrofitting evals and reverse-engineering failures.
- Intervention one: tracing turned on in every environment as soon as first development starts, so teams can build, "vibe with it," and ship while the history of behavioral change accumulates automatically instead of being retrofitted.
- Intervention two: using the agent's build context and documentation to derive starter-kit evaluators and push those insights to builders in Slack, translated into concepts builders already grasp — a builder may not know what an LLM judge is but does know what a tool contradiction is.
- Agent evals are not purely-engineering QA tests, so product and customer-facing teams need access; CLI experiences plus eval-managing skills democratized this enough that product teams could own the whole process.
- The narrative change was the part no tool could deliver: from "is your eval 90% plus?" to "do you trust your evals," "what did you change on your roadmap because of them," and "is your dataset five months old and out of date with your product?"
- Case study — rider voice booking: offline evals scored 95%+, but a production eval flagged turns-per-session far above average, revealing that a bystander saying "I want pizza" in the background while a customer booked a ride to SFO caused the agent to reroute toward the nearest pizza place.
- The fix required the agent to understand true intent and to have no-ops for audio it should not act on — findable only because both evals and product teams were in the loop.
- The next stage is evals as an engine: traces produce failures, failures get automatically categorized, categorized failures get proposed as updates to the agent and evaluators, and teams accept or reject — a continuous improvement loop rather than a static score.

## Detailed Notes

### 00:02 — Warming up the room with three questions
Closing out a full-day event, Agrawal acknowledges he stands between the audience and a beautiful Berkeley day, then runs three escalating show-of-hands questions: who took an Uber today, who has actually written an eval for an agent in production, and — the one to be proud of — did those evals tell you something that changed how you shipped your product. The third question is the thesis. The gap between an eval as a checkbox and an eval that changes product direction is exactly what Uber spent over a year trying to close for every agent team.

### 01:03 — The Uber agent platform
Uber ships agents throughout its ecosystem: external ones, such as booking a ride by voice, and internal ones. Powering all of it at enterprise scale is the Uber agent platform, which Agrawal manages. It contains a range of components designed so that agent teams don't have to worry about infrastructure. Evals are the component he focuses on for this talk.

### 01:31 — Why teams defer evals, and the two friction points
The pattern was consistent across teams: everyone wanted high-quality production agents, and everyone said "let me just ship the agent and think about evals later." Agrawal is careful to call this rational — teams were trying to prove product-market fit and find out whether the thing even worked. But the consequence was an endless loop of retrofitting evals afterward and struggling to determine why an agent broke. The platform team identified two friction points blocking earlier adoption and set out to make both frictionless.

### 02:10 — Friction point one: tracing from day zero
The starting point is tracing. Uber ensured that as soon as first development began, teams had tracing in every single environment. This gave them the foundation for everything else: they could build an agent, vibe with it, send it out, and have the full record of how its behavior changed over time already present rather than needing to be retrofitted later.

### 02:42 — Friction point two: starter-kit evaluators delivered in Slack
Even with data in hand, teams didn't know how to begin writing an eval — what to write, or where. The platform used the context of how each agent was built plus its surrounding documentation to work out the best starter-kit evaluators, then sent those insights directly to builders in Slack. Agrawal's framing of why this works is about vocabulary: a builder may not know what an LLM judge is, but does know what it means to have a tool contradiction, and can act on that.

### 03:20 — Getting product teams into the loop
Agent evals differ from traditional QA tests, which are purely engineering artifacts. Bridging that gap mattered because the teams closest to the customer — product and customer teams — needed to be able to understand them. CLI experiences democratized access, and by building skills that managed the eval, Uber found that teams could hand ownership of the entire process to their product teams.

### 03:47 — The narrative change no tool could deliver
The final intervention wasn't buildable. It meant changing what teams believed an eval was for. Uber shifted the questions it asked from "is your eval 90% plus?" to a different set: do you actually trust your evals; what have you changed about your roadmap because your evals told you to; and how quickly have you been able to update your datasets — is your dataset five months old and no longer matching your product? Agrawal credits this reframing with shipping products faster and catching issues much earlier in the product lifecycle.

### 04:24 — Case study: rider voice booking and the pizza interruption
The concrete example is rider voice booking in Uber, launching soon. Offline evals showed 95%-plus performance. But a production eval surfaced that turns per session were far higher than average. Investigating deeply revealed the cause: a customer trying to book a ride to SFO while someone in the background said "I want pizza," which the agent took as input and used to start rerouting them to the nearest pizza place. The remedy was to make the agent understand true intent and to have no-ops for audio it should not be listening to. Agrawal stresses this was only findable because both the evals and the product teams were in the loop.

### 05:09 — From evals as default to evals as an engine
He closes with the trajectory: Uber's interventions made evals the default, and the next stage is evals as an engine. Traces flow into failures, failures are automatically categorized, and categorized failures are proposed as updates to the agent and to the evaluators, with teams accepting or rejecting each proposal. That improvement feedback loop is what he sees as the real difference — between an eval metric that scores something you already know, and an engine that continuously improves agents against what the customer actually cares about. That, he says, is what makes each trip at Uber magical.

## Notable Quotes
- "The difference between having evals as a checkbox versus an eval actually changing your product direction, that's what we spent over a year at Uber trying to make sure that every agent team was able to do."
- "I don't know what an LLM judge is, but I do know what it means to have a tool contradiction."
- "We changed teams narratives from hey, is your eval is 90% plus to do you actually trust your evals?"
- "That's the difference between having an eval metric that's a score for something that you know versus an engine that helps you continuously improve agents tuned towards what the customer cares about."

## Concepts Introduced
- [[Evals as an Engine]] — a closed loop where traces become categorized failures that propose agent and evaluator updates for human accept/reject.
- [[Evals as Default]] — the platform posture of making tracing and starter evaluators present from day one instead of retrofitted.
- [[Starter Kit Evaluators]] — evaluator recommendations derived from an agent's build context and pushed to builders in Slack.
- [[Tool Contradiction]] — a builder-legible failure signal used in place of abstract eval terminology.
- [[Offline vs Production Eval Gap]] — the divergence where a 95%+ offline score masks a real failure only visible in production metrics.
- [[True Intent Understanding]] — a voice agent's ability to distinguish the user's actual request from incidental background speech.
