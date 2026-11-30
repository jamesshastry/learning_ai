---
type: Talk Notes
title: "Figma Deep Dive: Agent-Built Plugins"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "08"
speaker_org: Figma
session_type: talk
video: https://youtube.com/watch?v=5g7c4-EtmS8
tags: [ai-workflow, generative-plugins, figma-agent, plugin-api, malleable-software, end-user-programming, design-tools, ui-component-library, shaders]
timestamp: 2026-11-29T00:00:00Z
---

# Figma Deep Dive: Agent-Built Plugins

**Conference:** Config 2026 (Figma)
**Speaker:** Figma team (Georgia, product; Avery, software engineering; Jason, product design)
**Video:** [YouTube](https://youtube.com/watch?v=5g7c4-EtmS8)
**Format:** ~32 min talk with live demos

## TL;DR
Figma's **generative plugins** let anyone describe a tool in chat and have the Figma design agent build it as a real plugin. It runs on the existing Plugin API, creates artifacts on the canvas and behaves like any other plugin, but you never open an editor or write code. The thesis is "if you can describe the tool, you can build the tool." The useful unit is often not a product but a small, situational tool that saves ten minutes a day or gets you through one launch, and it is fine to throw it away afterwards. Three design decisions make this work. First, the agent **asks clarifying questions** about controls before generating, so the first try lands. Second, the plugin's UI is composed from **PropsKit**, a new Figma-native control library. It includes sliders, joysticks, easing curves, 3D controls and **on-canvas handles**, so agent-built tools look native and can map unusual controls onto properties. Third, the tool **travels with the work**: running a plugin attaches it, along with its last settings, to the file and to the generated layer. Collaborators therefore get it without publishing or installing anything, and duplicating or copying the layer brings the tool along. The sharpest point for an AI student is the economics. Tokens are spent once, when the agent builds the tool. Running the plugin afterwards is plain deterministic code and costs nothing. This turns one-off agent generation into a reusable, shareable artifact instead of a repeated inference bill. Demos ran from one-sentence prompts (a live weather-data plugin, a frame navigator, a gradient grid) up to a game terrain builder generated from a detailed PRD pulled in through the Notion connector. They also included a nail-design studio composed from shader fills and effects, and a webcam face-tracing plugin keyframed into Motion.

## Key Takeaways
- **A generative plugin is a real plugin.** It uses the Plugin API, creates artifacts in Figma and runs like any plugin. The team kept the name "plugins" (after trying "gen tools", "agent tools", "custom tools" and "trad plugins") so the mental model builds on the existing ecosystem.
- **"If you can describe the tool, you can build the tool."** You need no coding, editor or framework, only a workflow you want to solve. Designers have long had clear ideas for tools but were shut out because building them was engineering work.
- **Situational, disposable tools are a legitimate goal.** Sometimes the need is a tool that is useful this week and then never again, and the team explicitly endorses that.
- **The point is the tool, not a career change.** The goal is neither a pile of vibe-coded plugins nor designers becoming full-stack engineers. It is getting the tool you need to do your job.
- **The agent asks before it builds.** It first identifies what type of plugin you want. If the request is ambiguous it asks follow-up questions about controls or UI components (for example "location, temperature, or both?") so the result aligns on the first try. When done, it puts a run CTA in the chat.
- **PropsKit gives agent-built UIs a native look.** This new plugin UI library holds Figma's own controls. The agent uses it by default, but it can bring in custom controls or follow a different UI direction if you push it.
- **Expressive controls open up new design space.** Beyond sliders, number inputs and dropdowns, you can ask for easing curves, joysticks or 3D controls and have the agent map them to properties you would never have thought to map, such as a joystick bound to "chaos".
- **On-canvas handles move control onto the artwork itself.** You can ask the agent to expose a property, such as gradient position or light direction, as a draggable handle on the canvas rather than a panel field.
- **Live preview tightens the feedback loop.** Dragging a plugin control (a rotation, say) updates the generated artifact on the canvas in real time.
- **Tools attach to the file and to the layer.** Running a plugin adds it to the file's tool list and associates it with the generated layer. Reopening restores the exact settings used (brand colors, angle and so on).
- **The tool travels with the work.** Collaborators in the file can use it with no publishing, link or install step. Duplicating a layer or copying it to another file brings the plugin along.
- **Build once, run free.** Tokens are spent only while the agent builds or edits the tool. Running any generative plugin (your own, Figma's or a teammate's) is free, which matters now that admins want "cost conscious" usage after the "token-maxing era".
- **Start small, then iterate.** The recommended practice is to get a minimal version working and then add features. Examples are adding a follow-a-path option to a vector blend, or adding an icon or preview to the weather plugin.
- **Iteration entry points are everywhere.** You can edit from the chat, from the left-rail tools bar (recent tools, or filter by "created by you" and category), through the "..." menu (Edit reopens the agent with the plugin's context loaded; Rename fixes the agent's "very creative names"), or from slash commands.
- **Heavier tools come from front-loaded specs.** A teammate wrote a detailed PRD, including mock code and function outlines, in Notion and fed it to the agent through the Notion connector. The result was a two-part game tool: a frame slicer plus a multi-elevation terrain builder.
- **Generative plugins compose with shaders.** The nail studio pulls shader fills that already live in the file (shape, scatter) and layers a shader effect with an on-canvas light handle. Plugins, shader fills and shader effects become building blocks for one another.
- **The whole Plugin API is available.** One teammate's plugin used the webcam to trace faces, placed them on the canvas and keyframed the video into Motion. Ambitious uses are possible.
- **What's next:** PropsKit and on-canvas handles are available now for generative plugins and are coming to classic plugins. Publishing generative plugins to the community and to organizations is in progress. For now you share them through file access or by copying across files.

## Detailed Notes

### 00:00 — Introductions and framing
The session is hosted on stage, then handed to the build team. Georgia is on the product team. Avery is a software engineer who has worked on APIs and plugins and most recently generative plugins. Jason is a product designer who shaped how generative plugins show up in workflows. The host frames deep dives as showing "all the work that goes into building something that eventually feels incredibly seamless."

### 01:55 — Origin: a ~45-day "fever dream" project
The project began about 45 days before Config. Figma has an internal Slack channel culture of posting experiments. Jason had been riffing on "what if you could extend Figma without ever leaving the canvas": you ask in the flow and Figma gives you the tool you need. He "put my agents to work" and, after about a week plus polish, posted a prototype. Within one evening a colleague building prompted shaders (which became Figma shaders) got in touch, a meeting was set up, and Georgia started "pulling some strings" to form an early team. After pitches, leadership reviews and plenty of "creative discussions", the team designed, built and iterated its way to launch.

### 04:30 — Why: designers locked out of tool building
Designers have clear ideas about the tools they want, but building plugins has been an engineering task. Engineer friends often lack the time. Even if you can vibe code a tool, it usually happens outside Figma. The pitch: if you can describe it, you can build it. They also reframe the unit of value. Sometimes you need "just a tool" that saves 10 minutes a day or helps you through one launch, "useful this week, maybe next week, and then maybe never again — and that's completely OK." The aim was something "lighter, more immediate."

### 05:48 — Naming and the mental model
They struggled over the name and tried tools, gen tools, agent tools, custom tools, agent-built plugins and "trad plugins". They settled on **generative plugins** to keep the mental model simple and to build on the existing ecosystem: they use the Plugin API, create artifacts in Figma, and "run like plugins because they are plugins." There are two design principles. First, building should need no deep technical knowledge: no code, no editor, no new frameworks, "just a workflow." Second, if anyone can build them, they must look and feel like Figma, using Figma's patterns, controls and components.

### 07:22 — Demo: building a live-weather plugin from the agent
The scenario is OffTrail, a fictional outdoor meetup app. You start plugin creation in the Figma agent, which offers seeded prompts (effects, shader fills) for people who don't know what to build. Jason prompts: create a plugin that pulls live weather data and pastes only the temperature into the weather card component. He also tells it to ask him about controls. While it works, Avery explains the agent's flow. It identifies the plugin type, asks follow-up questions about controls and UI components if the request is unclear (so you align on the first try), and finishes with a run CTA in the chat. The agent does ask: "location, temperature, or both?" The answer is temperature.

### 09:36 — PropsKit: a native UI library for plugins
Even without specifying a UI, the agent captures Figma's style because of **PropsKit**, a new UI library for plugins. A canvas full of PropsKit controls shows the parts the agent composes. PropsKit is the default, but the agent can bring custom controls or follow a different UI if you push. A new **tools bar** in the left rail holds Weave tools, shader effects, shader fills, classic plugins and generative plugins.

### 10:48 — Demo: 3D-to-2D perspective tool and tools attached to work
On an OffTrail slide with an empty black frame, Avery runs a first-party 3D-to-2D perspective tool. She picks a donut shape, sets the rotation, chooses the brand blue and orange, and generates. Dragging rotation updates the canvas live. The key behavior: once run, the plugin **becomes part of the file** (listed on the right for quick relaunch) and **part of the generated layer**. Selecting the donut shows the tool, and reopening it restores every setting used. Teammates riff on variants, including chromatic, lens distortion, halftone, dither and outline shader effects layered on the donut.

### 13:30 — "The tool always travels with the work"
Because the tool is attached to the file and the layer, every collaborator can use it with no publishing, link or install step. Duplicating the layer duplicates the tool, and copying the layer to another file brings the tool with it. A Bento grid builder from the keynote shows this: the tool came with the dropped-in content, and "reshuffle" cycles the images.

### 14:47 — Demo: Vector Blend Path and expressive controls
Jason built a plugin in "the last couple hours" that blends one vector node into another with all the intermediate steps. It is opened from the Properties panel, and he selects two nodes. He highlights PropsKit's range of controls. Beyond sliders and dropdowns, you can request **easing curves, joysticks, 3D controls** and ask the agent to map them to unexpected properties, which "opens up a whole new way of playing around in the canvas." He dials up the step count, then demonstrates **start small, then build on top**: he later asked for the blend to follow a path. A blue line represents the path, and editing its curve and rotation updates the blend in real time.

### 17:14 — The weather plugin, one-shot
Back in the agent, the plugin is ready, with usage instructions. It is a one-shot build. Jason sets Miami and inserts the temperature, which comes in as Celsius. Because the temperature control was requested, a toggle switches it to Fahrenheit (82 degrees). If a control was missing, you would just return to the chat and ask, for example for a forecast icon or a component preview.

### 18:33 — Editing, renaming and slash commands
Iteration entry points:
- the left rail's recently run plugins;
- the source view filtered by "created by you" and by category;
- the "..." menu with **Edit**, which reopens the agent chat with the plugin's context loaded, and **Rename** ("agents create some very creative names");
- **slash commands**, since every created plugin appears there to run or to iterate on through the agent.

### 19:53 — Economics: build once, run free
They address token anxiety directly: "we're no longer in that same token-maxing era and our admins are telling us to be a little bit more cost conscious." The answer is architectural. You pay tokens once to create a plugin, and **running it is free**, whether it is yours, Figma's or a teammate's. Agent generation produces a durable, deterministic artifact rather than an inference call on every use.

### 20:26 — Team showcase: one-prompt tools
- **Frame navigator** (Jason): built from one prompt because he feared not finding the first frame on stage. It animates and navigates to frame 1, 2, 3 and so on. The point is "you can just build plugins for the most random things."
- **Gradient Grid Generator:** creates a grid of shapes under a spanning gradient, a job that normally needs masks and fiddly rework. Adding rows or columns recalculates everything in place. He asked for **on-canvas handles** to move the gradient, then a radial option with its own handle. He also asked for a "chaos" control on a joystick without knowing what it would do: it scatters elements while the structure stays intact.

### 23:13 — Showcase: game terrain builder from a PRD
In contrast to the one- or two-sentence prompts so far, a teammate had a very specific vision. She wrote a detailed **PRD in Notion**, including mock code and function outlines, and fed it to the agent through the **Notion connector**. The resulting tool has two parts:
1. **Frame slicer:** a convenience tool that slices a tile-set design into pieces with the exact naming pattern the next stage expects, producing components.
2. **Terrain builder:** a map frame whose grid resizes with the frame. You paint tiles from the loaded tile set, and each additional pass adds an elevation level. Then you generate the map, swap tile sets for other levels and export for a game engineer.

### 25:41 — Showcase: nail studio composing plugins with shaders
The keynote's nail generator, built by a teammate, looks like a single plugin. In fact it relies on a set of **shader fills** in the file, one per nail style (shape, scatter and so on). When run (shape, length, Figma brand colors, an "aura" pattern), it finds the shader fills present in the file and applies them to the generated nails. On top sits a **shader effect** with curvature, gloss and intensity parameters, plus an on-canvas handle for light position. It shows shader effects, shader fills and generative plugins composing into "one super powerful and useful tool."

### 28:07 — Showcase: webcam face tracing into Motion
A teammate sent this one late at night "casually" to show that "you have the whole plugin API available to you." The plugin uses the laptop webcam to record faces, then places outlined face traces (nose and other features) on the canvas. Opening **Motion** shows the entire face video keyframed onto the canvas. The takeaway is that you can push the limits or just build fun things for your team.

### 29:58 — What's next and closing
- PropsKit and on-canvas handles are available today for all generative plugins and are coming soon to classic plugins, so existing plugins can upgrade.
- Generative plugins will soon be publishable to the community and to organizations. First-party ones can already be browsed in the community. For now, share by inviting people to the file or copying across files.
- The ask: pick a workflow that bothers you or a tool you can't find and build it with the design agent. Start very small, or go big with a PRD pulled in through connectors.
- The team runs as "a mini company inside Figma", "super AI-pilled" and shipping relentlessly. Everything shown was built in the weeks before Config. If something breaks, "tell the agent to fix it," and share feedback.

## Notable Quotes
- "If you can describe the tool, you can build the tool." [05:13]
- "Something that's useful this week, maybe next week, and then maybe never again. And that's completely OK." [05:29]
- "They run like plugins because they are plugins." [06:24]
- "The tool always travels with the work." [14:06]
- "You create it once and then it no longer costs you to run it." [20:04]

## Concepts Introduced
- [[Generative Plugins]] — agent-built Figma plugins created from a chat description, running on the standard Plugin API
- [[Figma Plugin API]] — the extension API that generative plugins compile to, giving them full plugin capabilities
- [[PropsKit]] — Figma-native UI control library the agent uses by default to compose plugin interfaces
- [[On-Canvas Handles]] — plugin properties exposed as draggable handles on the artwork rather than panel fields
- [[Expressive Control Mapping]] — binding unconventional controls (joystick, easing, 3D) to unexpected properties
- [[Agent Clarifying Questions]] — the agent asking about controls or UI before generating, so the first try aligns
- [[Work-Attached Tools]] — plugins that attach, with their settings, to the file and generated layer and travel with copies
- [[Build-Once Run-Free Tools]] — paying inference cost only at creation; running the resulting plugin costs nothing
- [[Situational Tools]] — small, short-lived tools built for one week or one launch, explicitly disposable
- [[Generative Plugin Composition]] — plugins that consume shader fills and effects already in the file
- [[Front-Loaded Specification]] — a detailed PRD fed to the agent through a connector to build a complex tool
- [[Malleable Software]] — users reshaping their own tools, here by describing plugins in natural language
- [[Vibe Coding]] — the outside-Figma, code-centric alternative the product positions itself against
- [[Direct Manipulation]] — live, on-canvas control that keeps users in charge of agent-built outputs

## Connections to Other Talks
- **01 Figma Deep Dive: Agentic Workflows and the MCP** and **02 Figma Deep Dive: Agents** cover the same Figma agent that builds these plugins, plus connectors and MCP context.
- **07 Figma Deep Dive: Make** is the sibling "describe it, get software" product. Make builds apps and prototypes, while generative plugins build canvas tools.
- **21 Figma Deep Dive: Weave** covers Weave tools, which share the new left-rail tools bar. Shader fills and effects recur in creative workflows.
- **12 Skill Issue: How We Built an OS for PMs at Figma** and **16 Best Practices Are Trapped in Your Head** both deal with packaging personal workflows as reusable agent artifacts. Here the artifact is a plugin rather than a skill.
- **13 AI Will Upend Your Process** and **10 Designing in the Age of the 10x Engineer** discuss designers building their own tools and the shifting designer/engineer boundary.
- **cs347 (HCI)**: the Human-Centered AI lecture covers malleable software and direct manipulation, and how control and automation can coexist.
- **agentic-ai-summit-2026** talk 117: front-loaded specification (a PRD in Notion handed to an agent) matches the terrain-builder workflow.

## Open Questions
- How is the safety of agent-generated plugin code reviewed, especially for network access (live weather) and device access (webcam), once plugins become publishable to the community and to organizations?
- When a tool travels with a copied layer into another file or organization, what governs trust, versioning and updates of that embedded tool?
- Does PropsKit-by-default homogenize plugin UIs, and how much does "native look" depend on the agent faithfully choosing the right controls?
- How reliable is one-shot generation for complex tools, given that the terrain builder needed a carefully written PRD? Where is the boundary between a one-sentence prompt and a spec?
- With build-once, run-free economics, will teams accumulate large libraries of disposable tools, and how will they find, deduplicate and maintain them?
