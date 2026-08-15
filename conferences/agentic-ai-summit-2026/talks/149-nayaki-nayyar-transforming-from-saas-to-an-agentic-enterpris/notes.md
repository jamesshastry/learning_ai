---
type: Talk Notes
title: "Transforming from SaaS to an Agentic Enterprise"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "149"
speaker: Nayaki Nayyar
speaker_org: Siteimprove
session_type: talk
video: https://youtube.com/watch?v=3go5NjKup4I
tags: [agentic-enterprise, saas-transformation, content-intelligence, accessibility, mcp, agent-to-agent, compliance]
timestamp: 2026-08-13T00:00:00Z
---

# Transforming from SaaS to an Agentic Enterprise

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Nayaki Nayyar (Siteimprove)
**Video:** [YouTube](https://youtube.com/watch?v=3go5NjKup4I)

## TL;DR
A five-minute case study of how Siteimprove — a 20-plus-year-old SaaS company serving over 5,500 Global 2000, Fortune 500, financial, healthcare, and public-sector customers — rebuilt itself as an "agentic enterprise" around content intelligence. The driving problems are regulatory content compliance (the European Accessibility Act, the Americans with Disabilities Act) and a new "content visibility" problem created by AI-driven search displacing traditional search, both compounded by a world where everyone can generate content and apps. Siteimprove's answer is to shift left: detect and auto-remediate issues at the moment of creation rather than auditing after the fact, delivered through an Agentic Content Intelligence Platform with four agent pillars plus an MCP server for agent-to-agent integration. A recorded live demo shows Siteimprove agents cooperating with Lovable agents over MCP to scan a site, surface roughly five accessibility issues, and auto-remediate them — collapsing work that used to take weeks or months into minutes.

## Key Takeaways
- Siteimprove serves 5,500+ customers worldwide across Global 2000 and Fortune 500 accounts, spanning financial institutions, healthcare, and the public sector.
- The compliance driver is regulatory, not optional: the European Accessibility Act (EAA) in Europe and the Americans with Disabilities Act (ADA) in North America require large enterprises to keep content accessible.
- A second, newer problem is content visibility: as search shifts from traditional engines to AI-driven search, enterprises need their content discoverable by AI systems, not just crawlers.
- The strategic response is to shift left — catch and fix issues during creation by developers, designers, and content creators, rather than remediating after publication.
- The Agentic Content Intelligence Platform, released last year, spans four pillars: accessibility agents (detect and auto-remediate), conversational analytics agents (natural-language questions generate reports and dashboards), search agents (visibility in AI-driven search), and content strategy agents (briefs, drafts, descriptions).
- Siteimprove shipped an MCP server so its agents can integrate agent-to-agent with external AI tooling — Lovable, Copilot, and VS Code were named.
- MCP-based integration compressed integration delivery from weeks or months to days or even minutes.
- The demo showed a Lovable session enumerating available agents (Siteimprove agents, Lovable agents, browser agents), exposing named capabilities — an Alt Detect agent, an AI Rules agent, and Auto Remediation agents — then running an accessibility check on a live URL that flagged approximately five issues and auto-fixing them via cross-vendor agent collaboration.
- The framing is explicitly "and, not either/or": content must be both compliant and performing, delivered on one single platform.

## Detailed Notes

### 00:02 — Framing: a SaaS incumbent reinventing itself
Nayyar opens as CEO of Siteimprove and sets the five-minute scope: how a company with more than 20 years in the industry transformed from a traditional SaaS business into what it calls the agentic enterprise, specifically in the domain of content intelligence.

### 00:25 — The infinite-content problem
The context is an AI-driven world with effectively infinite content — web, mobile, social, documents — that large global enterprises struggle to manage. Siteimprove's customer base (5,500+ customers, Global 2000 and Fortune 500, financial institutions, healthcare, public sector) makes this a cross-industry problem rather than a niche one.

### 00:58 — Compliance as the first pressure
The first recurring customer challenge is keeping content compliant, which for Siteimprove means accessible. Nayyar cites two regulatory regimes as the forcing function: the European Accessibility Act in Europe and the Americans with Disabilities Act in North America, both of which oblige large enterprises to keep their content compliant.

### 01:29 — Content visibility in the age of AI search
The second challenge is content visibility. Search has evolved beyond traditional search into AI-driven search, and Nayyar polls the room — a "gigantic conference" of practitioners — on how many now use AI-driven search to find information. The implication is that enterprises must optimize for discoverability by AI systems, not only by classical search engines.

### 02:06 — Everyone is a developer
A third pressure compounds the first two: in a world where everyone can build apps, create content, and generate designs, ensuring that all of that output is both compliant and performing becomes intractable with after-the-fact auditing.

### 02:21 — The shift-left response
Siteimprove's response is to shift left — to address the problem at the time of creation. As developers, designers, and content creators produce content, build apps, and generate designs, the platform detects issues up front and remediates them in place.

### 02:49 — The four-pillar Agentic Content Intelligence Platform
Released last year, the platform has four agent pillars: accessibility agents that detect and auto-remediate accessibility issues at creation time; conversational analytics agents that answer arbitrary questions by generating reports and dashboards; search agents that keep content visible in AI-driven searches; and content strategy agents that produce content briefs, drafts, and descriptions.

### 03:26 — The MCP server and agent-to-agent integration
Siteimprove also released an MCP server, enabling agent-to-agent integration across external AI tooling — Nayyar names Lovable, Copilot, and VS Code. The effect on go-to-market is the headline claim: integrations that used to take weeks or months can now be built in days or even minutes.

### 03:53 — Demo: Siteimprove agents cooperating with Lovable agents
A recorded demo walks through an integration with the Lovable app. Asking what agents it has access to surfaces Siteimprove agents, Lovable agents, and browser agents; asking what the Siteimprove agents can do surfaces named capabilities including an Alt Detect agent, an AI Rules agent, and Auto Remediation agents. Taking the URL of the site shown on the right-hand pane and running a quick accessibility check flags approximately five issues.

### 04:56 — Cross-vendor auto-remediation
A follow-up prompt asks the Siteimprove agents and Lovable agents to work with each other to identify and fix the flagged issues. The agents are called through the MCP server, detect the issues, and auto-remediate them. Nayyar's point of comparison: detection plus remediation used to take weeks to months and now runs in minutes.

### 05:31 — Closing: compliant *and* performing
The closing frame is that customers should not have to choose. Across their infinite volume of content, the goal is content that is both compliant and performing — "not an either/or, it's an and solution" — all on a single platform.

## Notable Quotes
- "How we, as Siteimprove, who have been in the industry for over 20 plus years, transformed from a traditional SaaS business into what we call the agentic enterprise."
- "Our response... is to shift left, is to address this problem at the time of creation."
- "That has really transformed how we build integrations to the market, which used to take maybe I would say weeks or months, sometimes can now be done in days or even minutes."
- "It's not an either/or a for us, it's an and solution."

## Concepts Introduced
- [[Agentic Enterprise]] — a company whose product and operating model are rebuilt around autonomous agents rather than traditional SaaS workflows
- [[Agentic Content Intelligence Platform]] — Siteimprove's four-pillar agent platform for accessibility, conversational analytics, search visibility, and content strategy
- [[Shift Left Compliance]] — detecting and remediating accessibility and compliance issues at content creation time rather than post-publication auditing
- [[Content Visibility in AI Search]] — the problem of ensuring enterprise content is discoverable by AI-driven search rather than only traditional search engines
- [[Model Context Protocol Server]] — the integration surface Siteimprove ships so external AI tools can call its agents agent-to-agent
- [[Auto-Remediation Agent]] — an agent that not only detects accessibility defects but applies the fix automatically
