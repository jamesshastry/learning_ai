---
aliases: ["A2A", "A2A Protocol", "agent commerce protocol", "inter-agent communication", "agent interoperability", "Agent2Agent Protocol", "Agent-to-Agent Protocol"]
tags: [multi-agent, protocols, communication, agent-protocols, mcp, interoperability, agentic-commerce, enterprise]
type: concept
first_seen: cs329z/08
sources:
  - course: cs329z
    lecture: "08"
    timestamps: ["52:13", "52:55", "53:40", "54:45"]
  - course: agentic-ai-summit-2026
    lecture: "07"
    timestamps: ["17:52", "18:09"]
  - course: agentic-ai-summit-2026
    lecture: "45"
    timestamps: ["05:03", "06:38"]
---
# Agent-to-Agent Context Sharing

The problem of getting heterogeneous agents — a ServiceNow agent, a Salesforce agent, a home-grown agent — to collaborate on a multi-step process while passing the right context and data. Wire protocols such as A2A and standard SDKs are considered solved; deciding which data to grab for which task is the actual difficulty.

## Key Points from Sources

- **cs329z Lecture 08**
- **agentic-ai-summit-2026 Lecture 07**
- **agentic-ai-summit-2026 Lecture 45**

## Related Concepts

- [[Model Context Protocol]] (contrasts with) — MCP links agents to tools and data, A2A links agents to agents
- [[Multi-Agent System]] (component of) — Standard communication layer
- [[Agentic Harness]] (component of) — inter-agent messaging is part of the harness layer around the model
