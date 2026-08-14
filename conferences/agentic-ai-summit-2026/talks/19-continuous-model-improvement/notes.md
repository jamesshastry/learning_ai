---
type: Talk Notes
title: "Continuous Model Improvement"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "19"
speaker: Weizhu Chen
speaker_org: Microsoft AI
track: plenary
session_type: talk
video: https://youtube.com/watch?v=qfHAmEXcOgA
tags: [scaling-laws, synthetic-data, distillation, reinforcement-learning, post-training, agent-harness, inference-efficiency]
timestamp: 2026-08-13T00:00:00Z
---

# Continuous Model Improvement

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Weizhu Chen (Microsoft AI)
**Video:** [YouTube](https://youtube.com/watch?v=qfHAmEXcOgA)

## TL;DR
Weizhu Chen gives a ten-minute practitioner's map of what actually drives continuous frontier-model improvement and what comes next. Compute is the first engine — split across pre-training, post-training, and test-time serving — but he argues data is the more important lever, and that synthetic data (seeded by human data and by RL environments that faithfully mirror product usage) will become the mainstream training substrate, perhaps 99.9% of RL data. On architecture, he pushes builders to design for inference cost and long-context efficiency from day one rather than chasing quality alone, and to shift work from I/O to compute as GPUs improve. He frames most of machine learning as distillation — from humans or from models — and claims the next better model will be built from existing models rather than from scratch, with open research questions like weak-to-strong distillation and the fact that a more powerful model is not automatically a better teacher. His closing advice to builders: optimize the whole system, not the model — but expect the harness you build today to be absorbed into the model tomorrow, while humans stay essential for value alignment.

## Key Takeaways
- Compute drives improvement along three axes: pre-training scaling (bigger models, more data, more exploration by model or human), post-training scaling (hard problems, long-horizon tasks, and multi-agent problems *in training*, not just inference), and test-time compute for product serving.
- Data is the second and, in Chen's view, the more decisive engine — "data is the king, everything else is the queen"; most pre-training progress comes from better cleaning, refreshing, and expanding web data.
- The value of synthetic data is coverage more than quality: it creates complementary data that didn't previously exist. Human-generated data increasingly serves as the *seed* for synthetic data rather than the training set itself.
- RL environments must run the same way users actually use the product, so that inference-time conditions are reproduced in training; this is essentially building a simulation that generates synthetic trajectories.
- Model architecture optimizes three things — quality, inference cost, and long-context efficiency — and Chen says people systematically ignore inference cost even though popularity is ultimately decided by how fast and how cheap a model runs. Design inference constraints in at the beginning, and trade I/O for compute given GPU advancement.
- Distillation is the unifying frame for machine learning: learning from web data, product telemetry, or human labels is all distilling from humans. It is more efficient than RL training in industry, and the next better model will be built from existing models rather than from scratch.
- Distillation is a general pattern with open problems: multiple teachers can be trained in parallel and distilled into one model (RL learns more easily from a single specific teacher), strong→weak and weak→strong are both viable, and a more powerful model is not necessarily a better teacher — "that's very similar as humans."
- RL is effective (not efficient) across verified and non-verified problems and is the fastest way to fix product behavior — define a grader, add data — but it is slow and its updates are highly incremental; sometimes a low-rank/low update suffices.
- Optimize the entire system before the model: the harness is a large part of the system, but whatever you build into the harness will eventually be absorbed into the model, pushing harnesses to be simpler even as the scenarios they target get more complex. Continuous model improvement therefore requires continuous deployment at scale — real usability and interaction data, not benchmarks, reveal what is going wrong and where competing models do better.

## Detailed Notes

### 00:03 — Framing: two questions
Chen opens by scoping the talk to two questions: what drives continuous model improvement, and what comes next. He treats these as engineering realities rather than research speculation, drawing on frontier-model development at Microsoft AI.

### 00:20 — Compute as the first scaling engine
Compute is the obvious first answer: without it nothing else is possible, and models get better "automatically if you train it longer." But he stresses a second-order benefit — more compute unblocks more experiments, and most innovation comes from experimentation and fast iteration rather than from any single run. He decomposes compute into three dimensions. Pre-training scaling means larger models, more data, and more exploration, whether that exploration originates from the model or from humans. Post-training scaling has moved past the easy problems: compute now goes toward harder problems, long-horizon problems, and multi-agent problems solved *during training* rather than only at inference. Test-time compute is the product-serving dimension — making chain-of-thought and families of models interact together.

### 01:58 — Data as the second engine
"Data is the king, everything else is the queen. And also data is the oxygen." Pre-training progress is mostly data progress: better cleaning, refreshed web crawls (the web itself gets better and broader every day), and synthetic data. Chen's key claim about synthetic data is that its main contribution is *coverage*, not just quality — it produces complementary data that didn't exist before. He goes further: all the data humans create daily will serve as the seed for synthetic data, meaning synthetic data becomes the mainstream and the role of human data is to produce better synthetic data.

### 03:11 — RL environments as simulation
The second data effort is the RL environment. The goal is to make the training environment run exactly as users use the product, so that RL's trial-and-error happens under conditions matching inference. This is really a simulation-building problem: a faithful simulation is what lets you generate the synthetic data that makes the model useful in real product scenarios.

### 03:52 — Model architecture: better and cheaper
Architecture research is sprawling, but Chen summarizes it as optimizing three things: higher quality, lower inference cost, and longer context handled efficiently. The goal reduces to "better and cheaper." He argues people ignore inference cost, and that a model's eventual popularity is decided by how fast and cheap it runs — so inference constraints should be defined at the start of architecture design, not retrofitted. He also notes that GPU advancement favors architectures that shift work from I/O to compute.

### 05:02 — Distillation as the general pattern
Chen reframes much of machine learning as distillation. Learning from existing web data, from product telemetry, and from human labels are all forms of distilling from humans; distilling from models is now equally common. In industry, distillation is far more efficient than RL training because nothing has to be built from scratch — hence his claim that the next better model will be built from existing models. Distillation is also a flexible pattern: you can train multiple specialized teachers in parallel (RL learns more easily from a single specific teacher) and distill them all into one student.

### 06:23 — Open research problems in distillation
He pushes back on treating distillation as solved. Strong→strong, strong→weak, and even weak→strong distillation are all possible, and researchers face these choices daily. A striking observation: a more powerful model is not necessarily a better teacher — the same asymmetry seen in humans — and weak models can sometimes be excellent teachers.

### 07:03 — What RL does well and where it hurts
RL today is *effective* (Chen explicitly corrects himself from "efficient") at solving both verified and non-verified problems, and it's the most direct way to fix product behavior: define a grader, add some data. It also works directly against real environments. But he believes RL, distillation, and synthetic data may be interchangeable paths to the same improvement, and RL carries real costs — it's slow, needs breakthroughs to speed up, and its updates are very incremental when running an RL chain, sometimes to the point where a lower-magnitude update is already good enough. Data is what drives RL, and he expects roughly 99.9% of that data to be synthetic going forward.

### 08:14 — Optimize the system, not the model
Addressing the builders in the audience, Chen argues for optimizing the entire system, with the harness as a very large part of it, before attempting to optimize the model. But he pairs this with a warning: much of what you build into the harness today will eventually be absorbed into the model, so harnesses will get simpler over time even as we define more complicated scenarios that demand new, more complicated harnesses. "Model is going to eat a lot of thing. There's nothing we are able to change."

### 08:53 — Usability over benchmarks; deployment as a feedback loop
Benchmarks aren't enough — production usability matters, and interaction data from real usage is excellent material for building better models. This yields his central loop: continuous model improvement requires continuous deployment at scale. Large-scale usage tells you what's going wrong, lets you compare your model's behavior against other models in the same scenario, and turns those insights back into training signal.

### 09:46 — What's next
Closing predictions: scaling keeps working and the ceiling is unknown; models — already able to optimize themselves — will also optimize the harness and modify other models, because models are better than humans at this; whole-system optimization is the right unit of work; and synthetic data becomes the mainstream for next-generation model training. His final point is that humans and environments remain essential — humans must guide the model, especially to ensure improvement aligns with human values rather than with what the model itself wants to do.

## Notable Quotes
- "We always say data is the king, everything else is the queen. And also data is the oxygen."
- "I believe the next better model basically was built from the existing model. Instead of trying to build anything from scratch."
- "A more powerful model doesn't mean it's a better teachers. That's very similar as humans."
- "Before we think about to optimize the model, try to optimize everything around the model, not the model itself."

## Concepts Introduced
- [[Pre-training Scaling Law]] — improvement from larger models, more data, and more exploration during pre-training
- [[Post-training Scaling Law]] — compute spent on hard, long-horizon, and multi-agent problems during training rather than inference
- [[Test-time Compute]] — serving-side compute that makes chain-of-thought and model families interact at inference
- [[Synthetic Data]] — model-generated training data valued primarily for coverage, seeded by human data
- [[RL Environment]] — a training-time simulation that reproduces real product usage so RL trial-and-error transfers to inference
- [[Distillation]] — transferring capability from a teacher (human or model) into a student model
- [[Agent Harness]] — the scaffolding around a model, progressively absorbed into the model itself
- [[Continuous Deployment at Scale]] — large-scale production usage as the feedback loop that fuels continuous model improvement
