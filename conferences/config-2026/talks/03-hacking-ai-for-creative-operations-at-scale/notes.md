---
type: Talk Notes
title: "Hacking AI for Creative Operations at Scale"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "03"
speaker: Rory Flynn
session_type: talk
video: https://youtube.com/watch?v=_az4W2z5Fqw
tags: [ai-workflow, figma-weave, node-based-workflows, system-prompts, prompt-formulas, image-editing-models, creative-ops, batch-generation, model-switchability]
timestamp: 2026-11-29T00:00:00Z
---

# Hacking AI for Creative Operations at Scale

**Conference:** Config 2026 (Figma)
**Speaker:** Rory Flynn (introduces himself as founder of Systematic AI, an "operational AI agency")
**Video:** [YouTube](https://youtube.com/watch?v=_az4W2z5Fqw)
**Format:** ~21 min talk (Maker stage)

## TL;DR
Rory Flynn argues that "anyone with $20 and a couple of tools" can now make high-quality generative assets, but only in a vacuum. The hard part is doing it **at scale** under **creative inflation**, the never-ending demand for new creative across channels, formats and variants. His answer is to stop prompting in chat interfaces and start **thinking in systems**: chained, reusable workflows on a node-based canvas (Figma Weave, with 300+ AI models in one workspace), where one generation feeds the next and only the input changes between runs. He reduces all AI use to three things, **context, direction and iteration**, and teaches three tool-agnostic skills. The first is **deconstruction**: reverse-engineer a medium into its components to get a prompt formula, whether that's the "non-negotiables" of a photo or editing reduced to *keep this, change that*. The second is **system prompts**: encode that formula as standing rules so an LLM writes the prompts for you and you drop out of the loop. The third is **workflow development**: wire LLM, router, text-iterator and generator nodes into modular tools that become parts of bigger machines. Client cases show how it works in practice. For BarkBox, a compositor-plus-relighting workflow makes one "feeder image" that drives banners, UGC-style and social assets, and a four-system-prompt pipeline goes from 2D vector toy concept to 3D, nine angles, a scale reference and studio shots in four clicks. At SharkNinja, a localization workflow spread into retouching, compositing, video and hybrid AI/3D/VFX work across the company. The sharpest lesson is about design: a workflow you've built well should be operable by someone else ("if only you can operate it, then it's not really a system"), and should outlive any particular model ("screw the models").

## Key Takeaways
- **"The future is generative" doesn't mean you're dead.** Flynn rejects the "Hollywood, PowerPoint, Figma, graphic design are all dead" headlines; the truth "lies somewhere in the middle."
- **Capability is now cheap.** His example: a whole typeface built in under 30 minutes. He gave ChatGPT a sans-serif template plus a photo of fiddleheads, asked for uppercase, lowercase, ligatures and special characters, then had Claude Code slice the sheet into OTF and vector files. It isn't 100% accurate ("a detailed eye will find something wrong every single time"), but it can be asked for and iterated on.
- **New capability brings new problems:** a tool churn treadmill on top of your existing workload, and a flood of high-quality AI assets that anyone can make.
- **Creative inflation** is the real driver. Endless demand for new creative across multiple channels, formats and variants causes creative fatigue, so you have to build systems just to keep up with the system you created.
- **The target:** more creative, at a faster pace, at higher quality, with more control. The hard questions are which tools, how to combine them, and how to build scalable systems without getting frustrated.
- **AI is only three things.** *Context* (what you provide), *direction* (how you brief it) and *iteration* (what you do once you get something back). Knowing that matters more than knowing every tool.
- **Nodes beat copy-paste across tabs.** The old flow was Claude for the prompt, then copy to an image tool, download, and upload to a video tool. On an infinite canvas the same steps are laid out once and can be rerun.
- **Designers already think in nodes.** They aren't used to "prompt and pray"; they build in steps with quality control at each one, and they've already built design systems.
- **Standardized workflows only change the input.** Swap a Kodak camera for a Polaroid and the system stays the same. Built well, "95% of the time they don't have to change."
- **Skill 1, deconstruction:** break a piece of media into its core components to reveal patterns, which tells you what and how to prompt and gives you formulas and templates.
- **Photos have non-negotiables,** components present in essentially every photo (lighting is his example). If you leave one out, the model fills it in for you, so controlling them controls the image. Stacked together, they form a prompt formula that you or a machine can fill in.
- **Editing is "keep this, change that."** For image-to-image (edit) models the formula is `Keep: …; Change: …`. For example, keep the exact product and its fine details, and change the background. One formula can serve 1,000 images.
- **Skill 2, system prompts:** standing rules that govern the LLM. You write them once and the model follows them, which takes you out of the loop. They suit node tools because they pass information between steps without manual updating.
- **A system prompt is a brief** covering who the model is acting as, what it will receive, what to do with it, how to output, and what not to do.
- **Skill 3, workflow development:** what sequence of tools gets you from point A to point B. Small tools (image + idea + system prompt → LLM → router → generators) become modules inside larger workflows.
- **Scaling one asset to N is a two-line change.** Have the system prompt write four prompts instead of one, and add a **text iterator** that splits them into separate inputs for the generator node. "This could be 400."
- **Solve the small problems in front of you,** not huge ones. BarkBox's monthly composite photos were a small, recurring pain that unlocked everything downstream.
- **Scale references fix proportion failures.** Models lack context for real-world size, so a dedicated module shows the toy's size against dogs. Without it "everything starts to get unproportional."
- **Workflows spread once they exist.** At SharkNinja a localization tool spread into retouching, environment and product fixes, compositing, video localization, seasonalization and hybrid AI + 3D + VFX. The company runs weekly cash prizes for anyone who builds something that helps everyone.
- **Three closing rules:** be flexible ("screw the models," since all of them will change but structured systems let you swap tools in), be scalable (build for others, not just yourself), and be yourself ("just do weird stuff").

## Detailed Notes

### 00:53 — Opening: "if the future is generative, you're dead"
Introduced on the Maker stage as someone who will teach three core skills for Figma Weave and scalable, automated, multi-tool workflows. Flynn opens by mocking the doom headlines: AI dominates the news and social feeds, everyone says the future is generative, and therefore "literally everything you do is dead" (Hollywood, PowerPoint, Figma, graphic design). His position is that the truth is in the middle.

### 01:54 — Who he is and who the audience is
Founder of Systematic AI, which he calls an operational AI agency: it looks for holes in businesses and plugs them with AI tools, working with large brands to use AI "at scale, in big places." The audience is designers, marketers and entrepreneurs who already use AI in some form.

### 02:35 — The fiddlehead font demo
His example of how much is now possible: a full typography package "complete with design math," with OTF and vector files, from two images and an idea. Steps: drop a sans-serif font template and a fiddlehead photo into ChatGPT, then ask for uppercase, lowercase, ligatures and special characters. Next, hand the result to Claude Code to slice it up and produce all the files. The whole thing took under 30 minutes. It isn't perfect, but being able to just ask for it and then play with it "still blows my mind."

### 03:31 — The downside: churn and creative inflation
The same capability creates new problems. Every time you learn something a new tool arrives, so on top of the daily workload you have to keep up with the technology. Since anyone with $20 can now make realistic, creative assets, the question shifts from *can you make it* to *can you make it at scale*. He coins **creative inflation**: a never-ending need for new creative across channels, formats and variants, which causes creative fatigue and forces teams to build systems. The requirements are more creative, faster, higher quality, more control. The open questions are which tools, how to combine them, and how to build scalable systems.

### 05:00 — Agenda and the three-part model of AI
He promises three skills that apply to any AI tool, a look at multi-tool workflows, practical applications, and enough grounding in nodes to build something tomorrow. The framing: you don't need to know every tool, because AI is only **context** (what you provide), **direction** (how you brief it) and **iteration** (what you do with what comes back).

### 05:42 — Figma Weave and node-based thinking
Weave is a node-based workflow builder with access to 300+ AI tools in one workspace. A **node** is an action or a container for information or a generation. Instead of prompting in a chat interface, you work on an infinite canvas where one generation feeds the next, and the chain becomes a workflow. Before/after: previously you wrote a prompt in Claude, copied it to an image tool, downloaded the image and uploaded it to a video tool. Now the same process sits on the canvas *and can be reused*. Nodes are how you go "from making one thing to making thousands of things."

### 07:04 — Why designers already know this
Designers don't work "prompt and pray"; they build piece by piece with quality control at each step. His car example: rather than jumping from a start image to finished shots, he builds the car body, applies the design, generates multiple angles, then uses those as reference images for real-world variations. Once standardized, a workflow is packaged so that only the input changes. Swap a Kodak-branded car for a Polaroid one and the system "takes over, it runs." Well-structured workflows don't change 95% of the time. This is the same skill as building design systems, applied to a different function.

### 08:22 — The three core skills
1. **Deconstruction**, his favourite. Reverse-engineer media into components, which teaches you how to prompt and how to write formulas.
2. **System prompts**. Tell the LLM how to do what you just did by hand in deconstruction, and use LLMs to pass information from one tool to the next.
3. **Workflow development**. Work out what sequence of tools gets you from A to B.

### 09:05 — Skill 1: deconstructing a photo
Deconstruction reveals patterns, and patterns give you formulas and templates "so we always know what and how to prompt anything." For text-to-image, break down "what is a photo" into its **non-negotiables**, the components found in virtually every photo. Lighting is always present; if you don't specify it, the model supplies its own. Controlling the non-negotiables means controlling the image. Treated as visual building blocks they stack into a **prompt formula** that a person or a machine can fill in. The resulting prompt can look like a random collection of words, but each term carries weight and covers one non-negotiable, so you don't need to "go really crazy."

### 10:36 — Deconstructing editing: keep / change
For image-to-image or "edit" models, apply the same process to editing itself: **editing is keep this, change that**. The formula is `Keep: <things to keep>; Change: <things to change>`. For example, "keep this exact product visible, preserve the fine details," then change the scene to whatever the idea is. In the bottle example you keep the bottle and change the background. Because it's a formula and not a one-off prompt, it works for 1,000 images and becomes a system function that feeds the rest of the pipeline.

### 11:44 — Skill 2: system prompts
System prompts are specific rules that govern the LLM: written once, followed every time, and they take you out of the loop. They're a good fit for node tools because they pass information between nodes without manual updating. Structurally a system prompt is a brief: who the model is acting as, what it will receive, what to do with it, how to output, and what not to do. His example encodes the keep/change formula: "you'll get an image and an idea; apply the prompt formula; write the prompt; send it to the image generators." In practice he uploads an image, types an idea, clicks once, and the LLM writes a structured prompt that goes straight to several image generators. The tool can then be reused with any new image and idea.

### 13:00 — Skill 3: building a tool in Weave (live build)
He builds a reusable module, "one little piece of the entire machine," using an Athletic Greens product image:
- an image node (the product), a text node (the idea) and a text node holding the system prompt ("or our design system")
- an LLM node (any model can be selected) wired to all three. It generates the prompt "the same way every time, because that's what our rules say"
- a **router** that takes one input and sends it to several image-generator nodes
- run it, and the result is an automatic prompt-writing image generator governed by your rules that can be dropped into other workflows.

### 14:12 — Scaling from one asset to many
Same structure, two changes. Edit the system prompt from "write one prompt" to "write four," then add a **text iterator** that splits the LLM output into individual prompts, each sent to the generator so all four run at once. "This could be 400, whatever you want." The result is a malleable batch tool that can stand alone or become part of a larger workflow.

### 14:55 — Case study: BarkBox composites
BarkBox is a 100% e-commerce dog toy and treat subscription with heavy, constantly changing asset needs. Flynn's advice is to solve the small problems in front of you. The pain point was monthly composite photos across multiple partnerships with ever-changing contents, which meant studio shoots and slow production. The Weave workflow: the inputs (treats, toys) always change. A **compositor node** keeps manual drag-and-drop control, the composite is flattened, and one system prompt regenerates it with "lighting, depth and shadow" for a 3D feel. That output becomes a **feeder image** for everything downstream: banner ads, UGC-style content and playful social pieces. "That one image feeds everything else."

### 16:50 — Case study: 2D vector to studio shots for sales pitches
BarkBox does much of its business through licensing, so it constantly needs pitch decks for new partners. Designers draw toy concepts in 2D vector, and the question was how to get from vector to 3D mock-up to studio shots. The workflow runs on **four system prompts**:
1. 2D vector to 3D image
2. 3D image into the batch generator built earlier, giving nine angles with built-in scene logic, texture and mapping so it stays consistent
3. a **scale reference** module
4. the same batch generator again, producing the studio shots.
"Four clicks, and we're here."

### 18:02 — Why the scale reference exists
It exists because of failure. Models have no context for how big something is, so toys came out out of proportion next to the dogs. The scale module feeds explicit size details (toy versus dog) to generate a reference image, which becomes the new feeder image. The result is a workflow anyone can run: any 2D vector in, studio shots out. "I've replaced myself. We can go work on the next problem. That's a workflow. That's scalable."

### 18:56 — Case study: SharkNinja at enterprise scale
SharkNinja has hundreds of products, 25 product categories, 35 global markets and about 25 new products a year. Their recurring problem is **localization**: what looks right in the US doesn't look right in Germany, across 1,000 products. The engagement began with localizing assets, then the workflows "bled into every piece of the organization": retouching, environment fixes, product fixes, traditional compositing, asset depth. It then spread to video (localization, product replacement, seasonalization) and to a hybrid space combining AI, 3D and VFX, which Flynn calls the next step: "adding speed while keeping our precision and control." The company runs weekly cash prizes for whoever builds something scalable that helps everyone.

### 20:27 — Closing rules
- **Be flexible, "screw the models."** Every model he mentioned will change, but structured systems let you swap tools in.
- **Be scalable.** Build for everyone. "If only you can operate it, then it's not really a system."
- **Be yourself.** Evolve rather than change. This is why "AI is not going to replace you." Do weird stuff and step out of your comfort zone (the fiddlehead font again).

## Notable Quotes
- "You just need to know that AI is only like three things... context, direction, and iteration." [05:28]
- "Editing is keep this, change that. It doesn't have to be any more complicated than that." [10:55]
- "You write it once, the model follows it, takes you out of the loop." [11:57]
- "Any 2D vector image can go in, and studio shots can come out. I've replaced myself." [18:42]
- "If only you can operate it, then it's not really a system." [20:45]

## Concepts Introduced
- [[Creative Inflation]] — never-ending demand for new creative across channels, formats and variants, which forces systems thinking
- [[Context-Direction-Iteration Framework]] — Flynn's reduction of all AI use to what you provide, how you brief and how you iterate
- [[Node-Based AI Workflow]] — chained nodes on an infinite canvas where each generation feeds the next, rerunnable by swapping inputs
- [[Figma Weave]] — Figma's node-based workflow builder exposing 300+ AI models in one workspace
- [[Media Deconstruction]] — reverse-engineering a medium into its components to derive prompt formulas
- [[Non-Negotiable Image Components]] — elements present in every photo; if left unspecified, the model fills them in
- [[Prompt Formula]] — a reusable template of components that a person or an LLM fills in
- [[Keep-Change Edit Formula]] — the `Keep: …; Change: …` structure for image-to-image edit models
- [[System Prompt]] — standing rules for an LLM, written once, that take the human out of the loop
- [[Workflow Development]] — choosing and sequencing tools to get from input A to output B
- [[Text Iterator Node]] — splits a multi-prompt LLM output into parallel generator inputs for batch generation
- [[Feeder Image]] — one canonical generated asset that drives all downstream variants
- [[Scale Reference Module]] — a workflow step that supplies explicit real-world size so generations stay in proportion
- [[Input-Only Workflow Variation]] — standardized workflows where only the input changes between runs
- [[Model Switchability]] — structuring systems so models can be swapped as they change
- [[Prompt Chaining]] — passing one model's output as the next model's input

## Connections to Other Talks
- **21 Figma Deep Dive: Weave**: the product deep dive behind the tool Flynn builds in; read it alongside this talk for node types (router, iterator, compositor).
- **05 The Rules Are the Art: Creating with AI (Holly Herndon)**: a contrasting creative lens. Herndon treats rule systems as artistic authorship, while Flynn treats system prompts as operational rules for scale.
- **01 Figma Deep Dive: Agentic Workflows and the MCP** and **02 Figma Deep Dive: Agents**: agentic versions of the same "take the human out of the loop" move. Flynn's workflows are deterministic pipelines and not autonomous agents.
- **06 How Structured Thinking Gives Your AI Superpowers (Carola Pescio Canale)** and **16 Best Practices Are Trapped in Your Head (Harald Kirschner)**: both make the same case for externalizing tacit know-how into reusable structure (formulas, system prompts, skills).
- **09 Designed to Be Read (Harvey Whiting)**: Flynn's "you've already built design systems" parallel. His system-prompt node is labelled "or our design system."
- **13 AI Will Upend Your Process, for the Better (Justin Meyer)**: process redesign around AI rather than tool adoption.
- **cs329z / cs329a (agents)**: the workflow vs. agent distinction; Flynn's pipelines are prompt-chaining workflows in the agent-design-patterns sense.
- **own-your-intelligence-2026 / 02 (Harrison Chase)**: model switchability. Chase's "own the harness, switch models" matches Flynn's "screw the models."
- **cs347 (HCI)**: designers' step-by-step quality control versus "prompt and pray" relates to the gulf of evaluation in generative tools.

## Open Questions
- How does quality control scale? Flynn admits outputs are not 100% accurate. Where in a 400-image batch does human review sit, and is there any automated eval?
- When a workflow is handed off ("I've replaced myself"), who owns maintenance when a model update changes outputs in that "5% of the time"?
- How much of the consistency (nine angles with consistent texture and mapping) comes from system-prompt rules, and how much from the specific image models chosen? Does "screw the models" hold up against that?
- What are the licensing, disclosure and brand-safety implications of UGC-style synthetic assets made from a single feeder image?
- At what point should a deterministic node workflow become an agent that chooses its own tools, and what would be lost in control?
