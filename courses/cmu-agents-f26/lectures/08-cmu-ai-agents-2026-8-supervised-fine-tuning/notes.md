---
type: Lecture Notes
title: "Supervised Fine-Tuning for Agents"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "08"
video: https://youtube.com/watch?v=O3HSU0AoILc
tags: [supervised-fine-tuning, trajectories, loss-masking, distillation, data-mixtures]
timestamp: 2026-09-27T00:00:00Z
---

# Supervised Fine-Tuning for Agents

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=O3HSU0AoILc)

## TL;DR

Yueqi Song presents supervised fine-tuning (SFT) as the process that turns recorded agent trajectories into model behavior and provides a cold start for reinforcement learning. The difficult work is not the cross-entropy update itself but choosing useful trajectories, normalizing heterogeneous data, masking the correct tokens, matching the deployment harness, and evaluating beyond training loss.

## Key Takeaways

1. Agent SFT learns from complete serialized trajectories, but loss is usually applied only to selected assistant spans—not user messages or environment observations.
2. Chat templates, end-of-turn tokens, tool-call syntax, reasoning blocks, and whitespace must match deployment exactly; template drift can invalidate training.
3. Successful rollouts can still demonstrate undesirable behavior, so reward filtering alone is insufficient.
4. Teacher benchmark strength does not guarantee good student data; task source and trajectory diversity often matter more than teacher identity.
5. SFT should be evaluated in the target harness and across other capabilities, then used as a stable starting policy for RL.

## Detailed Notes

### SFT in the agent training pipeline [00:00-07:59]

Agent behavior can be updated through context, external memory, or model weights. SFT moves patterns from recorded trajectories into weights: tool protocol, long-turn continuation, recovery, and task behavior. Unlike RL, it learns from a fixed corpus produced by humans, stronger models, the same model, or other policies. A sufficiently competent SFT checkpoint is often the “cold start” from which on-policy RL begins.

### Rendering trajectories and masking loss [08:00-19:59]

System instructions, user turns, assistant reasoning/actions, and tool observations are rendered by the training chat template into one token sequence. A loss mask typically selects assistant-generated tokens while treating prompts and observations only as context. Framework flags hide substantial template-specific logic. Decisions about end-of-turn tokens, hidden reasoning, and relative weights for reasoning versus tool-call tokens directly change what behavior is learned. Example-balanced mixtures can become badly token-imbalanced when trajectory lengths differ.

### Selecting demonstrations [20:00-36:59]

Data may come from unfiltered distillation, reward-filtered successful rollouts, or human demonstrations. More trajectories help until model- and task-dependent saturation. Passing the final verifier is necessary but does not ensure a good demonstration: a run may be wasteful, fail to edit, exploit the judge, or leave undesirable patterns. Simple shape filters such as minimum turn count are weak proxies. Experiments show that the strongest teacher on a benchmark can produce the weakest student, while the choice and scaling of task sources often dominate results.

### Normalizing heterogeneous datasets [37:00-43:59]

Agent corpora encode observations and actions differently—HTML versus accessibility trees, coordinate clicks versus element references, raw shell text versus typed tools. A shared intermediate trajectory representation preserves multiple available observation forms and typed events; harness-specific renderers then emit the exact protocol used for training and serving. Diverse mixtures can outperform single-domain data even within the target domain.

### Running SFT reliably [44:00-49:59]

Long conversations should be packed into fixed-length training sequences without truncating semantic units. Learning rates, sequence lengths, batch sizes, and mixture weights must account for token counts. Mixture-of-experts models may route a narrow agent dataset unevenly, changing expert utilization. Before a large run, verify the pipeline by overfitting a tiny set and confirm that tokenization, masks, templates, and labels are correct.

### Evaluation and the handoff to RL [50:00-01:04:59]

Low training loss measures imitation on demonstrated states, not recovery in states the demonstrations never visited. Evaluate the trained model by running it in the target harness, test robustness across harness variations, and check regressions in general capabilities. Too little SFT leaves RL unable to discover reward; too much narrow SFT can reduce diversity. The right handoff point is empirical, established first with smaller controlled experiments.

## Notable Quotes

> “For RL there’s typically no fixed corpus. It’s learned on the model’s own rollouts.” [05:06]

> “We only train on assistant tokens.” [10:20]

> “You cannot use [training loss] to substitute actual evaluation.” [50:02]

## Concepts Introduced

- [[Agent Supervised Fine-Tuning]] — imitation learning over serialized agent trajectories
- [[Assistant-Only Loss]] — masking the objective to tokens generated by the assistant
- [[Trajectory Loss Mask]] — token-level selection and weighting of supervised targets
- [[Agent Distillation]] — training a student on trajectories produced by another model
- [[Reward-Filtered Distillation]] — retaining teacher rollouts that pass a verifier
- [[Unified Trajectory Representation]] — typed intermediate format for heterogeneous agent datasets
- [[Template Drift]] — mismatch between training and serving serialization
- [[SFT Cold Start]] — a behaviorally competent checkpoint used to initialize RL

## Connections to Other Lectures

Lecture 02 explains the tool protocols that SFT must reproduce, and Lectures 06–07 provide coding and GUI trajectory sources. Lecture 09 contrasts fixed demonstration likelihood with on-policy expected reward and explains why SFT alone cannot correct exposure bias.

## Open Questions

- Which assistant tokens—reasoning, calls, explanations, termination—should receive different weights?
- How can successful but inefficient or unsafe rollouts be rejected automatically?
- What mixture preserves broad capability while specializing an agent for its target harness?
