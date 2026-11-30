---
type: Lecture Notes
title: "Input and Interaction"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "02"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/02-input-output.pdf
tags: [hci, input-sensing, sensor-pipeline, featurization, haptics, augmented-reality, virtual-reality, ubicomp, interdisciplinarity]
timestamp: 2026-09-28T00:00:00Z
---

# Input and Interaction

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/02-input-output.pdf)
**Source:** Slides only (no recording published)
**Readings:** Weiser, "The Computer for the 21st Century" (1991); Ishii & Ullmer, "Tangible Bits" (CHI 1997)

## TL;DR
The lecture follows from last time's ubiquitous and tangible computing vision: if computers vanish into the environment, we need non-traditional levers for input and non-traditional ways to show output. It covers two big ideas. Input sensing architectures follow one recipe: collect raw sensor data, featurize it, train a classifier. Output approaches come in three families (non-traditional displays, augmented reality, virtual reality), each with clear trade-offs. A running course theme sits on top: HCI is interdisciplinary, and a single problem (haptic feedback in VR) is attacked by engineering, psychology/social science, theory, and design contributions. The slides present that last theme through the haptic-illusion example.

## Key Takeaways
- **Ubicomp needs new levers for input and output.** Once the computer is not a single box with a screen and keyboard, we must decide what the interaction levers look like, how they work, and why [slides 4-5].
- **Early multimodal systems made big simplifying assumptions, and later work relaxes them.** Put-That-There (1980) used a closed world, a toy goal, and constrained language. DigitalDesk (1993) used a constrained space and predefined behaviors. The lecture frames much of HCI since then as relaxing those assumptions [slides 9, 12].
- **Sensor-based input is a three-step pipeline.** Collect raw sensor data (EMG, bone-conduction acoustics, accelerometer/gyroscope), featurize it (spectrograms, MFCCs, bandpass filters), then train a classifier. The same pipeline shows up across wrist, surface, and watch examples [slides 20-30].
- **Classifier choice is a product decision.** Deep nets maximize performance. Under power or speed limits, a linear SVM or random forest may be enough [slides 28-29].
- **Learning is moving toward end-to-end and foundation models.** Hand-tuned features are being displaced, because end-to-end is easier for developers but needs much more data. A sensor foundation model trained on 40M hours of Fitbit data from 165k people can serve as a backbone for many downstream tasks [slides 31-33].
- **Sensing interfaces suffer from the Midas touch problem.** Because they do not ask for explicit intent, they can fire as false positives (the slide's example is the woes of people named Alexa) [slide 34].
- **No display modality wins.** Non-traditional displays are flexible but need specialized hardware, AR shows seams between physical and digital, and VR is immersive but cuts you off from the room. Pick the modality that fits the need [slide 51].
- **Judge each paper on its own disciplinary terms.** An algorithm paper, a design paper, a qualitative paper, a critical theory paper, an EE/ME paper, and a field experiment can all be HCI, and each is held to its own evaluation standard [slides 53-55].

## Detailed Notes

### Framing and Course Theme [slides 1-6]
- Last time's recap: ubiquitous computing is a vision where computers "vanish into the background" instead of focusing attention on one box. Tangible computing is the subset in which data, interaction, and representation are encoded physically. Dourish [2004] is quoted: tangible computing is of interest "precisely because it is not purely physical. It is a physical realization of a symbolic reality" [slide 3].
- Today's two big ideas are (1) input sensing architectures and (2) output approaches and their trade-offs, which splits into nontraditional displays, AR, and VR [slide 5].
- The course theme introduced here is a diagram of four corners: Design, Theory, Engineering, and Psych/Social Science. HCI draws methods from all of them, and today's content is used as one example of how an idea moves through them [slide 6].

### Historical Anchors: Put-That-There and DigitalDesk [slides 7-12]
- **Bolt, "Put-that-there": voice and gesture at the graphics interface (SIGGRAPH '80).** Its contribution was combined gesture and voice input. Its assumptions were a closed world, a toy goal, simple manipulation operations, a laser attached to the wrist, and highly constrained language to avoid ambiguity. The lecture says that "in many ways, our goal since 1980 has been to relax those assumptions" [slides 8-9].
- **Wellner, Interacting with paper on the DigitalDesk (CACM '93).** Its contribution was fluid boundaries between digital and physical objects. It worked in a constrained space, on a small set of tasks, with predefined behaviors. The slides again say we work to relax those assumptions [slides 11-12]. The slide shows a projected calculator keypad on paper, used with a pen.

### Modern Sensing Examples [slides 13-18]
Slide 13 sets up the scenario "Today, suppose you wanted to...", followed by four examples.
- **Muscle input [Kaifosh et al. 2025].** Titled "A generic non-invasive neuromotor interface for human-computer interaction", it recognizes gestures (pinch, tap, swipe, plus handwriting and cursor control, per the figure) from a wrist-worn device. The same team productized it as the Meta Neural Band, shown with Meta Ray-Ban Display [slides 14-15, 66].
- **Environmental input [Iravantchi et al. 2023].** SAWSense detects acoustic waves traveling along the surfaces of tables, furniture, 3D-printed devices, and fabric. The demo shows event detection at 1.8 m from the sensor [slide 16].
- **Fine-grained gesture input [Xu et al. 2022].** This gives expressive inputs beyond the limits of the display screen, using hand gestures on a smartwatch. The figure shows users recording and naming custom gestures, which matches the cited paper title "Enabling hand gesture customization on wrist-worn devices" [slide 17].
- **Others.** The slide lists an instrumented stretch-sensing glove (Glauser 2019), phone/watch activity detection (Consolvo et al. 2008, UbiFit Garden), body pose without instrumentation or cameras (Cohn et al. 2012, Humantenna), and gym exercise recognition (Khurana et al. 2018, GymCam) [slide 18].

### The Sensing Pipeline, Step 1: Sensor Input [slides 19-23]
- The question posed is "How would you do it?" The answer is a pipeline, starting with choosing a sensor [slide 19].
- **Wrist:** read electrical signals from muscles, a technology called surface electromyography (sEMG) [slide 20].
- **Surface:** reuse the same sensor technology that earbuds use to hear you through bone conduction in a noisy room [slide 21].
- **Watch:** directly sample the accelerometer (how quickly speed is changing) and gyroscope (how fast you are rotating) [slide 22].
- Other raw sources listed: audio, video, accelerometers, vibration sensors, EM waves of many flavors (radio, infrared, wifi), and environmental EM waves. The slide closes with "Anything else you can think of?" [slide 23].

### Steps 2 and 3: Featurization and Classification [slides 24-30]
- **Featurization** transforms sensor input into a form that is maximally informative for an ML algorithm, and the exact transformation depends on the sensor and application [slide 24].
- Four worked examples, one per paper:
  - Audio: feature engineering on recorded sound clips, going from the time domain through an STFT and MFCC to a log mel spectrogram. The figure labels mono 16 kHz sampling, a 25 ms window with 10 ms hop, 64 mel bins, and a 96x64 input feature [Laput et al. 2018, Ubicoustics] [slide 24].
  - sEMG: derive multivariate power frequency (MPF) features, commonly used for multi-dimensional time series [Kaifosh et al. 2025] [slide 25].
  - Surface acoustics: an FFT on the sensor data, then Mel-Frequency Cepstral Coefficients to filter down to 128 features [Iravantchi et al. 2023] [slide 26].
  - Watch IMU: run low, medium, and high bandpass filters on each accelerometer and gyroscope channel (the figure labels 0.25-8 Hz, 8-32 Hz, and above 32 Hz) and use these as efficient inputs [Xu et al. 2022] [slide 27].
- **Classifier, Option 1:** "impress your friends and maximize performance" with deep learning. The slide quotes the Xu et al. paper using an EfficientNet-style design, with two inverted residual blocks per input channel and six channels concatenated before a separable convolution layer [slide 28].
- **Classifier, Option 2:** for power or speed limits ("like you're launching a mobile product"), use something simple that works. The slide quotes Iravantchi et al. reporting a linear SVM, a random forest, and a 6-layer MLP as three tiers of ML complexity [slide 29].
- **Architecture overview:** (1) collect raw data, (2) featurize, (3) train a classifier. Features focus the learner on aspects relevant to the task but can be hard to choose. The example shown is EM-Sense [Laput et al. 2015] [slide 30].

### Beyond Hand-Tuned Features; Midas Touch [slides 31-34]
- The question "aren't hand-tuned features losing favor?" leads to **end-to-end machine learning**, where the featurization step is dropped. It is easier for the developer (no feature design) but can require far more data [slides 31-32].
- **Sensor foundation model** [Narayanswamy et al. 2025, "Scaling wearable foundation models"]: trained on Fitbit data from 40M hours and 165k people, usable as a training backbone for many downstream tasks [slide 33].
- **Midas touch.** Unlike traditional interfaces, sensing-based interfaces do not request explicit intent, so they can activate when you do not want them. The slide poses "What to do?" as an open design question [slide 34].

### Output: Three Approaches [slides 35-51]
- Displays are a limiting factor for ubicomp: how does a system communicate back when the person is nowhere near a screen and the information is situated in the world? There is no single solution, so the lecture surveys three explorations [slides 36-37].
- **Nontraditional displays** aim to extend the availability and affordances of existing displays [slide 38].
  - Non-pixel media: hydraulic fluid actuation (MorphingSkin, Yu et al. 2025) [slide 39].
  - Embedded in objects and environment: 3D-printed display components (Printed Optics, Willis et al. 2012), mobile swarm robots (Zooids, Le Goc et al. 2016), and drones as displays (iSphere, Yamada et al. 2017). The slide flags "a remaining issue" with drones, shown beside a spherical drone display [slides 40-43].
- **Augmented reality** lays virtual information into the physical world, and often must sense the layout of the space first [slide 44].
  - Projector-based AR: OmniTouch, a body-mounted projector that turns surfaces into interfaces (Harrison, Benko, and Wilson 2011). The Humane Ai Pin is shown with the caption "RIP" (discontinued February 2025, per the references) [slides 45-46].
  - Passthrough display: place digital elements in the physical world and automatically edit the scene to remove physical content that breaks the illusion (Reality Promises, Kari and Abtahi 2025) [slide 47].
  - Remote people: capture and transmit rich 3D audiovisual cues, shown as Google Beam, based on Project Starline (Lawrence et al. 2021) [slide 48].
- **Virtual reality** is a head-worn display that occludes the surrounding world and embeds you in a fully digital one. The slide quotes Sutherland (1965): "Such a display could literally be the Wonderland into which Alice walked" [slide 49].
  - High embodiment means virtual self-representations affect behavior (the Proteus effect, Yee and Bailenson 2007) [slide 50].
- **Trade-offs:** nontraditional displays need specialized hardware, so they are hard to generalize and power, but give a very flexible design space. AR extends the local environment but "seams can show". VR is fully immersive but removes you from the physical environment, and the illusion breaks "when you run into your couch". "There is no perfect approach" [slide 51].

### HCI Interdisciplinarity [slides 52-55]
- So far the lecture has shown mostly engineering-style contributions: envisioning and building new technology [slide 53].
- The slides contrast "Before today: HCI is design process-iterated product" with an after-today list. An algorithm paper, design paper, qualitative paper, critical theory paper, EE/ME paper, or field experiment can each be HCI [slide 54].
- Practical guidance: read each paper on its own disciplinary terms, since the expected evaluation of an engineering contribution differs from that of a social science study. Papers will often pursue the same idea from several perspectives at once. Olson and Kellogg, Ways of Knowing in HCI (2014), appears in the references [slides 55, 66].

### Case Study: "Can't Touch This" (Haptics in AR/VR) [slides 56-62]
Each slide is tagged with a corner of the disciplinary diamond.
- **Engineering (traditional haptics).** A perennial AR/VR problem is that the digital world looks real but has no physical substance. Traditional approaches use active or passive haptic feedback, such as Grabity (Choi et al. 2017), a softness-altering fingerpad device (Tao et al. 2021), and the PHANToM (Massie and Salisbury 1994) [slides 56-57].
- **Design question.** Can we convince the tactile system that we feel things that are not exactly physical reality, and so produce more haptic sensations from limited hardware? [slide 58]
- **Psych/Social Science: visual dominance effect** [Rock and Victor 1964]. When touch conflicts with vision, the brain resolves it in favor of vision. In the experiment, people felt a shape behind plastic that distorted its appearance, then drew it. They drew the distorted shape they saw rather than the one they felt, often without noticing the conflict [slide 59].
- **Engineering: haptic retargeting** [Azmandian et al. 2016]. By warping the rendered body or world in VR, a person picks up the same physical cube three times while believing there are three different cubes [slide 60].
- **Theory: Crafting the Impossible** [Abtahi et al. 2022]. VR embodiments need not have real-world equivalents, for example scaling up the user's arm or avatar over long distances. The argument is to aim for beyond-real interactions rather than reality-based VR [slide 61].
- **Design: "Or, just fake it"** [Cheng et al. 2014, Haptic Turk]. The slide asks "Use people instead?" and shows a group of people physically acting as a motion platform for a VR player [slide 62].

## Concepts Introduced
- [[Sensor-Based Input]] — recognizing user input from non-traditional sensors (muscle, surface acoustics, motion) rather than buttons and touchscreens.
- [[Surface Electromyography]] — reading muscle electrical signals from the wrist to detect gestures, as in the Meta Neural Band.
- [[Featurization]] — transforming raw sensor signals into informative inputs for a machine learning model.
- [[Spectrogram]] — time-frequency representation (STFT, MFCC, log mel) used as an audio and vibration feature.
- [[End-to-End Sensing Pipeline]] — collect raw sensor data, featurize it, and train a classifier, versus learning directly from raw data.
- [[Sensor Foundation Model]] — a backbone pretrained on large wearable datasets (40M hours, 165k people) and reused for many tasks.
- [[Midas Touch Problem]] — implicit-intent sensing interfaces fire false positives because they never ask for explicit intent.
- [[Put-That-There]] — Bolt's 1980 combined voice-and-gesture interface, built on strong simplifying assumptions.
- [[DigitalDesk]] — Wellner's desk blurring paper and digital objects.
- [[Nontraditional Displays]] — displays beyond screens, such as hydraulic skins, printed optics, swarm robots, and drones.
- [[Augmented Reality]] — layering virtual information onto the physical world, via projectors or passthrough.
- [[Virtual Reality]] — occluding head-worn display that fully immerses the user in a digital world.
- [[Proteus Effect]] — virtual self-representation changes the wearer's behavior.
- [[Visual Dominance Effect]] — when vision and touch conflict, perception resolves in favor of vision.
- [[Haptic Retargeting]] — warping rendered body or world so one physical prop stands in for many virtual objects.
- [[HCI Interdisciplinarity]] — HCI contributions come from engineering, design, theory, and psychology/social science, each judged on its own terms.

## Connections to Other Lectures
- **Lecture 01 (Ubiquitous and Tangible Computing):** this lecture picks up directly from it. The Weiser and Ishii & Ullmer readings set the vision, and these slides cover the input and output machinery it needs.
- **Lecture 03 (Activity Sensing):** extends the same sensor, featurize, classify pipeline from interaction to recognizing everyday activity (UbiFit and GymCam appear here as pointers).
- **Lecture 06 (Design Tools) and Lecture 11 (Programming and Toolkits):** the engineering-versus-design framing prefigures how tools lower the cost of building such systems.
- **Lecture 10 (Human-Centered AI):** the Midas touch false-positive problem and the classifier choices connect to how AI-driven interfaces handle uncertainty and intent.
- **Lecture 14 (Cognitive Models) and Lecture 15 (Methodology):** the visual dominance effect and "take each paper on its own terms" lead into psychology-based models and into evaluation standards across methods.
- **Other courses:** cme295 (foundation-model pretraining, relevant to the sensor foundation model); cs224r (end-to-end learning from raw signals); cs329z (agents acting through new interfaces).

## Open Questions
- How should a sensing interface decide when to act without asking for explicit intent, and what does a low-cost confirmation look like (the slide leaves "What to do?" open)?
- When do sensor foundation models make hand-designed features obsolete, and which low-power products will still need simple classifiers?
- What is the right limit on haptic illusions before body or world warping in VR becomes noticeable or uncomfortable?
- If beyond-real VR embodiments outperform realistic ones, how should realism be treated as a design goal?
- How do we evaluate an idea fairly when it is pursued by engineering, design, theory, and social-science papers with different standards?
