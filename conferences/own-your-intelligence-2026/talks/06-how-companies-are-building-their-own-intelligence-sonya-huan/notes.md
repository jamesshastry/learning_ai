---
type: Talk Notes
title: "How Companies Are Building Their Own Intelligence"
conference: own-your-intelligence-2026 Own Your Intelligence
organization: Sequoia Capital
talk_id: "06"
speaker: Sonya Huang
speaker_org: Sequoia Capital
session_type: keynote
video: https://youtube.com/watch?v=bMMv0bZzONg
tags: [sovereign-ai, open-weights, post-training, ai-strategy, evals, online-learning, enterprise-ai, build-vs-buy]
timestamp: 2026-08-24T00:00:00Z
---

# How Companies Are Building Their Own Intelligence

**Conference:** Own Your Intelligence (Sequoia Capital)
**Speaker:** Sonya Huang (Sequoia Capital)
**Video:** [YouTube](https://youtube.com/watch?v=bMMv0bZzONg)

## TL;DR
Sonya Huang opens Sequoia's "Own Your Intelligence" event — roughly 80 portfolio founders and AI leaders — with the case for **sovereign AI**: companies owning their intelligence "down to the weights," without external dependencies. She is careful to say this is *not* a call to abandon Opus or GPT; for coding agents, desktop work, and frontier APIs the closed models remain excellent. The argument is that sovereignty is a spectrum, and more companies are choosing to vertically integrate parts of it. Four forces drive the shift: **cost** (the more successful your AI product, the higher your AI COGS — so the most advanced deployers move first), **speed** (a small distilled model beats a large general one where latency is a P0, as in coding autocomplete and security), **performance** (new as of 2026 — open models tuned on your domain can now *beat* closed ones), and **controlling your own destiny**. Her framing meme: "not your weights, not your product." She argues the competitive battleground has shifted from the *application layer* to the **intelligence layer**, and that applied-research groups inside application companies — Harvey, Factory, Glean, OpenEvidence — are "the newest neolabs." She then lays out an opinionated four-step roadmap: **strategy** (decide what to own vs. rent, on cost/latency/performance/data-proprietariness), **team** (build a small de novo lab, don't shoehorn it into the existing hub-and-spoke AI platform team — Harvey's team is seven people), **legibility** (publish research; buyers are choosing an AI champion and need to discern who is sophisticated), and **technical roadmap** (strategy → evals → routers/harnesses → post-training → rarely mid/pre-training → online learning). She closes with a production-vs-development stack diagram: closed APIs are a *higher floor, lower ceiling*; owning the stack opens Pandora's box but is the only way to turn production data into compounding intelligence.

## Key Takeaways
- **Sovereign AI defined:** a sovereign is an independent state with total self-governance; sovereign AI is companies owning their own intelligence without external dependencies, down to the weights.
- **It is explicitly not "get off the closed models."** For coding agents, desktop work, and frontier-level APIs, closed model APIs are wonderful. The message is about vertically integrating *parts* of the product.
- **Sovereignty is not binary** — you are not 0% or 100% sovereign. The strategic work is drawing the line between owned and rented intelligence.
- **Four drivers of the shift:** cost, speed/latency, performance, and controlling your own destiny.
- **The cost irony:** the more successful your AI product, the higher your AI COGS — so the companies furthest along in AI deployment are the first to need their own models. For low/zero/negative-margin companies it is a must-have, not a nice-to-have.
- **Performance is the newest driver.** Last year you chose open weights when you *didn't* care about performance; in 2026, tuning on your own domain data can outperform closed models.
- **"Not your weights, not your product"** — the AI restatement of crypto's "not your keys, not your crypto." For a product to be truly yours, you need to control and custody your own weights.
- **The battleground moved from the application layer to the intelligence layer.** It is no longer only about who owns the product, UI, and go-to-market, but who can own and shape the intelligence itself. The product *is* the intelligence.
- **Application companies are the newest neolabs** — the hottest applied research is coming out of Harvey, Factory, Glean, OpenEvidence, and similar, spanning evals and benchmarks, harness engineering, and new fine-tuning techniques.
- **Own-vs-rent framework — four factors:** cost as a share of COGS, speed/latency (is it a P0?), performance on your domain, and how proprietary your training data is.
- **Worked examples:** coding *agents* are mostly rented (want strong out-of-the-box performance, latency isn't P0); coding *tab-autocomplete* is mostly sovereign (speed critical, call volume makes costs rack up); security companies own models for speed, performance, and bespoke post-training; bio companies own models because of proprietary data value.
- **Team design:** don't shoehorn sovereign AI into the existing hub-and-spoke AI platform team. This is not a platform-services capability — you want people playing offense at the frontier, not servicing other teams. Start small, start from scratch, consider making it a real lab. Harvey has published extensively with a team of seven.
- **Legibility is underrated.** A CEO's job (per Winston Weinberg) is both to drive substantive results *and* control the narrative. Every buyer is choosing their AI champion and hearing the same pitch repeatedly; publishing research with taste, doing excellent technical marketing, and having a branded research group is how you signal sophistication.
- **Technical roadmap sequence:** strategy → define evals → model routers and harnesses → post-training → (rarely) mid-training and pre-training → online learning from live customer data.
- **Evals are the unglamorous keystone** — not fun work, but the more you do up front the better positioned you are for everything after.
- **Frontier-level performance is now reachable by owning the stack**, largely thanks to very strong open-weight models (Kimi K3, GLM 5.2 named). Available weights are far more malleable than closed APIs: start near-frontier, then post-train, engineer the harness, and add online learning to exceed frontier on your domain. This is new for 2026.
- **Production stack = a harness on top of a model.** Alongside it sits a development stack (evals, data, online learning) that becomes far more important once you own the intelligence.
- **Closed stack = higher floor, lower ceiling** — you can get far with prompts, context, and your own evals, but you cannot turn production data into a better model.
- **Context is a major performance lever** with several flavors: vector databases (Turbopuffer), enterprise knowledge graphs (Glean), open-source connectors via MCP, and novel approaches like encoding context directly in the weights (Engram).
- **Post-training data comes in three named forms:** expert trajectories, synthetic data, and RL environments.

## Detailed Notes

### 00:00 — Framing the event
Huang opens to roughly 80 portfolio company founders and AI leaders. The event is designed as "half a rallying call and half technical how-to" — the agenda is deliberately stacked with high-substance technical talks and demos so attendees don't merely talk about building their own AI but learn how to get there.

### 00:37 — What sovereign AI is (and isn't)
A sovereign is an independent state with total self-governance; sovereign AI is companies owning their own intelligence without external dependencies, *down to the weights*. She immediately qualifies: this is definitively not a message to get off Opus or GPT. For coding agents, desktop work, and frontier-level APIs, closed model APIs are wonderful. The observation is that more and more portfolio companies want to build their own AI capabilities in *parts* of their products and vertically integrate toward owning more of the intelligence. Today's session is meant to equip companies starting down that path.

### 01:24 — Sovereign AI in the zeitgeist
The rhetoric escalated sharply in the preceding month, with Alex Karp and Satya Nadella speaking in support of companies owning their intelligence, and Jensen Huang leading a push to keep open-weight models available in the US — met with a near-unanimous wave of support. Her read: companies want to *own, not rent*, their weights, simply because intelligence is too core and fundamental a property to outsource.

### 02:02 — Centralized vs. decentralized intelligence
She frames two futures. In the centralized one, a single all-powerful AI powers a growing share of world GDP as a black box, absorbing all the data exhaust and data flywheels from the rest of the world. In the decentralized one, the whole world builds on a solid core, but each person and company builds their own intelligence on top — bespoke to their data, industry, personalization, way of working, and taste — so the ecosystem flourishes, individuality triumphs, and no single company swallows the rest. She calls the decentralized picture the far more optimistic view.

### 02:49 — The four reasons companies move
**Cost:** especially for low-, zero-, or negative-margin companies, sovereign AI is a must-have. The irony she highlights is that the more successful your AI product, the higher your AI COGS — so the companies most advanced in AI deployment are the first to go own their models. **Speed:** in domains like coding and security, a small distilled custom model can beat a large general one because speed matters so much. **Performance:** a relatively new driver — a year ago companies were not choosing sovereignty for better performance, but open models can now outperform closed ones on your domain. **Controlling your own destiny:** she credits Anthropic and OpenAI as genuinely good partners to the ecosystem, but notes companies increasingly want an independent set of legs to stand on.

### 04:11 — "Not your weights, not your product"
She invokes the DeFi-era meme "not your keys, not your crypto" — if someone else custodied your crypto, it fundamentally wasn't yours — and presents the AI version: **not your weights, not your product.** For a product to be truly yours, it's reasonable to think you need to control and custody your own weights.

### 04:45 — The race for the intelligence layer
Referencing a slide shown at AI Ascent about the race for the application layer — AGI labs pushing out from the model side, application companies pushing back from the user side, both racing to be the user-facing product — she argues a new dynamic is emerging. The battleground is increasingly not just the application layer but the **intelligence layer**: not only who controls the product, UI, go-to-market, and wrapping, but who can own the intelligence itself and shape better intelligence into the product. The product *is* the intelligence.

### 05:37 — Application companies as the newest neolabs
The hottest "neolabs," in her opinion, are the applied research groups inside application companies: Harvey, Factory, Glean, OpenEvidence, SemGrep, and more. Their research spans evals and benchmarks, harness engineering, new algorithmic techniques for fine-tuning, and much else. Returning to the centralized/decentralized frame, she calls the volume of innovation in the democratized-intelligence world wonderful to see.

### 06:25 — An opinionated four-step framework
Assuming the audience is bought in, how do you go zero → one → 100? She offers an opinionated framework and technical roadmap, twice flagging it should be taken with a giant grain of salt (every company differs; she notes she is not technical), but useful as a starting point. The four steps: **strategy**, **team**, **legibility**, and **technical roadmap**.

### 07:27 — Step one: own vs. rent
Sovereign AI isn't binary — you're not 0% or 100% sovereign — so a core part of strategy is drawing lines around which intelligence you own and which you're comfortable outsourcing. Four factors: **cost** (how significant is this line item in overall COGS), **speed/latency** (is it a P0?), **performance** (the interesting one — it used to be that you chose open weights when you didn't care about performance; now tuning on your own data may beat the closed models in certain domains), and **proprietary data** (how proprietary is the data you'd use to improve the model?).

Worked examples: in coding, *agents* are still mostly rented, because you want strong out-of-the-box performance and latency isn't a P0; *tab autocomplete*, by contrast, is speed-critical and called so frequently that costs rack up, so most autocomplete models now run on sovereign intelligence. She points to a cybersecurity company in the room that owns its models primarily for speed, performance, and the ability to post-train in very bespoke ways, and notes bio companies are moving to their own models because of the value of proprietary data in that space.

### 09:24 — Step two: assemble a team
She shows two profiles of lab leaders to make the point that there are multiple paths: Nico, from the research side (Apple, then Google Brain), and Alex, from the engineering side (multiple engineering roles at Microsoft, then Ramp). Which profile fits depends on whether your company's research will be more fundamental or more applied.

On org design, she is pointed. AI teams have traditionally been organized hub-and-spoke — a single platform team supporting many application product teams — and many companies are now shoehorning sovereign AI work into that platform team. She'd encourage people *not* to do this and to start from scratch, because this is fundamentally not a platform-services capability. You want people who can think on their feet, think on the frontier, and produce frontier-level research; it's a different flavor of work, and you want them playing offense rather than servicing teams. Small de novo teams have gotten very far — Harvey has published a great deal of research with a team of seven. Start small, start from scratch, consider making it your own lab.

### 10:54 — Step three: legibility
She calls this totally underestimated. Her guess is that many in the room are doing wonderful research internally that is not externally legible. Citing Winston Weinberg, she frames a CEO's responsibility as twofold: drive substantive results, *and* control the narrative and legibility around what you're building. Legibility matters especially for owning your AI stack because every buyer right now is choosing their AI champion — they're getting the same pitch over and over and trying to discern which vendor is sophisticated enough to take them to the promised land. Increasingly that means putting out your own research: excellent technical marketing, possibly a separately branded labs or research group, and publishing research with high taste.

### 12:02 — Step four: the technical roadmap
The rough journey she sees: set strategy; **define evals** — so important, unglamorous, not fun, but the more done up front the better positioned you are for everything after; then start playing with model routers and harnesses (some companies find out-of-the-box models suffice); then post-training, where others find strong performance gains; in rarer cases moving into mid-training and pre-training; and finally setting the machine up so live customer data creates a feedback loop where intelligence improves with every customer interaction. She encourages attendees to compare notes, since everyone is somewhere on this journey.

### 13:07 — Why frontier performance is now reachable
The beauty of owning the stack is that you can now drive frontier-level performance — a recent development, largely thanks to how good the newest open-weight models are (she names Kimi K3 and GLM 5.2). Because the weights are available, they're far more malleable than closed APIs: you start from a baseline already close to frontier, then with a good technical roadmap — strong post-training, prompt and harness engineering, online learning — you can reach *better than frontier* performance on your domain. She flags this as new for 2026 and a big part of why people are starting to think about owning their intelligence.

### 13:52 — The stack diagram: production vs. development
On the left is **production** — user-facing intelligence, the stack behind every token a user sees. She thinks of the production stack fundamentally as **a harness on top of a model**. Alongside it is the **development** stack: the tools and vendors you use to make your intelligence good.

In the closed-model ecosystem this is simple: foundation models like Opus and GPT, with harnesses that come out of the box. You can get quite far — building your own harnesses, prompts, context feeding, and evals — without collecting much data or training models. She characterizes this as a **higher floor but a lower ceiling**, because you cannot take your own online production data and use it to improve your intelligence.

### 14:55 — Opening Pandora's box
The moment you own your intelligence, the clean API call becomes training your own models. Instead of a single model API with good out-of-the-box performance, you choose an open-source base and do substantial post-training on top. For the harness, you choose among several open harnesses and then configure the harness, logic, tools, and context yourself, rather than taking an agent that just works.

As an aside she stresses that **context is really important to driving performance**, with several flavors: a vector database (Turbopuffer), an enterprise knowledge graph (Glean), open-source connectors via MCP, and novel approaches — she points to Dan Bierman of Engram, in the room, doing research on encoding context in the weights themselves.

The development stack becomes far more important when you own your AI: carefully monitoring evals to know how your intelligence measures up and how performance drifts in production; a lot of high-quality data to post-train for your domain — sometimes expert trajectories, sometimes synthetic data, sometimes RL environments; and finally online learning so intelligence improves with every user interaction.

### 16:35 — The agenda as a map of the stack
She closes by mapping the day's workshops onto that stack — deep dives into everything needed to build your own AI *other than pre-training*: Lin (Fireworks) on post-training; Harrison (LangChain) on harnesses and evals; Brendan (Mercor) on RL environments, synthetic data, and more; Trajectory on online learning; and Harvey bringing it all together with how they approach their entire AI stack and strategy — having announced Harvey Research the day before, with many of their technical partners speaking at the event.
