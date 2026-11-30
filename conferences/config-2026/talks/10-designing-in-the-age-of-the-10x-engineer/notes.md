---
type: Talk Notes
title: "Designing in the Age of the 10x Engineer"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "10"
speaker: Andy Zhang
speaker_org: Google
session_type: talk
video: https://youtube.com/watch?v=4fZ3CeFu954
tags: [ai-workflow, prototyping, design-engineering, dogfooding, agent-skills, design-quality, curation, feedback-loops, google-antigravity]
timestamp: 2026-11-29T00:00:00Z
---

# Designing in the Age of the 10x Engineer

**Conference:** Config 2026 (Figma)
**Speaker:** Andy Zhang (Google; design engineering lead, Google Antigravity)
**Video:** [YouTube](https://youtube.com/watch?v=4fZ3CeFu954)
**Format:** ~21 min talk

## TL;DR
Andy Zhang leads design engineering at Google Antigravity, Google's agentic development platform. His argument is that agents make code cheap, and teams can spend that cheapness in one of two ways: **launch earlier, or raise quality**. He pushes for quality. On a time-versus-cost map of design tools (inspiration boards, napkin sketches, mockups, hand-written prototypes), the old quadrant of fast, cheap tools that could actually *verify* an idea was empty. Agents now fill it. Because quality is "the accumulation of many, many great decisions" (hamburger menu or tabs, borders or shadows), cheap prototypes become the way to answer those design questions. Prototypes also become **recyclable**: an agent can read past prototype code and carry its learnings forward, so a green-lit prototype is no longer thrown away and rebuilt from scratch. He lays out three **starting points** for prototyping: from scratch for blue-sky concepts, an isolated **prototyping playground** with reusable building blocks and agent skills, and **forking production**, which starts from the product's ceiling but needs guardrails. At Antigravity, features climb a **dogfooding ladder** (team, wider Google, all of Google, public) through an active feedback channel. His sharpest point is about curation. He built an interactive agent-graph interface that worked and looked cool, asked himself whether he would actually use it, said no, and dropped it. "Most code should just not make it to the user." Design quality is measured by which version you said yes to and how many you said no to, and you can't hand that decision to an AI that cannot verify how something *feels* to users.

## Key Takeaways
- **Code is cheap now, so choose what to spend the speed on.** Faster building lets you either launch earlier or iterate toward higher quality. Zhang argues design teams should deliberately choose quality.
- **The time-cost tool map had a hole.** Plotting design tools by speed and cost showed that quick, cheap options (inspiration, napkin drawings, whiteboards) stay "in the imagination" and can't give concrete confidence. Fast and big AI models now fill the quick quadrant with something you can actually test.
- **Agents democratize "the magic of code."** Anyone can bring an idea to life through an agent. The bigger opportunity is not that designers ship more code but that they can use it to **raise design quality**.
- **Quality is accumulated decisions.** Each question (sidebar or header, nested dropdown or modal, blue or green, glass or not) is trivial alone. Quality comes from getting many of them right, and cheap prototypes are the best tool yet for that.
- **Prototypes are recyclable.** Before AI, a prototype that won CEO approval was useless afterward, and the code was rebuilt from scratch with learnings lost in translation. Now agents can reference past prototype code and pick up the decisions embedded in it.
- **Recycling raises the design ceiling.** You iterate privately, cross a line where you are ready to share, gather feedback, and repeat. This can happen locally, in a light environment, or gated in production.
- **Antigravity runs on dogfooding.** Every feature is prototyped, shipped internally, and critiqued in a very active dogfooding channel, then fixed, tweaked, or scrapped.
- **Graduation is gradual.** A promising feature moves from the team to larger groups at Google, then all of Google, and only then to the public.
- **Pick the starting point that fits the question.** From scratch suits conceptual or blue-sky questions. A playground suits experiments that reuse existing building blocks. Forking production suits realistic, gated tests with real users.
- **From scratch doesn't have to mean a website.** His examples: syncing agent-generated diagrams into FigJam so answers come back as visuals instead of paragraphs, and a texting prototype that replays each keystroke with its original timing, which taught him he types slower than he thought.
- **Invest in a prototyping playground.** It is an isolated environment that starts at a quality baseline and supplies building blocks. Antigravity sets aside time every two weeks to prototype wild ideas that test what agents can do.
- **Skills speed up a playground.** He cites a Notion designer's playground with a deploy skill, a brainstorm skill, and a sub-agent that syncs work to a Figma design and checks that the build matches it.
- **Prototyping off production starts at the ceiling.** Production should already be the best version of the product, so improving the feel there raises the real product directly. It needs setup (dev environment, credentials, the right data, protecting prod data) plus internal gating, regression guardrails, or a handoff to an engineer who reuses the prototype.
- **Good design comes from curation.** Most code should never reach users. Many prototypes stay in dogfooding forever and many never get that far. Only the best features should graduate.
- **Seeing a flow and feeling a flow give different feedback.** Mockups show a flow, but working prototypes let people feel it. That kind of feedback used to be too expensive to collect. Now you can cheaply ask anyone how something feels.
- **Use this checklist on your prototyping process.** How reusable are your building blocks? How fast is setup? How easy is the loop of gathering feedback, updating, and gathering more? Do you have agent skills that speed it up?
- **Tools are only as strong as your vision, craft, and understanding.** His proudest projects never came from one brilliant idea or a one-shot agent result. They came from deep understanding of users built through repeated feedback, which now takes days rather than months.
- **Don't let AI decide what it can't verify.** AI and your users are different. Without a good prototyping process you have no compass for design quality.

## Detailed Notes

### 00:00 — Speaker background
Zhang leads design engineering at **Google Antigravity**, an agentic development platform for managing agents, building software, and automating workflows. It also has an IDE for working closer to the code and a CLI for managing agents in the terminal. His job is to raise the design floor and define processes so that what ships is something the team is proud of. He has worked as a PM, a designer, and an engineer. He studied software engineering at Waterloo and interned at Figma before its launch, so speaking at Config ten years later is a full-circle moment for him.

### 01:38 — The time-versus-cost map of design tools
As the only designer and engineer at a startup, he alternated between mockups shared with users and hand-coded builds shown to co-founders. With time and money as the main constraints, he plotted his tools on two axes: quick versus time-consuming, and cheap versus expensive. Each tool answered a specific question on the way to the right design. The problem was that very few tools let him **quickly verify** an idea. Inspiration boards, napkin drawings, and whiteboards were fast and cheap but stayed "too in the imagination" to give real confidence.

### 03:12 — AI fills the quick quadrant
AI adds new options to that map: big models and fast models. Anyone can now bring an idea to life by having an agent write code. Zhang's framing is that this is a gateway for designers to ship code, but the more important use is to **raise design quality**. With cheap code, prototypes can be built faster than ever, ideally each with a clear purpose: answering the big design questions. Hamburger menu or tabs? Nested dropdown or modal? Sidebar or header? Box shadows or borders? Glass or not? Any one answer is trivial, but quality is "the accumulation of many, many great decisions."

### 04:37 — Story: the prototype that died after a yes
In a past zero-to-one project (before AI), the team did user research and low- and high-fidelity mockups, and then he spent many late nights building a prototype for the CEO. The CEO loved it and green-lit it, and then the prototype was useless. The code had to be rebuilt from scratch, which left plenty of room for learnings to be "lost in translation." What he wanted, besides speed, was a way to **recycle the prototype**. With agents, you point the agent at your past work so it understands the learnings embedded in the code, and "you'll never have to start from scratch again."

### 06:16 — Recycling and the feedback loop
Agents cut the time to build a working prototype and make it reusable. You iterate on directions, cross the line where you're ready to share, get feedback, and repeat. That can happen locally, in a lightweight environment, or behind a gate in production. Recycling plus repeated feedback is what raises the **design ceiling**.

### 06:49 — The speed dilemma: launch earlier or raise quality
Doing things faster opens two options. Launching earlier is fine if that is the goal. But if the goal is high-quality experiences, the opportunity is to **use speed to raise quality** instead of shipping sooner.

### 07:26 — How Antigravity dogfoods
The team "relentlessly" dogfoods its own product. Zhang shapes the development and design process so features improve internally **without breaking external behavior**. The loop: build or prototype, ship internally so the whole team can use it, collect feedback in the very active dogfooding channel, then fix, tweak, or scrap. Promising features **graduate gradually**: the team, then larger groups at Google, then all of Google, then a public launch once it really feels good.

### 08:19 — Prototyping should be fun
His best work happens when he is having fun, and the fun in prototyping comes from curiosity and "what ifs." Those questions are now practical to answer because prototypes are so fast to build.

### 08:53 — Three starting points
No single starting point is best, because each one answers a question differently:
- **From scratch** for blue-sky or conceptual questions, such as how a wild animation would feel.
- **An isolated playground** to reuse existing building blocks while staying experimental.
- **A fork of production** to get as close to real code and real usage as possible, behind a gate.

### 09:45 — From scratch: FigJam diagrams and rhythmic texting
"Anything can be a starting point," and the world is bigger than vibe-coded websites. The first prototype came from his visual learning style: he wondered what it would be like if agents responded with diagrams. In minutes he built a way to sync his agent's diagrams into **FigJam**. Questions like how to bake bread or how rain works in the jungle came back as visual diagrams instead of long paragraphs, and those were easier to remember.

The second, his favorite, asked whether the **rhythm of someone's typing** could carry meaning alongside the words. The prototype sends each individual keystroke with its original timing, so the recipient watches characters appear the way they were typed. He describes it as "Harry Potter texting vibes," played with it for an entire Friday evening, and found he types more slowly than he thought.

### 12:07 — Isolated prototyping playgrounds
Playgrounds let builders start from a quality baseline with building blocks provided, and many companies now have them. Antigravity sets aside time **every two weeks** to prototype new ideas, explore what agents can do, and "go kind of wild." His favorite example is a Notion designer's playground for exploring safely without breaking production. It includes a **deploy skill** for easy deploys, a **brainstorm skill** for ideation, and a **sub-agent** that syncs work to a Figma design and makes sure the build matches it. His advice: if you don't have a playground, build one to maximize iterations, because "those extra iterations might be the feedback you need to get the differentiator that you're missing."

### 13:47 — Prototyping off production
This approach starts from the **ceiling** of your product, since production should already be its best version. It takes setup: a running dev environment, credentials, the right data connections, and care not to damage prod data. If you can make production feel better, you have raised the actual product's design. The risk is side effects on real users. The mitigations are a good internal-only path, regression guardrails, or **handing the recycled prototype to an engineer**, who reuses it and ships it without regressions. He notes that this handoff was impossible in his pre-AI story.

### 15:03 — Case study: the abandoned interactive agent graph
Antigravity today is "an accumulation of many of these prototypes that graduated." On one prototyping day he tested whether interacting with agents through an **interactive graph** would beat linear text. Users could click nodes and edges and comment on them, for example commenting "make this animation faster" on the edge linking two screens. He built it and it was cool. Then he asked whether he would actually use it. The answer was no, so he dropped it.

### 16:09 — Lesson 1: good design comes from curation
Something working and being cool doesn't mean it should ship. "Good design comes from great curation." To control quality, **most code should not reach the user**. Many prototypes stay in dogfooding forever and some never get there. Cheap code is not a reason to ship more. It is a way to gather more feedback and graduate features only once they clear the bar. Prototypes unlock feedback that wasn't practical before, because **the feedback you get from seeing a flow differs from the feedback you get from feeling it**. Unlocking that requires a gated environment where designers and developers can test ideas, which gives you the conviction to push an idea forward or drop it.

### 17:49 — A checklist for your prototyping process
- How many of your building blocks are reusable?
- Can you set it up very quickly?
- Is it easy to gather feedback, update, and gather more?
- Do you have agent skills that make the process faster?

Merely having a way to prototype isn't enough. You need to invest in it actively. A great environment is measured by **how fast you get from idea to many iterations**, because quality comes from "trying and recycling hundreds of previous prototypes" and being confident the latest one beats the rest.

### 18:39 — Lesson 2: tools are only as powerful as your vision, craft, and understanding
What his proudest projects had in common was intimate understanding of the work, built through repeated feedback. It never came from one brilliant idea or a one-shot agent result. Pre-AI that took months; now rounds of learning happen in days. His main takeaway: actively invest in an **agentic prototyping process** that speeds up learning. Agents are good at production code, but what raises craft is learning the why and the why not.

### 19:49 — Closing: quality is what you said no to
Design quality "isn't measured by how much you ship or how close you are to production code." It is measured by which version you said yes to and how many you said no to, and you can only choose well if you learn from feedback. "You can't let AI decide something if it cannot verify, because AI and your users are different." Without a good prototyping process there is no compass for design quality. A strong process combined with the patience for more iterations is what makes the best design clear among all the alternatives.

## Notable Quotes
- "When we think about quality in our designs, it comes from the accumulation of many, many great decisions." [04:24]
- "Good design comes from great curation. And ultimately if you want to control for quality, most code should just not make it to the user." [16:20]
- "The feedback that you get visualizing a flow is different than the feedback you get when you feel a flow." [17:09]
- "Design quality isn't measured by how much you ship or how close you are to production code. It's measured by which version you said yes to and what other many versions you said no to." [19:43]
- "You can't let AI decide something if it cannot verify, because AI and your users are different." [20:04]

## Concepts Introduced
- [[Design Engineering]] — a hybrid design-and-code role that raises the design floor and owns the process for shipping polished experiences
- [[Time-Cost Design Tool Map]] — plotting design tools by speed and cost; AI fills the once-empty quadrant of quick tools that can verify ideas
- [[Speed as a Quality Lever]] — spending agent-driven speed on more iterations instead of an earlier launch
- [[Design Quality as Accumulated Decisions]] — quality comes from getting many small design choices right
- [[Prototype Recycling]] — agents read past prototype code so its learnings carry forward instead of being rebuilt from scratch
- [[Dogfooding Graduation Ladder]] — features climb from team to company to public based on internal feedback
- [[Prototyping Starting Points]] — choosing between scratch, playground, and a production fork based on the question being asked
- [[Prototyping Playground]] — an isolated environment with reusable building blocks and agent skills for safe exploration
- [[Prototyping Off Production]] — forking production code to start from the product's ceiling, with gating and regression guardrails
- [[Agent Skill]] — packaged agent capabilities (deploy, brainstorm, Figma sync) that speed up prototyping
- [[Curation over Shipping]] — most prototypes should never reach users; only the best graduate
- [[Feel-Based Feedback]] — feedback from using a working flow, which differs from feedback on a visualized one
- [[Iterative Design]] — repeated build-feedback-revise cycles, now compressed from months to days
- [[Design Space Exploration]] — using cheap prototypes to answer many alternative design questions
- [[Human Verification of Design Decisions]] — AI cannot judge how users feel, so humans and real feedback must decide

## Connections to Other Talks
- **01 Figma Deep Dive: Agentic Workflows and the MCP** and **08 Figma Deep Dive: Agent-Built Plugins**: the Figma sync sub-agent and the FigJam diagram prototype rely on the same agent-to-Figma plumbing.
- **07 Figma Deep Dive: Make**: Make is a ready-made version of the prototyping-from-scratch and playground modes Zhang describes.
- **12 Skill Issue: How We Built an OS for PMs at Figma** and **16 Best Practices Are Trapped in Your Head**: skills as the lever that speeds up a team's agent workflow.
- **09 Designed to Be Read** and **11 Preparing Rocket for the AI Era**: design-system building blocks are what make a playground start at a quality baseline.
- **13 AI Will Upend Your Process, for the Better** and **18 The Metacognitive Design Loop**: process redesign around agent speed.
- **14 Own the Loop** and **15 Designing with Confidence in an AI-Powered World**: feedback and verification as the compass for quality, which matches his "AI can't verify" warning.
- Repo: **cs347 (HCI)** for iterative design, parallel prototyping, and fidelity trade-offs. **agentic-ai-summit-2026** for agentic IDEs and coding agents.

## Open Questions
- How does Antigravity decide when a dogfooded feature has cleared "the bar"? Is it qualitative channel sentiment, usage metrics, or a design review?
- How well does prototype recycling hold up in practice? Do agents carry over the *reasons* behind design decisions, or only the resulting code?
- How do teams stop playground prototypes from drifting away from the production design system?
- The "would I actually use this?" test relies on the designer's own judgment. How does curation scale when the designer is not the target user?
- If code is cheap but feedback is the bottleneck, what tooling compresses the feedback half of the loop?
