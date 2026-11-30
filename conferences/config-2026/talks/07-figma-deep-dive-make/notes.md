---
type: Talk Notes
title: "Figma Deep Dive: Make"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "07"
speaker_org: Figma
session_type: talk
video: https://youtube.com/watch?v=q_-udq6jXpw
tags: [ai-workflow, figma-make, design-systems, make-kits, guidelines-as-markdown, agent-skills, context-engineering, prototyping, templates]
timestamp: 2026-11-29T00:00:00Z
---

# Figma Deep Dive: Make

**Conference:** Config 2026 (Figma)
**Speaker:** Figma team (two Figma design advocates, introduced only as Laura and Brett)
**Video:** [YouTube](https://youtube.com/watch?v=q_-udq6jXpw)
**Format:** ~30 min talk with live demos

## TL;DR
Two Figma design advocates take on the most common complaint about Figma Make: "it doesn't use my design system." Their answer is that Make is good at designing with a design system, *but it has to be taught how*, and handing it a component library is not enough. The teaching artifact is the **Make Kit**: a code version of your components (usually installed as NPM packages) packaged with **machine-readable guidelines written in Markdown**. Templates are pre-baked starting points built on top of a kit. The core technique is context engineering for a design-system agent. Huge human-readable guideline sites (they use SAP's enterprise Fiori system as the stress test, plus a smaller brand with only a Figma library) get translated by an LLM into a **modular guideline tree**. That tree has three high-leverage entry files: a **Guidelines.md** "front door" that sets product character and the required reading order, a **discovery file** that tells the agent where to look for components, source, stories and icons (which explicitly prevents hallucinated components, props and imports), and a **setup file** listing the exact CSS imports, providers, theming and build config. The reason for keeping files modular is the same reason humans skim long letters: models like bite-sized information and should consult files deliberately, not scan everything on every move. They then test the kit with a realistic screen-generation prompt, not "make me a button". A custom **compliance-check skill** scores component usage (4.7/5 against a 3.8 publish threshold), and they generate a **component showcase** as the kit's landing page. The template layer adds an **onboarding overlay** and **prompt presets** that re-skin the whole interface in one click. The governance point is that guidelines and skill files now sit alongside library and documentation as design-system deliverables. Kits are governed, versioned artifacts whose updates propagate to every consuming template and Make file. The sharpest insight is that design-system teams' work becomes *writing the programs agents learn from*. Make knows Kung Fu only because someone wrote the guidelines.

## Key Takeaways
- **"Make doesn't use my design system" is a context problem, not a capability problem.** Make can design on-system, but it needs explicit guidance beyond a component library.
- **Prototyping code is not production code.** Production needs stability, integration pipelines and heavy QA. Prototype code wants speed, fast builds and few dependencies. Code is now a design material, not only the end state.
- **NPM packages are the bridge.** An NPM package is a versioned bundle of reusable code (buttons, inputs, layouts, patterns). Many teams already ship their production design system this way, and Make can install it directly.
- **No NPM package? Generate one.** LLMs are good at generating a valid NPM package from a Figma library, and Figma can publish it to a private NPM registry.
- **Library vs Make Kit vs template.** A library is the familiar Figma asset set. A Make Kit is a code representation of components plus usage guidelines, so Make can produce code-backed designs that stay on system. A template is a pre-baked starting point that saves time and credits. Kits can use NPM packages, and templates can use kits, but neither has to.
- **Markdown is the lingua franca for agents.** It is simple, lightweight and structured, so models parse it quickly. The team spent six months "thinking, talking and dreaming in Markdown."
- **Rules are the critical piece.** However components get into Make, guidelines are what give Make (or any LLM) the structure to work with.
- **One generic guidelines file can't carry an enterprise system.** Theming, dozens of components, accessibility and writing standards need to be split up.
- **Models skim like people do.** The energy-bill analogy: you read the first and last paragraph of a long letter, and LLMs are similar. Bite-sized, modular files give more cohesive output.
- **Three entry files matter most.** Foundations, component and layout files are familiar. The high-leverage ones are Guidelines.md, the discovery file and the setup file, because they let Make consult the rest deliberately instead of rescanning everything.
- **Guidelines.md is the front door.** It sets product character (density, surfaces, elevation, overall UI feel), sets defaults, and defines the required reading order. It should be high-signal.
- **The discovery file prevents hallucination.** It tells the agent where to find component guidance, source code, stories, docs and icons, and how to verify decisions. Making discovery explicit prevents invented components, props, imports and icons.
- **The setup file must be exact.** It lists CSS imports, providers, theme setup, package usage and build configuration. If you skip it, components render wrongly or fail at runtime. Write it with dev partners and with Make itself when installs fail.
- **Translating human guidelines into machine guidelines is easy now.** Paste the public guidelines into an LLM, give it the target structure, and use skills to check the Markdown stays faithful to the source. SAP's took about 42 minutes, as a starting point to refine with engineers, PMs and design peers.
- **Test with a realistic prompt, not a button.** Generate a plausible product screen to stress the kit, then check components on the canvas (purple outlines mean real components) and in code (a real `ObjectPageSection`, not a random div).
- **Encode verification as a skill.** A design-system compliance skill walks the output, checks each component's usage and properties, and scores it out of 5 against a publish threshold. Prompt queuing lets the check run automatically after generation.
- **Build templates from prompts alone.** For rigid enterprise templates, skip design attachments and use only a detailed prompt. That hard-tests whether the kit is truly set up.
- **Make templates self-explaining.** An onboarding overlay explains purpose, what can change and what resources exist. A presets panel of pre-baked prompts switches layouts or themes in one click.
- **File placement is part of the context design.** Guideline files go in the guidelines folder. Template-specific presets and overlay code go in the app folder, because they belong to the template rather than to the system rules.
- **Design systems now ship four artifacts.** Library, documentation, guidelines and skills feed into Make Kits as governed artifacts. Kit updates (packages and guidelines) push down to every consuming template and Make file when published.

## Detailed Notes

### 00:56 — Framing: design-system people were not forgotten
The presenters open by rebutting social-media claims that Figma shipped nothing for design-system teams. They cite motion variables (aligned with W3C design-token standards), design-system support in Figma Weave, and the ability to use a code design system through code layers or a local code base in Make. Then they state the session's premise. The most common feedback is "Make is great, but it's not using my design system, so it's not useful." Their claim is that Make is generally good at designing with your design system, but it is "not quite as simple as giving it your component library." The 30 minutes cover how to bring the system in and keep output as faithful as possible.

### 02:52 — Prototype code vs production code, and NPM packages
The old mental model is that code is the end state. Code generation now moves at design speed, so code becomes a working material. Production code needs stability, integration pipelines and heavy QA. Prototyping code is the opposite: speed, fast builds, fewer external dependencies. You can still bring your *production* design system into prototypes via **NPM packages**, defined as versioned bundles of reusable code installed into an app so it uses the same buttons, inputs, layouts and patterns. If your system isn't distributed via NPM, they cover that later.

### 04:00 — Library, Make Kit, template
- **Library**: the familiar Figma component library.
- **Make Kit**: a code representation of your components *plus* usage guidelines, packaged together so Make can execute code-backed designs that stay on system. Kits may use NPM packages but don't have to.
- **Template**: a common starting point for new Make files. Generating from a template pre-bakes the work done to reach that point, which saves time and credits. Templates may use kits but don't have to.

### 04:48 — Markdown as the language for agents
For six months the team has been "thinking, talking and dreaming in Markdown." They call it a surprising linchpin of agentic workflows. It is simple and lightweight but structured, so models understand it quickly, which makes it one of the main languages "we use to talk to the machines." The material comes from work with strategic accounts, not theory.

### 05:33 — The two case studies
- **SAP Fiori**: a complex enterprise design system with many guidelines and components, so lots for Make to know and to get wrong. Their argument is that if it works for SAP, it works for yours. They credit SAP's design-system leads for enabling rigorous testing.
- **A smaller travel brand** (the name is garbled in the transcript): a less mature system with a small Figma library, some screens, light guidelines and *no NPM package*. Because the goal is prototype code, an LLM can generate a valid NPM package from the Figma library, and Figma can publish it to a private NPM registry.

Either way, one piece is still required: **rules**.

### 07:35 — Why guidelines must be modular
Guidelines give Make, or any LLM, the structure to work with. Make starts from a pre-prepared guidelines file, but for enterprise systems one generic file can't hold theming, dozens of components, accessibility and writing standards. The analogy is a long letter from an energy provider, where you read only the first and last paragraphs, and "large language models are not that different." They want bite-sized information, so a solid, modular structure is key to cohesive output.

### 08:30 — The recommended guideline tree
They show a white-label recommended structure: foundations, components and layout composition (all familiar), plus three high-level files that are the focus:
- **Guidelines.md (the front door)**: product character such as density, use of surfaces, elevation and overall UI feel, which shapes every later decision. It also defines the *required reading order* for the key files. It should be high-signal: orient the agent, set defaults, point to what to read next.
- **Discovery file**: teaches navigation. It says where component guidance, source code, stories, docs and icon references live, and *when and how to verify decisions*, not just a folder list. Making discovery explicit prevents hallucinated components, properties, imports and icons.
- **Setup file**: required CSS imports, providers, theme setup, package usage and build configuration, meaning everything needed to install the package correctly. If it's missing, components render wrong or fail at runtime, so it must be exact. It's a good file to co-write with dev partners and with Make itself. When NPM installs failed, Brett asked Make what happened and they worked out together whether the guidelines or the package needed fixing.

The design principle is that Make should not scan all files on every move. It should reference them *deliberately*, only when the prompt or workflow calls for it.

### 10:45 — Translating SAP's guidelines into Markdown
SAP's public guidelines are "ginormous." Laura calls translating human-readable guidelines into machine-readable ones "the single most amazing thing for design system work" since AI arrived. Process: open an LLM, paste in the guidelines, give it the target structure. To guard against hallucination, she wrote skills that check whether the generated Markdown is faithful to the source guidelines. It took about 42 minutes, which should be the *starting point* before refining with engineers, PMs and design peers.

### 12:05 — Demo: building the SAP Make Kit
In a new Make file, Brett opens settings and chooses "Create a kit." A modal offers two directions. **Library styles** pulls styles and variables from a Figma library, which is lightweight and a good start. **NPM package** is the advanced route. He searches the private registry or public NPM, finds SAP's UI5 packages and selects them all. Make edits `package.json` to list them as kit dependencies, so any file using the kit installs them. A checklist walks through the next steps: packages, optional custom config, then guidelines (there's a "generate guidelines" option if the package already carries docs). The guidelines folder defaults to a capital-G `Guidelines.md`, which Make reads first and which *cannot be deleted*, plus placeholder components, setup, styles and token files. He deletes the placeholders, pastes in the generated Guidelines.md, then drags in the other files *two folders at a time* so any error can be traced to its source. The large UI-elements folder goes last. His line: "Make now knows Kung Fu."

### 15:49 — Testing the kit before publishing
"We could just YOLO it," but they test first. "Make me a button" is too easy. Instead, use a reasonably robust prompt that generates a screen plausible for your product. It doesn't need full product accuracy, just enough to exercise the kit. While it runs, Brett uploads a prepared **Fiori compliance-check skill** (Markdown) from the plus menu → Skills. Skills can also be authored in place with a name, description and instructions. The skill instructs the agent to walk every generated component and check correct usage and properties. With **prompt queuing**, he invokes the skill while generation is still running, so it runs automatically afterward.

Result: the screen looks on-system. The skill outputs per-component ratings and an overall **4.7/5**, above their **3.8 publish threshold**. You could iterate with Make or edit the guidelines to get closer to 5. Verification also happens by inspection. In point-and-edit mode, purple outlines mean real components, and the code view confirms a real `ObjectPageSection` instead of "some random div."

### 19:17 — Component showcase, then publish
Before publishing, they replace the test screen with a better landing experience for teammates, using the prompt "Build an organized component showcase to preview all the components in SAP UI5 design system." The result is an organized, interactive showcase, and building it is further proof that Make is using the real components. **Publish Kit** takes a name, a thumbnail and advanced settings, including versioning for rollout.

### 20:53 — Building a template on SAP's dynamic page layout
For a large organization, pre-built templates add value beyond the kit. SAP pages are built on a **dynamic page layout** containing **floor plans**, the equivalent of page templates or patterns in other systems. Laura attaches the SAP Make Kit via settings → Code and Editor, then runs a very long, detailed scaffolding prompt. It covers a flow, all the interactions SAP components support, and strict instructions to use only the NPM package and guidelines. The earlier run shows a coherent SAP page using real components, such as a calendar component, built *with no design reference attached*. Her key recommendation is that for rigid enterprise templates, **prompt-only generation is better than design attachments**, because it hard-tests whether the kit is set up solidly.

### 24:18 — Onboarding overlay and prompt presets
Two template enhancements, one credited to learnings from Atlassian:
- **Onboarding overlay**: shown the first time anyone opens the template. It explains what the template is for, what users may change and what other resources exist. It's meant for designers, engineers, PMs, "maybe even someone from HR."
- **Presets and recipes panel**: pre-baked prompts that change the whole interface in one click, swapping floor plans or themes with no manual adjustment while Make pulls the right components.

### 25:41 — How the helpers were built and where they live
She used the same LLM-assisted workflow as for the guidelines. She fed in the floor plans, the desired prompts and the NPM package, and had AI generate the overlay's TSX file. **Placement matters.** Different files belong in different folders, which makes them easier for the model to consume. The presets and overlay go in the **app** folder, not the guidelines folder, because they're part of the template experience, and the dialog must live alongside the floor-plan prompts. After testing with several presets, she would rerun the compliance skill before publishing.

### 27:24 — Governance and rollout
Historically design systems had two artifacts: **library** and **documentation**. Documentation now includes **guidelines and skill files** that teach agents to use the system "like humans." These feed into **Make Kits as a governed artifact**, which lets teams design in code. **Templates** give realistic starting points for rapid ideation. All of these are only as good as the workflows they support, so you need a continuous feedback loop and early, frequent testing with the team. Critically, **kit updates push down to consuming files**: changes to NPM packages or guidelines, once published, update every template and Make file using the kit. The closing line is that this isn't about making you Neo. "You will write the programs and they learn Kung Fu."

## Notable Quotes
- "Make is generally good in designing with your design system. It just needs to know how." [00:26]
- "Large language models are not that different. They really like bite-sized information, just like you do." [08:06]
- "You don't want Make to have to scan through all of these files every time it needs to make a move. We want it referencing them deliberately." [09:03]
- "For building really rigid templates for big design systems, it's better to work just with a prompt to really hard test your design system." [23:39]
- "You will write the programs and they learn Kung Fu." [29:21]

## Concepts Introduced
- [[Figma Make Kit]] — code components plus Markdown usage guidelines, packaged so Make generates on-system designs
- [[Figma Make Template]] — pre-baked starting point for new Make files, optionally built on a kit
- [[Design System]] — the shared components, tokens and rules that Make must be taught to use
- [[Prototyping Code]] — speed-first, low-dependency code used as a design material, distinct from production code
- [[Design System NPM Package]] — a versioned code bundle of the system's components, installed into Make
- [[Markdown as Agent Interface]] — Markdown as the simple, structured format for instructing agents
- [[Machine-Readable Design Guidelines]] — human guideline sites translated by an LLM into agent-consumable files
- [[Modular Guideline Files]] — bite-sized guideline tree that the agent consults deliberately
- [[Guidelines Entry File]] — the Guidelines.md front door that sets product character and reading order
- [[Design System Discovery File]] — tells the agent where to look and how to verify, preventing hallucinated components
- [[Design System Setup File]] — exact imports, providers, theming and build config needed to render components
- [[Agent Skill]] — reusable Markdown instructions the agent can invoke, used here for verification and translation checks
- [[Design System Compliance Check]] — skill that scores generated output's component usage against a publish threshold
- [[Prompt-Only Kit Testing]] — stress-testing a kit with realistic prompts and no design attachments
- [[Component Showcase]] — an interactive gallery of all kit components used as the kit's landing page
- [[Template Onboarding Overlay]] — a first-open dialog explaining a template's purpose, allowed edits and resources
- [[Prompt Presets]] — one-click pre-baked prompts that re-skin a template's layout or theme
- [[Kit Update Propagation]] — published kit changes flowing down to every consuming template and Make file

## Connections to Other Talks
- **01 Figma Deep Dive: Agentic Workflows and the MCP** and **02 Figma Deep Dive: Agents**: the same context-for-agents thesis applied to Figma's MCP server and agents. Make Kits are the in-Make version of supplying design-system context.
- **08 Figma Deep Dive: Agent-Built Plugins**: another Figma deep dive on agents producing working code inside Figma.
- **09 Designed to Be Read: Making a System AI Can Actually Use (Harvey Whiting, Meta)**: the closest overlap. It covers restructuring design-system documentation so agents can consume it.
- **11 Preparing Rocket for the AI Era**: an enterprise design-system team preparing for AI consumption.
- **12 Skill Issue: How We Built an OS for PMs at Figma**: skills as the packaging unit for repeatable agent behaviour.
- **14 Own the Loop (Setor Zilevu, Figma)**: evals. The compliance-check skill with a 3.8 publish threshold is a lightweight eval gate.
- **16 Best Practices Are Trapped in Your Head and Your AI Has No Idea (Harald Kirschner)**: getting tacit rules into agent-readable instructions.
- **21 Figma Deep Dive: Weave**: referenced in the opening as also supporting design systems.
- Repo: cs347 (HCI) for design systems and prototyping fidelity; cs329a (agents) and own-your-intelligence-2026 talk 02 (agent harnesses) for context engineering and skills; agentic-ai-summit-2026 for agent skills and verification.

## Open Questions
- How well does the modular guideline approach scale when guidelines conflict, for example theme rules versus component-level rules? Who decides precedence, beyond the reading order in Guidelines.md?
- The compliance skill is an LLM judging its own output. How well does its 4.7/5 score match a human design-system reviewer, and how was the 3.8 threshold calibrated?
- How do teams keep the LLM-translated Markdown guidelines in sync with the human-readable source as both evolve?
- Does pushing kit updates down to consuming files risk breaking existing prototypes, and what version-pinning controls exist?
- For systems without NPM packages, how faithful is an LLM-generated package to the Figma library, and does that prototype package drift from eventual production code?
