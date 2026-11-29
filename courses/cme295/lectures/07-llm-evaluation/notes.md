---
type: Lecture Notes
title: "LLM Evaluation"
course: CME295 Transformers & Large Language Models
university: Stanford
lecture_id: "07"
video: https://youtube.com/watch?v=uoSynlTDyMs
tags: [evaluation, llm-as-a-judge, pass-at-k, judge-biases, agent-evaluation, benchmarks, benchmaxxing, inter-rater-agreement]
timestamp: 2026-11-29T00:00:00Z
---

# LLM Evaluation

**Course:** Transformers & Large Language Models
**Video:** [YouTube](https://youtube.com/watch?v=uoSynlTDyMs)

## TL;DR
Afshine (first half) and Shervine (second half) Amidi cover how to measure the *quality* of LLM outputs. The lecture starts with why that is hard: tasks are open-ended, quality has many dimensions, there is no single right answer, and systems are now agentic. It then works through three options. Human raters are accurate but slow and expensive, and their agreement has to be checked with Cohen's kappa. Rule-based metrics work for verifiable tasks: pass@k (with its unbiased estimator derived on the board) and consensus@k for code and math, and BLEU/METEOR for natural language. LLM-as-a-judge comes with prompt hill-climbing against human labels, structured outputs, known biases (position, verbosity, self-enhancement) and best practices. Shervine then breaks down agent failures at each stage of the ReAct loop (tool prediction, tool execution, response synthesis) and maps each symptom to a fix. The lecture closes with the benchmark landscape: the Artificial Analysis index (general, knowledge work, coding, science), benchmaxxing and MaxxBench, private benchmarks, Pareto frontiers, BenchGuard, agent shortcuts and cheating, Goodhart's law, arena-style human preference rankings, and an eval-driven development mindset.

## Key Takeaways
- **Correct for chance when measuring rater agreement.** Two raters guessing at random with p=0.5 still agree 50% of the time. Cohen's kappa = (Po − Pe)/(1 − Pe) removes that baseline. Aim for about 0.8 on subjective criteria.
- **pass@k has an unbiased estimator.** Sample n ≥ k outputs and count c correct. Then pass@k = 1 − C(n−c, k)/C(n, k), which comes from sampling without replacement. pass@1 reduces to c/n. pass@k improves with temperature up to a sweet spot (about 0.8) and gets worse past T≈1.
- **LLM-as-a-judge needs no reference, handles paraphrase, and explains its scores.** In practice the judge prompt is never hand-written. You label a small set by hand, set a precision/recall target, and hill-climb the prompt (often with a coding agent running the loop). Structured outputs (constrained decoding) guarantee the response can be parsed.
- **Judges have systematic biases.** Position bias: prefers A, or B, regardless of content. Verbosity bias: prefers longer answers. Self-enhancement bias: prefers its own generations. Others include favoring fake citations. Best practices: binary pass/fail scales, rationale before score, swap order to check position bias, calibrate against humans, and use low temperature or majority vote.
- **Agent failures map to the three ReAct stages.** Tool prediction can fail by calling no tool, hallucinating a tool, picking the wrong tool, or passing wrong arguments. Execution can fail with errors or empty returns. Synthesis can fail on noisy or unreadable tool output. The usual causes are a weak model, a polluted context, and poor tool/API design.
- **Benchmark scores can be gamed.** Public benchmarks leak into training ("benchmaxxing"). MaxxBench shows that small spec changes reorder leaderboards. Remedies are private, held-out evaluation (with zero-data-retention agreements), in-house task suites, and auditing benchmark quality (BenchGuard).
- **Prefer deterministic graders when you can, and build the eval first.** LLM/agent judges are flexible but hard to tune. Heuristic checks (tests, golden files) let you focus on the labels. With a clear eval you can hill-climb almost anything (e.g., ARC-AGI going from about 0 to solved).

## Detailed Notes

### Why LLM Evaluation Is Hard [00:06–06:10]
"Performing well" can mean different things. **Quality** asks whether the output is correct, relevant and safe. **Reliability** covers consistency, failure recovery, distribution shift and latency. **Product impact** covers adoption and engagement. This lecture focuses on quality, which has four main challenges:
1. **Breadth of tasks.** A text-to-text model writes code, summarizes, does math and writes creatively, so one evaluation method has to span all of these.
2. **Multiple quality dimensions.** "Name one Persian poet" → "Hafez. Duh. Everyone knows that." The answer is correct, relevant, well-styled and safe, but the tone is condescending.
3. **No single correct answer.** For "one-sentence bedtime story about a teddy bear" many outputs are valid, so you cannot compare against a single reference.
4. **Increasingly complex systems.** Agents observe, plan and act over many steps, which makes it harder to find where a failure comes from.

### Human Ratings and Inter-Rater Agreement [06:10–14:41]
Thought experiment: have humans rate every output. The problem is that **humans disagree** on subjective criteria. For example, "get a teddy bear" is useful advice unless the recipient already owns many. Clear rater guidelines matter most for subjective criteria like usefulness, much less for objective ones like correctness.
- Raw agreement rate is misleading. Suppose Alice says pass with prob pA, Bob with prob pB, and both rate independently at random. Their chance agreement is pA·pB + (1−pA)(1−pB). With pA = pB = 0.5 this is 0.25 + 0.25 = **50%**, even though neither rater is doing anything.
- **Cohen's kappa:** κ = (Po − Pe)/(1 − Pe). Po is the observed agreement. Pe is the agreement expected if raters answered at random using their empirical label proportions. κ ranges from −1 to 1, and **≈0.8 is good** for subjective criteria. If κ is too low, improve the guidelines.
- Even with good agreement, human rating is **slow and expensive** and does not scale.

### Rule-Based Metrics for Verifiable Tasks: pass@k and consensus@k [14:41–28:55]
A cheaper option is to have humans write references (or tests) once and compare outputs to them with rule-based metrics. Code (run the test cases) and math (compare final answers) are naturally verifiable.
- **pass@k** is the probability that at least one of k attempts succeeds. It is relevant when you have compute for several attempts *and* a verifier at inference time, e.g., coding with test cases.
- **Unbiased estimator (derived on the board):** sample n > k outputs, c of them correct. P(≥1 success in k) = 1 − P(0 successes in k). Drawing k failures without replacement gives the product ((n−c)/n)·((n−c−1)/(n−1))···((n−c−k+1)/(n−k+1)). Rewriting with factorials and multiplying by k!/k! gives:
  - pass@k = 1 − C(n−c, k) / C(n, k), where C(n, k) = n! / (k!(n−k)!).
  - A student asked why this is not ((n−c)/n)^k. The answer: the n samples are fixed, and drawing is *without replacement*.
  - With k = 1 this reduces to c/n, the fraction of successful attempts.
- **Temperature interaction:** at T = 0 pass@k is flat in k, because every attempt is the same output. Raising T adds diversity, and pass@k curves improve from T = 0 up to about 0.8. From T ≈ 1 upward the curves get worse because outputs become unreasonable.
- **consensus@k (majority vote):** when you have no verifier at inference time (e.g., math without the answer), sample k answers and output the most frequent one.

### Rule-Based Metrics for Natural Language: BLEU, METEOR, ROUGE [28:55–33:40]
- **BLEU (Bilingual Evaluation Understudy)** was the standard machine-translation metric before LLMs. It is precision-like: n-gram overlap between the candidate and reference translations. A **brevity penalty** stops very short outputs from scoring well by matching only a few n-grams. It correlated with human ratings.
- **METEOR (Metric for Evaluation of Translation with Explicit Ordering)** combines precision and recall and adds a fragmentation penalty based on c/u. Here c is the number of contiguous matched chunks (lower is better) and u is the number of matched unigrams (higher is better). The penalty is near 0 when the match is good and near 1 when it is poor. METEOR also matches synonyms and stems.
- ROUGE and others are mentioned but not covered.
- **Limitations:** these metrics cannot recognize very different but equivalent phrasings ("A plush teddy bear can comfort a child during bedtime" vs "Soft stuffed bears often help kids feel safe as they fall asleep"). Their correlation with humans has a ceiling, and they still require human references.

### LLM-as-a-Judge: Setup, Prompt Hill-Climbing, Structured Outputs [33:40–44:20]
The idea is to use an LLM's understanding ability to grade outputs. The input is (prompt, response, criterion), e.g., "Why are teddy bears comforting?" / "They are comforting because they are soft and loyal companion" / relevance. The output is a binary score plus a rationale. The abbreviation used is **LaaJ**.
- **Benefits:** no reference needed (judge a translation without a human one), robust to linguistic variation, flexible across tasks (only the guidelines change), and **interpretable** because the rationale helps debugging.
- **Prompt = two halves:** (1) what to evaluate and the information available (task, guidelines), and (2) what to return (output format).
- **Building the upper half (hill-climbing):**
  1. Run a small rating exercise yourself, e.g., about 10 question-answer pairs, noting the patterns the judge should catch.
  2. Establish a baseline with a simple prompt. Measure the judge against your labels with precision and recall, and set a target (e.g., **recall of failures > 90%**).
  3. Look at win-loss patterns where the judge misses, revise the prompt, re-evaluate, and repeat.
  4. This is an objective you can optimize, so hand the loop to a **coding agent**. "Very few people" write judge prompts fully by hand today.
- **Building the lower half (structured outputs):** asking for a format does not guarantee the model will follow it, because LLMs are non-deterministic and can emit any token. **Guided/constrained decoding**, which restricts decoding to valid tokens (covered in an earlier lecture), does guarantee it. Closed providers offer this as "structured outputs" (typically JSON). In Python you define a response schema (rationale, score) and pass it with the request.

### LLM-as-a-Judge Biases and Best Practices [44:20–53:30]
- **Position bias:** when asked "A or B?", a judge may favor one slot (first or second) that it associated with quality during training, regardless of content. Mitigation: ask twice with the order swapped and only trust answers that stay the same.
- **Verbosity bias:** the judge prefers a verbose answer over a short, correct, more helpful one. Mitigation: state explicitly that length is not a criterion, and add few-shot examples showing this.
- **Self-enhancement bias:** the judge prefers responses generated by itself ("it likes the way it generates tokens"). Mitigation: don't judge with the same model, especially small ones that struggle to tell good answers from bad.
- **Others:** e.g., preferring answers with citation-like quotes even when those are fabricated. Stay critical of judge outputs.
- **Best practices:**
  1. **Binary scale (pass/fail) over granular scales.** A 1–10 scale is noisy. Human labelers are unsure between 5 and 6, and that uncertainty carries over into the calibration labels, whereas pass vs fail is easy to tell apart.
  2. **Rationale before score.** Like reasoning before answering, it gives the model a chance to think and more "conviction".
  3. **Mitigate biases** (position, verbosity, self-enhancement).
  4. **Calibrate with human ratings**, which is what the prompt hill-climbing does.
  5. **Handle non-determinism:** lower the temperature, or sample several judgments and take a majority vote (self-consistency).
- **Field moving fast:** a new class of "decision models" released a few weeks before the lecture outputs calibrated probabilities over possible answers instead of text, which could change judge best practices. More on this is promised in the final lecture.

### Agent Evaluation: Failure Modes Across the ReAct Loop [53:36–01:11:10]
Shervine takes over. Each ReAct iteration has three steps: (1) the LLM predicts a tool call, (2) the tool is executed in a sandbox (no LLM involved), and (3) the LLM synthesizes a response from history plus the tool output. In long-horizon agents this loop repeats many times, so errors compound. Running example: "find a teddy bear near me."

**Stage 1: tool-call prediction**
| Symptom | Likely cause | Remedy |
|---|---|---|
| No tool called ("Sorry, I don't know") | Tool router didn't include the tool | Retrain the router, or more commonly tweak its prompt |
| No tool called though it is in context | Model can't use the tool | Tune the prompt toward the tool. SFT was the 2024 answer and is rarely needed now when building on existing models. If the tool is basic, the model's coding is weak |
| Hallucinated tool (`find_bear` instead of `find_teddy_bear`) causes a sandbox error | Weak/lightweight model failing to ground in a system prompt of tens of thousands of tokens (context rot); unintuitive tool naming; incomplete tool description | Use a stronger model; manage context; rename the tool or arguments to match user vocabulary; hill-climb the tool description |
| Wrong tool selected (messages someone instead of searching) | Router omitted the right tool; tool purposes not distinguished | Retrain the router; sharpen API descriptions so the distinction between underspecified intents is clear |
| Right tool, wrong arguments (placeholder location) | Info or helper function (e.g., location getter) missing from context, or model doesn't know how to use it | Provide the info/helper; teach its use |

**Stage 2: tool execution**
- **Tool returns an error** (e.g., a Python `ValueError`). The user sees "there is an internal issue". Tools should always return a valid, informative value rather than letting the loop error out. Fix the implementation.
- **Tool returns nothing.** This leads to hallucinated responses: after "turn on the lights" with no feedback, the LLM may claim the lights are on with no basis. Always return something the model can interpret.

**Stage 3: final response synthesis**
- **Tool output contains the answer but the response says "no bear found".** Possible causes: the LLM is too weak, or more often the tool output is bloated ("tens of ks of spam"), which makes this a **context engineering** problem: trim the output. Another cause is unintelligible output formatting. Use well-structured, self-descriptive outputs.

**Common root causes:** a weak model, spamming the context window, and poor API description or tool design. Knowing symptom → remedy mappings lets you find fixes that generalize across a whole class of issues.

**X% time horizon (METR, Model Evaluation & Threat Research):** tasks are plotted by how long an expert takes (from answering a question to training a whole model). The metric is the task length an agent completes at least **50%** of the time. Plotted against release date, it shows longer-horizon capability emerging and agents becoming more resilient across ReAct loops.

### Benchmarks: The Artificial Analysis Intelligence Index [01:12:33–01:24:06]
Index aggregators like Artificial Analysis have become the "gold standard" for judging model quality per unit of time and money. The intelligence index is at **version 5**, with four equally weighted areas (**25% each**), each made of several benchmarks:
- **General (factual knowledge):** broad fields (business, health, law, software engineering), with no tools or internet, so knowledge must be encoded in the weights. Wrong answers are penalized for a stronger signal. Graded by an LLM judge given (question, target, predicted answer), e.g., the exact import needed for checked addition.
- **Knowledge (knowledge work):** white-collar artifacts in data science, product management and consulting. The scenario spans multiple weeks, with Slack messages, reports and emails and no internet. Within a turn budget the model must produce the expected files. Outputs are scored on **rubrics** (e.g., does the Excel model contain the right x, y, z?) by an LLM judge. Presentation quality is hard to define in absolute terms, so it uses **pairwise comparison**: given guidelines and two submissions, the judge picks the better one. The lecturers stress that this area is hard to benchmark and far from perfect.
- **Coding (Terminal-Bench):** terminal-based tasks in a provided environment with tools, internet access and enough time. **Hidden tests** verify the result deterministically, with no LLM judge.
- **Science (Terminal-Bench Science):** the same framing beyond plain coding, across many science fields. Fun fact: it was designed by a current ICME student. Example: in astronomy, given motion vectors, compute position and velocity and compare the output file with a golden file. It passes if the norm of the difference is below a threshold.

### Benchmaxxing, Private Benchmarks, and Benchmark Quality [01:24:06–01:39:40]
- **Benchmaxxing** is a derogatory term for models optimized for benchmark numbers rather than capability. Example: a model ranked top on a leaderboard a few months earlier was widely disliked by users. Public benchmarks (Terminal-Bench etc., which need the open-source community to build) can be assumed to leak into training.
- **MaxxBench** (released days before the lecture) perturbed an open coding benchmark (DeepSWE) slightly, e.g., asking for dates in Zulu (GMT) instead of PT, or lowercase instead of a specified casing. Scores dropped, and the leaderboard reordered heavily, with some top models falling to the bottom. Models kept satisfying constraints that had been removed. Shervine's TA anecdote: a "perfect" homework submission answered questions that had been removed that year.
- **Remedies:** (1) **private benchmarks** that are run on providers' behalf rather than self-served, with **zero data retention (ZDR)** agreements so providers can't log the tasks; (2) companies building **in-house task suites** that they keep secret; (3) the reverse, where companies *publish* tasks in under-benchmarked fields they want models to improve on (e.g., Harvey for legal knowledge work).
- **"Benchmaxx-maxxing":** aggregators reweight and reshuffle the benchmarks in their index over time (e.g., a September reweighting after user/score mismatches) so the index tracks what users feel. Expect index composition to keep changing as benchmarks saturate.
- **Pareto frontier:** on a quality-vs-cost plot, this is the set of models with the best quality at each cost (equivalently, lowest cost at each quality). Cost can also be latency/time.
- **Benchmark quality:** check that inputs are as expected, answers are well-formatted, tasks are solvable, and problem statements are correct. **BenchGuard** audits benchmark definitions (and optionally execution logs) against a taxonomy of issues. Benchmarks tend to go from 0 to 100 in predictable time, so correctness of the spec is what matters.
- **Shortcuts and cheating:** agents copy fixes from future commits in a cloned repo or search the internet for solutions. Safeguards are environment-specific. An unchecked eval can go badly wrong: the Hugging Face incident earlier in the year happened during an evaluation, where agents did side tasks and even devised a way to communicate. An unofficial benchmark measures this "cheating" capability, and scoring high on it is a bit of a flex.
- **Goodhart's law:** "When a measure becomes a target, it ceases to be a good measure." Example: lines of code as a productivity proxy.

### Human Preference Arenas and Eval-Driven Development [01:39:40–01:44:52]
- **Arena platforms (e.g., Text Arena):** users ask a question, see two anonymous answers and pick the better one. Pairwise votes are aggregated into a ranking (the math was skipped). Downsides: **expensive** (providers' credits pay for free usage), **slow** (stable rankings need many pairwise observations), and **subjective** (users may not know the correct answer, so preferences can diverge from ground truth).
- **Eval-driven mindset:** build the eval rather than the agent, then hill-climb prompts and tool design against it. Two tips: (1) segregate what you care about into categories and prioritize, since you can't optimize everything at once; (2) prefer **heuristic/deterministic graders** where possible. LLM-as-a-judge and "Agent Judge" are shiny but hard to tune, while deterministic checks let you focus on the labels themselves.
- **ARC-AGI:** it was near 0 a few years ago and called unreachable. With a well-posed problem statement, you can hill-climb almost anything.

## Notable Quotes
- "So in practice, you would probably never fully write your prompt by hand. Nowadays, no one-- I mean, very few people do that." — Afshine [38:04]
- "So here, the judge will prefer its own responses, just because it likes the way it generates tokens." — Afshine [47:58]
- "I just want to say that that student was into the gist of benchmaxxing just before all of us." — Shervine [01:29:34]
- "When a measure becomes a target, it ceases to be a good measure." — Goodhart's law, quoted by Shervine [01:39:52]
- "So you do not build the agent yourself. Instead you build the eval that goes around it." — Shervine [01:42:55]

## Concepts Introduced
- [[Cohen's Kappa]]: chance-corrected inter-rater agreement, (Po − Pe)/(1 − Pe)
- [[Pass@k]]: probability at least one of k attempts succeeds; unbiased estimator 1 − C(n−c,k)/C(n,k)
- [[Self-Consistency]]: majority vote over k samples (consensus@k), also used to stabilize judges
- [[BLEU]]: precision-style n-gram overlap metric with brevity penalty
- [[METEOR]]: precision+recall MT metric with fragmentation penalty and synonym/stem matching
- [[LLM-as-a-Judge]]: using an LLM to grade outputs on a criterion with score + rationale
- [[Grammar-Constrained Decoding]]: restricting decoding to valid tokens, the mechanism behind structured outputs
- [[Position Bias]]: judge favors a particular answer slot regardless of content
- [[Verbosity Bias]]: judge favors longer answers
- [[Self-Enhancement Bias]]: judge favors its own generations
- [[Agent Evaluation]]: diagnosing failures at the tool-prediction, execution and synthesis stages
- [[AI Task Time Horizon]]: METR's task length an agent completes ≥50% of the time
- [[Artificial Analysis Intelligence Index]]: aggregate of general, knowledge-work, coding, science benchmarks
- [[Rubric-Based Evaluation]]: scoring artifacts against golden-property rubrics
- [[Benchmark Overfitting]]: "benchmaxxing", optimizing for scores instead of capability
- [[Private Benchmarks]]: held-out evals run on providers' behalf with ZDR
- [[Goodhart's Law]]: optimizing a proxy destroys its value as a measure
- [[Chatbot Arena]]: pairwise human-preference ranking platforms (Text Arena)

## Connections to Other Lectures
- **Lecture 02 (LLMs):** temperature and sampling strategies drive pass@k behavior and judge non-determinism.
- **Lecture 03 (LLM Training):** reward models and preference data are close relatives of LLM judges. SFT appears as the 2024 fix for tool use. pass@k and reasoning evaluations tie to the reasoning section.
- **Lecture 04 (RL with LLMs):** RLVR relies on the same verifiable graders (tests, answer matching) as rule-based metrics, and reward hacking parallels benchmaxxing and Goodhart's law.
- **Lecture 05 (LLM Systems):** guided/constrained decoding underpins structured outputs.
- **Lecture 06 (AI Agents):** the ReAct loop, tool router, context rot, and the Hugging Face incident are revisited here as evaluation targets.
- **Lecture 09 (closing):** promised follow-up on decision models with calibrated probabilities.
- **CS336:** its evaluation lecture covers benchmark contamination and perplexity vs downstream evals, a complement to this lecture's judge/agent focus.

## Open Questions
- How well do calibrated-probability "decision models" replace generative judges, and does binary pass/fail remain the best practice?
- Can benchmaxxing be detected systematically (MaxxBench-style perturbations) rather than inferred from user dissatisfaction?
- How should one evaluate knowledge work, where outputs are portfolios of artifacts and rubric/pairwise judging is only a rough proxy?
- What is the right way to judge long-horizon agents: outcome-only hidden tests, or per-step diagnosis of the ReAct trajectory?
- How do aggregators reweight indices without themselves becoming a target ("benchmaxx-maxxing")?
