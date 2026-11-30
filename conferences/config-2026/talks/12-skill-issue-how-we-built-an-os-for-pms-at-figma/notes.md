---
type: Talk Notes
title: "Skill Issue: How We Built an OS for PMs at Figma"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "12"
speaker_org: Figma
session_type: talk
video: https://youtube.com/watch?v=2nn5J6tUzwE
tags: [ai-workflow, agent-skills, context-engineering, personalization, internal-tools, ai-adoption, mcp, product-management, change-management]
timestamp: 2026-11-29T00:00:00Z
---

# Skill Issue: How We Built an OS for PMs at Figma

**Conference:** Config 2026 (Figma)
**Speaker:** Figma team (Figma): a product lead for Slides and FigJam and a TPM on the product team
**Video:** [YouTube](https://youtube.com/watch?v=2nn5J6tUzwE)
**Format:** ~18 min talk

## TL;DR
Two members of Figma's product org tell how they built **PMOS**, an internal "operating system for PMs" made of agent skills and shared context files kept in a GitHub repo. In one month it went from a working group of three to 100% adoption across the product org. It started as a PM's manifesto about a "day in the life of a fully AI-enabled PM", written to kill the **glue work** of chasing context across Slack, docs, FigJam, Figma, Asana and spreadsheets. The CPO then sponsored it with three volunteers and a one-month deadline. They began with a single use case, a "What's up?" skill meant to turn the morning Slack catch-up into something like reading a newspaper. The first attempt was a naive one-shot prompt ("search Slack, Asana and FigJam… make no mistakes") and it failed. Adding channels, teammates, formatting rules and sources fixed it, but the fixes didn't carry over to other skills. The **sharpest insight** came from that failure. Every useful skill needs three reusable building blocks: **context** (which services and artifacts matter most), **profile** (who you work with and what your priorities are) and **experience** (readable, sourced, even beautiful output). Moving these into shared files that any skill can read made each later skill cheap to build. It also let PMOS answer arbitrary questions ("who worked on the FigJam MCP?") with no custom skill at all. Distribution was handled as a product problem. The team acted as **forward deployed engineers inside their own company**, sitting with users and keeping a stack-ranked **friction log** over 10+ onboarding loops, which got them to 25% adoption. They then took over a product offsite and ran a hackathon where people used PMOS to extend PMOS, which got them to 100%. The result behaves like an OS ecosystem: starter apps, installable skills, contributors and forks. A growth-PM example chains Slack search, a Hex-backed experiment review, a GitHub codebase-insight skill and a FigJam builder skill (via the Figma MCP) to prepare a product review in roughly two hours less time. The human debate in the room stays the part AI doesn't replace. The closing claim is that there is no "skill issue": the tech is nascent for everyone, and what matters is sponsorship, constraints, starting simple and building with your users.

## Key Takeaways
- **PMOS is skills plus shared building blocks in a Git repo.** It is not a new app. It's a GitHub home for agent skills and the context/profile/experience files they all draw on, extended by the whole product org.
- **The target was glue work, not the PM job itself.** PM days start with a focus block of Slack catch-up, global teams wake up already behind, and meetings plus their prep and debrief push real focus work into the evening. AI should absorb the glue so PMs can spend their time on strategy and craft.
- **Fragmented tools made AI feel *more* complex.** In theory AI helps with context-juggling across five or six tools, but in practice the tools didn't talk to each other.
- **Sponsorship plus a deadline unlocked it.** The CPO saw momentum around the manifesto, picked the three most interested volunteers and gave them one month to build *and* roll out to the whole team. Constraints bred creativity.
- **Aim for "get to use AI", not "have to use AI".** The team wanted the happy path, where AI adds value rather than being a mandate, so they set product principles even though all their customers were internal.
- **Three principles:** start with one simple use case and let complexity grow; build *with* users (the PMs), not just for them; use it daily yourself and find personal product-market fit before rolling it out.
- **One-shot prompts fail even with every connector wired up.** "Search Slack, Asana, and FigJam and summarize the most important updates in the last 24 hours. Make no mistakes" produced poor output, because the agent had no idea what mattered to *this* user.
- **Iterate by adding context, then output constraints.** Naming key channels and teammates (manager, peers) instantly improved relevance. Rules like "max five bullets, always include sources, prioritize my action items" fixed verbosity and made the output something you could click through.
- **Hand-tuned prompts don't generalize, so factor them out.** The fixes were stuck inside one skill. The lesson was to pull them into reusable building blocks.
- **Context, Profile, Experience.** Context means the agent can reach the important services and artifacts *and* knows which matter most. Profile means it knows your people, priorities, projects and place in the org ("my organization" resolves correctly). Experience means the output is readable, useful and even beautiful.
- **Shared building blocks make every new skill cheaper.** An Asana search "just works" because the profile already lists your projects and priorities. Nearly every automation idea benefits.
- **Building blocks enable ad-hoc questions with no custom skill.** "Who worked on the FigJam MCP?" is answered by combining GitHub with the org chart.
- **Ship starter apps to drive adoption.** *What's Up* (signal from the noise), *Weekly Update* (drafted in your voice from GitHub, Slack and Asana: what shipped, what's next, what's top of mind, one-click publish) and *Spec Reviewer* (a red/yellow/green report card against Figma's spec template, with coaching on weak sections).
- **Become a forward deployed engineer at your own company.** Sit with teammates while they onboard, log every complaint and point of confusion in a friction log, stack-rank the issues, fix them and repeat. They ran 10+ fast loops and ended up with a new setup flow and help docs.
- **Adoption plateaus when setup needs dedicated attention.** They stalled at about 25%, and non-adopters all said the same thing: they needed protected time, which they couldn't find between meetings.
- **"Hijack an offsite."** Get into any space where you have the team's attention. Onboard people *and* teach them to extend the tool, so it feels like theirs. The hackathon (PMOS used to build PMOS) shipped dozens of commits: better building blocks, improved skills, and new ones such as an auto-generated FigJam board for work anniversaries and a spec-to-pitch-deck converter. Adoption reached 100%.
- **The OS metaphor is literal.** It ships with apps, you can install more, you can develop your own, and people restyle and even fork the whole thing. An internal developer ecosystem formed around it.
- **Skills compose into multi-step decision prep.** A growth PM deciding between a welcome screen and a template gallery uses PMOS as a thought partner. It follows the internal operating manual, suggests a product review, and chains a Slack Scout skill, an Experiment Review skill (Hex MCP), a codebase-insight skill (GitHub connector, to be checked by engineers) and a FigJam builder skill (Figma MCP). That saves about two hours.
- **Humans keep the consequential part.** The prep feeds a side-by-side discussion and debate between real people, which is how consequential decisions still have to be made.
- **There's no "skill issue".** Everyone is figuring out AI at the same time. The pattern carries over to a design OS or a company OS.

## Detailed Notes

### 00:12 — Origin: a manifesto for the AI-enabled PM
The presenters are the product lead for Slides and FigJam and a TPM on Figma's product team. The idea came from a PM on the monetization team. Testing the limits of the AI tools of the time, he wrote a passion-project exploration of "a day in the life of a fully AI-enabled PM", which the presenters found aspirational.

### 00:55 — The problem: context scattered across tools
A PM's landscape is messy. Questions and feedback arrive in Slack, write-ups live in docs, brainstorms and bug bashes happen in FigJam, design crits happen in Figma, and task trackers and spreadsheets need constant updating. PMs scan five or six tools' notifications just to get caught up. AI was supposed to help, but the tools weren't connected, and the manifesto's author found it felt *more* complex, not less.

### 01:43 — Where PM time actually goes
A typical PM calendar starts with a focus block spent catching up on Slack and other tools. On a global team you wake up already behind. The day is full of meetings, each needing prep and a debrief, and focus work gets pushed to the evening or dropped. The speakers call this **glue work** that eats your time. The vision: AI runs effective meetings, updates documentation and posts updates to the right channels, so PMs can focus on strategy and craft, the higher-leverage work only they can do.

### 02:55 — Sponsorship and a one-month clock
"Proposals alone don't change anything", so someone has to do the work, or a manager has to tell them to. Figma's CPO noticed the momentum around the write-up, picked the three most interested volunteers (the author and the two presenters), and gave them **one month to build it and roll it out to the entire team**.

### 03:29 — Principles before building
They used the "have to use AI at work vs. get to use AI at work" meme to frame the goal of landing on the value-adding side. Even with only internal customers, they borrowed principles from Figma's product teams:
1. **Start with a very simple use case.** Don't design the whole North Star system at once; let complexity grow from a single use case.
2. **Build *with* users.** Check in with Figma's PMs often to make sure the tool feels useful.
3. **Use it every day yourself.** Find product-market fit in your own workflows before thinking about other teams, so it can honestly be branded "for us, by us".

### 05:01 — The first use case: "What's up?"
They chose the morning ritual of reading Slack and opening many tools, and asked whether it could become "as simple as reading an article in a newspaper". The interaction: ask the AI "what's up?" and get everything new across your workstreams and nothing unnecessary. Getting that exactly right turned out to be "a lot easier said than done."

### 05:45 — Prompt iteration: from one-shot to tuned skill
- **v1 (one-shot):** "Search Slack, Asana, and FigJam, and summarize the most important updates in the last 24 hours. Make no mistakes." Put into a skills file to run on demand. The output was poor. The agent had connectors to every service but little sense of what mattered to the user.
- **v2 (add context):** They specified the most important channels and added who the user works with (manager, teammates). Relevance improved straight away, but the output was still verbose, had no sources to click through and didn't feel good to use.
- **v3 (add output rules):** Maximum five bullets, always include sources, prioritize items that look like the user's action items. This was good, but it was clearly bespoke and wouldn't carry over to other skills.

### 07:02 — The three building blocks
The general lesson: any skill in a project like this needs three building blocks.
- **Context:** the agent can access the important services and artifacts *and* knows which matter most.
- **Profile:** the agent knows who you work with, what matters to you and what your priorities are.
- **Experience:** the output is readable, useful, even beautiful.

These were moved into **their own files that any prompt or skill can access**. An Asana search now works well because the agent knows your projects and priorities, and it understands phrases like "my organization" because it knows where you sit in the org. Almost every automation idea gets easier with these blocks in place. Putting the skills and blocks into a GitHub repo was the moment they felt they had an early **PMOS**.

### 08:16 — Starter apps
To roll it out more widely they shipped three default "apps" (starter skills):
1. **What's Up:** finds the signal in the noise across all the services a PM has to keep up with.
2. **Weekly Update:** writes your weekly update (not just gathers information) from GitHub contributions, Slack activity and Asana work, *in your voice*. It covers what shipped, what's coming next and what's top of mind, with one click to publish.
3. **Spec Reviewer:** Figma uses a specific spec template (problem, solution, metrics, etc.). The skill produces a report card on how complete each section is and coaches the author on any yellow or red section to raise the document's standard.

They also found that, even without a custom skill, the building blocks let PMOS answer any useful question. Asked "who worked on the FigJam MCP?", it checked GitHub and the org chart and named the contributors.

### 09:46 — Rollout step one: be a forward deployed engineer internally
Getting the wider product org to try it took two steps. The first was to **become a forward deployed engineer at your own company**: book time with teammates, sit with them and watch them onboard. People got stuck on step one at first. The team kept a **friction log** of every problem, complaint and point of confusion, stack-ranked it and fixed things in fast loops, more than 10 times. The output was a new setup experience and new help documentation. Only then did they announce it to the product team.

### 10:46 — The 25% ceiling
Adoption went from the working group to about 25% of the product team, then stalled. Interviews with non-adopters gave one answer: they needed **dedicated time and attention** to set it up. However simple setup looked to the builders, people wouldn't do it between meetings.

### 11:16 — Rollout step two: hijack an offsite
The second step was to take over any virtual or physical space where you have the team's attention. A product-team offsite was coming up, and PMOS became a formal part of the program. The goal went beyond onboarding: they wanted to teach people to **build and extend PMOS** so it felt like their own. They ran a **hackathon** where people used PMOS to build on PMOS. By the end, dozens of improvements had been committed to GitHub: better building blocks, improved skills and new ones. Fun examples included automatically creating a FigJam board for someone's work anniversary and turning a spec into a pitch deck.

### 12:12 — 100% adoption and feedback
The product org reached **100% adoption**. A favorite piece of feedback came from a PM who was on paternity leave for the whole build, offsite included. He set it up on his own when he came back and said he felt not just caught up but that there was "a new way of doing work as a PM."

### 12:38 — The OS metaphor and the internal ecosystem
A Windows XP visual explains the name: like an operating system, PMOS comes with apps, lets you install more and lets you develop your own. A **developer ecosystem** grew inside Figma. People add skills, upgrade existing ones and change the look and feel, and some forked the whole thing (one editor-team PM is named as the most prolific contributor). Interviews for the talk showed how much PMs already trusted and relied on it.

### 13:32 — Worked example: preparing a product decision
A growth PM has to decide whether new users see a **welcome screen or a template gallery**:
1. She talks to PMOS as a **thought partner**. Because PMOS knows Figma's **operating manual** (the internal wiki of how the team works), it suggests running a product review and offers to gather context and scaffold a FigJam board for it.
2. **Scout skill:** searches Slack and follows links on its own to map the opinions currently in play.
3. **Experiment Review skill:** notices an ongoing experiment and uses the **Hex MCP** to pull real results, adding quantitative evidence.
4. **Codebase insight skill:** because some stakeholders care about technical trade-offs, it uses the **GitHub connector** to read the actual codebase and give an informed view on implementation architecture. "Engineers can and should verify that."
5. **FigJam builder skill:** via the **Figma MCP**, PMOS and the PM lay out a clear FigJam agenda that brings these considerations together with her point of view.

She didn't dig through Slack, write SQL, chase engineers or fiddle with FigJam section sizes and colors. She only had to know the decision, the inputs stakeholders care about and how to frame the conversation. Estimated saving: **at least two hours**. The prep still ends in the part AI won't replace, which is side-by-side riffing and debate between real people, because that's how consequential decisions get made.

### 15:44 — Full circle, and the "skill issue" reframe
A few months after the manifesto, they had unlocked nearly all the tooling it imagined, though they consider themselves still early. Their point is that PMOS isn't revolutionary or unique. Anyone could build a PMOS, a design OS or a company OS. The technology is so new that there's no skill gap and no "skill issue."

### 16:30 — Ingredients for success
- A few **passionate individuals**, with **clear sponsorship and a timeline**. In large organizations you sometimes need permission to run with a big idea, and the constraints breed creativity.
- **Follow your own rules:** start simple, build something useful to yourselves and talk to every user along the way, from a single skill to the full system.
- The resulting system combines **your profile, your organization's context and a thoughtful user experience** by default. Once those building blocks were in place, the whole became "greater than the sum of its parts."

## Notable Quotes
- "If you do it wrong, you feel like you have to use AI at work. But if you get it right, you feel like you get to use AI at work." [03:37]
- "There were three fundamental building blocks to making any skill for this type of project really valuable. Those are context, profile, and experience." [07:02]
- "You have to become a forward deployed engineer at your own company." [09:58]
- "That led to step two of two of rolling out a new AI-native way of working, and that's to hijack an offsite." [11:16]
- "The technology is so nascent that I don't think there's a skill gap or a skill issue at all." [16:23]

## Concepts Introduced
- [[PM Operating System]] — PMOS: a Git-hosted collection of agent skills plus shared building blocks that works as an OS for PMs
- [[Agent Skill]] — an on-demand, file-defined prompt or workflow the agent can run; the "apps" of PMOS
- [[Context-Profile-Experience Building Blocks]] — the three reusable files every skill draws on
- [[User Profile Context]] — a file describing who you work with, your projects, priorities and org position
- [[Context Engineering]] — making sure the agent can reach the right sources and knows which ones matter
- [[Iterative Skill Refinement]] — going from a failed one-shot prompt to a tuned skill by adding context, then output rules
- [[Glue Work]] — the context-chasing, catch-up and update overhead that crowds out strategy and craft
- [[What's Up Digest]] — a starter skill that turns the morning multi-tool catch-up into a short sourced briefing
- [[AI Spec Reviewer]] — a starter skill that grades a spec against the team template and coaches weak sections
- [[Internal Forward Deployed Engineering]] — sitting with colleagues as they onboard and fixing friction in fast loops
- [[Friction Log]] — a stack-ranked record of every onboarding problem, complaint and confusion
- [[Offsite Hackathon Adoption]] — using a team offsite to onboard people and have them extend the tool themselves
- [[Internal Skill Ecosystem]] — the contributor community that installs, upgrades, restyles and forks shared skills
- [[Multi-Skill Orchestration]] — chaining several skills and MCP connectors to prepare a decision end to end
- [[Model Context Protocol]] — the connector layer (Figma MCP, Hex MCP) that lets skills act on real tools

## Connections to Other Talks
- **01 Figma Deep Dive: Agentic Workflows and the MCP** and **02 Figma Deep Dive: Agents**: the Figma MCP and agent tooling that PMOS's FigJam builder skill relies on.
- **16 Best Practices Are Trapped in Your Head and Your AI Has No Idea**: the same thesis that tacit team knowledge has to be written into files (profile, context, operating manual) before agents become useful.
- **06 How Structured Thinking Gives Your AI Superpowers** and **09 Designed to Be Read: Making a System AI Can Actually Use**: structuring information so agents can consume it, here applied to org context instead of a design system.
- **13 AI Will Upend Your Process, for the Better** and **18 The Metacognitive Design Loop**: how team process and roles change once agents absorb glue work.
- **10 Designing in the Age of the 10x Engineer**: the role shift for non-engineers who now read codebases and run experiments through agents.
- **own-your-intelligence-2026 talk 02 (When to Build Your Own Agent Harness)**: skills and context files as the context half of harness/model/context.
- **agentic-ai-summit-2026** (enterprise AI talks, e.g. Skills File Triage): skills files as the unit of organizational knowledge for agents.
- **cs347 (HCI)**: the friction log, sitting with users and "build with users" principles applied to internal tools.

## Open Questions
- How are the profile and context files kept up to date as projects, teams and priorities change? Who owns staleness?
- How did the team evaluate skill quality (e.g. the What's Up digest missing an important item) beyond qualitative feedback?
- With people forking the repo, how do improvements to shared building blocks flow back without fragmenting the OS?
- What access controls govern a tool that reads across Slack, GitHub, Asana and experiment data on a PM's behalf?
- Does the 100% adoption reflect daily use, or one-time setup at the offsite? What retention metrics would show the difference?
- How well does the codebase-insight skill hold up when PMs act on its trade-off analysis before engineers verify it?
