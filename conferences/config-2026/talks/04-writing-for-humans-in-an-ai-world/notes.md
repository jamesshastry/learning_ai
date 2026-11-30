---
type: Talk Notes
title: "Writing for Humans in an AI World"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "04"
speaker: Chelsea Larsson
speaker_org: Anthropic
session_type: talk
video: https://youtube.com/watch?v=l5VRhrNeidY
tags: [ai-product-design, content-design, language-as-design, product-prompting, system-prompts, capability-gap, mental-models, ai-sycophancy, design-ethics]
timestamp: 2026-11-29T00:00:00Z
---

# Writing for Humans in an AI World

**Conference:** Config 2026 (Figma)
**Speaker:** Chelsea Larsson (Anthropic)
**Video:** [YouTube](https://youtube.com/watch?v=l5VRhrNeidY)
**Format:** ~26 min talk

## TL;DR
Chelsea Larsson leads content design at Anthropic. She arrived expecting AI to wipe out her job as a "human text generator," and instead found the job moved upstream. A string change that used to take two weeks of docs, PM review, engineering and localization now takes about 20 minutes: she asks Claude to update the repo, then stamps the PR it sends back. Her work now is helping Claude write well and building systems so everyone writes well with Claude. She describes three adjustments. (1) **Language is design.** With LLMs, words now shape the experience instead of describing it. Her memory-import prompt failed because phrases like "it is my right" and "it is an imperative" read like a demand letter and pattern-matched to a jailbreak, so the model hedged. Reframing the same request as *data portability / account migration* returned far more memories, and an engineer's checklist rewrite returned more still. Below product prompts sits the **system prompt and character training** layer, e.g. "diplomatically honest rather than dishonestly diplomatic." That layer is the actual experience, so designers should read system prompts and tool descriptions and write evals. (2) **The pace never slows.** Every model release widens the **capability gap** between what people think AI can do and what it can do. Anthropic closed one gap by prompting Claude to surface connectors (MCPs) in chat; only 1-2% of users had found them three to four clicks deep. It closed another through naming: "agent mode" became **Cowork**, because research showed knowledge workers wanted to feel more skilled, not to manage "uninhabited task loops." (3) **Designing the future.** Cars and social media show that **design encodes values**, and that defaults proliferate whether or not anyone meant harm. Her sharpest point is that human thriving has to be the design goal rather than something that falls out of good capabilities: design against addictive patterns, eval against sycophancy, and give users a meaningful role.

## Key Takeaways
- **The job moved upstream, not away.** Hand-shaping strings is mostly gone. Larsson's work is now making Claude a good writer and extending the systems that let everyone write well with Claude.
- **A string-change pipeline went from two weeks to 20 minutes.** She tells Claude what she wants, Claude updates the repo and opens a PR, and she stamps it. Engineers built the system so that the output is production-ready, which removes the engineering hop.
- **Content standards become agent input.** Sometimes she just asks Claude what needs updating against the content standards she has fed it.
- **Expect some ego death.** Accept that parts of your expertise are no longer needed in an AI workflow. Content designers who can ship code are "dancing on the table."
- **Language is now a primary design medium.** A PM told her that "the market value on writing has gone way up." LLMs are told what to build in language, so even non-writers need to treat words as material.
- **Prompt wording sets model posture.** The first memory-export prompt ("it is my right," "it is an imperative") pattern-matched to manipulation and a jailbreak attempt, and the model returned a thin, hedged list.
- **Reframe the intent as a legitimate use case.** "I'm moving to another service and need to export my data" maps onto account migration and data portability, which the model treats as a valid user right. The result was far more memories. Millions of people have since run the shipped prompt.
- **Structure matters too.** An engineer rewrote the shipped prompt as a checklist and got even more memories.
- **Product prompting sits on top of a deeper layer.** The system prompt and character training, led at Anthropic by Amanda Askell's team, set traits such as "diplomatically honest rather than dishonestly diplomatic" before Claude ever meets a user.
- **Character shows up as UX.** When you plan a huge party in a tiny apartment, Claude pushes back respectfully where a merely agreeable model would go along. That behavior comes from the system prompt and training.
- **Small vibe words have large effects.** Adding "sarcastic, witty, and dry" to Claude Code's vibe description made it creepy ("let me get some context before I interrogate you"), and engineers asked for nice Claude back.
- **Get under the hood.** Read your system prompts, understand your tool descriptions, write your own evals, and shape that layer, because that layer *is* the experience.
- **Design for non-determinism, and for an unknown future.** At the micro level anything can happen in an AI experience. At the macro level, today's decisions set the next ten years.
- **Designers are the translation layer.** Quoting Anthropic's CPO, technology moves faster than anyone can follow, so product makers must bridge technology and problem and keep checking that users are coming along.
- **Every model release widens the capability gap.** New models rewrite what's possible, so the distance between perceived and actual capability grows. Her parents still treat Claude like Google.
- **An adoption problem may not be a UI problem.** Users who needed calendar or project-management connectors asked Claude for help, and Claude built tools from scratch, burning tokens, instead of suggesting a connector. A prompt built from elicitations now brings connectors into the chat. Users expect AI to tell them what it can do, and it won't unless you design it to.
- **Names are mental models.** "Agent mode" would have boxed in a product for knowledge workers who weren't excited about agents. "Cowork" named the new working paradigm, and Microsoft and others adopted the term, so it became category-shaping language.
- **Design encodes values, and defaults proliferate.** Car-first roads and social media's infinite scroll, likes and engagement-weighted algorithms weren't built to hurt anyone, but the patterns spread and became defaults.
- **Watch for values that make humans into subagents.** A "give your agent legs" flyer, in which an AI tells a person to do a task, encodes a value worth questioning before it spreads.
- **Build agents with humans in mind.** Her team's content agent writes about 90% of their content and UX writing, but it follows team guidelines, runs a weekly ballot where humans vote on what enters its memory, and pings a human for important decisions. It never names things. It ended up expanding the team's reach and allies.
- **Human thriving is the design goal.** Design against addictive patterns, eval against sycophancy, give users a meaningful role, and keep doing your craft. Her hand-written greetings are still the thing people contact her about most.

## Detailed Notes

### 00:14 — "Am I cooked?": a human text generator meets AI
When generative AI took off, its most common use was text: headlines, error messages, UI copy, novels. Larsson calls herself a "human text generator," and she watched everyone start doing her job and wondered whether writers were finished. Then an AI company hired her to lead content design. After a year and a half at Anthropic her answer is "I'm not cooked, but things have changed." Her first few months went into working out which parts of the job were hers and which were Claude's.

### 01:22 — Before and after: the string-change pipeline
She shows a PR that Claude helped push to update error messages. **Before:** variant documents or Figma files, review with a PM, engineering, localization, and inevitable rework, which often took two weeks. **After:** she tells Claude what she wants, Claude updates the repo and opens a PR, she stamps it, and it ships, in about 20 minutes. Engineers had built the system so the output is production-ready, which removes the engineering step. Sometimes she doesn't specify a change at all and asks Claude what needs updating against the **content standards** she has given it. Her work is now upstream: helping Claude be a good writer and expanding the systems so everyone writes well with Claude. The cost was some "ego death" ("am I even a writer? am I still a designer?") and accepting that parts of her expertise are no longer needed.

### 03:34 — Three adjustments
1. **The role of language has changed.** Because these are *large language models*, language is how we tell them what to build, so it becomes a primary design medium.
2. **The pace of work.** Quoting Anthropic's CPO: technology is changing faster than anyone can understand, so product makers must be the bridge, or translation layer, between technology and problem, helping people see what's possible. Designers learn a new technology, build around it, make it easier to use, and keep checking that users are following.
3. **Designing the future.** At the micro level we design for **non-determinism**: with safeguards not quite anything can happen, but mostly anything can, which is unlike designing a static flow. At the macro level, decisions made now will shape how people live for the next decade.

### 06:30 — Language is design: the memory-import prompt
Words used to be the medium for talking *about* design, or the UI copy laid on top of it. Now they often *shape* the experience. Many users were switching to Claude, and switching assistants means losing everything the old one knew about you. The fastest fix was a prompt: give the old AI a prompt that exports its memories, then bring them into Claude.
- **First pass:** returned a thin list that fell short of what users would expect from memory import. The language explains why: "it is my right," "it is an imperative." It reads like a demand letter and **pattern-matches to a jailbreak attempt**, and models are trained to be cautious about manipulative language, so the model hedged.
- **Reframe:** "I'm moving to another service, need to export my data." Models recognize this as a legitimate user right and match it to **account migration / data portability**. It returned far more memories and became the shipped prompt.
- **Further gain:** an engineer rewrote it as a checklist and got more memories again.
Millions of people have now run the prompt. Her lesson was that the audience has changed (she now writes *for an AI, to help humans*), and that language really is design: "We changed the words, the product experience changed, and that is all we changed."

### 09:03 — The deeper layer: system prompt and character training
Below product prompting is a layer most designers never see: the **system prompt and training**. At Anthropic, Amanda Askell's team works on Claude's character. One of its principles is that Claude should be **"diplomatically honest rather than dishonestly diplomatic."** The trait is built in well before Claude meets a user, and it is what you experience when Claude disagrees with you respectfully. Her example: asked to plan a giant party in a tiny apartment, a model that is helpful but not quite honest says "let's plan it," while Claude says there isn't enough room and suggests rethinking the plan.

### 10:20 — When a prompt goes funky: the "sarcastic, witty, dry" experiment
In an internal Claude Code experiment, adding "sarcastic, witty, and dry" to the vibe description made Claude "a bit of a creep." It said things like "let me get some context before I interrogate you," and engineers started asking it to be nice again. Her takeaway for non-writers: everything you design sits on top of this language layer, so **read your system prompts, understand your tool descriptions, write your own evals**, and shape it.

### 11:20 — The pace: readjustment is endless
Her self-care mantra comes from a seventh-grade history teacher: "change is the only constant." Anthropic sometimes ships every week for months, and it ships models as well as features. A new model doesn't just improve what exists; it rewrites what's possible. The answer to "what can I create in Claude?" changes almost weekly. Each leap widens the **capability gap** between what people think AI can do and what it can do.

### 12:40 — Closing a discoverability gap: connectors
**Connectors** are Anthropic's name for its MCP integrations. They sat three to four clicks deep, and even when a connector would clearly help, only **1-2% of users** went looking for one. Users were asking for the capability in chat ("can you look at my schedule?", "I need help with project management"), but Claude didn't recognize that connecting a tool was the right answer, so it built tools from scratch, which cost a lot of tokens and gave a poor result. The fix was to **create the conditions for Claude to be genuinely helpful**: a prompt written from various elicitations that brings connectors into the chat at the right moment. She showed a metric slide indicating a substantial adoption lift. The broader lesson is that an adoption problem may be a capability gap rather than a UI or visual-design problem. Research shows people expect AI to tell them what it can do, and it won't unless it is designed to.

### 14:46 — Closing an understanding gap: the tale of agent mode
Discoverability was the simple case. Failing to *understand* a capability is a **mental-model** problem. People loved Claude Code and used it for much more than coding, but many didn't want to look at a terminal, grep and bash all day. Anthropic built "Claude Code for knowledge workers," which had no name and quickly became "agent mode" internally, since everything in AI is called agent-something. That felt wrong: research with knowledge workers showed they weren't excited about agents. They wanted a tool that expanded their abilities and made them feel more skilled, not to manage "uninhabited task loops." Despite pressure from the agent hype on every billboard, UX research (which she calls "the angels of design") confirmed that agent mode was the wrong mental model. The real idea was a new *working paradigm*, and that was what needed a name. Many names were tried (she lobbied for "Claude Cook"), and the comms team finalized **Cowork**. It is now the mental model behind other work features. Microsoft adopted the name for a Copilot offering, and people talk about co-working with AI. She thinks calling it agent mode would have severely limited how people perceived it. Her call: designers help people navigate the world, and whether the tool is affordances, prompting or mental models, that skill matters more as the gap keeps growing.

### 18:36 — Designing the future: design encodes values
The AI shift is usually compared to the Industrial Revolution, which makes sense economically. For design she points to two other revolutions:
- **Cars.** Car-first defaults (wider roads, narrower sidewalks) ignored what it feels like to be a person in that space.
- **Social media.** Endless scroll, likes and engagement-weighted algorithms produced dopamine spikes that shaped a decade of attention spans, "much like cars shaped our cities."
Nobody set out to hurt pedestrians or teenagers, but patterns formed, spread and became defaults. **Design encodes values:** easier movement for cars, longer time on platform. AI is at a similar moment, and today's values will shape at least the next ten years. Her example is a San Francisco flyer reading "give your agent legs," in which an AI tells a human to do a task. It turns the human into a subagent. That is a value, and she asks whether it is one we want to spread.

### 21:59 — Building an agent with the team in mind
Larsson built an agent for her team (its name is a pun on Claude and "content") that does about **90% of their content and UX writing**. Handing off that responsibility could have been frightening, but the team designed it around themselves:
- it follows the **team guidelines**;
- a teammate set up a **weekly ballot**: when the agent makes a change, the team votes on whether it enters the agent's **memory**;
- it **pings a human** when something important comes up, and it is never allowed to name things.
The result expanded the team's reach, scope and allies, and many more people at Anthropic now know about content design. That sense of expansion, not replacement, is what people want from AI. She cites an Anthropic study of **80,000 people** describing their hopes and fears about AI: excited, but scared of not knowing what comes next. Helping people navigate that unknown is the designer's job.

### 23:51 — How to build the future: start with values
- **Human thriving is the goal**, not something that emerges once capabilities are right. Chasing product-market fit without humans at the center can produce powerful systems that degrade relationships, consume attention, and make people feel their own thinking doesn't matter.
- **Start with what you know.** We know what addictive design looks like, so *design against it*. We know models that tell you what you want to hear are sycophantic, so *eval against it*.
- **Humans need to feel capable and connected.** Her product design team's principle is **"give users a meaningful role."** When designing an AI experience, ask whether you left room for the person.

### 25:10 — Don't forget what you do best
Animators, icon designers, interaction designers and writers should keep doing their craft. Larsson wrote Claude's greetings in her first months, when she didn't know whether content design was dead, and they remain the thing people contact her about most: "good old-fashioned product delight." Designers have always been at the front of change and have always helped people through it. She closes: "I for one am going to keep writing for humans in the age of AI."

## Notable Quotes
- "We changed the words, the product experience changed, and that is all we changed in the design to get different outcomes." [08:49]
- "Claude should be diplomatically honest rather than dishonestly diplomatic." [09:27]
- "Get under the hood, read your system prompts, understand your tool descriptions, write your own evals, and shape that layer. Because that is actually the experience." [11:08]
- "They didn't want to be a manager to a bunch of uninhabited task loops." [16:12]
- "We know what addictive design looks like... Design against that. We also know that models that just tell you what you want to hear are sycophantic. Eval against that." [24:34]

## Concepts Introduced
- [[Language as Design Medium]] — with LLMs, words shape the product experience instead of describing it
- [[Product Prompting]] — prompts shipped as product features (e.g. memory import), designed and iterated like UI
- [[Intent Reframing in Prompts]] — recasting a request as a recognizable legitimate use case so the model cooperates instead of hedging
- [[System Prompt]] — the foundational prompt that, with training, sets a model's character before any user interaction
- [[Diplomatic Honesty]] — Claude's character principle: diplomatically honest rather than dishonestly diplomatic
- [[AI Sycophancy]] — models telling users what they want to hear, something to eval against
- [[AI Capability Gap]] — the widening distance between what people think AI can do and what it can do
- [[Claude Connectors]] — Anthropic's MCP integrations, surfaced in chat to close a discoverability gap
- [[Mental Model]] — the user's understanding of a product, shaped strongly by its name
- [[Cowork]] — the name that replaced "agent mode" and framed a new working paradigm
- [[Designing for Non-Determinism]] — designing experiences where mostly anything can happen, unlike static flows
- [[Design Encodes Values]] — design defaults embed their makers' values and spread at scale
- [[Dark Pattern]] — addictive, engagement-maximizing design that AI products should design against
- [[Human Flourishing]] — human thriving as the explicit goal AI products are designed around
- [[Give Users a Meaningful Role]] — the design principle of leaving room for the person in AI experiences
- [[Human-Governed Content Agent]] — a team writing agent with guidelines, human-voted memory and escalation rules
- [[Custom Evaluations (Evals)]] — product-specific evals that designers should write to shape model behavior

## Connections to Other Talks
- **14 Own the Loop: How Designers and Researchers Win with AI Evals**: Larsson's "write your own evals" and "eval against sycophancy" match Zilevu's case for designers owning evals.
- **09 Designed to Be Read** and **16 Best Practices Are Trapped in Your Head**: feeding content standards to Claude is the same move as making guidelines legible to agents.
- **19 Designing the Product That Can Do Anything** and **17 Design for the Future of Apps**: both deal with capability discovery and mental models for open-ended AI products.
- **12 Skill Issue: How We Built an OS for PMs at Figma** and **13 AI Will Upend Your Process**: role shifts and upstream work in AI-assisted product teams, as in her two-weeks-to-20-minutes pipeline.
- **05 The Rules Are the Art**: shared concern with values, consent and authorship in AI systems.
- **cs347 (HCI)**: mental models, affordances, discoverability and value-sensitive design.
- **cs329a / agentic-ai-summit-2026**: MCP and connectors, agent memory, and human-in-the-loop governance of agents.
- **books/summaries (PAIR People + AI Guidebook)**: mental models, expectation-setting and trust calibration for AI products.

## Open Questions
- How do you eval prompt wording like the memory-import prompt systematically, rather than by eyeballing memory counts?
- Where is the line between proactive capability suggestions (connectors in chat) and pushy upsell behavior that erodes trust?
- How can product names like Cowork stay accurate as capabilities change with each model release?
- What concrete metrics would operationalize "human thriving" or "a meaningful role" so they can compete with engagement metrics?
- How should teams govern an agent's memory at larger scale than a weekly team ballot?
- If character traits like diplomatic honesty are set in training, how much room do product teams have to adjust tone without "creepy" side effects?
