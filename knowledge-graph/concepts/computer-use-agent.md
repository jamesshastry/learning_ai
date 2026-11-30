---
aliases: ["CUA", "GUI agent", "Desktop Agent", "Screen-Based Agent", "computer use agent", "computer use", "UI agent", "computer-use agents", "screen-native agents", "computer use model", "browser use agent", "Computer-Use Agent"]
tags: [agents, computer-use, multimodal, agent-data, application, architecture, deployment, gui-agents, automotive-ai, computer-use-agents, ui-automation, browser-agents, automation, browser-automation]
type: concept
first_seen: cmu-agents-f26/07
sources:
  - course: cmu-agents-f26
    lecture: "07"
    timestamps: ["02:00", "05:02"]
  - course: cs329z
    lecture: "11"
    timestamps: ["33:46", "35:17"]
  - course: llm-agents-f24
    lecture: "11"
    timestamps: ["25:00", "30:00"]
  - course: agentic-ai-summit-2026
    lecture: "128"
    timestamps: ["03:51", "04:56"]
  - course: agentic-ai-summit-2026
    lecture: "148"
    timestamps: ["00:32", "01:07"]
  - course: agentic-ai-summit-2026
    lecture: "46"
    timestamps: ["01:18", "05:19"]
  - course: agentic-ai-summit-2026
    lecture: "55"
    timestamps: ["00:09", "02:54"]
  - course: agentic-ai-summit-2026
    lecture: "89"
    timestamps: ["01:22", "06:36"]
---
# Computer Use Agent

An agent that operates software through its user interface rather than an API — reasoning over the screen with computer vision and, where possible, the underlying HTML and DOM including hidden elements — then clicking, typing, and scrolling. Narada's covers green-screen legacy terminals, browser portals and SaaS tools, and Citrix remote desktops.

## Key Points from Sources

- **cmu-agents-f26 Lecture 07**
- **cs329z Lecture 11**
- **llm-agents-f24 Lecture 11**
- **agentic-ai-summit-2026 Lecture 128**
- **agentic-ai-summit-2026 Lecture 148**
- **agentic-ai-summit-2026 Lecture 46**
- **agentic-ai-summit-2026 Lecture 55**
- **agentic-ai-summit-2026 Lecture 89**

## Related Concepts

- [[Visual Grounding]] (prerequisite for) — Reliable interaction requires locating intended controls in the observation.
- [[Human Demonstration Recording]] (uses) — OpenCUA's recording tool
- [[Inverse Dynamics Model]] (uses) — Used to label screen videos with actions
- [[Agent-Computer Interface]] (alternative to) — Computer use agents use visual interfaces rather than command-line ACIs.
- [[Capability Overlap]] (instance of) — the GUI agent can duplicate other agents' capabilities via the screen
- [[Long-Horizon Enterprise Workflow]] (enables) — needed because APIs are limited or absent for many steps in these processes
- [[Vision-Language Model]] (enabled by) — VLMs supply the screen perception and reasoning that computer use requires
- [[Robotic Process Automation]] (contrasts with) — RPA replays scripts in static environments; computer use adapts to context and UI changes
- [[API-fication of the Web]] (enables) — a sea of browser-operating agents is what actually turns arbitrary sites into queryable services
- [[Browser as Renderer]] (enabled by) — because state exists only in rendered pixels, vision-based operation is the reliable interface
