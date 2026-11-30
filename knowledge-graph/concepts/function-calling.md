---
aliases: ["tool calling", "tool use", "tools", "function calling", "LLM tool use", "tool learning", "function call", "JSON-schema tool calling", "Tool Use", "Extensions", "API Calling"]
tags: [agents, tools, architecture, interfaces, enterprise, application]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["47:10", "48:30", "50:48", "52:21"]
  - course: cmu-agents-f26
    lecture: "01"
    timestamps: ["19:31", "21:28"]
  - course: cs329z
    lecture: "04"
    timestamps: ["20:53", "23:56", "27:09"]
  - course: cs329z
    lecture: "04"
    timestamps: ["01:04:20", "01:07:52", "01:08:11"]
  - course: llm-agents-f24
    lecture: "04"
    timestamps: ["36:15", "54:55", "56:24"]
---
# Function Calling

A three-stage loop. The LLM predicts which tool to call and with what arguments, the system runs the call against a backend and waits, and the result goes back to the LLM to turn into a natural-language answer. The LLM sees only the tool's name, docstring, and typed inputs and outputs, never the implementation, so interpretable structured I/O and good descriptions matter.

## Key Points from Sources

- **cme295 Lecture 06**
- **cmu-agents-f26 Lecture 01**
- **cs329z Lecture 04**
- **cs329z Lecture 04**
- **llm-agents-f24 Lecture 04**

## Related Concepts

- [[Tool Selection]] (related to) — Router chooses which tool definitions are exposed
- [[Model Context Protocol]] (related to) — MCP standardizes how tools are defined and served
- [[Prompt Optimization]] (uses) — Tool descriptions can be iteratively optimized against labeled pairs
- [[ReAct]] (component of) — The act step executes tool calls
- [[Agent Harness]] (part of) — The harness exposes, validates, and executes tool calls.
- [[RAG]] (related to) — Retrieval is one type of tool use
- [[Tool Hallucination]] (related to) — Generated calls can name tools or arguments that don't exist
- [[REST API]] (contrasts with) — REST is human-facing; function calling is model-facing
- [[Model Context Protocol]] (prerequisite for) — MCP standardizes schemas across hosts and servers
- [[Grounding with Search]] (complementary) — Function calling takes actions; grounding provides information.
- [[ReAct]] (related to) — Function calling is the action component in ReAct-style agent loops.
