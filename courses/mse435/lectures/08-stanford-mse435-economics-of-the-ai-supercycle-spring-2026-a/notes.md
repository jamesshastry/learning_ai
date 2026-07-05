---
type: Lecture Notes
title: "Applications: Coding AI and the Future of Software"
course: MSE435 Economics of the AI Supercycle
university: Stanford
lecture_id: "08"
video: https://youtube.com/watch?v=HA7lZd7zk3M
tags: [ai-coding, vibe-coding, software-economics, vercel, developer-tools, agentic-infrastructure, guillermo-rauch]
timestamp: 2026-06-15T00:00:00Z
---

# Applications: Coding AI and the Future of Software

**Course:** Economics of the AI Supercycle
**Video:** [YouTube](https://youtube.com/watch?v=HA7lZd7zk3M)

## TL;DR
Guillermo Rauch (CEO of Vercel, creator of Next.js) argues that AI coding agents have triggered the biggest expansion in the total addressable market for software creation in history — from ~20 million developers to potentially anyone with an idea. Vercel has become "the peanut butter and jelly of coding agents": the jelly layer of deployment that agents love to use, with near-monopoly positions (shadcn UI at 90%+, deployment at effectively 100% in agent tests). The cloud itself is being reinvented for agents — from instantaneous request-response pages to "long-thinking streams" where agents work for seconds, minutes, hours, or a full day. Rauch frames "agentic infrastructure" as a triangle: infra for coding agents, infra to build your own agents, and infra automated by agents (the self-driving cloud). Software is now "basically free" and throwaway, but this drives more engagement, not less, because of the "reflexivity of AI" — it's hard to forego efficiency. Vercel builds everything by dogfooding: AI Gateway (a "CDN for tokens") and Sandbox both reuse 95% of the existing CDN/virtualization "rocket engine." On value accrual, coding agents are one of the most promising paths to AGI, and everything that makes models useful in the real world (sandbox, deployment, domain names) captures value. Short: static content businesses (Stack Overflow), drag-and-drop builders, and companies that gate access behind sales reps. Long: anyone "moving at the speed of tokens" with consumption-based pricing and instant signup.

## Key Takeaways
- AI coding agents created the biggest expansion in the TAM of software creation ever — from ~20M developers toward anyone with an idea
- Vercel is "the peanut butter and jelly of coding agents": the deployment (jelly) layer agents choose by default, with near-monopoly on shadcn UI (~90%) and deployment (~100% in agent tests)
- The cloud is inverting from instant request-response "pages" to "long-thinking streams" and agents — Rauch jokes AWS founded today would be "AAS" (Amazon Agent Services)
- Tokens are the new hot commodity: Vercel went from streaming pixels to streaming intelligence, driving the shift from seat-based (SaaS) to token-based pricing
- "Agentic infrastructure" is a triangle: (1) infra for coding agents, (2) infra to build your own agents, (3) infra automated by agents — the "self-driving cloud"
- Software is "basically free" and often throwaway, but AI's "reflexivity" drives more engagement — "it's hard to forego efficiency"
- Composability + "local reasoning" (Tailwind, Next.js, React) is the key prerequisite for agentic scalability, because you can't fit all code in an LLM context window
- SaaS won't die: the system of record, ACL, and access-control layers get reused; companies with the right agentic interfaces (MCP, CLIs, APIs) survive
- Vercel dogfoods everything — AI Gateway ("CDN for tokens") and Sandbox reuse ~95% of the same CDN/virtualization "rocket engine"
- Value accrues to what makes models useful in the real world: sandboxes, deployment, and even domain names (agents/users name their creations first)
- Short: static content (Stack Overflow), drag-and-drop "coding with training wheels" builders, and sales-gated e-brochure businesses
- Long: anyone moving "at the speed of tokens" — consumption-based pricing, instant signup, raw-signal access; plus energy and space tech

## Detailed Notes

### [00:10-06:10] From Self-Taught Kid to Vercel; Democratizing Deployment
Intro: Guillermo grew up in a suburb of Buenos Aires, taught himself to code, learned English from software manuals, did remote JavaScript contracting at 11, dropped out of high school and moved to San Francisco, and wrote *Smashing Node.js* (2012) partly to secure an O-1 visa ("I did a lot of things in hard mode"). Vercel is now valued at $9.3B and hosts a vast open-source ecosystem — Rauch bet on open source because of his teenage desire for free tools and information, then built a formidable business on top of it (contrarian, like Databricks). Founding obsession: developer experience. Deploying a website with React and Kubernetes took him weeks — an "inventor epiphany" that it shouldn't be this hard. He targeted JavaScript front-end developers (~20M people at the time) and gave them the superpower to deploy globally-scalable, fast software without managing infrastructure.

### [06:10-13:00] The TAM Expansion and the Inversion Toward Agents
The story of programming is expanding access — from a tiny group with mainframe access, to boot-camp grads, to now anyone. AI and coding agents created a massive expansion (10–100x) of who can create software. Since October last year — especially with the arrival of Opus 4.5 — more and more people deploy to Vercel; it became "the peanut butter and jelly of coding agents." Core insight: writing code doesn't make you special; deploying it and putting it in front of a customer does. The world is full of "piles and piles of software that doesn't run." Coding agents love to deploy (they lack the human "works on my machine" bias). The essence of the cloud is changing: AWS today would be "AAS" — Amazon Agent Services. Amazon's data: each 100ms of slowdown drops conversion 1%. The old instant request-response model is giving way to long-thinking streams (seconds → minutes → hours → a full day). Vercel hosts platforms that create and run entire companies via agents. Tokens are the new hot commodity — Vercel now streams intelligence, not just pixels, driving the death of seat-based SaaS pricing and the rise of token-based pricing.

### [13:00-17:00] Agentic Infrastructure Triangle; The Block Economy
Rauch is still bullish on human-centric, whimsical experiences (nostalgia for Microsoft Encarta vs. Wikipedia's "wall of text"), predicting a return of immersive, just-in-time 3D and video-generated web. But the core transition is to "agentic infrastructure," a triangle: (1) infra you give to your coding agent to deploy (Claude Code, Codex, V0); (2) infra to build your own agents (e.g., an AI-native school shipping an agent, not web pages); (3) infra automated by agents. On (1): coding agents have a "world model" and have absorbed vast internet knowledge about Next.js, React, and shadcn (~90.1% share). Why do agents reuse existing software instead of reinventing the universe each time? An efficiency bias. Betting on open infrastructure gave agents a target to build on. Mitchell Hashimoto (HashiCorp founder, now on Vercel's board) calls this the "block economy" — build blocks that fit "agentic ergonomics."

### [17:00-24:00] Building Agents, CDN for Tokens, Sandboxes, and the Self-Driving Cloud
Vercel's own support agent answers 93% of user inquiries, improving efficiency and customer experience — that shipped agent replaced a knowledge base of hyperlinks. Metaphors from the old web recur: just as Akamai/Fastly (CDNs) scale, accelerate, and secure pages/pixels, Vercel's AI Gateway is a "CDN for tokens" — observing, failing over, securing, caching, and even load-balancing tokens (e.g., routing a "thanks" to a small model instead of activating 300 GPUs on GPT-5.5, or using a semantic cache). Sandbox is the "EC2 of agents": models get more "IQ points" when given a computer; in post-training they're handed Docker containers to "cut their teeth." Like the PC revolution, agents bring viruses/phishing/exfiltration risk, spawning a whole new category of agent cybersecurity. Third leg: the self-driving cloud — the pain of pagers (Stripe founder's cortisol spike at hearing "ducks") gets automated away; the agent optimizes, ships PRs, and reports conversion gains. Customer examples: Meta "vibe coded" tools to train models and shipped meta.ai faster; Notion is going agentic on Vercel. Vercel is building "the AWS of AI/agents" — a full-stack cloud.

### [24:07-32:09] Software Is "Basically Free"; Throwaway Software and Reflexivity
Q&A: Is software dying? Rauch reframes — the best software is the most tailored to you. SaaS was "lowest common denominator" software designed by PMs/designers to satisfy the most customers. Now you're "one or two prompts away" from a tailored version. Examples: a CEO replaced his company's parking-lot management software with a V0 build; Vercel internally recreated Salesforce's presentation layer with a 2-person team (while still using Salesforce's underlying workflows/database). It's not either/or: the system of record and access-control layer are reused. Software is now "basically free" and often throwaway (e.g., sales engineers building custom demos per customer call). This drives *more* engagement, not less — Toby Lütke's "reflexivity of AI" and Rauch's essay "it's hard to forego efficiency." Still, hard agentic engineering persists (a "quorum of three agents plus smart humans" on a single line of code). The biggest change is the audience: users slide into his DMs saying "my agent took me here" — moving toward agent-to-agent communication where a customer's agent files a bug/feature request with Vercel's agent, and "software emerges."

### [32:09-39:08] Why 100% Agent Adoption: Local Reasoning, Composability, and Dogfooding
On the "peanut butter and jelly" slide (86/86 times agents picked Vercel deployment and shadcn UI): "all of the above." There may be deals ("I can't confirm or deny"), but the deeper cause is years of high-quality content and APIs that work for humans *and* agents. Key technical bet: Tailwind's "local reasoning" — controversial and ugly to human OCD sensibilities (long lines, "piece of junk" aesthetics), but it lets a component be reasoned about and reused anywhere, creating economic scalability. Next.js and React share this property (Facebook reached the same conclusion scaling engineers). Local reasoning matters because you can't fit all of humanity's code into even a 1M-token context window. Composability is "a key prerequisite for agentic scalability." On "doing it all" (the Steve Jobs whole-widget philosophy): agents are "probably the last class of software," so Vercel can't not participate. It works because of dogfooding — AI Gateway reuses ~95% of the CDN "rocket engine"; Sandbox reuses the same virtualization primitive that powers every deployment (Vercel 3x'd and doubled daily deployments since January with almost nothing breaking).

### [39:08-43:56] Where Value Accrues; Vercel as the "Front Door" to Every Idea
The class's central question: where will value accrue — chips, data centers, power, the model, agents? In 2026, more value is accruing *below* the model (chips, data centers, power, cooling, energy); above the model it's concentrated (coding models, some support/legal). Rauch's view: coding agents are one of the most promising paths to AGI — maybe *the* path — and Vercel built the infrastructure they need to do useful things. Whether it's a bubble or "the most exciting chapter of humanity" depends on delivering useful services. For a model to be useful it needs a sandbox, a deployment platform, and a domain name — the Codex team noted people find Vercel *first* through domain names because they want to name their creation ("agent engine optimization"). Rauch made an early bet on fast, easy DNS ("DNS is hell") — when a human (or agent) has an idea, they buy the domain first. Vercel's obsession: be "the front door to any emerging idea on the planet." Security and governance/guardrails for agents will be massive. Despite "is it over for engineers?" talk, Vercel "can't stop hiring engineers" — there's too much to build.

### [43:56-49:16] Rapid Fire: Long/Short, Rate Limits, and What He'd Build Instead
Short: any static data/content business (Stack Overflow archetype) is "cooked"; any category built on the assumption that code is scarce or hard — drag-and-drop builders, "coding with training wheels," patronizing/opinionated/constraining tools; and companies that don't open up — agents want raw signal, straight to the data, consumption-based pricing, instant signup ("tokens right into my bloodstream"), not a 3-month enterprise sales cycle around an "e-brochure." Long: anyone "moving at the speed of tokens." Rauch told his company "no more rate limits" (a provocation) — engineers historically hard-code limits (e.g., "no company deploys more than 100x/minute"), but no one can predict real demand now; a 3-month-old YC company can produce so many deployments it surprises Vercel. You still need KYC/abuse protection because you're "backed by supercomputers" (can't accidentally bill someone a trillion dollars). If not Vercel, he'd build space tech ("multi-planetary species," an infrastructure "high-availability, multi-region, failover guy") and energy — intelligence is "a bidirectional flow of energy: energy in, intelligence out" (excited by fission, fusion, geothermal).

## Notable Quotes
- "Writing code doesn't make you special. Deploying code and putting it in front of a customer does make you special."
- "We became sort of the peanut butter and jelly of coding agents."
- "If Amazon started AWS today... they'd actually call it AAS. Amazon agent services."
- "Software is basically now free."
- "It's hard to forego efficiency."
- "Composability is a key prerequisite for this agentic scalability."
- "I was able to reuse 95% of ... the rocket engine."
- "Can we become the front door to any emerging idea on the planet?"
- "I'm very long on anyone that's moving at the speed of tokens."
- "Energy goes in, intelligence goes out."

## Concepts Introduced
- [[Agentic Infrastructure Triangle]] — Infra for coding agents, infra to build your own agents, and infra automated by agents
- [[Peanut Butter and Jelly of Coding Agents]] — Vercel as the default deployment layer coding agents choose
- [[Software Is Basically Free]] — Throwaway, tailored software enabled by AI generation, driven by reflexivity
- [[Local Reasoning]] — The code property (Tailwind, Next.js, React) that enables agentic composability at scale
- [[CDN for Tokens]] — AI Gateway: observing, caching, failing over, and load-balancing token streams
- [[Sandbox as EC2 of Agents]] — The fundamental compute unit that gives agents a computer to gain capability
- [[Self-Driving Cloud]] — Agents that configure, optimize, and operate infrastructure automatically
- [[Speed of Tokens]] — The consumption-based, instant-signup, raw-signal go-to-market that wins in the agentic era

## Connections to Other Lectures
- Lecture 05: Sachin Katti frames revenue as a lagging indicator of compute; Rauch's token-based pricing measures that same intelligence being sold
- Lecture 05: Katti's "human as bottleneck" flow-state goal maps to Rauch's long-thinking agent streams that work for hours
- Lecture 05: Both discuss where value accrues in the stack — Katti (long infrastructure, short apps) vs. Rauch (long agentic infra, short static content)
- Lecture 05: Sandbox as "EC2 of agents" is the application-layer consumer of the heterogeneous compute Katti builds below

## Open Questions
- If software becomes free and throwaway, what is the durable moat for infrastructure providers beyond composability and defaults?
- Are the near-monopoly agent-adoption numbers (100% deployment) driven by merit, deals, or lock-in — and are they cemented?
- Does the "reflexivity of AI" retention thesis hold on a Wednesday morning, not just a Saturday?
- How will agent-to-agent bug/feature-request workflows be governed, secured, and prioritized?
- Which layer captures the most value long-term as coding agents potentially become the path to AGI?
