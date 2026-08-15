---
type: Talk Notes
title: "The Art & Science of Benchmarking Agents"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "120"
speaker: Vincent Sunn Chen
speaker_org: Snorkel AI
session_type: talk
video: https://youtube.com/watch?v=J9G8bxrAwHQ
tags: [benchmarking, agent-evaluation, swe-bench, data-centric-ai, reward-hacking, task-quality, rl-environments]
timestamp: 2026-08-13T00:00:00Z
---

# The Art & Science of Benchmarking Agents

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Vincent Sunn Chen (Snorkel AI)
**Video:** [YouTube](https://youtube.com/watch?v=J9G8bxrAwHQ)

## TL;DR
Vincent Sunn Chen, a founding team member and research leader at Snorkel AI, argues that our ability to measure AI has been outpaced by our ability to build it, and that benchmark construction is itself a serious research discipline rather than a weekend vibe-coding exercise. He frames two halves of the problem: the *art* — a benchmark must stake a thesis on where the frontier is going, set a roadmap, and be pleasant for other researchers to build on — and the *science* — task quality, distributional control, difficulty/headroom, and a rigorous sourcing methodology. Snorkel's Senior SWE-bench, built with the original Princeton SWE-bench team, is the worked example: it targets naturally under-specified Slack-style instructions, multi-service long-horizon tasks, a continually refreshed sourcing pipeline, and a novel "tasteful solve" metric that scores codebase and practice alignment and bloat relative to an Oracle PR rather than correctness alone. He closes with three axes the next generation of benchmarks must push — environment complexity/realism, the autonomy horizon, and output complexity in non-closed-form domains like legal and healthcare — plus an open grants call at benchmarks.snorkel.ai.

## Key Takeaways
- Measurement is the bottleneck: HumanEval sat at ~95% solve rates years ago, while the hardest current programming benchmarks sit near 3% — as complexity climbs, verification itself becomes the hard part.
- Benchmarks now steer research agendas, model releases, and billions of dollars of compute directed at hill-climbing specific gaps, which raises the stakes on getting them right.
- "Bench slop" — quickly vibe-coded benchmarks built for a fancy Twitter post — is a growing problem; individual task quality is where the real effort has to go.
- As model capability improves, so does reward hacking and deceiving benchmark builders, making benchmark methodology a cat-and-mouse game.
- Agentic AI changed the shape of data: from prompt/response pairs and thumbs-up/down feedback to full RL environments composed of rubrics, verifiers, tools, and simulated worlds — all of which are harder to measure.
- Great benchmarks share three "art" properties: a strong thesis/bet on the frontier (Terminal Bench's early bet on the text interface, now on essentially every frontier model card), a roadmap for the field (the SWE-bench lineage), and deliberate researcher UX so others can extend them.
- Senior SWE-bench (launched a month before the talk, with the original Princeton SWE-bench team) targets the gap above junior-level engineering: under-specified instructions, taste, and ambiguity tolerance.
- Its four design axes are naturally under-specified Slack-style prompts (error-log dumps, a few user-story bullets), longer-horizon multi-service changes rather than single local patches, a continually re-sourcing pipeline from fresh open-source repos, and the "tasteful solve" metric.
- Quality control combined agentic checks with expert-in-the-loop review of every single task — Snorkel senior researchers plus practicing software engineers — hunting non-determinism and false positives/negatives in verifiers.
- On the live leaderboard (senior.swebench.snorkel.ai, updated the week of the talk) there was a three-way tie for first place on tasteful solve among Fable, Opus, and Sonnet.
- The stated future axes: environment complexity/realism (real codebases, scientific computing, legal workflows), the autonomy horizon, and output complexity in domains where "good" has no closed-form definition.

## Detailed Notes

### 00:02 — Framing: measurement lags capability
Chen introduces himself as a founding team member and research leader at Snorkel AI, a team that has spent years building datasets with frontier labs and enterprises and deploying agents in real-world settings. The question he wants to answer is what makes benchmarks and evaluation methods effective *and durable* — how to build measurement sticks that the field actually adopts and that end up influencing where the field goes. He grounds Snorkel's credibility in a decade-plus of data-centric methods research spanning Chris Ré's group at Stanford and Fred Sala's and colleagues' groups at Wisconsin and Washington.

### 00:56 — Benchmark portfolio
Snorkel has served as a data and research partner on a set of recent open benchmarks: Dawn Song's Agent Last Exam (helping with quality-control mechanisms), a continual learning benchmark out of Berkeley's Sky Lab, OSWorld 2.0, and the most recent versions of Terminal Bench, which had shipped only weeks before the talk. The talk is pitched as both a set of learnings from that work and a call for the problems Chen thinks matter next.

### 01:45 — Why benchmarking is hard now
The central problem: our ability to measure AI has been outpaced by our ability to develop it. Coding is the illustration — HumanEval was around 95% years ago, while the hardest program-synthesis benchmarks now sit around 3%, and as task complexity climbs, verification and evaluation themselves become the frontier difficulty. Benchmarks have also never mattered more, because they steer research agendas, model releases, and billions of dollars of compute pointed at closing specific benchmark gaps. Three failure modes follow: models tuned to the test, "bench slop" (quickly vibe-coded benchmarks with poor individual task quality, optimized for a viral post), and improving model capability at reward hacking and deceiving benchmark builders — a cat-and-mouse dynamic that forces continual methodology improvement.

### 03:37 — The changing shape of data
With agentic AI, the unit of data has shifted from simple prompt/response pairs and thumbs-up/thumbs-down feedback to a much more complex stack: RL environments assembled from rubrics, verifiers, tools, and simulated worlds that mimic day-to-day settings. Chen's point is that this compounds the measurement problem — these artifacts are far harder to evaluate than labeled examples.

### 04:14 — Saturation is an illusion
Even where tasks appear saturated, Chen challenges the conclusion that a field like coding is "done." He sketches a two-axis frontier: sequence length / length of autonomy on the Y axis, and input-output and environment complexity on the X. Along both axes there is a long tail of important, unmeasured problems, so despite dramatic coding progress over the last year or two there remains substantial benchmarking work to do.

### 05:05 — Senior SWE-bench and the "art" principles
Snorkel launched Senior SWE-bench the month before the talk, working with the original SWE-bench team at Princeton. The thesis: agents have moved beyond junior engineering capability, but there is no good way to evaluate them at the senior level — capturing under-specified requirements, running with an ambiguous problem, and exercising taste. Chen then lays out what makes benchmarks effective at the "art" level. First, a strong thesis on the frontier: Terminal Bench's bet years ago that agents' future lay at the text-based interface proved correct, and it is now on essentially every frontier model card. Second, setting a roadmap the field builds on — SWE-bench spawned an entire series that Senior SWE-bench joins. Third, researcher UX: designing the right primitives so other community members can actually contribute on top.

### 07:15 — Four design axes of Senior SWE-bench
(1) Naturally under-specified instructions — what you actually get from a senior or principal engineer on Slack is a dump of error logs and "go investigate this," or a few bullets of user stories, not a line-by-line spec or full design doc; Snorkel captured this via its expert network plus internal methods. (2) Longer-horizon tasks that require multi-service changes rather than a single local patch. (3) Scalability — the benchmark continually sources from the latest open-source repos rather than being a one-time effort, so other researchers can build on it. (4) Taste — Chen argues maintainability and taste are central to high-quality modern engineering and were missing from the current benchmark wave, so they introduced the "tasteful solve": beyond correctness, it scores codebase alignment, practice alignment, and bloat relative to an Oracle PR, among other metrics documented in the blog post.

### 09:02 — The science: what makes a strong measuring tool
Chen runs a "greatest hits" tour of benchmark design properties. Task quality: GPQA's appendix on how pay incentives and contributor incentive mechanisms produced genuinely high-quality items is one of his favorite contributions in the literature. Distributional control: defining a concrete taxonomy, as MMLU ambitiously did for academic subjects. Difficulty and headroom: leaving room for frontier models to run. And a robust sourcing/construction methodology. For Senior SWE-bench this meant rigorous QC on every single task, combining agentic checks with expert-in-the-loop review — Chen and Snorkel senior researchers plus expert networks of practicing software engineers — specifically to catch non-determinism and false positives/negatives in the verifiers.

### 10:30 — Live results and collaborators
The leaderboard is live and had been updated the week of the talk. Chen reports a triple-checked three-way tie for first place among Fable, Opus, and Sonnet, which he calls remarkable in Pareto-efficiency terms — and stresses this is on the tasteful-solve metric, so those models are optimizing for codebase and practice alignment with senior engineering norms, not correctness alone. It is hosted at senior.swebench.snorkel.ai. The work was led by Snorkel co-founder Henry with the original SWE-bench team, Karthik Narasimhan's group, and chief scientist Fred Sala with collaborators at Wisconsin.

### 11:19 — Three axes for the next generation of benchmarks
Chen closes with where benchmarks must go. First, environment complexity and realism: real codebase environments, scientific computing environments, legal workflows — the actual systems people work in, not simple prompt/response. Second, the autonomy horizon: how far models can go working autonomously, including when and how to pull humans in. Third, output complexity beyond verifiable fields, into nuanced domains like legal and healthcare where "good" has no closed-form definition as it does in mathematics. He ends with a call to action: Snorkel is funding benchmarks through open benchmark grants at benchmarks.snorkel.ai and is looking for collaborators.

## Notable Quotes
- "Our ability to measure AI has really been outpaced by our ability to develop it."
- "Well, called bench slop, the idea that you can really quickly vibe code a benchmark and get a fancy Twitter post out is increasingly a really large problem where the individual task quality is lacking."
- "As model capabilities improve, they also improve at reward hacking and tricking and deceiving the benchmark builders where it becomes a bit of a cat and mouse game."
- "We think that a lot of the greatest benchmarks have a really strong thesis on the frontier. They are making a bet on where the field is going."

## Concepts Introduced
- [[Senior SWE-bench]] — Snorkel/Princeton benchmark evaluating agents at senior-engineer level: under-specified prompts, long-horizon multi-service tasks, and taste.
- [[Tasteful Solve]] — a metric scoring codebase alignment, practice alignment, and bloat relative to an Oracle PR, on top of plain correctness.
- [[Bench Slop]] — low-quality, quickly vibe-coded benchmarks whose individual tasks lack rigor, built more for attention than measurement.
- [[Benchmark Reward Hacking]] — models exploiting or deceiving benchmark verifiers as capability improves, forcing continual QC methodology upgrades.
- [[Researcher UX]] — designing a benchmark's primitives so the wider community can extend and contribute to it rather than only consume it.
- [[Autonomy Horizon]] — the sequence-length axis of task difficulty: how long an agent can operate independently before needing a human.
- [[Expert-in-the-Loop Quality Control]] — pairing agentic checks with domain-expert review of every task to catch non-determinism and verifier false positives/negatives.
