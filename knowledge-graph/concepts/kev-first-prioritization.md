---
aliases: ["KEV catalog", "EPSS", "exploitation-based patch triage"]
tags: [vulnerability-management, cve, prioritization]
type: concept
first_seen: agentic-ai-summit-2026/130
sources:
  - course: agentic-ai-summit-2026
    lecture: "130"
    timestamps: ["17:17", "18:00", "01:03:00"]
---
# KEV-First Prioritization

Ranking patches by whether the vulnerability is actively exploited in the wild (CISA's Known Exploited Vulnerabilities catalog) first, then by EPSS, using the CVSS severity score only as a tiebreaker — so an exploited 6.5 outranks a 9.2 that requires root or physical access.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 130**
