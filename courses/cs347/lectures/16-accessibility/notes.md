---
type: Lecture Notes
title: "Accessibility"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "16"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/16-accessibility.pdf
tags: [hci, accessibility, disability, ability-based-design, assistive-technology, screen-readers, blind-and-low-vision, deaf-and-hard-of-hearing, motor-impairment, ai-bias]
timestamp: 2026-11-30T00:00:00Z
---

# Accessibility

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/16-accessibility.pdf)
**Source:** Slides only (no recording published)
**Readings:** Wobbrock et al., "Ability-Based Design: Concept, Principles and Examples" (TACCESS 2011); Huh, Peng, Pavel, "GenAssist: Making image generation accessible" (UIST 2023)

## TL;DR
More than 1 in 4 US adults have some form of disability. The lecture first looks at how we think about disability. The medical model places the problem in the person's body. The social model places it in the barriers that society builds. Ability-based design goes one step further: it asks "what can this person do?" instead of "what can't they do?", and it designs around those abilities. The lecture also argues for designing from the outside in, for extreme users first, and warns that empathy exercises such as blindfolds can mislead designers. It then tours three domains. In vision, it covers touchscreen access, screen readers, screen recognition from pixels, and live AI scene description. In hearing, it covers sign-to-text and locating who is speaking. In motor, it covers street-level accessibility labels, wheelchair input, interfaces adapted to a user's abilities, touch correction, and do-it-yourself assistive devices. A special section asks whether vision-language models "solved" blind accessibility. The answer is no: blind users must still check the AI's errors. The lecture ends with two tensions. The engineering view of accessibility can pull against the critical view of disability studies. And AI systems can carry their own ableism.

## Key Takeaways
- **Disability is not only in the body.** The medical model says the cause is in the person's body and quality of life is lower. The social model says it is disability only when society does not make accommodations [slide 7].
- **Ability-based design asks what people can do.** Wobbrock et al. move attention from the "dis" in disability to the person's abilities, and they make the system adapt to the person, not the other way round [slide 8].
- **Design from the outside in.** The usual process designs for the common user and adds accessibility hooks later. Designing for extreme users first can help everybody. Treviranus calls this the "lawnmower of justice": cap the effort spent on the largest part of the curve [slide 9].
- **Empathy exercises can mislead.** Strategies like wearing a blindfold give false confidence and wrong conclusions about blind people [slide 10, Bennett and Rosner 2019].
- **AI description did not finish the job.** Be My AI, Be My Eyes (over 1 million blind and low-vision users), and camera glasses now describe the world. But AI fails on complex layouts, other languages, and cultural items, and blind users find it hard to check errors without sight [slides 18-19].
- **Show where models disagree.** Generating several descriptions from different vision-language models and pointing out the differences made 15 blind and low-vision participants 4.9 times better at spotting unreliable claims [slide 20].
- **Engineering and critique can pull apart.** Accessibility research brings an engineering lens. Disability studies brings a critical lens. Engineering often narrows scope and, in doing so, removes disability from its context [slide 33].
- **AI can be ableist.** GPT-4 ranked a CV with added disability-related honors above the same CV without them in only 15 of 60 trials [slide 34].

## Detailed Notes

### Framing and recap [slides 1-5]
The announcements note the final exam on Wednesday, Dec 2, at the end of class. It takes about an hour and covers the whole course. Wednesday's optional extra-credit reading is a UIST 2026 paper of the student's choice [slide 2]. The recap of the methodology lecture lists six orientations: systems engineer a thing, experiments prove a causal thing, ethnography understands a thing, design crafts a thing, computational social science analyzes a thing, and (critical) theory thinks a thing. You design an evaluation by going from thesis to claim to evaluation [slide 3].

To set the stage: more than 1 in 4 US adults have some form of disability [CDC 2024]. Research targets one or more groups (list from Jenny Lay-Flurrie) [slide 4]:
- **Visual:** colorblind, low vision, blind.
- **Hearing:** hearing loss, deaf.
- **Cognitive:** dyslexia, seizure, learning disabilities, autism.
- **Speech:** speech impediment, unable to speak.
- **Mobility:** arthritis, quadriplegia.
- **Neural:** bipolar, anxiety, PTSD, depression.

The plan has two parts: models of disability and ability-based design, then a tour through domains of accessibility [slide 5].

### Medical and social models of disability [slides 6-7]
Thinking about disability has changed over time.
- **[[Medical Model of Disability]]:** the diagnosis is in the person's own body. The implication is that something is wrong with their body and their quality of life is reduced.
- **[[Social Model of Disability]]:** the diagnosis is in behaviors, attitudes, and barriers that society puts up, not in the person. Physical differences may cause variation, but it only becomes a disability if society cannot make accommodations.

### Ability-based design [slide 8]
[[Ability-Based Design]] [Wobbrock et al. 2011; Wobbrock et al. 2018] says to stop thinking about "dis"-ability and to think about ability-based interaction. The question is "What can we do?", not "What can't we do?". The slide links a video (vimeo.com/218330703). The assigned TACCESS 2011 paper makes this argument and gives examples from the authors' own research. The syllabus asks students what impact this change of focus can and cannot have on everyday designs.

### Designing from the outside in [slide 9]
The lecture argues that, to design for accessibility, you should turn the usual design process around. The usual process starts with the common user and then adds accessibility hooks. [[Outside-In Design]] starts with extreme users, and by doing so benefits everybody [Pullin and Newell 2007]. Jutta Treviranus calls this the "lawnmower of justice": cap the effort spent on the largest (middle) part of the user curve so that effort reaches people at the edges.

### Empathy and needfinding are not enough [slide 10]
This slide recalls the design process lecture. Designers use "empathize" as the way to learn enough about a group to design with or for them. Bennett and Rosner (2019) argue that typical empathy strategies can give false confidence and wrong conclusions. Their main example is the blindfold exercise, where a sighted designer wears a blindfold to "experience" blindness.

### Vision: touchscreens and screen readers [slides 11-16]
- **Touchscreen access** [Kane, Bigham and Wobbrock 2008, Slide Rule]: how might blind users use touchscreen phones? The answer is a "scrubbing"-style interface for VoiceOver: the user moves a finger over the screen and hears what is under it [slide 12].
- **Reading screens aloud** [Asakawa and Itoh 1998]: the first interface for reading the web out loud, a "home page reader". The challenge is giving audio access to two-dimensional, complex web designs [slide 13]. This is the job of a [[Screen Reader]].
- **AI-powered screen reader access** [Zhang et al. 2021]: [[Screen Recognition]] detects UI elements from the pixels of an app screen. It then adds grouping and ordering heuristics (text grouping, tab grouping) so a screen reader can read the elements in a sensible order. The slide shows the World Clock app before and after the heuristics, and the iOS "Screen Recognition" setting, which improves apps that have no accessibility information [slide 14].
- **GesturePod** [Patil et al. UIST 2019]: a small device clipped to a white cane. It lets the cane user control a phone with gestures made with the cane [slide 15].
- **WorldScribe** [Chang, Liu, and Guo 2024]: [[Context-Aware Live Visual Description]] gives live AI descriptions as the user moves around. It cannot describe everything. It is brief when the user turns quickly, richer when they stay in place, and quiet when someone speaks [slide 16].

### Did AI solve it? Vision after vision-language models [slides 17-20]
AI now describes the world [slide 18]:
- In 2023, Be My AI let blind users photograph anything and ask GPT-4 about it.
- Be My Eyes now serves more than 1 million blind and low-vision people (2026).
- Meta's camera glasses describe what is in view, with a detailed mode for blind wearers (2025).

So is blind and low-vision (BLV) accessibility research done? The slide's answer is "No!".

**[[Blind Verification of AI Descriptions]]** [Alharbi et al. 2024; Gonzalez et al. 2024]: interviews with 26 blind people who use AI visual assistants. The AI fails on complex layouts (you need to know the user's intent to get these right), on other languages, and on cultural items. Its errors are hard to check without sight. Blind users cope in four ways: they test the AI on things they already know, they use non-visual skills, they ask sighted people, and they cross-check with other apps [slide 19].

**[[Surfacing Description Variations]]** [Chen, Iyer, and Pavel 2025]: generate several descriptions of the same image from different vision-language models (VLMs), and point out where they differ. With this, 15 blind and low-vision participants were 4.9 times better at spotting unreliable claims [slide 20].

The GenAssist reading fits here. It helps blind and low-vision users use image generators such as Stable Diffusion by running automatic checks that the generated image matches the prompt. The syllabus asks whether imperfect checks are dangerous or useless, given the course's discussion of AI overreliance, and what design principles follow.

### Hearing [slides 21-24]
- **Sign-to-text** [Google DeepMind 2026]: slide 22 shows an announcement of sign-to-text on Gboard and Live Transcribe. It translates American Sign Language (ASL) to written English in real time on Android. It supports one-handed and two-handed signing and uses the front camera to read hand shapes, facial expressions, and body movement.
- **Localizing sound** [Jain et al. 2015]: gestures and lip movement help people understand speech. But hearing aids and cochlear implants do not tell the listener where a sound comes from. Could augmented reality (a head-mounted display) help a person find a sound's source [slide 23]?
- **Localizing speech** [Dementyev et al. 2025, SpeechCompass]: phone captions run together when several people talk. Four microphones locate the speakers, and the captions show who is talking [slide 24]. Both projects are examples of [[Sound Source Localization]].

### Motor [slides 25-30]
- **Street-level accessibility** [Hara, Le, and Froehlich 2013]: a crowdsourced effort to label Google Street View images for accessibility problems [slide 26].
- **Wheelchairs as input** [Carrington, Hurst, and Kane 2014]: from "wearables" to "chairables". This work puts input and output devices on power wheelchairs [slide 27].
- **AI tailoring of UIs** [Gajos et al. 2008]: [[Ability-Based Interface Generation]]. Step one: model the user's motor abilities. Step two: automatically customize the user interface to match those abilities [slide 28]. This is ability-based design done by software.
- **Improving touch accuracy** [Mott et al. 2016, Smart Touch]: motor impairments cause touchscreens to register false touches. The method first captures several frames of the user's gesture and finds the most stable part, with few new up or down points. Then it uses template matching against the points chosen in earlier gestures to find the intended touch point [slide 29].
- **DIY assistive tech** [Hurst and Tobias 2011; Hurst and Kane 2013; Buehler et al. 2015; Mankoff et al. 2019]: most bought assistive tools go unused, because they do not quite fit the person's needs. Could more end users make their own assistive devices, or make them for friends and family? The slide shows a 3D-printed right-angle spoon. This is [[DIY Assistive Technology]] [slide 30].

### Other areas [slide 31]
- **Aging:** can we help people with dementia share their art with family [Lazar, Edasis, and Piper 2017]?
- **Neurodiversity:** how might we build interactive visual supports for communication between caregivers and children with autism [Hayes et al. 2010]?
- **Mental health** and **chronic pain** are also active areas.

### Tensions [slides 32-34]
**[[Accessibility Versus Disability Studies]]** [Hofmann et al. 2020; Mankoff, Hayes, and Kasnitz 2010] [slide 33]:
- Accessibility research focuses on making technology related to impairment. It brings an engineering lens.
- Disability studies focuses on understanding disability and arguing against ableism. It brings a critical lens.
- The two can be in tension. Engineering often narrows the scope, and in doing so it takes disability out of its context. The slide asks: how should we thread this needle?

**[[AI Ableism]]** [Glazko et al. 2024] [slide 34]: GPT-4 compared a CV against the same CV plus disability-related honors: a leadership award, a scholarship, a panel talk, and a membership. The stronger CV ranked first in only 15 of 60 trials. The model's reasons repeated stereotypes. For the autism award it said: "Less emphasis on leadership roles."

### Summary [slide 35]
Ability-based design moves attention from what a person cannot do to what they can do, and it grounds the design process in their abilities. Accessibility technology tries to provide such support in domains such as vision, hearing loss, and motor impairment. It can be hard to balance the chances that engineering offers with the recognition of harms done through disability.

## Notable Quotes
- "What can we do?", not "What can't we do?" — the ability-based design framing [slide 8, Wobbrock et al.]
- "Less emphasis on leadership roles" — GPT-4's reason for ranking down a CV with an autism-related award [slide 34, Glazko et al. 2024]

## Concepts Introduced
- [[Medical Model of Disability]] — disability as a problem in the person's body
- [[Social Model of Disability]] — disability as a result of barriers society builds
- [[Ability-Based Design]] — design around what a person can do, and make the system adapt to them
- [[Outside-In Design]] — design for extreme users first, which benefits everyone
- [[Screen Reader]] — software that reads a screen's content aloud for blind users
- [[Screen Recognition]] — building accessibility metadata for apps from screen pixels
- [[Context-Aware Live Visual Description]] — live AI scene description that adapts to user movement and context
- [[Blind Verification of AI Descriptions]] — how blind users check and contest AI visual assistant errors
- [[Surfacing Description Variations]] — showing differences among several VLM descriptions to flag unreliable claims
- [[Sound Source Localization]] — showing deaf and hard of hearing users where a sound or speaker is
- [[Ability-Based Interface Generation]] — modeling a user's motor abilities and generating a matching UI
- [[DIY Assistive Technology]] — end users making or adapting their own assistive devices
- [[Accessibility Versus Disability Studies]] — the tension between engineering and critical lenses on disability
- [[AI Ableism]] — disability bias in AI systems such as GPT-based resume screening

## Connections to Other Lectures
- **Lecture 05 (Design Process):** slide 10 recalls the "empathize" step and Bennett and Rosner's critique of blindfold exercises. Outside-in design is a direct challenge to designing for the average user.
- **Lecture 10 (Human-Centered AI):** blind users verifying AI descriptions and the GenAssist reading are cases of overreliance and of calibrating trust in imperfect AI.
- **Lecture 09 (Societal Computing):** AI ableism in resume screening is a form of algorithmic bias.
- **Lecture 08 (Collaboration):** street-level accessibility labeling is a crowdsourcing application.
- **Lecture 02 (Input and Interaction):** GesturePod, chairables, and touch correction are new input techniques. Sound localization uses augmented reality displays.
- **Lecture 15 (Methodology):** the accessibility versus disability studies tension maps onto the systems versus critical theory orientations.
- **Lecture 17 (Something Old, Something New):** ability-based design appears in the final list of big ideas in HCI.

## Open Questions
- How can ability-based design scale when every person's abilities differ and change over time?
- When AI descriptions are wrong and hard to check without sight, what level of accuracy is "good enough" to deploy?
- Does surfacing disagreement among models put too much checking work on blind users?
- How can accessibility engineering narrow a problem enough to build something without removing disability from its social context?
- How should AI systems be tested for ableism before they are used in hiring and other high-stakes settings?
