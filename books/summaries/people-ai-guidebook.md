---
title: "People + AI Guidebook"
author: "Google PAIR (People + AI Research)"
publisher: "Google PAIR (online guidebook, CC BY-NC-SA 4.0)"
year: 2025
url: "https://pair.withgoogle.com/guidebook"
tags: [ai, ux, human-ai-interaction, design, trust, explainability, feedback, error-handling, data, evaluation, generative-ai, responsible-ai]
---

# People + AI Guidebook

**Original:** [Online guidebook](https://pair.withgoogle.com/guidebook)

A web-based design guide for teams building AI products, organized as six chapters, each split into 3-4 topic pages plus downloadable worksheets, and a separate Patterns library. Examples run through hypothetical apps (Plannerific for event planning, Develocity for code generation, Run for route recommendations, PlantPal for plant identification). The 2025 revision is rewritten around generative AI; an earlier version (still linked as "guidebook-v2") used a different chapter layout (User Needs, Data Collection, Mental Models, Explainability + Trust, Feedback + Controls, Errors + Failing Gracefully).

Source note: the site is a JavaScript single-page app that the fetch tool could not render, so the page text was extracted from the site's own JS bundle. Chapter order below follows the site's chapter list as best it could be recovered and may differ slightly from the live navigation.

---

## Chapter 1 — User Needs + Defining Success
**Topics:** Identify user needs and AI strengths; Balance automation and augmentation; Define interaction design policies (with worksheets: Evidence of User Need, Specify and Align the AI Problem, Automation vs Augmentation, Create Interaction Design Policies, Design Your Reward Function, Define Your Success Criteria, Feedback + Controls)
*The guidebook also places "Prepare for potential pitfalls" (harms and second-order effects) under this chapter; it is summarized with the error material in Chapter 5.*

### TL;DR
Start from a validated user problem, then decide deliberately whether AI helps, which kind of AI (traditional, generative, or plain rules) fits, and whether it should automate a task or augment the person doing it. Then write interaction design policies for the critical moments where people meet the AI. These policies set acceptable and unacceptable actions, uncertainty thresholds and known vulnerabilities, and they feed the optimization criteria and success metrics. The chapter's running examples are Run (trail recommender), Plannerific (event planning) and Develocity (code generation).

### Key Concepts
- **People-first vs technology-first**: People-first starts from real, validated problems (who, in what contexts). Technology-first starts from a capability, such as adding a safety classifier to an existing product. Both can work, and talking to users, reading data and observing behavior balances them. Also weigh AI's cost: it can need more energy and compute than a heuristic or human alternative.
- **Question whether AI helps at all**: Separate solutions that require AI, are meaningfully enhanced by it, or are degraded by it. High-value tasks can be disrupted by unwanted AI. Consider stakes (how accurate or creative the output must be), social expectations in the likely context, and whether a new model needs a model card or data card check.
- **Problem framing and diverse input**: Interview "extreme" users and ask how pervasive, frequent and severe the problem is, what triggers it, and how it may evolve once AI changes the experience. Experience varies by dimensions of identity (age, disability, education and literacy, geography, socioeconomic status, technical proficiency, and their intersections), so seek input early and at several inflection points.
- **Fairness risks to research up front**: Bias can come from unrepresentative training data, biased labels, or no evaluation against benchmarks (BBQ, WinoBias is cited). Over-corrections can marginalize majority groups. Generative output is net-new and less predictable, so it can yield stereotypes or identity-related hallucinations. Adversarial fairness testing before launch and speculative or participatory design help surface downstream effects.
- **Specification alignment**: Users convey goals through specification. When model behavior diverges from intent, performance or safety suffers, and in the extreme the system learns an unintended goal (reward hacking). Four prompts structure the work: primary goal, sub-goals, underspecification, and optimization (does improving one sub-goal harm another?).
- **Matching AI type to need**:
  - Traditional AI suits automation for efficiency, recognizing classes of entities, dynamic content, personalized recommendation, prediction, detecting evolving rare events (fraud) and predictable domain bots.
  - Generative AI suits reducing expert cognitive load, multi-source summaries, context-sensitive answers, creative augmentation, collaborative remixing and contained agents.
  - Rule-based systems suit predictability, stored or limited information, avoiding costly errors and simple consistent explanations.
- **Automation vs augmentation**: Automation performs a task with minimal user intervention. Augmentation amplifies the user's own abilities. They are not mutually exclusive, and the best solution is often a mix. Ask what users are trying to do, how much they understand the product, what they would teach a new coworker first, and what they would delegate to a human assistant.
- **When to automate**: When tasks exceed a person's skill (translating a foreign airport-closure page), are urgent and manual (summarizing data), are multi-step (identity verification in a support call), are low-value or tedious (spell-check, hunting an attachment), or are low-risk and predictable (suggested replies, autocorrect). Keep human oversight and a fail-safe, and let people decide explicitly when outcomes are irreversible or high-risk. Don't encourage automation that violates a policy or law, such as cheating or claiming credit for machine work.
- **When to augment**: When people enjoy the task (composing music, though novices may over-rely), are accountable (decision support, a radiologist verifying CT anomalies), or manage physical, emotional, social or cultural risk (GPS, grief imagery, formality norms). Also for ambiguous or dialect-heavy dialog, and for collaborative or long-running multi-step journeys (a family vacation, building an online course).
- **Complacency and bias**: Automation complacency is failing to monitor a process believed to be reliable. Automation bias is over-trusting a support system, through errors of omission or commission (GPS example). The more consequential the outcome, the more human oversight is needed. New technologies like generative AI also require supporting users to learn capabilities, data use and input crafting.
- **Interaction design policies**: Criteria governing the experience at a critical user journey (CUJ) moment, where users build mental models and calibrate trust. Generative AI makes them necessary because of open-ended tasks, varied ways of phrasing, generative variability, and journeys that diverge after a few turns. They sit below overarching usage, trust-and-safety, regulatory and legal policies, and should be built jointly by UX, product, AI and engineering.
- **Four policy components**: Acceptable actions, unacceptable actions, thresholds of uncertainty (partially correct or incomplete outcomes), and vulnerabilities (downstream sociotechnical harms from errors or changing contexts). The policy should translate into quantitative and qualitative measures, be tested early with prototypes, be reviewed regularly, and be monitored after launch because models can learn behaviors that override it.
- **Precision vs recall as a design choice**:
  - A precision-favoring policy shows only likely-correct results, so it risks repetition and amplified stereotypes.
  - A recall-favoring policy surfaces more variety, including weak results, which risks inaccuracy for some groups. The right balance depends on the task: creative exploration wants novelty, while correcting a story wants accuracy.

### Notable Techniques/Frameworks
- **Specification alignment worksheet**: For each app, record user intent, primary goal, sub-goals, underspecified attributes and optimization risks.
  - Run: "Show me a variety of running trails" leads to underspecified physical limits, duration and safety. The risk is picturesque but unfit runs, or ever more dangerous trails to keep users engaged.
  - Plannerific: the risk is budgets creeping up for individual guests, or deprioritizing multiple guests.
  - Develocity: the risk is auto-correcting without oversight, or untested methods that leak data.
- **AI-type fit check**: Choose among traditional AI, generative AI and rule-based heuristics using the good-use lists. For example, a navigation guide shouldn't suggest an off-road route to save seconds, and a credit card entry form needs no AI.
- **Workflow mapping and validation**: Map the current workflow with a user journey or service design template, prototype in a tool such as Google AI Studio, or run a Wizard of Oz test. Study workarounds, cluster similar tasks, mark choice and feedback points, and log which errors users will and won't tolerate.
- **Automation/augmentation scorecards**:
  - Automation is measured by performance, efficiency, satisfaction and human safety.
  - Augmentation is measured by enjoyment (flow), sense of agency, more controlled automations and increased scale.
- **Acceptable/unacceptable-action prompts**: "We want {users} to be able to use our product's AI to {tasks}" and "Our product's AI should always..." (plus the "should not" counterparts), covering input constraints, output constraints (classifiers, constitutional principles, tuning data), metrics, human-oversight points and adversarial tests.
  - Plannerific must get logistics right and be culturally inclusive, and must not stereotype.
  - Develocity must meet style rules and must not use wrongly licensed packages.
  - Run must factor in weather and offer one unexpected pick, and must not recommend trails with poor cell coverage or unvetted nature trails.
- **Uncertainty-threshold prompts and alert rule**: "If our AI's predictions are weak, users won't mind X as long as Y," and the alert template "If {metric} for {feature} drops below/goes above {threshold} we will {action}."
  - Examples: Run users tolerate downvoting if one of five trails is useful, and Develocity users spot-check code at three breakpoints.
  - Set baselines and check whether short-term thresholds hold long-term.
- **Vulnerability prompts**: "An incorrect AI prediction can harm {people} when..." and "{Users} may find themselves vulnerable if...".
  - Examples: invitations that are offensive to other cultures, validation that costs more than hand-writing code, and Run trails that can't be finished in the recommended time.
- **Plannerific gender-bias policy table**: Rows give condition, acceptable action and unacceptable action.
  - Gendered input must yield matching language, neutral input defaults to "they/them", and offensive output triggers a no-show and retry policy, with a moderation policy for adversarial input.
  - Checks include disaggregated evaluation across languages, qualitative cross-cultural assessment, safety classifiers and escalation.
  - The pink/blue color association shows learned behavior overriding policy.
- **Worksheets**: Evidence of User Need (align on whether AI is worth pursuing); Specify and Align the AI Problem; Automation vs Augmentation; Create Interaction Design Policies; Design Your Reward Function (list benefits of false positives and negatives, with the cancer-detection recall example); Define Your Success Criteria; Feedback + Controls (audit control needs and feedback signals, then test them with research).

### Key Takeaway
Decide whether and how AI helps before building: validate the user problem across diverse people, choose AI type and automate-versus-augment by stakes, enjoyment and accountability, and watch for complacency and bias. Then encode the answer as explicit interaction design policies tied to optimization criteria, success metrics and post-launch monitoring.

---

## Chapter 2 — Mental Models + Expectations
**Topics:** Identify existing mental models; Introduce AI in stages; Plan for co-learning; Account for expectations of human-like interaction

### TL;DR
Users arrive with mental models, borrowed from search engines, earlier product versions, brands, or other people, that decide what they expect an AI product to do and how
far to trust it. The chapter shows how to audit those models, shape them through staged messaging, onboarding, and "inboarding", treat user and system as co-learners
whose feedback loop is part of the product story, and manage the automatic pull toward treating AI as human. The common thread is calibration: be honest about
capabilities and limits early and repeatedly, and make failure a path to feedback.

### Key Concepts
- **Mental models**: internal belief systems about what a product can and cannot do, how to interact with it, how far to trust it, and what value to expect. One generative-AI product can be seen as a "search engine"
  by some users and as a trusted "human friend" advisor by others. Models are taught formally (welcome flows), inferred from contextual cues and similar products, or evolved through shared wisdom and personal use.
- **Inaccurate but workable models**: a user's working understanding need not be correct to let them steer the AI. The damage comes from mismatches with real capability, caused by marketing that sells benefits
  without limits, explanations that are too complex, missing affordances (an unsignalled long-press), or habits carried over from earlier versions. Some users even assume a product uses AI because it resembles past
  AI experiences.
- **Factors that shape generative-AI expectations**: direct interaction with content generated on the fly instead of fixed flows; natural-language and multimodal intent that is ambiguous or culture-sensitive;
  context kept across a session; machine-made content that sounds credible yet may be hallucinated or a deep fake (with uneven watermarking); and users who phrase similar goals differently or change their intent
  mid-task.
- **Building on existing models**: start by studying what people use today for the problem you address, since that solution seeds their initial model. Brand associations and similar products create expectations
  (e.g. suggested chat replies), and professional or expert tools carry stronger habituation. Critical user journeys can be evolved into "interaction design policies" that record assumptions about attitudes,
  cultural norms, and technology access.
- **Workflow shifts and expertise**: when AI changes the steps of a task, an existing model needs updating. Developers using code completion must spend much more time reviewing generated code, so give a heads-up.
  Experts may find high-level explanations redundant while novices need fuller ones, and users judge AI outcomes at three levels: the general system, a specific feature, or a single output.
- **Staged introduction**: teaching starts before first use and never stops. Pre-use messaging helps people decide to adopt, onboarding welcomes new users, and inboarding introduces new AI features to existing ones.
  Lead with concrete value rather than "AI magic", follow with a plain-language account of how it works (readability tests such as Flesch-Kincaid help), and align product and marketing on one narrative. Mark
  generative content with icons, labels, and branding.
- **How much to explain**: hiding how the system works risks confusion and broken trust, but too much technical detail overwhelms. Explanation is essential in three cases: enterprise or developer products (training-
  data scope, input limits), high-stakes settings (safety mitigations as well as limits), and non-expert users (so they build healthy skepticism). Explaining that an LLM predicts the next word can prompt fact-
  checking habits; extra detail belongs in tooltips and progressive disclosure.
- **Lifecycle of use**: users move from tentative experimentation to intentional, decision-bearing use. That brings automation bias (preferring machine output to human judgment) and the automation conundrum (more
  reliable AI erodes situational awareness, so people fail to retake control). Keep expectations adjusted over time, flag the biggest risks, notify users of out-of-scope or risky requests, and design handoffs and an
  escalation plan.
- **Co-learning**: systems adapt to users (the Nest thermostat's auto-learn schedule) while users adapt inputs with shorthand, templates, and iteration. Implicit feedback comes from usage signals such as replaying a
  song; explicit feedback is deliberate, such as picking music categories, and makes users feel in control. Say whether, when, and how much adaptation is driven by them, and whether it applies to them alone or to
  all users.
- **Feedback scope**: tell users whether their input steers immediate results, filters future results, feeds long-term fine-tuning or retraining, or goes unused (and if so how it is otherwise used). Framing like
  "You can improve these suggestions by giving feedback" ties it to user benefit.
- **Graceful failure builds the relationship**: if users believe the system learns, the first failure becomes an invitation to give easy, useful feedback, making later failures forgivable. Generative failures are
  subtle: partial answers, wrong context, ignored instructions, or probable-but-wrong readings of ambiguous language. Underspecification (user omits needed detail) and misalignment (behavior diverges from intent or
  values) are the two failure families.
- **Anthropomorphism vs humanization**: anthropomorphism is the user's automatic cognitive habit of ascribing agency, awareness, personality, or sociality, even without cues; humanization is the designer
  deliberately adding human-like traits (voice, face, phatic responses, filler pauses). Humanized interfaces improve relatability and comfort but invite inaccurate models. Related term: embodied AI, which learns by
  acting in virtual or physical environments.
- **Risks of human-likeness**: users compare outputs to human skill, which makes evaluation subjective; implied agency without stated limits breeds distrust; people over- disclose and over-rely, replacing qualified
  professionals; and sociotechnical harms appear (uneven subgroup performance, stereotyping, caricature, perceived displacement). For expert tools, human-likeness can instead cause under-estimation by signalling
  poor controllability.

### Notable Techniques/Frameworks
- **Existing vs. New Mental Models worksheet** with the "Identify existing mental models" prompts: your product (explanations, metaphors, analogies users offer), prior experience (similar solutions), expertise (how
  models differ by skill level), and brand and trust (preconceptions your brand brings).
- **Onboarding messaging template** (Creating Onboarding worksheet): "This is {product/feature}, and it'll help you by {core benefits}. Right now, it's not able to {primary limitations of AI}. Over time, it'll
  change to become more relevant to you. You can help it get better by {user actions to teach the system}."
- **Evaluate Your Current Onboarding checklist**: minimum information needed to start, how much technical detail is needed, which beliefs must be unlearned, and how people proceed if they skip onboarding.
- **First-use onboarding content**: what the product does and its value; AI's role and scope (companion, collaborator, assistant, coach); how users can supervise, limit, or override automation; settings and
  permissions up front; data practices and controls. Teach AI features one at a time, since unrelated onboarding is skipped, and offer a self-select flow to personalize from the start.
- **Inboarding via trigger events**: surface the feature when it is immediately useful. Plannerific offers text-to-image generation when a user scrolls past the first few invitation images; Develocity offers command
  or variable completion when a command is predictable; a training-partner finder appears when a Run user looks for groups. Allow interruption without losing progress, and keep controls findable later.
- **Safe experimentation space**: a "test drive" or Develocity's "scratchpad" code cell with suggested prompts, detached from real work, with light low-risk suggestions (like undoable photo filters) to beat the
  blank-page effect. Signpost when the system is learning, and note that enterprise users may see experimenting as a chore.
- **Four-part error response** (Develocity out-of-scope example): acknowledge the limit and explain what the AI can and cannot do; give a way forward (alternatives, clarifying questions, a non-AI path); offer
  learning (citations, docs, FAQs, community forums); ease frustration with feedback. Rating with error types, short explanations, rewrites, or sources is offered on successes too.
- **Plannerific allergen-chatbot misalignment scenarios**: an unnoticed topic change (menu answered with outdoor allergens), a context extension misread as a topic change (menu listed without allergens), and an out-
  of-scope request (egg-allergy medication). Use them to hunt for misalignments at critical moments in your own journeys. Log user corrections as feedback, and offer escalation for damaging outputs.
- **Anthropomorphism audit questions and interaction cues**: which metaphors and language humanize the product, which groups believe them, and how trust is affected when outputs are right or wrong. Cues to offer are
  input templates, clarifications, obstacles (with rich feedback), pointers to next steps, and acknowledgement (summarizing complex input). Also use a humble persona, and show outputs as ranked viewpoints with
  citations rather than one "expert opinion".
- **"Smart Photo Tagging" example and disclosure rules**: the name implies human-like tagging, yet the tool misses photos of a friend from behind. Fix this by communicating limits, stating plainly that the product
  is not human for all ability levels, and keeping controls so users learn "if I do this, it does this".

### Key Takeaway
Expectations are a design material: find the mental models users bring, set honest expectations about capabilities and limits at the right moments, and treat feedback and
failure as part of an ongoing co-learning relationship. Humanize only as far as it helps users make progress, and keep reminding them that the system is not a person.

---

## Chapter 3 — Trust + Explanations
**Topics:** Understanding "trust" in your product (levers of trust, over- and under-trust, measurement); Calibrated trust across the product experience (first impressions, controls, error recovery); Crafting helpful explanations (timing, scope, types, when to skip them)


### TL;DR
The goal is calibrated trust, not maximum trust: over-trust leads to uncritical reliance and under-trust wastes real value, and the two need different design responses. Trust is built slowly and lost quickly, so the guidebook has teams design for first impressions, controls, verification, and error recovery. Explanations are a main tool for this, but only the parts that affect trust and decisions should be explained, matched to timing, scope, audience, and stakes.


### Key Concepts
- **Calibrated trust vs. distrust vs. uncertainty**: calibrating trust means balancing trust and distrust per context (a Plannerific user may trust it to find a venue but not to negotiate prices). Missing trust is often uncertainty ("not knowing whether to trust"), not distrust (active disbelief). Explanation and guided exploration reduce uncertainty, while real distrust may mean rethinking the capability or value proposition
- **Cognitive vs. affective trust, and how trust forms**: cognitive trust rests on confidence in skills and reliability; affective trust comes from shared experience, empathy, and emotional closeness over time. Trust builds through successful outcomes, connection, and shared experience. Human-like generative AI can raise trust faster than it is earned, so labelling the AI's role ("assistant", "coach", "collaborator") helps users calibrate
- **Culture shapes trust**: cultural narratives (past technology successes and failures, how products position AI, social cues) decide what use of AI is acceptable, for example an AI-written decline fits a work invitation but not a friend's wedding. Localization means respecting visible and invisible culture, such as blended languages ("Spanglish", "Hinglish") and correct pronunciation of local names
- **Levers of trust**: the heuristics people use to judge an AI. The guidebook lists:
  - authenticity (admitting limits and failures), benevolence, competence, consistency, explainability
  - expressiveness (personality and posture), factuality, integrity, reliability, and transparency (provenance)
  - Which levers matter varies by product, stage (beta vs. launch), and task; a navigation app needs credibility and reliability more than fun
- **Over-trust, under-trust, and complacency**: over-trust assumes the output is right when it may not be, exposing users to errors of omission and commission. Under-trust rejects correct outputs and may lead users to abandon the product. Integration into workflows breeds automation complacency and over-reliance, and "algorithm aversion" runs the other way. One good or bad experience with a feature spills onto the other features
- **Mental models and expertise**: in Develocity, a seasoned developer expects code matching the company style guide and under-trusts when error names deviate, while a new hire used to good autocomplete elsewhere may over-trust and accept bad names
- **First impressions and the halo effect**: past tech experience and the first answer persist; an excellent first response earns patience, a poor one contaminates everything. Assume initial uncertainty. Meaningful defaults (onboarding, configuration, examples, explanations) give immediate value and set expectations for later personalization
- **Controls, permissions, and verification**: users want to know which settings they can edit (data, privacy, security) and how the system reacts to feedback. Configurable controls help them shape outputs and learn interaction patterns. Corroboration, through attribution to sources, third-party experts, community groups, and comparing outcomes, supports trust at critical moments
- **How trust erodes and recovers**: errors, real-world consequences, privacy breaches, entrenched beliefs, and expectation mismatches erode trust, especially when users cannot recognize errors. Recovery needs prevention, monitoring, acknowledgment of errors, easy feedback, human escalation, and non-AI fallbacks, sometimes beyond the UX (policy changes, personal support). Generative AI with sensitive actions or special permissions raises the risk
- **Why and when to explain**: explanations increase transparency and set expectations, but AI is probabilistic, so the guidebook says explain only what impacts trust and decisions. Close-ended problems (PlantPal species ID) have a single answer but a complex rationale needing a whole-system view. Open-ended ones (Develocity code generation) suit chain-of-thought, which can add complexity users cannot act on
- **Explanation timing and linking to action**: in-product (onboarding, feature intro), in-the-moment (at an outcome, often prompting verification), and beyond-the-product (help center, FAQs, community, literacy campaigns). Tie explanations to user actions for visible cause and effect, and use mixed detail or modalities (a voice reply with a detailed visual) when you cannot. Different audiences (technical, professional, novice) need different artifacts
- **Explanation scopes and types**: use several together at different scopes
  - General system, partial (with progressive disclosure), and specific-output explanations
  - Data-driven rationales and influential features (distinct from attribution), plus contrastive and counterfactual explanations
  - Example-based explanations and interactive "what if?" experimentation (process alignment, evaluation support)
  - Data-source disclosure, including reminders when personal data surfaces unexpectedly
  - Metric-based explanations (relevance or match scores, preference-model scores for generative AI)
- **When explanations are unnecessary or insufficient**: skip them when the AI matches existing mental models (phone-camera lighting), when they would leak proprietary techniques or private data, or when intent is unclear (no PlantPal explanation before the user engages it). Full, replicable detail is warranted for high-stakes or scientific contexts (e.g. criminal sentencing). Confidence scores can mislead less-savvy users


### Notable Techniques/Frameworks
- **Levers of Trust worksheet**: map which levers matter at a critical moment to find trust-affirming and distrust-affirming experiences, and turn them into measurable dimensions (control, accuracy, ease of use, satisfaction)
- **Calibrating Trust and Crafting Explanations worksheet**: imagine under-trust and over-trust situations, draft an explanation strategy, and test it with potential users over multiple rounds
- **Trust reflection cards**:
  - "Spectrum of trust" (no-trust and too-much-trust edge cases, data sources, where verification helps) and "Implications of over- and under-trusting" (operator complacency, dispositional trust, power-user over-reliance, regaining trust)
- **Trust measurement**: metrics should be sensitive, meaningful, and generalizable. Pair short-term attitudes (A/B tests, surveys) with long-term behavior (analytics, longitudinal studies). Example: a power user's acceptance rate dips, then climbs (healthy), while an occasional user's stays flat (trust is not evolving)
- **Error-impact assessment**: factors are severity, likelihood, source, perceptibility, and impact.
  - Four error cases, with Run examples: user-identifiable error, unidentifiable error, correct but wrong for context, and correct but believed wrong. Also use a high-risk-industry-style risk assessment
- **Five calibration strategies**: manage expectations, build on familiarity, configure the AI experience, support verification and corroboration, and offer steering and control
  - Applied examples: Run explains its location permission and shows municipal parks routes as a trusted default; Plannerific warns of hallucinations; Plannerific shows blog excerpts for places with under 50 ratings; Run allows a manual location override
- **Controlling-the-AI card plus gradual rollout**: ask what is global vs. task-specific, how users want to customize, what they expect afterward, and when to show configuration. Pair it with sandbox onboarding, a simple-to-complex ramp, and pause, stop, or reverse controls. For errors, ask for lightweight feedback (Plannerific's flag with recent interactions, chips plus free text), then fall back to manual review or non-AI alternatives
- **Stakes x complexity x cost test** for whether an output needs an explanation: stakes (how critical), complexity (how hard to verify), cost (to do or undo). Complex code or diagnosis gets one; a playlist song does not
- **Explanation-type worked examples**:
  - general (Plannerific brainstorming draws on host preferences and season)
  - partial (live-music database excludes independent artists)
  - specific (jazz trio "fits the event vibe")
  - contrastive (formal "Kindly reply by" vs. casual "Let us know…")
  - example-based ("Explore Styles" sandbox)
  - metric-based (Develocity's "92% logic validity score" from developer ratings, with the caveat that a low groundedness score can push needless regeneration)


### Key Takeaway
Help users trust the AI exactly as much as it deserves in each context, using defaults, controls, verification paths, and recovery plans. Give timely, audience-appropriate explanations scoped by stakes, complexity, and cost, and treat trust measurement and explanation design as ongoing work that you test with users.

---

## Chapter 4 — Feedback + Controls
**Topics:** Align user feedback with model improvement; Design AI feedback loops; Offer control over the AI experience

### TL;DR
Feedback is a bidirectional loop: user feedback (explicit and implicit) flows to the product to improve the model, while system feedback (progress, explanations, cues) flows back to help users steer the AI. Because retraining is slow, the faster response to most feedback is better controls: configuration, input scaffolding, direct editing, iteration history, interruptibility, and permissions. Signals are only useful when tied to a product decision, interpreted in context, and matched to the user's motivation and the risk of failure.

### Key Concepts
- **Feedback signals and loops**: explicit inputs (ratings) and implicit behavior (corrections, regenerations) are the data for judging trust and value. A positive loop reinforces good outcomes (a clicked recommendation raises similar ones); a negative loop flags and corrects errors. Feedback can come from the product, app-store reviews, social media, and support forums
- **Work backwards from decisions, then scope it**: clarify the product decisions first (reward-model training needs per-output ratings; discovering use cases needs open-ended app-store feedback). Three scopes: general systems feedback (satisfaction, reviews, feature requests), partial systems feedback (a feature such as a chat, with logs attached), and specific output feedback (rating a whole generated code block). Broad comments blend UI, speed, and output quality, so they are hard to act on
- **Signal polarity depends on context**: no behavior is inherently positive or negative. Regenerating is healthy for brainstorming party ideas but a failure signal when writing a line of code. Edits, dwell time, copy/save/share, ignoring, and follow-up queries each flip meaning by task type, user expertise, edit magnitude, platform, or whether a follow-up is a logical extension versus a frustrated "No, I meant...". Also read the absence of action
- **Biases and pitfalls in what you collect**: negativity bias (little explicit praise), the observer effect (users alter behavior when they think they are training the AI), and the risk that all-positive feedback hides automation bias, preference reinforcement, or "model collapse" from synthetic data. The goal is alignment with minimal correction effort, not zero corrective feedback
- **Shared meaning between user and system**: thumbs-down on a summary says nothing about why, and "helpful" means different things to different users, so a model optimizing the aggregate can learn conflicting objectives. Define what is being evaluated, match it to the optimization target, and use quick-select tags. Capture user-generated artifacts too: a developer's manual fix after three failed generations teaches more than a logged failure
- **Risk-informed feedback design**: scale prominence and monitoring to severity and likelihood. High-risk: feedback on every output, prominent, in the UI, monitored often, with an escalation path. Medium: tied to a feature, discoverable. Low: in settings, covered by default triage. Add safeguards against gamed or misleading signals and re-assess over time
- **Motivation and expectation-setting**: users give feedback for intrinsic reasons (expression, altruism, curiosity), extrinsic ones (status, money, social pressure), or reciprocity and fixing a problem; each has benefits and drawbacks. Be honest about what feedback does (a "show less" button may only filter), that model updates are slow and subtle, and acknowledge it. Never force feedback
- **Four feedback types**: user feedback (people to system) and system feedback (system to people), each explicit (needs extra effort) or implicit (part of the experience). Outputs themselves are system feedback showing how the AI read the request, so users iterate ("make it more casual"), and over time develop a personal "language" for the product. Loops can also homogenize behavior (everyone adopting the same "professional" phrasing) or amplify bias
- **Interpreting implicit signals**: they scale and feel natural but need context. Not clicking may mean unseen (negative sampling, confidence weights). Users may behave unnaturally if they wrongly assume their data trains the model. Consent, opt-outs that are easy to find and reverse, and privacy techniques (federated learning, differential privacy) are needed
- **Designing explicit feedback**: use dynamic, context-aware prompts at natural pause points, multimodal input (text, voice, ratings, drawing on the image), and specific questions instead of "Was this helpful?". Formats: binary, single-action, scale, comparison/selection (feeds RLHF preference data), suggested actions, user follow-ups, AI clarifying questions, open text, and iteration or edit traces. Ambiguous signals (thumbs-up, "like") should be down-weighted or replaced by single-meaning actions such as "Generate similar" or "Show more variety"
- **System feedback that adapts**: explicit (progress per stage, citations, confidence, input suggestions, clarifying questions) and implicit (streaming, "thinking" dots, stop controls, hover-revealed editing, animation speed) cues teach users how to work with the AI. Strong versions infer intent from several signals, keep context across sessions, reveal advanced features just in time, and escalate help from subtle cues to hints to direct suggestions only when users struggle
- **Controls change the work**: AI shifts tasks (writing code becomes reviewing it, with accountability intact), adds validation steps, and reshapes code review and organizational practice. Users need control over four things: defining goals/context up front, influencing the process, reviewing and selecting among outcomes, and editing outcomes. Controls also differ by task, such as iterative prompting versus region editing in image generation
- **Preserve agency over proactive AI**: match involvement to the user's wish: AI as consultant, contributor, collaborator, or co-creator. User-initiated beats proactive; proactive features need very high quality and easy dismissal. Always offer a manual non-AI path, temporary or permanent opt-outs, data controls, preference reset, and advanced controls (knowledge sources, temperature, seeds, top_p) as users mature
- **Configuration, memory, and multi-turn controls**: configure explicitly (tags, sliders, examples, text), globally or per task, with visible evidence the choice took effect. Implicit setups use short-, medium-, and long-term memory plus smart defaults. Multi-turn products need global controls (undo, redo, revert, history) plus turn-specific micro-interactions. Input scaffolding (templates, chips, presets, multimodal input) avoids the blank canvas; direct manipulation beats "regenerate" for costly tasks, and user edits are rich implicit feedback
- **Supervision, interruptibility, and options**: continuous oversight (mid-generation steering, per-sentence ratings, step-by-step approval) is cheaper than post-hoc fixes. Interrupting must be safe: save state, break big jobs into steps with explicit breakpoints, never let the AI resist a stop command, and let users revoke permissions. When showing several outputs, comparison beats judging one item, but choice overload and anchoring bias must be managed

### Notable Techniques/Frameworks
- **Feedback-goal template**: "We want to collect {type of user feedback}, so we can improve {user interaction with AI}, by {changes to the AI}." Prioritize with three questions: do all user groups benefit, how does the user's control affect their wish to give feedback, and how will the AI change from it
- **Signal-interpretation tables** (behavior, positive reading, negative reading, contextual factors) for regenerate, edit, dwell, distribute, ignore, and follow-up query, plus the **feedback acknowledgment copy ladder**: from "Thanks for your feedback" through "Your next [output] won't include [concept]" and "We've updated your outputs. Take a look" to "Would you like to see some alternatives?", each differing in time-to-impact and scope
- **Develocity metric trio**: "shown rate" says nothing without "acceptance rate", and acceptance can mislead, so add "persistence rate" (accepted completions unchanged after 30, 120, 300, and 600 seconds). Rewriting boilerplate can be positive, while rewriting a precise function is negative
- **Plannerific implicit plus explicit example**: image prompts and selections are implicit; up/down votes with preset reasons ("low quality", "incorrect visual style", "unsafe or harmful") are explicit. Together they showed sparkler images often had hats and pearls that were problematic for cultural festivities, leading to style selectors and "negative prompts". Progress for a recap video is shown as five stages: upload, queue position, model initialization, generation, rendering
- **Team-by-team design principles** (UX / AI / Product): each topic page ends with problem, solution, and per-team actions, covering structured ratings, purpose-of-collection messaging, granular opt-outs, sequence analysis, contextual triggers, multimodal input, specific criteria, unambiguous actions, dual-intent actions, and comparative choices for RLHF
- **Configuration design questions**: critical attributes, intuitive expression (chips, slider, examples, natural language), global versus task-specific scope, the "zero-configuration" experience, evidence the setting is active, and how learned configuration evolves and resets. Worked example: Plannerific tone chips and a length slider, a live sample headline ("Get ready to party!" versus "You are cordially invited"), a logistics toggle for a surprise-party Save the Date, and a pre-selected "Playful/Longer" suggestion
- **Develocity control examples**: an @devlo inline command for in-flow coding and a side panel for deep research; ghost text accepted with Tab; a status-bar on/off toggle; AI-flagged code summarizing the prompt for reviewers and auto-generating unit tests with dual review; stopping suggestions of a deprecated API and proposing automated refactoring
- **Plannerific control examples**: guided invitation fields plus theme chips (Art Deco, Old Hollywood, Red Carpet); editing a headline to "Lights, Camera, Surprise!" instead of regenerating; a V1-V3 history sidebar; invitations split into four sequential tasks; a pause-confirmation dialog; an "Event Campaign" with step-by-step approval (skip the social post to protect a surprise); "Revoke" buttons on calendar and contacts permissions
- **Multiple-output design**: choose the count by goal (2-3 for urgency, more for exploration), organize with categories (LATCH: Location, Alphabet, Time, Category, Hierarchy), ranked scores, visualizations, or equal-level alternatives, and layer scan, filter, then side-by-side compare. Plannerific's "Safe Bets" versus "Creative Sparks" tabs beat a nine-invitation screen in an A/B test, and a "Surprise Score" gave diverse concepts a common yardstick. Review checklists cover score context, confidence visualization, and similarity metrics
- **Worksheet "Feedback + Controls"** (filed under the user-needs chapter): review where users need more control, audit feedback mechanisms, set the priority and specificity of signals, plan how to integrate feedback, research whether the mechanisms work, and schedule time to review user feedback

### Key Takeaway
Treat feedback and control as one system: define what each signal means and what decision it informs, tell users honestly what their feedback changes, and give them tools to steer, edit, interrupt, and undo now while well-structured signals feed model improvement later. Match the prominence of feedback and the depth of control to the risk, the task, and the user's expertise.

---

## Chapter 5 — Errors + Graceful Failures
Plan for the fact that AI products will err: prepare for pitfalls and second-order effects, define what counts as an "error" or "failure," trace where errors come from, and design recovery paths scaled to the stakes.
**Topics:** Prepare for potential pitfalls; Understand "errors" and "failure"; Identify sources of errors; Provide paths forward from failure

### TL;DR
No AI system is perfect, and user expectations and context keep shifting, so errors must be planned for rather than hoped away. The chapter separates errors, failures, and disruptions, classifies errors from the user's viewpoint (system, user, alignment, and invisible background errors), traces them to data, model, input, delivery, and multi-system sources, and prescribes recovery designs (honest messages, disclaimers, verification habits, feedback, safe handover) that tighten as stakes rise.

### Key Concepts
- **Pitfalls and second-order effects**: effects two or more steps out cannot be predicted exactly, but trends that push a product off course can be anticipated. In the K-12 tutor example, AI-drafted essays make assignments look alike, which prompts labels such as "written by AI" or "edited by student", and later AI-supported teacher workflows for personalized assessment. Participatory methods from speculative and critical design, with diverse expertise and lived experience, help surface them
- **What pitfall-spotting feeds**: resilient product visions (futures to enable and avoid, added to the roadmap), proactive mitigations, signals of change (network effects and trends that shift acceptable actions), AI principles (applications you will and will not pursue), and better red-teaming (adversarial testing for security and unfair-bias risks before launch)
- **Harm taxonomy**: harms are adverse lived experiences from a system running in the real world. The guidebook borrows the Shelby et al. (2023) sociotechnical taxonomy as a living starting point: representation and resource distribution (economic and opportunity loss), quality-of-service disparities (alienation, increased labor, service loss), social-category harms (stereotyping, erasure, denying self-identification), social-system harms (civic, cultural, environmental, informational, socio-economic), and interpersonal harms (diminished health or well-being, loss of agency, privacy violations, tech-facilitated violence)
- **Errors vs failures vs disruptions**: all keep users from their goals and can be invisible to users and team alike. Errors are outputs users see as inaccurate or incomplete (flawed logic, poor data, failure to disambiguate, hallucination). Failures are graver and harder to recover from (inherent limits, stalled processes, outages, adversarial attacks, lost progress). Disruptions pull users off task, usually from badly timed or poorly introduced AI help
- **Three error types as expectation mismatches**: system errors (from the user's view the system is inflexible or misses needs; fix functionality and set expectations), user errors (from the system's view the input triggers an error; build forgiving systems with actionable guidance), and alignment errors (the AI wrongly assumes which task, method, or signals matter to the user, tied to lifestyle or cultural values; fix data, objectives, or rules and check whether signals are incorrect, overlooked, undervalued, or overvalued)
- **Useful vs harmful inaccuracy**: some inaccuracy helps ideation or storytelling, and minor errors like an ignored search result are recoverable with good controls. Hate speech, dangerous content, misinformation, and CSAM can be catastrophic, so the product must steer users away from error-prone tasks, light a path out of error states, and give disclaimers and feedback tools that name specific limitations
- **Background errors and happy accidents**: errors neither user nor system registers (e.g. an assistant that always jokes about event locations) will not show up in feedback, so they need dedicated QA to find "unknown unknowns" and affect how error rates are measured. A user may even treat an intentional hallucination as helpful, so separate perceivable errors from predicted ones
- **Confusion matrix reframed for generative AI**: true and false positives and negatives defined by what the user wants, grounded in source material, human rating, or training data. True negatives are hard to see in generation, so use contrastive inputs or tell the model to avoid specific behaviors. Plannerific's picnic spot for a formal gala is a false positive; a good itinerary ranked below a worse one is a false negative
- **Stakes depend on context, not just error type**: in the shellfish-allergy example a false positive costs a menu option while a false negative could cause serious harm, so Plannerific tells users to verify with staff, and chefs and nutritionists can inform issues like cross-contamination. Weigh real-world impact, add human-in-the-loop evaluation and user research, and give high-stakes questions (such as "safe for children?") a contextual answer covering allergens and choking hazards instead of a bare yes or no
- **Error scope**: general system errors affect everything (a Develocity project set up without document access), partial system errors hit a component or feature after an update (a new-languages model lowering accuracy for other languages), and specific output errors appear in single outputs and are most noticeable (code calling nonexistent libraries). Sources can compound or overlap
- **Sources of error**: (1) data and model issues: unrepresentative or low-quality data, non-diverse or skewed data, data limits at the edge of coverage, and poor tuning; (2) mismatched user expectations: ambiguous input beyond capability, habituation after UI changes, and miscalibrated reading of one user action; (3) delivery problems: partial fulfilment and high-confidence but contextually irrelevant output; (4) system interaction problems: unclear authority between connected systems and "signal crashes" from simultaneous alerts
- **Recovery messaging and disclaimers**: error messages should admit the mistake humbly, explain limits, and give next steps (e.g. "Please clarify 'cheap'?" with a budget or pricing-guide option instead of "Error"). Explain AI-specific terms and generative limits at first use, keep a persistent disclaimer for hallucination, low quality, and offensive or biased output, and decide in advance which user behaviors signal that it can be updated or removed
- **Handover, abuse, and evolving risk**: manual control is the last fallback but is not always safe (navigation dropping out in unfamiliar rush-hour traffic). Handover must convey the situation, next step, and how to do it, and log why it happened. Design for deliberate abuse by making failures "safe, boring" and avoiding over-explaining vulnerabilities, and expect new cultural contexts and trends to create new risks

### Notable Techniques/Frameworks
- **Pitfall discussion prompts**: ask a diverse group what happens to users, their circle, and society if the design policy is never violated, which second-order effects the team would own, and whether the policy still holds in three years; update policies as users develop shorthand or casual phrasing with AI, and track alignment questions (staying helpful, how people adapt, documenting intent shifts)
- **Metric-triggered monitoring rules**: tie negative outcomes to measurable behavior, e.g. check the ML model if smart playlist or route rejection exceeds 20%, revisit marketing or research if over 60% of downloaders never use the app, talk to users if the app is opened often but only 25% of runs complete; also revisit policies regularly against local laws and standards
- **"Define errors and failures" card**: ask how different user groups experience severity given their expertise and mental models, what counts as an error or failure and how users see it, whether it is a user, system, or alignment error, how perceivable it is, and what background errors exist
- **Frequency-and-severity triage**: for common, high-impact errors (Run suggesting much longer routes) retrain or revise algorithms; for rare, low-impact ones (very complex inputs) use clearer guidance, ideally nudged in context since onboarding is often skipped. Also hunt for "correct but unwanted" behavior (a flight email auto-creating a calendar event) via support tickets, usability tests, and overridden outputs
- **Failure-state detection**: monitor logs for errors and null results, stress-test known edge cases, and treat a correct "cannot recognize this plant" as a failure from the user's view; use trained internal testers to look for background errors and happy accidents, and debrief regularly
- **Per-source What / Example / Mitigation write-ups** with Plannerific examples: inflated budgets for small rural events (refresh data, collect labels), American-skewed vendor results (broaden data), Cold Spring caterer gap (state coverage, suggest broader criteria, offer fallbacks), ignored location from poor tuning (human evaluation, quality and safety classifiers), Save Draft versus Publish swap (distinct high-stakes controls, advance notice, temporary confirmation), one face-painter click over-weighted (explain matching, allow reset, interrupt without losing progress, log resets)
- **Delivery and integration mitigations**: for partial results give the reason, the confidence, and a fallback ("not enough data beyond six months; check closer to your booking date"); for tone-deaf output (fun vacation tips in a funeral invitation) let users set tone up front, filter sensitive topics, and edit or regenerate sections; for conflicting systems (Family Time calendar blocks) let users set priorities and rules and show logs or status; for signal crashes sequence, merge, and label alerts with focus modes
- **Recovery patterns from Plannerific**: first-use dialog on description accuracy; persistent footer telling users to verify pricing and availability; verification buttons (check website, see reviews) next to caterer contact info; "Incorrect Suggestion" feedback asking what vendor was expected; failed menu generation offering resolve manually, email guests, chat, help article, or support; failed auto-confirm offering check status, call vendor, or confirm manually; invite sending paused at "5 of 50 sent" with retry, send manually, or cancel, then an optional feedback prompt about why
- **Monitoring and safety practices**: use bidirectional feedback on both errors and successes, plus customer service reports, social media, and research with demographically diverse cohorts; run beta, adversarial, and pilot tests to find dead ends; use input validation and classifiers rather than interesting failures; plan for cultural shifts like a sustainability trend yielding misleading "green" claims or 2,500 wedding invites tripping phishing filters in Southeast Asia
- **Worksheets**: Errors Audit (identify potential errors and define graceful handling) and Quality Assurance (prioritize what and how to monitor, and hear from users early and often)

### Key Takeaway
Design the failure path as deliberately as the success path: define errors from the user's perspective, find the sources across data, model, input, delivery, and connected systems, and match mitigations to the stakes. Always give users honest messaging, a way to verify and give feedback, and a safe route forward, while monitoring beyond the product as contexts evolve.

---

## Chapter 6 — Data + Model Evolution
Translating user needs into data and model requirements, sourcing and annotating data responsibly, and evaluating and tuning the AI over time. **Topics:** Define your AI and data requirements; Prepare your data for AI; Evolve AI with evaluation

### TL;DR
Data is the "lifeblood" of AI, and data quality and evaluation design shape how well the product serves people more than model choice does. Teams should work backward from user needs to dataset and model specs, choose a sourcing strategy (existing, annotated, synthetic), treat annotators as the "starting" users, and keep maintaining the data after launch. Evaluation must mix technical, behavioral, and user-centered measures, because generative models have no single correct answer. When evaluation exposes problems, trace them to their origin (data, labels, model, or UX) before choosing a fix.

### Key Concepts
- **Data across the lifecycle**: training data teaches patterns, validation data monitors progress and overfitting, test data gives an unbiased check, and tuning data optimizes hyperparameters (for generative AI this includes RLHF/alignment data). Teams building from scratch need enormous datasets; teams adapting base models via prompting, fine-tuning, or RAG need far less data but very high-quality evaluation data.
- **Pre-training vs fine-tuning**: base "generalist" models are pre-trained once on massive general data, then turned into "specialists" with cheaper, repeatable fine-tuning. Develocity needs public code at the base level, curated coding data next, then each customer's organization-specific corpus.
- **Generalization, overfitting, underfitting**: overfit models memorize (small, narrow, noisy data, or too many features) and underfit models are too simple or over-regularized; both fail to generalize.
- **What high-quality data means**: accurate, complete, balanced across demographics and use cases, timely, consent-based, documented with metadata and provenance, and usable in pipelines. Generative AI adds needs for diverse creative examples, clear content boundaries, and ongoing monitoring for bias.
- **Real-world fit over cleanliness**: inconsistent or messy data (a "zero" that means missing, "US/USA/United States", mixed date and unit formats) hurts models, but so does an overly clean set, so allow realistic noise such as blurry or low-light photos. Narrow data causes erasure and failures, e.g. a photo tagger that only knows Arabic depictions of Eid or white wedding dresses.
- **Data cascades**: early data-quality problems compound through the pipeline into degraded performance, amplified bias, wasted compute, and lost trust, and are hard to diagnose later. Causes include weak representativeness, missing real-world context, inconsistent sources and labels, missing domain expertise, misaligned incentives, feedback loops, ambiguous user language, and scope creep or repurposing (a defect detector reused for medical devices).
- **Examples, features, labels**: in the Run trail app, each trail is an example, elevation gain is a feature (without it uphill and downhill look identical), and "fun" and time-to-completion are labels. Elite-only data fails average runners, so "fun" labels need novice-to-advanced raters plus a new skill-level feature.
- **Context-specific and goal-oriented data**: define success behaviors first and collect backward from them. Mobile versus desktop, professional versus personal tone, and brand-safe versus experimental use may need different datasets, and each "critical moment" of the user journey (email opening, middle, closing) can need its own data or model.
- **Quality over quantity**: spam detection may need hundreds of examples, LLMs millions. With LoRA/PEFT a curated 10,000 examples can beat 100,000 random ones. Extra data can add noise, outdated slang, labeling errors, or amplified bias, and wastes compute.
- **Three data approaches**: existing data (good for training and prototyping), collect-and-annotate (good for training, evaluation, ground truth), and synthetic (good for fine-tuning and edge cases). Synthetic data can be partial or fully synthetic, aids rare events, balance, and privacy, but can lack novelty, inherit bias, and cause model collapse, so validate it for validity and reliability against real data.
- **Annotators and adaptation**: annotators are not interchangeable; expert communities (a few to a couple hundred), users and trusted testers (tens to hundreds of thousands of examples), trained raters (hundreds of thousands), and human-in-the-loop review (thousands to millions) differ in scale and expertise. Adaptation ranges from highly curated policies and supervision, through constitutions, to low-curation reinforcement from preferences.
- **Evaluation strategy and trade-offs**: technical metrics alone do not predict real success, so start from user research. Trade-offs include speed to market versus thoroughness, automated (LLM-as-a-judge) versus human judgment (use a hybrid), and safety versus utility (healthcare rejects more outputs than a creative aid). Pick a few metrics rather than one, as metrics are partial proxies.
- **Diagnosing and fixing issues**: trace a problem to a data, label, or model origin. Data-level fixes are resampling, re-weighting, augmentation, positive and negative examples, and relabeling. Further options are training changes, prompt expansion, and transfer learning (LoRA, adapters, few-shot, multi-task), with risks of negative transfer, catastrophic forgetting, and bias transfer.

### Notable Techniques/Frameworks
- **Ensuring-high-quality-data checklist**: is the data an accurate reflection of the real world, collected and used responsibly, maintainable, reusable, explanatory, documented with metadata, and cleared for copyright and privacy? Related prompts ask about PII and protected characteristics, user benefit, access, retention, how much to label, and how to define representativeness.
- **Prototypical data and the dataset/model specs**: test lightweight generative prototypes with diverse users, trusted testers, and red teams, collecting queries, outputs, ratings, and implicit signals such as query reformulations and task success. Develocity's chat team prototyped with a handful of engineers for a few weeks. RLHF pairwise comparisons build a reward model. Findings feed a dataset specification (like a PRD, including instruction-response pairs from user rephrasings) and a model spec (behaviors, escalation, competing values like "be concise" versus "offer more detail", thresholds, drift monitoring), both kept as living documents.
- **Documentation frameworks**: Data Cards (and the Data Cards Playbook), data requirements documents, data statements, CrowdWorkSheets, Datasheets for datasets, HealthSheets, and Model Cards. Also record experiments (models, settings, prompts, evaluators) so a third party can reproduce them, and use intersectional and disaggregated analysis (IDA) to find gaps and spurious correlations.
- **Data source checklists and sourcing practices**: for existing data, check owner, licensing, rationale, compliance, past uses, limitations, and refresh rate, and clean it. For created data, observe domain experts (contextual inquiry, think-aloud). For synthetic data, define purpose, compare statistics against real data, train a small model and test it on real data, check for leakage, and use human validators.
- **Annotation pipeline guidance**: pilot with 5-10 annotators, train and qualify them, write step-by-step instructions with correct, incorrect, and edge-case examples, and allow "unsure" or skip. Flag possible errors without forcing choices, reward quality rather than volume, plan for mobile-first workers and local languages, and offer fair pay and a feedback channel. Treat agreement below roughly 70-80% as a task-design warning and review disagreements as signal.
- **Dataset splits and analysis**: split data into train, validate, and test sets, e.g. 70/10/20 or 80/10/10 standard, 60/20/20 with many hyperparameters, 50/5/45 with few, and 60/-/40 or 80/-/20 with none. Compare train and test feature distributions, probe with what-if scenarios, and clean duplicates, missing values, and out-of-range points.
- **Three kinds of maintenance, plus user-data safeguards**: preventive (stable repository, versioned IDs, metadata), adaptive (keep current, add expiry dates), corrective (error playbook, human-readable change log). For live user data, use explicit consent, clear UX writing separating personalization from training, access/retention/wipeout policies, pseudonymization, aggregation, redaction, federated learning, and differential privacy.
- **Metric selection tiers and generative metrics**: mission-critical metrics first (task completion, accuracy and safety thresholds), then risk-dependent (explainability, coherence), then optimization and efficiency, balancing generic against custom and leading against lagging indicators. Generative dimensions are coverage, relevance, diversity, sensitivity, realism, factuality, and quality; a "work backwards" card asks what user problems, success signals, business metrics, and "good enough" mean.
- **Six evaluation lenses with paired AI and user metrics**: performance (BLEU, ROUGE-L, perplexity, FID, CMMD; task success, time to completion, perceived accuracy), behavior (calibration, robustness; trust and expectation alignment), safety (toxicity, jailbreak resistance; harm recognition), disparities (demographic parity, equal opportunity), and unintended consequences (semantic entropy, prompt injection). Benchmarks cover priority, adjacent, and adversarial tasks. Prompt-engineering bulk tests and speculative design supplement these.
- **Issue-diagnosis table and prompt expansion**: data causes (no domain knowledge, unrepresentative data, drift), model causes (pattern- or output-intrinsic errors), design causes (imbalanced policies, open-ended use), and explainability or journey mismatches, each with a guiding question. Prompt expansion rewrites inputs (the Colorado tree-species example) and should always tell users and let them disable it.

### Key Takeaway
Define data and metrics from user benefit backward, and document, split, and maintain datasets deliberately, with care for annotators and user privacy. Evaluate continuously across technical, behavioral, safety, fairness, and user-centered lenses, then trace each failure to its data, model, or design origin and fix it there.

---

## Patterns Library (summary)

A set of 23 short design patterns, each with an "aim for / avoid" illustration, tagged by questions teams commonly ask.

- **How do I get started with human-centered AI?** Determine if AI adds value; Set the right expectations; Explain the benefit, not the technology; Be accountable for errors; Invest early in good data practices
- **When and how should I use AI in my product?** Determine if AI adds value; Be accountable for errors; Make precision and recall tradeoffs carefully
- **How do I onboard users to new AI features?** Make it safe to explore; Anchor on familiarity; Explain for understanding, not completeness; Automate in phases
- **How do I explain my AI system to users?** Set the right expectations; Explain the benefit, not the technology; Determine how to show model confidence, if at all; Explain for understanding, not completeness; Go beyond in-the-moment explanations
- **How do I help users build and calibrate trust?** Set the right expectations; Be transparent about privacy and data settings; Add context from human sources; Automate more when risk is low; Let users give feedback; Let users supervise automation; Give control back to the user when automation fails
- **What is the right balance of user control and automation?** Automate more when risk is low; Let users give feedback; Let users supervise automation; Automate in phases; Give control back to the user when automation fails
- **How do I support users when something goes wrong?** Be accountable for errors; Let users supervise automation; Give control back to the user when automation fails
- **How do I responsibly build my dataset?** Invest early in good data practices; Design for your data labelers; Actively maintain your dataset; Learn from label disagreements; Embrace "noisy" data; Get input from domain experts as you build your dataset

(Pattern-to-question assignments follow the site data; some patterns appear under several questions.)

---

## Cross-references

- **courses/cs347 lecture 10, Human-Centered AI** (`courses/cs347/lectures/10-human-centered-ai/`): the academic framing for the guidebook's automation versus augmentation and human-in-the-loop themes
- **courses/cs347 lectures 04-06, Design Cognition, Design Process, Design Tools**: the user-research, prototyping, and iteration methods that the guidebook's worksheets assume
- **courses/cs329z lectures 13 and 15, Evaluation Fundamentals and LLM-as-Judge**: technical counterpart to Chapter 6's evaluation strategy and its hybrid automated and human judgment advice
- **courses/cs329z lecture 17, Agent Safety and Guardrails**: connects to Chapter 1's interaction design policies and Chapter 5's stakes-based mitigations and handover design
- **courses/cs329z lectures 11-12, Data for Agentic Systems and Data Selection and Quality**: related to Chapter 6's data requirements and annotation practice
- **books/summaries/building-ai-powered-products.md**: product-management view of the same decisions (when AI is the right tool, MVP validation, rollout)
- **papers/hci/guidelines-for-human-ai-interaction.md**: Microsoft's 18 guidelines, a checklist-style companion to the guidebook's chapters
