---
type: Lecture Notes
title: "Content Creation"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "12"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/12-content-creation.pdf
tags: [content-creation, design-principles, visual-communication, generative-ai, diffusion-models, sketch-to-image, video-editing, audio-editing, exploded-views, creativity-support]
timestamp: 2026-11-09T00:00:00Z
---

# Content Creation

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/12-content-creation.pdf)
**Source:** Slides only (no recording published)
**Readings:** Agrawala, Li & Berthouzoz, "Design Principles for Visual Communication" (CACM 2011); Sarukkai et al., "Block and Detail: Scaffolding Sketch-to-Image Generation" (UIST 2024)

## TL;DR
Content creation tools (illustration, film, animation, audio, instructions) should help creators work faster while leaving them in control of the creative decisions. The lecture's central method has three steps. First, identify the design principles that expert output follows, using cognition and perception research. Second, instantiate those principles in algorithms and interfaces. Third, validate them with measured task performance or result quality. The deck applies the method to route maps, digital illustration (Draco, ControlNet, Block and Detail), video and audio editing (transcript-based cuts, musical underlays), and assembly instructions and exploded views. It closes with a skeptical look at "easy and fast" generative tools.

## Key Takeaways
- **Emphasize and de-emphasize to support cognition.** Good visual communication keeps what matters to the user's task and mutes the rest. The London Underground map straightens lines and evenly spaces stops because riders care about sequence and interchanges, not geography [slide 10].
- **Principles, not imitation.** Design principles do not copy how experts literally work, since those practices depend on the tools experts have. Tools aim for the principles the expert's output demonstrates, and may change the technique used to reach them [slide 19].
- **The three-step recipe generalizes.** Identify principles (by studying expert output, prior cognitive psychology, or new perception experiments), encode them as algorithms or interfaces (constrained optimization, controls that match mental models), then evaluate with task-performance and quality measures [slides 17-18, 65].
- **Text prompts give weak spatial control.** In the Spiderman example, swapping "walking" for "swinging" changed the whole composition. Conditioning images (edges, pose skeletons, segmentation maps) in ControlNet supply localized spatial constraints that prompts cannot [slides 26-33].
- **Prefer iterative refinement over iterative trial-and-error.** Block and Detail has artists sketch loose "blocking" strokes and firm "detail" strokes, then picks from generated samples that scaffold the next sketch. Actions keep shared structure and split into simpler steps [slides 34-38].
- **Edit in the representation users think in.** Dialogue editors think in words, so the tool lets them edit the transcript and smooths the cuts automatically. This idea ships in Adobe Premiere Pro's Text-Based Editing (2023) [slides 41-44].
- **Generative AI has nearly achieved "easy and fast," but that may not be the goal.** The lecture ends with Igarashi's "inconvenient truths" (lost sense of control, slop, global uniformity) and asks whether to value process and uniqueness instead [slide 64].

## Detailed Notes

### Framing: content creation tools [slides 1-6]
Content comes in many forms (illustration, film, animation, photographs, podcasts, screenplays), and the workflows creators use differ by medium. The guiding question is how to build tools that speed up creation workflows while the user still feels in control of the creative decisions. The recap of lecture 11 states that programming tools either lower the threshold or raise the ceiling, that successful ones shift cognitive problem representations, and that learning tools externalize cognition. Today's agenda is design principles for visual communication, then digital illustration, video and audio, and instructions and exploded views. Quiz 4 covers this lecture through lecture 14.

### Case study: subway and route maps [slides 7-16]
- Beck's 1933 London Underground map is compared with the 2014 geographic TfL map [slides 8-9]. The user task is working out how to get from A to B, and the important information is the sequence of stops and interchanges along each line [slide 10].
- The design principle is to emphasize and de-emphasize information. Straighten the lines and space stops evenly to emphasize sequence, and play down the geographic shape of the lines.
- Google Maps routes are contrasted with hand-drawn route maps [slide 11]. Tversky's cognition research (1992, 1999) says the essential information is turning points and route topology. Local landmarks, cross streets, overview landmarks, and global shape are secondary context. Exact geometry matters little: people do not draw it accurately and do not comprehend it accurately when reading maps [slide 12].
- Agrawala & Stolte (2001) turn this into three principles of effective maps [slide 13]: exaggerate road length, regularize turning angles, and simplify road shape.
- Their LineDrive system implements the principles as algorithms [slides 14-16]. It simplifies route shapes and grows short roads. It lays out roads and labels by stochastically searching over visual attributes (position, orientation, size), scoring each layout against the design principles. The search uses simulated annealing, described as a "try, score, and perturb" loop.

### The three-step method [slides 17-19]
1. **Identify design principles.** Analyze the most effective visualizations in a domain, keeping the user's task in mind, and look for the techniques they use to emphasize or de-emphasize information. Also draw on cognitive psychology about how people understand the domain, or run new perception and cognition experiments.
2. **Instantiate them.** Encode the principles in algorithms and interfaces, for example constrained optimization or controls that match users' mental models.
3. **Evaluate and validate.** Measure improvements in task performance, result quality, and similar outcomes.

The slides add a caution: principles are not a literal replica of expert practice, because that practice reflects the tools at hand.

### Digital illustration: Draco [slides 20-24]
Draco (Kazi et al., CHI 2014) adds kinetic textures to static illustrations. An inductive study of YouTube animations plus interviews with animators found common approaches: particle systems, flocking behavior, and stochastic motion. The system goal was to let people without a technical background author these effects. The slides show an "emitting texture" demo (a candle flame). A slide quotes a tweet noting that Autodesk Sketchbook Motion, which grew out of Draco, was chosen by Apple as iPad App of the Year.

### Generative images: the control problem [slides 25-33]
- A long Stable Diffusion-style prompt for a "female spiderman" (weights like "(bloom:1.5)", many artist names) produces a polished image [slides 25-26].
- The problem is that the prompt gives little spatial control over composition and pose. Changing "walking" to "swinging" altered the composition completely [slides 26-27].
- ControlNet (Zhang, Rao & Agrawala, ICCV 2023) adds conditional control to text-to-image diffusion models [slides 28-33]. The user supplies a conditioning image that places spatially localized constraints on the output.
- Edge maps give consistent layouts across different prompts ("a man with beard sitting with two children" vs. "mother and two boys in a room, masterpiece, artwork"). Sketches, pose skeletons ("chef in the kitchen", "a woman dancing near a street corner"), and segmentation maps work the same way. The framing is dealing with the ambiguity of spatial language.

### Iterative refinement and Block and Detail [slides 34-38]
- Section heading: "Iterative Refinement (not Iterative Trial-and-Error)" [slide 34]. Incremental actions maintain shared structure before and after an action and break work into a sequence of simpler steps [slide 35]. The slide shows a character-sketching timelapse.
- Block and Detail (Sarukkai et al., UIST 2024) starts from how artists block out the composition and then add detail [slide 36]. Blocking strokes (green) are loose guides for placement and form. Detail strokes (black) are followed closely. Blank canvas means "not yet decided". The slide compares ControlNet with the new method on a cat and a daisy.
- Each round of generated samples scaffolds the next sketch [slide 37]. In the "a robin, pastel" example, the user sketches, picks a generated sample, sketches again, and reaches a result in three rounds.
- The UI demo (watercolor robin) has sliders for number of samples and blocking dilation strength, and a side-by-side of "Renoised" results against ControlNet [slide 38].

### Video editing [slides 39-45]
- Frame-based representations force users to navigate and edit video by timecode [slide 40].
- Design principle: for dialogue-heavy video, editors think in terms of the spoken words. The interface should let editors edit the script directly, not the video, and smooth the cuts automatically. The algorithm uses frame similarity graphs (Berthouzoz, Li & Agrawala 2012) [slides 41-43].
- The idea is "now live in a tool near you" as Adobe Premiere Pro Text-Based Editing (2023): edit the transcript and the video follows [slide 44].
- A newer direction, controllable video editing (Liu, Dontcheva & Li, UIST 2026), is a text-native interface for generative video authoring. The demo is a document-like editor ("Doki", project "Red Panda Adventure") with slash commands for shots, mentions for characters and scenes, and hashtags for style, camera, and composition [slide 45].

### Audio: radio editing and Underscore [slides 46-53]
- The audio section opens with a radio-studio photo (Studio 360) and a page from Abel and Glass's 1999 illustrated radio guide, which shows expert editing practice on waveforms with pauses and breaths [slides 46-47].
- Underscore (Rubin et al., UIST 2012) automates musical underlays for audio stories [slides 48-53]. An example underlay from This American Life has the music swell where speech pauses and recede under speech [slide 48].
- The editor has a speech library, a music library, a timeline, an emphasis-point marker, and an "Automate Underlay" button. The user places a story and a chosen song, marks an emphasis point, and the system analyzes the song and produces volume curves that fade the music up at the emphasis and down under speech [slides 49-51].
- Two demos use Dickens's "Great Expectations" with Damiak's "Tenuous Gears" and Sedaris's "Go Carolina" with El Chicano's "Viva Tirado Pt. 1" [slides 52-53].

### Instructions and exploded views [slides 54-63]
- **Assembly instructions** (Agrawala et al. 2003; Heiser et al. 2004) rest on principles drawn from studying people's hand-drawn instructions [slide 55]: depict subassemblies first and then combine them. Annotations and step-by-step diagrams highlight changes. All changes in a step must be in plain view, keeping the viewpoint static when possible. The generated output includes furniture, a machine part, and a toy car built in sequenced steps [slide 56].
- **Exploded view diagrams** (Li et al. 2008) [slides 57-60]: explode parts in directions that do not occlude other parts, while minimizing distance from their original position. When parts are nested in a container, explode out from the container's center. Algorithmically generated examples include a turbine, a music player, and a forearm's muscles. A brake master-cylinder comparison (original vs. relabeled) follows.
- **Interactive exploded views** (Li et al. 2004) [slide 61]: clarify spatial relationships with direct manipulation (Shneiderman 83) and animated transitions (Woods 84, Robertson 91, Grossman 01). Reduce visual clutter with interactive filtering (Shneiderman 96, MacEachren 97) and by highlighting the most important information (Tufte 83, MacEachren 97).
- The authoring pipeline is input, segment, stack, fragment, assign ordering, annotate [slide 62], followed by an interactive viewing demo [slide 63].

### Beyond "easy and fast" [slides 64-65]
- Igarashi's UIST 2025 vision talk observes that for 30 years creation tools have aimed for "easy and fast". Generative AI has almost achieved this (a simple prompt gives a sophisticated result). His "inconvenient truths" are a missing sense of control, slop, and global uniformity. Beyond easy and fast, the talk proposes valuing the process, rethinking why we create, and seeking uniqueness. The slide asks "Is this just copium?" [slide 64].
- Summary: design principles are strong guides for content creation tools. Identify them in expert output via cognition and perception, instantiate them in algorithms, and evaluate them with user studies. The approach spans illustration, audio, video, instructions, and exploded views [slide 65].

## Concepts Introduced
- [[Design Principles for Visual Communication]] — identify, instantiate, and evaluate principles from cognition and perception to build creation tools
- [[Emphasize and De-emphasize Information]] — core principle: amplify what the user's task needs and mute the rest
- [[LineDrive]] — route-map system that applies map design principles via stochastic layout search
- [[Simulated Annealing]] — "try, score, perturb" search used to optimize layouts against design principles
- [[Draco]] — illustration tool that adds kinetic textures (particles, flocking, stochastic motion) without technical skill
- [[Spatial Control Problem in Text-to-Image Generation]] — prompts alone cannot fix composition or pose, and small edits change everything
- [[ControlNet]] — adds spatially localized conditioning images (edges, pose, segmentation) to text-to-image diffusion
- [[Block and Detail]] — sketch-to-image method with loose blocking strokes, firm detail strokes, and sample-scaffolded rounds
- [[Iterative Refinement]] — incremental actions that preserve shared structure, as opposed to trial-and-error regeneration
- [[Text-Based Video Editing]] — edit the transcript and let the system smooth the cuts, using frame similarity graphs
- [[Underscore]] — automated musical underlays for audio stories
- [[Assembly Instruction Design Principles]] — subassemblies first, annotated steps, changes in plain view, static viewpoint
- [[Exploded View Diagrams]] — non-occluding, minimal-distance part explosion, centered on containers
- [[Beyond Easy and Fast]] — Igarashi's critique of control loss, slop, and uniformity in generative creation tools

## Connections to Other Lectures
- **Lecture 06 (Design Tools):** same "tool should match the designer's representation" thread; this lecture adds principle-driven algorithms.
- **Lecture 04 (Design Cognition) and 14 (Cognitive Models):** Tversky's route-map cognition and mental models of how people understand domains supply the principles the method starts from.
- **Lecture 10 (Human-Centered AI):** Block and Detail, ControlNet, and the "easy and fast" critique bear on control, uniformity, and keeping the human in charge of creative decisions.
- **Lecture 11 (Programming and Toolkits):** last lecture's "shift the problem representation" idea reappears in transcript-based video editing.
- **Lecture 13 (Visualization):** the emphasize/de-emphasize principle carries directly into visualization design.
- **Lecture 02 (Input and Interaction):** direct manipulation and animated transitions are listed as design principles for interactive exploded views.
- **Other courses:** cme295 (diffusion and LLM generation behind prompts), cs224r (conditioning and control in generative models).

## Open Questions
- Does the identify/instantiate/evaluate recipe still work when the "expert output" is generated by a model with no explicit principles?
- How much spatial control can sketches, poses, or edge maps give before the interface turns back into manual drawing?
- Can iterative refinement be measured against trial-and-error, for example by the number of rounds, final fit to intent, or sense of ownership?
- If everyone gets "easy and fast" results, how should tools preserve uniqueness and the value of the creative process? The slide itself asks whether this is just copium.
- Which principles come from perception (such as occlusion in exploded views) and which from convention? Only the former seem likely to transfer across cultures and media.
