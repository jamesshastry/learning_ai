---
type: Lecture Notes
title: "Tool Use for Language Model Agents"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "02"
video: https://youtube.com/watch?v=jXChFB4JSyw
tags: [tool-use, function-calling, constrained-decoding, mcp, evaluation]
timestamp: 2026-09-27T00:00:00Z
---

# Tool Use for Language Model Agents

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=jXChFB4JSyw)

## TL;DR

Graham Neubig develops tool use from first principles: tools extend a model with fresh information, exact computation, private state, and external actions, but a harness must serialize, validate, dispatch, and match every call and result. The lecture connects typed function calling, code as a meta-tool, grammar-constrained decoding, MCP, parallel calls, security, and layered evaluation.

## Key Takeaways

1. A tool is an interface through which a language model requests execution by external software; the model proposes, while the harness decides what actually runs.
2. Narrow typed tools are easier to validate and secure, while programmatic tools compose complex work efficiently but expose a much larger action surface.
3. Tool schemas and messages become model-specific token sequences through chat templates, so interoperability at the API layer does not imply identical model protocols.
4. Constrained decoding can guarantee syntactic and schema validity, but cannot guarantee correct tool selection, safe authorization, truthful arguments, or task success.
5. Evaluation should separately measure tool choice, argument correctness, execution, result interpretation, and end-to-end task completion.

## Detailed Notes

### What tools add [00:00-10:19]

Tools let models access capabilities not reliably present in their parameters: current web information, exact calculation, private application state, and real-world actions. Examples range from `finish(text)` and search to sandboxed code execution, image generation, and application-specific APIs. A call is worthwhile only when its benefit exceeds latency, monetary cost, failure probability, and risk.

### Typed functions versus code as a meta-tool [10:20-17:58]

An agent can receive many narrow API functions or a general program-execution tool. Code provides loops, variables, libraries, and composition in one action and often reduces the number of agent turns. That expressiveness also makes validation, dependency security, filesystem/network control, and auditing harder, so it must run with sandboxing and resource limits.

### Serialization and dispatch [17:59-26:02]

API roles, messages, and tool definitions are serialized by a chat template into the model's input sequence. The model emits a protocol-specific call containing a name and arguments. The harness parses it, looks up the registered definition, validates and constructs an action, executes it, and returns an observation. Unique call IDs associate results with requests, especially when calls run in parallel.

### Grammar-constrained decoding [26:03-38:15]

JSON alone does not ensure that a call follows a tool's schema. JSON Schema can restrict required fields, types, enumerations, and additional properties. A byte-level pushdown automaton tracks grammar state and nested structures, tests candidate token bytes, and masks invalid logits during decoding. Caching makes mask construction practical. This guarantees form, not semantics: a schema-valid call may still select the wrong tool, use a plausible but false value, exceed permissions, or fail the task.

### MCP and tool interoperability [38:16-45:15]

The Model Context Protocol standardizes discovery and invocation between AI applications and tool servers. It is useful when tools are independently deployed, dynamically discovered, shared across clients, or require transport and authentication conventions. It does not remove the need for careful interface design, authorization, sandboxing, or result validation.

### Parallelism and evaluation [45:16-57:22]

Independent calls can execute in parallel to reduce round trips, but dependencies require explicit ordering and call/result IDs. Evaluation must diagnose the full stack: whether the model chose the right tool, supplied correct arguments, formed a valid call, recovered from execution errors, interpreted observations correctly, and completed the user's intent. Provider support differs because constrained decoding must be implemented in the inference engine, not merely requested in an API.

## Notable Quotes

> “A tool is basically an interface through which a language model can invoke an external computer program.” [00:23]

> “The model proposes; external software decides whether and how to execute.” [00:38]

> “Constraints ensure form—not truth, permissions, tool choice, or task success.” [28:00]

## Concepts Introduced

- [[Tool Interface]] — a named, described, typed capability exposed to a model
- [[Programmatic Tool Calling]] — using executable code as a compositional meta-tool
- [[Chat Template]] — serialization from API messages and tool schemas to model tokens
- [[Grammar-Constrained Decoding]] — token masking that forces output to follow a grammar
- [[JSON Schema]] — machine-readable structural constraints for tool arguments
- [[Model Context Protocol]] — a client/server convention for discovering and invoking tools
- [[Parallel Tool Calling]] — issuing independent tool requests together and matching results by ID

## Connections to Other Lectures

Lecture 01 introduced the harness and ReAct loop. Lecture 03 explains why repeated calls make context growth and caching central system concerns. Safety lectures build on the distinction between syntactic validity and authorization, while agent evaluation and training use the layered failure signals described here.

## Open Questions

- When is a general code tool preferable to a collection of narrow typed functions?
- How should an agent reason about the cost and risk of a tool before invoking it?
- Which parts of protocol interoperability belong in standards such as MCP versus individual harnesses?
