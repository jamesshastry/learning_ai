---
type: Talk Notes
title: "AI Will Upend Your Process, for the Better"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "13"
speaker: Justin Meyer
speaker_org: Bitovi
session_type: talk
video: https://youtube.com/watch?v=6nyveN7zfMQ
tags: [ai-workflow, vibe-coding, agent-skills, model-context-protocol, code-connect, prototyping, cloud-agents, design-to-code, team-adoption]
timestamp: 2026-11-29T00:00:00Z
---

# AI Will Upend Your Process, for the Better

**Conference:** Config 2026 (Figma)
**Speaker:** Justin Meyer (Bitovi)
**Video:** [YouTube](https://youtube.com/watch?v=6nyveN7zfMQ)
**Format:** ~20 min talk

## TL;DR
Justin Meyer leads Bitovi's AI enablement practice. He argues that AI is doing more than speeding up the old design → dev → test → user-testing sequence: it is turning that sequence upside down. Product owners and designers now vibe code working prototypes in hours, show them to stakeholders and users, and absorb the big risks before an engineer touches the feature, so the engineer "only has to build it once." He describes a three-stage team maturity journey and walks one open-source "Hello World" feature (adding tasks to a case-management app) through each stage. Stage one is **solo vibe coding**, which works when four needs are met. (1) The agent must be able to build the thing, so the front end runs against a **Mock Service Worker** layer instead of the real services. (2) Output must be consistent, so the team adds three core skills: brand, component and data model. (3) Non-technical people need a visual way to direct the agent, such as Bitovi's open-source Convey or Figma Make Local. (4) The work must be easy to share, which a GitHub Codespace from a pushed branch provides. Stage two is the **local agent orchestra**. Everyone runs their own agent with shared skills that move work between sources of truth (GitHub, Jira, Figma): a React-to-Figma skill rebuilds coded components in Figma through the MCP `use_figma` tool and checks them with a Storybook/Playwright visual diff; a "generate behavior questions" skill reviews designs and posts questions as Figma comments; a story-writing skill drafts Jira tickets that link back to Figma; and implementation relies on `get_design_context` plus **Code Connect**, which he says "might triple" the chance of one-shotting a design. Stage three is the **cloud agent orchestrating team**. The same skills run from a button or a ticket status change, through a GitHub issue assigned to Copilot or a Bitovi agent assignee in Jira. The sharpest design insight is that building agentic workflows for humans is largely a question of **where context lives**. Bitovi deliberately stores design Q&A in Figma, not Jira, because Figma is the team's source of truth and the place later agents will look.

## Key Takeaways
- **The process inverts, not just accelerates.** Designers and POs commit large amounts of prototype code and de-risk features with users before an engineer gets involved. Engineering then builds the validated thing once.
- **A three-stage adoption journey:** solo vibe coding → local agent orchestras (everyone uses their own agent plus shared skills) → cloud agent orchestrating teams (the agent takes the next step, and humans review results and decide).
- **The cloud stage grows out of repetition.** Once a team notices "well-worn paths" it keeps running locally, those paths become one-click cloud automations.
- **Mock the backend so the agent only builds the front end.** On a complex codebase the agent otherwise has to work out front-end architecture, service architecture (hard on sprawling microservices) and data changes, and every step can fail. With Mock Service Worker, prototypes come out faster and succeed more often.
- **Consistency failures are the typical vibe-coding defect.** His examples are mismatched fonts between the "assigned to" and "created by" fields, and a data model mismatch where a full-name field fed a dropdown that showed first names only.
- **A skill is just a file** that tells the agent how to behave in a particular circumstance.
- **Three core prototyping skills:** a brand skill (colors, padding, spacing for new components), a component skill (reuse existing components; agents surprisingly rebuild inputs that already exist), and a data model skill (keep mocks consistent and well organized).
- **Let non-technical people work visually.** Drag-and-drop editors that sit on top of the code (Convey, Figma Make Local) are a "gateway drug". A designer can say "add a due date field" or drag a design-system component onto the page without naming files or components.
- **Sharing is the need that upends the process most.** Without PR or branch builds, a GitHub Codespace launched from a pushed branch can run the app and produce a shareable link, scoped to the public or to the org.
- **Code → Figma via MCP.** The agent reads a component in code and calls Figma's `use_figma` tool with plugin-style JavaScript that rebuilds it in Figma. It works bottom-up: primitives and icons, then composite components, then full pages, with proper component sets and variants.
- **Add a visual diff loop.** Bitovi's React-to-Figma skill extends Figma's own skills by diffing the Figma rebuild against Storybook or the app rendered in Playwright, then telling the agent what to fix (a thicker checkbox outline, an inverted accordion toggle). The gain per component is small, but it compounds across hundreds of components.
- **Agents as design reviewers.** A "generate behavior questions" skill reads the Jira ticket and linked Figma frames, then flags inconsistencies, scope ambiguities against the codebase and under-specified behavior. In the demo it caught a due-date field on the create page that was missing from the details page.
- **Decide deliberately where context lives.** Questions and answers go back into Figma as comments, not into Jira, because Figma is the source of truth and later agents will read from it.
- **Agent-drafted user stories.** A skill loads a story template, reads the Figma files, notes and comments, and writes the Jira story with links back to Figma. The PO starts from a draft instead of a blank page, and the implementation agent can follow the links.
- **For implementation, use `get_design_context` plus Code Connect.** `get_design_context` returns a styles-plus-HTML representation of the design. Code Connect maps each Figma component and its variants to the real React or Angular instantiation, and in Bitovi's experience it "might triple" one-shot success.
- **Cloud agents need little new infrastructure.** A Jira automation creates a GitHub issue and assigns it to Copilot with instructions to run the same skills the team uses locally.
- **Embed the agent as a workflow participant.** Moving a ticket to "In Progress" and assigning it to a Bitovi AI agent triggers implementation. The agent pushes a branch, which opens in a Codespace for a final human review before prod.
- **One gap remains:** cloud agents can't yet build designs in Figma because of technical limitations, which he hopes will be resolved soon.

## Detailed Notes

### 00:00 — The thesis: designers and POs in the codebase
AI is making software development easier, but Meyer's claim goes further: the process is being *upended* by designers and product owners who commit "hundreds of thousands of lines of code" to his codebase, and as an engineer he's fine with it. Instead of a weeks-long design → dev → test → user testing pipeline, POs and designers build prototypes in hours, share them with stakeholders and users, gather feedback and soak up the big risks. By the time the feature reaches engineering, it is built once. He has seen this transform the organizations that adopt it. He has led Bitovi's AI enablement practice for the past year.

### 01:19 — The adoption journey
Teams move through three phases:
1. **Intrepid individual.** A courageous PO or designer learns to clone the repo, open Claude Code, vibe code a prototype and push it to GitHub. They soon learn they still need engineers and designers to flesh the feature out.
2. **Local agent orchestras.** Everyone knows how to use their own agent, and the team builds skills and practices for moving work between sources of truth (GitHub, Jira, Figma).
3. **Cloud agent orchestrating teams.** Repeated, well-worn paths prompt the question "why run this locally? Can't I click a button?" The agent takes the next step for the humans, who look at the results and decide what comes next.

For each phase he covers what it looks like, the problems teams hit and the fixes. The running example is a Hello World feature: adding tasks to a case management system. The app, skills and techniques are all open source, linked by QR code at the end.

### 03:08 — Need 1: the agent can actually build it
He sets aside "inspired design" as outside an engineer's remit and covers the remaining needs. The most important is that the agent can build what you want. On a complex codebase it has to work out front-end architecture and service architecture ("good luck if you're on a sprawling microservice ecosystem"), make data changes and then build, and each step is a chance to go wrong, especially for non-technical users. The fix is a **mocking layer using Mock Service Worker**, so the agent only builds the front end. The job finishes faster and is more likely to succeed, while the unmocked run is "still figuring stuff out."

### 04:37 — Need 2: consistency, and the three core skills
Agents make mistakes. He shows a font mismatch between the "assigned to" and "created by" fields, which designers would notice even if he wouldn't, and a data-model inconsistency: a full-name field whose dropdown shows only first names. The remedy is core agentic skills that back up prototyping. He defines a skill as a file telling the agent how to behave in a particular circumstance. The three core ones:
- **Brand skill.** New components follow colors, padding and spacing.
- **Component skill.** Reuse instead of rebuilding. Agents surprisingly create a new input even when one already exists in the codebase.
- **Data model skill.** Especially when mocking, it keeps the data model consistent and well organized as the prototype grows.

### 06:15 — Need 3: communicate visually
Non-technical people shouldn't have to use precise technical language. Figma Make Local shipped after he'd built his slides and an open-source tool that does something similar, **Convey**. His broader point is that tools letting designers drag, drop and move things around, as they always have, are a "gateway drug" to editing the codebase comfortably. A designer can say "add a due date field" without naming the component, or drag a design-system component onto the page, commit the change to the agent and watch it make the edit.

### 07:23 — Need 4: share code easily
This is the most important need for upending the process. Large orgs often have branch or PR builds that spin up an environment per pushed branch, but these take complex DevOps work. Teams without them may be closer than they think: on a pushed GitHub branch, the Code button's "+" launches a **Codespace**. It opens VS Code, which you can ignore, and runs the app if it is configured correctly. A button then produces a shareable link, open to everyone or limited to the GitHub org. The loop becomes: vibe code, click, share, get feedback, iterate.

### 08:52 — Stage 2: the cross-functional handoff
A vibe-coded prototype still needs people. A designer finalizes the design in Figma, the PO or team does a final review for consistency and sense, and stories get written in Jira for the developer who implements. The flow starts with a **shell story**: the PO drops the prototype into a Jira ticket and asks the designer to finalize it.

### 09:59 — Code → Figma with a visual diff loop
Bitovi built skills on top of Figma's MCP skills to bring the prototype into Figma. The agent builds the lowest-level components and icons first, with their component sets. Bitovi's addition is a **visual diff** between the Figma rebuild and the coded component, which tells the agent what's wrong: the checkbox outline is thicker in React than in Figma, and the accordion toggles point the wrong way. After fixing components, it builds composite components and then the whole running page, validated against Storybook or by loading the app in Playwright. The designer ends up with proper component sets and variants.

### 11:13 — Under the hood: `use_figma` and the React-to-Figma skill
The agent inspects the codebase ("I've got a button here") and calls Figma MCP's `use_figma` tool, passing JavaScript of the same kind a Figma plugin writes to recreate the button. Figma ships skills for this and expects people to extend them. Bitovi's **React to Figma skill** layers in the Storybook diffing to make it "a little tiny bit more accurate," which matters when you're potentially converting hundreds of components.

### 12:15 — Agent-assisted design review
Before implementation there's one last review. You paste links to the designs or frames into a Jira ticket and run a local **generate behavior questions** skill. It reads the ticket and the Figma files and looks for consistency problems, unclear scope relative to the codebase and other gaps. He finds the questions "surprisingly insightful." It asks where to post them, and he picks Figma comments. Example: the create page has a due-date field but the details page doesn't. The designer either adds the field or answers in the comments where behavior was under-specified, so the eventual implementation comes out right.

### 13:41 — Where to put context
A key principle for designing "agentic workflows for humans": **decide where context lives**. Bitovi often sees Figma as the source of truth, so the design Q&A goes into Figma, not Jira. Take care over where people put information so that agents can find it later.

### 14:14 — Agent-written user stories
Same pattern: paste the ticket link and the skill loads a **story template**, reads the Figma files, notes and comments, and writes the story in Jira. The PO gets a large head start and only needs to review. The story keeps links to Figma, so an implementing agent knows where to look.

### 14:50 — Correct implementation from Figma
He focuses on the two levers that matter most around Figma:
- **`get_design_context`** in Figma's MCP returns a representation of the styles and HTML the design contains.
- **Code Connect** maps each Figma component to its matching code and specifies how to instantiate each variant, framework-agnostic (React, Angular). In Bitovi's experience it "might triple the likelihood" of one-shotting a Figma design. He calls it "absolutely essential."

### 15:48 — Stage 3: moving skills to the cloud
Once local skills work smoothly, teams want a button instead of running them each time. That's possible except for one part: technical limitations currently stop a cloud agent from building designs in Figma. Using only Jira, Figma and GitHub, Bitovi wired a Jira automation such as "review design with Figma" that **posts a GitHub issue and assigns it to Copilot**, instructing it to run the same skills the team ran locally. Results post back as before. Story writing works the same way: the automation creates the GitHub issue, assigns it to Copilot, and the story gets written.

### 17:38 — Embedding the agent in the workflow
For implementation they took a different approach, and it's the one he likes best. Instead of a dropdown automation, you move the ticket to In Progress and assign it to the **Bitovi AI agent** instead of a human. It creates the GitHub issue and runs the implementation, then pushes a branch. That branch launches in a Codespace for a final human review before prod, "assuming the code was written correctly." The result is a nearly end-to-end workflow driven by cloud automations.

### 18:42 — Recap and resources
Recap: start vibe coding and solve its problems, then everyone learns to build skills, then mature skills move to the cloud so humans click through and review results. The QR code links to setup docs covering the extra MCPs, AWS hosting and the Jira automations.

## Notable Quotes
- "By the time it gets to me, I only have to build it once." [01:01]
- "A skill is just a file that tells the agent how to behave in a particular circumstance." [05:28]
- "It's like a gateway drug to get your designers, your product owners, to feel comfortable making changes in the code base." [07:01]
- "You really want to take care of where people are putting information so that your agents can go get it." [14:05]
- "Code Connect, in our experience, might triple the likelihood that you're going to one-shot a Figma design." [15:32]

## Concepts Introduced
- [[Vibe Coding]] — POs and designers prompting a coding agent into a working prototype in hours
- [[Agent Skill]] — a file telling the agent how to behave in a given circumstance, and the team's main unit of reuse
- [[Agentic Team Maturity Journey]] — solo vibe coding → local agent orchestra → cloud agent orchestration
- [[Local Agent Orchestra]] — every team member runs their own agent with shared skills that move work across tools
- [[Cloud Agent Orchestration]] — well-worn skill paths triggered in the cloud by buttons or ticket state changes
- [[Mock Service Worker Prototyping]] — mocking the backend so the agent only builds the front end
- [[Core Prototyping Skills]] — brand, component and data model skills that keep vibe-coded output consistent
- [[Visual Code Editing]] — drag-and-drop editing on top of code (Convey, Figma Make Local) for non-technical contributors
- [[Shareable Branch Environment]] — a Codespace or PR build that turns a pushed branch into a link stakeholders can open
- [[Code-to-Figma Visual Diffing]] — rebuilding coded components in Figma via MCP, verified by Storybook/Playwright diffs
- [[Agent-Generated Behavior Questions]] — an agent reviewing designs and posting gap and scope questions as Figma comments
- [[Context Placement for Agentic Workflows]] — choosing the source of truth where humans write context that agents later read
- [[Code Connect]] — Figma-to-code component and variant mapping that sharply raises one-shot implementation
- [[Agent as Ticket Assignee]] — assigning a Jira ticket to an AI agent so it runs implementation like a teammate
- [[Model Context Protocol]] — the channel (`use_figma`, `get_design_context`) through which agents read and write Figma

## Connections to Other Talks
- **01 Figma Deep Dive: Agentic Workflows and the MCP** — the Figma MCP tools (`use_figma`, `get_design_context`) and the skills Bitovi extends.
- **08 Figma Deep Dive: Agent-Built Plugins** — the same plugin-style JavaScript that `use_figma` executes.
- **07 Figma Deep Dive: Make** — Figma Make Local as the visual front door to the codebase.
- **09 Designed to Be Read** and **11 Preparing Rocket for the AI Era** — preparing design systems and Code Connect so agents can use them, the precondition for one-shotting.
- **10 Designing in the Age of the 10x Engineer** — the same role shift, with designers prototyping in code.
- **12 Skill Issue** and **16 Best Practices Are Trapped in Your Head** — skills as the way to encode team practice for agents.
- Repo: **agentic-ai-summit-2026** and **cs329a** (agents, background and cloud agents); **own-your-intelligence-2026** talk 02 (harnesses and context as the main failure point); **cs347** (HCI prototyping methods, such as rapid and parallel prototyping).

## Open Questions
- Who owns and maintains the core skills (brand, component, data model) as the design system evolves, and how does skill drift get caught?
- How does engineering review "hundreds of thousands of lines" of PO and designer code? Is the prototype code kept or thrown away when engineers "build it once"?
- What exactly blocks cloud agents from writing to Figma today (auth, plugin runtime, MCP transport)?
- How was the "might triple" Code Connect figure measured, and does it hold for large, heavily variant-ed component libraries?
- Do mocks hide integration risk that surfaces only at implementation, and how do mock data models stay in sync with real services?
- When Figma holds the Q&A and Jira holds the story, how do agents resolve conflicts between sources of truth?
