---
type: Talk Notes
title: "Figma Deep Dive: Weave"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "21"
speaker_org: Figma
session_type: talk
video: https://youtube.com/watch?v=I9xdmNZxIfA
tags: [ai-creative, figma-weave, node-based-workflows, model-chaining, generative-image, generative-video, prompt-variables, brand-consistency, creative-automation]
timestamp: 2026-11-29T00:00:00Z
---

# Figma Deep Dive: Weave

**Conference:** Config 2026 (Figma)
**Speaker:** Figma team (Weave product designer and creative workflow advocate)
**Video:** [YouTube](https://youtube.com/watch?v=I9xdmNZxIfA)
**Format:** ~40 min live demo

## TL;DR
Two members of the Weave team (a product designer and a creative workflow advocate who joined after seeing Weave's first demo as an award-winning AI filmmaker) build a whole workflow live, starting from a blank canvas. Their thesis is that the usual loop of generative creation ("prompt, iterate, repeat", hopping between tools and models, starting from scratch on every project) gives way to **workflows instead of individual outputs** once you have a node-based canvas where "everything connects to everything." Part one builds a small film. One prompt fans out to three image models at once (Flux 2 Pro, Nano Banana 2, Recraft 4) so taste picks the winner. The pick is chained into an edit model for relighting and checked with a compare node. It is then re-staged into new shots using a **prompt variable** fed by a **text iterator**, animated with an image-to-video model, hand-finished with non-AI color, levels and crop nodes, and assembled in a **compositor** that turns into a timeline once video is involved. The sharpest moment comes when the presenters swap a video in for the image upstream and every downstream adjustment, title overlay included, re-applies automatically. Part two turns this into a **repeatable machine** for a fictional outdoor brand that runs a hike in a new location every month. An LLM node with a strong system prompt converts a grid of brand imagery into a visual production brief. A second LLM node combines that brief with the location (as a prompt variable) and writes eight on-brand prompts that feed a text iterator. The generated images then flow into **real Figma frames pasted into Weave** (the new Figma node), whose image and text layers become input handles. The frames can be edited back in Figma as "Weave-connected frames" and re-fetched. Rerunning for a new month means changing two words. Finally, the workflow is published as a **Weave tool** that runs on the Figma canvas with a simple form UI, and every tool links back to its open workflow so people can remix it. The closing framing: designers already systematize with components, layouts and styles, and Weave is "the next layer," where you "build the thing that could make the things."

## Key Takeaways
- **Workflows replace one-off outputs.** The pitch is control. Instead of re-prompting in separate tools, you build a graph of models and tools that can be reused and automated, and the presenter says it let him "regain control over my AI creation."
- **The node is the atomic unit.** A right-click creates a prompt (text) node, and connecting its output to an image-model node's input is already a complete workflow.
- **Run every model against the same prompt.** Weave exposes many third-party models. One prompt wired into Flux 2 Pro, Nano Banana 2 and Recraft 4 shows that "different models perform differently in the same context," and the creative applies taste to choose.
- **Chain specialist models.** The chosen text-to-image output goes into Nano Banana Pro, described as a strong edit model, for an image-to-image relight to soft golden hour. Each model does the step it is best at.
- **Make changes verifiable with a compare node.** A compare node takes before and after inputs and shows them as a slider or toggle, so you can check that an edit changed only what you asked for.
- **Saved nodes are reusable building blocks.** A new "Saved" rail stores prompts, model configurations and whole chunks of workflow. The demo pulls in pre-written image-to-image, image-to-video and brand-describer prompts from it.
- **Reference-preserving re-staging.** One prompt pattern says to use the reference image only to keep subject identity and to create a completely new shot from a different spot on the hike. It keeps the same hikers in new scenes.
- **Prompt variables split fixed text from variable text.** Typing `@` inside a prompt turns a phrase into a variable with its own input handle. The rest of the prompt stays fixed and only the slot changes.
- **A text iterator fans out runs.** A list of items (extreme long shot, a deer in an alpine meadow, boots splashing a puddle, low-angle fisheye) feeds the variable, and everything downstream runs once per item at the same time, so four items give four images. The presenters call it "such a powerful tool for scaling."
- **Model search filters by modality.** Searching "input image to output video" lists only compatible models. The demo uses Grok Imagine video with the image as the first frame, six seconds, 720p, three runs.
- **Non-AI nodes give back manual control.** Color correction (exposure, temperature), levels (pulling reds) and crop (16:9) are "pure graphics" nodes with "no AI whatsoever," so the designer can add a personal touch to what the AI made.
- **The compositor works across media types.** It takes image, text, video and audio layers. With a still and text it opens a Figma-like canvas for typography. Once a video is added it becomes a timeline for trimming, layering and length edits.
- **Edits propagate through the graph.** Changing exposure upstream updates every downstream node: "everything flows."
- **Swap the medium and keep the pipeline.** Connecting a video where the image used to be re-applies the whole color, levels, crop and compositor chain to the video. A copied node keeps its settings with no input, so you can wire a second clip into it. This was the demo's biggest applause moment.
- **LLM nodes are for creative subtasks, not chat.** An LLM node (Gemini 3 Pro, ChatGPT and others) can be prompted like any chatbot. In Weave its job is creative work: describing images, writing prompts and enhancing prompts. A playful "answer in one word" test also showed that different LLMs follow instructions differently.
- **Enrich context before generating.** A "brand visual describer" LLM (an expert brand visual analyst who writes image-generation briefs) turns a grid of brand photos into a production brief covering core visual identity ("authentic, kinetic outdoor adventure, raw movement"), photography style and composition rules. Prompts written from that brief come out more on-brand.
- **An LLM can write prompts straight into the iterator.** A second LLM node takes the brief, the images and a location variable, and writes cinematic text-to-image variations into a text iterator, which yields eight on-brand images for Alaska.
- **Figma frames become nodes.** Production templates (Instagram post, story, email header, brochure) pasted into Weave appear as Figma nodes. Dropping an image on one creates an input handle, and hovering lists only the layers that match the input's type (image fields, text layers).
- **Round-trip editing with Weave-connected frames.** "Edit" creates a new Weave-connected frame in a chosen Figma file and leaves the original alone. You can redesign it there with components and design-system colors, then choose in Weave to keep the old version or fetch the update.
- **Build the thing that makes the things.** For the next month (Australia's Red Centre) only the location and hike name change, and one rerun regenerates every asset. Brand guidelines live in the system prompts, which "control the machine."
- **Weave tools package workflows for non-builders.** A finished workflow runs from the Figma canvas through a simple form. Other examples were add logo to product, virtual try-on and replace background, each keeping recent generations. Every tool has a Weave icon that opens its workflow to read, duplicate and remix.
- **Availability.** Tools are in open beta. The Figma node and publishing tools to Community were set for a gradual rollout over the following weeks.

## Detailed Notes

### 00:48 — Origin story: from prompt loops to workflows
The presenters are a Weave product designer and a "creative workflow advocate." He was making award-winning AI films and came to Weave's first live demo, less than a year earlier, "for the free food." His earlier process was always the same: prompt, iterate, repeat, jump between tools and models, and start each project from scratch. What hit him was Weave's **node-based environment that connects everything to everything**. He could build workflows rather than individual outputs, combine models, use advanced tools, create reusable systems and automate the parts he kept repeating. Since that demo he has joined Weave, and Weave has joined Figma. The plan for the session: start from a blank canvas, go from basic building blocks to a complex workflow, make it a Weave tool that runs on the Figma canvas, and debut a new node.

### 03:57 — First node, first workflow, three models
Right-clicking the empty canvas creates a **prompt node**, the first building block. The prompt: a rear view of a mixed group of three hikers running downhill in Alaska, cinematic, 35mm grain. He drags **Flux 2 Pro** from the image-model section of the left rail and wires prompt output to model input, which completes the first workflow. Because Weave includes "all of the available models out there," he adds **Nano Banana 2** and **Recraft 4** to the same prompt and runs all three. The point: as a creative you can see that different models behave differently on the same context, then "apply our taste and select the one that works better." He picks Nano Banana 2.

### 06:37 — Chained edit model, saved prompts and the compare node
To warm up the lighting he adds **Nano Banana Pro**, which he calls a great edit-image model, and feeds the chosen image into it. From the new **Saved** section of the left rail (which holds saved prompts, models and even large chunks of workflow) he pulls a prepared image-to-image prompt: change the lighting to soft, cloud-filtered golden hour. The expected result is the same image with only the lighting changed. To check that, he adds a **compare node** with the original as input one and the edit as input two, then inspects it with a slider and a toggle mode. He keeps the edit.

### 08:18 — Re-staging the subject with prompt variables
Next he wants new scenery that uses the image only as a reference. A second Nano Banana Pro node takes the image plus a saved prompt: "use the reference image only to preserve the subject identity; create a completely new shot from a different location along their Alaska hike," followed by the new shot description. Written as plain text, though, the shot would be hard to change. **Prompt variables** solve this. Typing `@` and then a phrase ("low angle, fisheye lens, side view of the group") turns that phrase into a variable, and the prompt node gets a new input. Everything else stays fixed and only the scene slot varies.

### 10:11 — The text iterator for parallel variations
He wants several scenes, not one, so he replaces the variable's input with a **text iterator**. The iterator holds several items and runs them all at once: an extreme long shot of the group hiking a remote mountain, a deer gazing in an alpine meadow, a close-up of boots splashing through a puddle, and the low-angle fisheye. Everything downstream of an iterator runs that many times simultaneously, so the node shows four values for four items. The presenters promise to come back to iterators and variables when they build "a machine." In the results, three of the four match well. The fisheye came out as a side view but not really low-angle.

### 11:33 — Image to video, filtered by modality
Back on the original image, he searches models by connection type, "input image to output video," and gets only compatible models. He picks **Grok Imagine** video, connects the image as the first frame, adds a saved image-to-video prompt ("use the input image as the first frame, slow-motion shot, camera steady tracking shot"), sets six seconds at 720p, and sets the node to **three runs** for three takes. His co-presenter takes over (despite having lost her voice) and starts a second video model on the relit image with the same prompt.

### 13:56 — Manual, non-AI graphics nodes
"AI has done that, we've given him a few words, and that's the image. But what happens if I want to do something myself?" She opens a different family of nodes: **pure graphics, manual-control tools with no AI at all**. A color-correction node adjusts exposure and makes the image less yellow. A levels node removes some reds. A crop node reframes to 16:9 for a more cinematic, big-screen look. The framing: these nodes let you take more control of what the AI produced.

### 15:10 — The compositor: layers across media
"Designers love text," so she makes a new prompt node containing "Alaska" and combines it with the image in a **compositor node**, which accepts image, text, video and audio layers together. Opening it shows a new canvas where "everything that I already know how to do from Figma" works, and she adjusts the typography and centering. Going back to tweak exposure upstream shows the change propagating through the whole workflow: "everything flows."

### 16:23 — Swapping in video and keeping the whole chain
Reviewing the generated takes (three runs, some better than others) she picks the best and mutes it. The problem is that all the color work was done on the still. Rather than redo it, she **connects the video where the image was**. Every downstream step, compositor included, now applies to the video, which drew the biggest applause of the demo. She then copies the processing chain for the first video. The copy is empty of inputs but "all my settings have been saved," and connecting the other clip applies them (she then dials back a green cast).

### 18:35 — Compositor as a timeline
When multiple videos go into the compositor, it opens as a **timeline** instead of a canvas, "because now we have time." She layers the Alaska title on top, scales it, changes clip lengths, crops and trims. The result is a short film made from clips generated live, all starting from a roughly ten-word prompt.

### 19:52 — From one film to a repeatable brand machine
Real work repeats, so part two introduces a fictional brand: **Off Trail**, an outdoor media platform that runs a hike somewhere new every month. The brand already has typography, imagery and layouts, so building a design each month is fine. The bottleneck is producing the images again and again. The goal is to build "a machine" that regenerates on-brand assets each month, taking two pieces of context: the new location (Alaska for now) and the brand imagery, which is raw, authentic and strongly connects people to their location.

### 21:28 — The LLM node and its real job
"The best tool to create repeatable machines inside of Weave is an LLM." The LLM node offers Gemini 3 Pro, ChatGPT and other models, and you prompt it as you would outside Weave. A live gag ("I'm on stage at Config, they're all looking at me, what should I do? Output one word only") shows Gemini ignoring the one-word limit while ChatGPT complies with "breathe," which is a small lesson in model-specific instruction following. Planning an Italy trip or writing a pizza recipe is "useless inside of Weave." The value comes from **creative subtasks: describing images, writing prompts and enhancing prompts**.

### 24:00 — Debut of the Figma node and the brand visual brief
The new node debuts: copy brand imagery in Figma, paste it into Weave, and it arrives as a **Figma node**. It is used here as an image input, with more uses shown later. To produce on-brand assets, "one of the best techniques is to **enhance this context**." A saved **brand visual describer** LLM node carries a complex system prompt: an expert brand visual analyst and image-generation brief writer who receives one image containing a grid of brand images and produces a precise visual production brief. Run on the brand grid, it outputs a structured brief covering core visual identity (authentic, kinetic outdoor adventure, raw movement), photography style and composition rules. The context grows from "a location plus some images" into a production brief that improves every prompt downstream.

### 26:11 — The prompt-writing engine
He quickly wires the engine together and explains it while it runs. A second LLM node's role is to generate cinematic text-to-image prompt variations for a new location expressed through a specific brand visual language. Its inputs are the **location as a prompt variable** (the instruction stays constant and "Alaska" can change), the **brand brief** (constant, coming from the describer) and the images. It writes prompts straight into a **text iterator**, which separates them and drives image generation. The result is eight new images in the brand's visual language, set in the new location.

### 27:47 — Figma frames as workflow outputs
The brand's monthly deliverables already exist as Figma designs (Instagram post, story, email header, brochure). She copies all four and pastes them into the Weave canvas as **Figma frames**. At first they have no inputs and are "just the beginning of something." Dropping a generated image onto a frame **creates a new input handle**, and the right panel lets her bind it to any layer with an image field. Repeating this for all four makes a change of image show up in every template at once. For text she adds a hike name ("Alaska Fun") and binds it to text layers. Hovering lists only the layers that are compatible with the input type, which hides irrelevant layers. She also routes the original location node through a **router node** so that the single word that started the whole workflow also fills the location layer, "because we are actually building the machine… everything has to be actually connected."

### 31:43 — Round-trip editing with Weave-connected frames
"You go to sleep, you think wow that was amazing, you wake up in the morning, you're like that's ugly." To change a design she hits **Edit** and picks a Figma file. The original frame is left alone, and a new **Weave-connected frame** is created in Figma, marked with a Weave logo and linked to the source Weave file. In Figma she can use everything as normal: layout changes, components and colors from the design system. Back in Weave she can keep the current version or **fetch the newest changes**. Later, when the Australian hike name overflows the layout, she resizes the frame in Figma and re-fetches, unscripted.

### 33:15 — Next month: Australia in two edits
"A month has passed and we need to go to Australia." Only two inputs change: location (Australia's Red Centre desert) and hike name. They select every node except the describer (whose image input hasn't changed) and rerun. The framing: they built "a repeatable and automated machine that could run for us again and again," with **brand guidelines applied through system prompts**, "smart and strong system prompts" that "control the machine." "Instead of building just one thing here, we actually build the thing that could make the things."

### 35:44 — Weave tools on the Figma canvas
Any workflow can be published as a **Weave tool** (shown in the previous day's keynote) and run directly on the Figma canvas from a Weave Tools section in the left rail. They run the Off Trail brand campaign tool for the Dolomites. Other ready-made tools have very simple form UIs. **Add logo to product** takes a brand image, a product description and an aspect ratio. **Virtual try-on** takes a shirt image, a model image, a scene and an aspect ratio. **Replace background** is used to send the model to a desert. Each tool window keeps recent generations for the file.

### 37:43 — Tools as remixable workflows
The built-in tools are limited by what "a limited group of people" made, so every tool carries a **Weave icon** that opens its full workflow in Weave. From there you can read it, understand it, duplicate it into your own file and make it your own. The Dolomites run finishes ("Alpine Peaks" assets on the canvas), and they show pre-generated campaigns for earlier months (Canada, Iceland and others) to illustrate the monthly cadence.

### 39:16 — Closing: the next layer of systems thinking
The advocate says the original demo "changed what I think about creative work." The closing argument: designers are already systems builders who use components, layouts and reusable styles to scale their creativity, and Weave is "the next layer" of that. The call to action is to open Weave, build tools and share them. Tools are in open beta, and the Figma node and publishing tools to Community were set for a gradual rollout in the following weeks.

## Notable Quotes
- "Suddenly, I could build workflows instead of individual outputs." [02:39]
- "Different models perform differently in the same context… we can actually apply our taste and select the one that works better for us." [06:09]
- "Everything that we have applied on the image is applied directly on the video, including the compositor node." [17:32]
- "We controlled the machine by using smart and strong system prompts." [34:29]
- "Instead of building just one thing here, we actually build the thing that could make the things." [34:35]

## Concepts Introduced
- [[Figma Weave]] — Figma's node-based canvas for chaining generative models, LLMs and manual tools into reusable workflows
- [[Node-Based AI Workflow]] — building generative work as a graph of connected nodes rather than one-off prompts
- [[Side-by-Side Model Comparison]] — one prompt wired into several models at once so taste can pick the best result
- [[Model Chaining]] — passing one model's output into a different, specialist model (text-to-image, then edit, then video)
- [[Compare Node]] — a before/after slider or toggle node for checking that an edit changed only what was intended
- [[Prompt Variable]] — an `@` slot that splits a prompt into fixed text and one input handle
- [[Text Iterator Node]] — a list node that runs everything downstream once per item, in parallel
- [[Manual Graphics Nodes]] — non-AI color, levels and crop nodes for hands-on control of AI output
- [[Compositor Node]] — a multi-media layering node that acts as a canvas for stills and a timeline for video
- [[Media-Swappable Pipeline]] — swapping a video in for an image upstream re-applies every downstream adjustment
- [[LLM Node]] — an in-workflow LLM used for creative subtasks such as describing images and writing prompts
- [[Brand Visual Production Brief]] — LLM-generated brief that turns brand imagery into explicit style and composition rules
- [[System Prompt]] — the standing instructions that encode brand guidelines and control the machine
- [[Figma Node]] — Figma frames pasted into Weave whose image and text layers become typed input handles
- [[Weave-Connected Frame]] — an editable Figma copy of a Weave frame whose changes can be fetched back into the workflow
- [[Weave Tool]] — a workflow published as a simple form-driven tool on the Figma canvas, linked back to its remixable graph

## Connections to Other Talks
- **03 Hacking AI for Creative Operations at Scale (Rory Flynn):** the practitioner version of the same tool. It covers Weave, text iterators, system prompts that write multiple prompts, and "change the input only" variation, which is the same machine idea as the Off Trail demo.
- **05 The Rules Are the Art (Holly Herndon):** the brand brief and system prompts are a commercial version of "the rules are the art," where the creative act moves from making outputs to authoring the generating system.
- **08 Figma Deep Dive: Agent-Built Plugins:** Weave tools parallel generative plugins as "build once, run free" situational tools placed next to the work on the canvas.
- **07 Figma Deep Dive: Make:** another Figma surface that packages AI generation into reusable starting points (templates and kits), compared with Weave's reusable workflows.
- **09 Designed to Be Read (Harvey Whiting) and 16 Best Practices Are Trapped in Your Head (Harald Kirschner):** both argue for turning tacit standards into machine-readable context. The brand visual brief does this for visual identity.
- **01 / 02 Figma Deep Dives on MCP and Agents:** the same move of putting AI pipelines inside the Figma canvas, applied there to code and agents rather than media generation.
- **Courses:** cs347 (HCI) for direct manipulation and node-based authoring interfaces. mit-6s191 for the generative image and video models being chained.

## Open Questions
- How does Weave version and pin third-party models, so a brand machine built today produces consistent output after a provider updates a model?
- The LLM one-word gag showed models differing in instruction following. How should a system prompt be tested or evaluated before it "controls the machine" for every future run?
- How do Weave-connected frames handle conflicts when both the source frame and the Figma copy change?
- What are the cost and latency of fan-out (iterators times multiple runs times several models), and is there budgeting or caching?
- How are consent, licensing and provenance handled when brand imagery and reference photos feed third-party models?
- Can a published Weave tool expose validation (such as a brand-compliance check) rather than relying only on human taste at the end?
