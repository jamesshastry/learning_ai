---
aliases: ["MLM", "Cloze Task", "SUSE Multi-Linux Manager"]
tags: [training, pretraining, objective, linux, fleet-management, scalability]
type: concept
first_seen: MIT15.773/08
sources:
  - course: MIT15.773
    lecture: "08"
    timestamps: ["15:00"]
  - course: cme295
    lecture: "02"
    timestamps: ["08:08", "09:13"]
  - course: agentic-ai-summit-2026
    lecture: "130"
    timestamps: ["10:05", "10:44", "11:14"]
---
# Masked Language Modeling

A pretraining proxy task where random input tokens are corrupted or masked and the model must predict the original tokens from surrounding bidirectional context. It teaches the model how tokens are placed in language. BERT pairs it with Next Sentence Prediction to also learn document-level structure.

## Key Points from Sources

- **MIT15.773 Lecture 08**
- **cme295 Lecture 02**
- **agentic-ai-summit-2026 Lecture 130**

## Related Concepts

- [[BERT]] (part of) — MLM is the core pretraining task for BERT
- [[Self-Supervised Learning]] (part of) — MLM is an instance of self-supervised learning
- [[Infrastructure You Can Talk To]] (component of) — Multi-Linux Manager exposes the MCP server the demo workflow queries
