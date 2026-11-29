---
aliases: ["video sequence regeneration task"]
tags: [benchmark, lstm, echo-state-network, clockwork-rnn, reservoir-computing]
type: concept
first_seen: scientific-computing/110
sources:
  - course: scientific-computing
    lecture: "110"
    timestamps: ["28:27", "29:42", "30:03"]
---
# Sequence Generation Benchmark

An evaluation where a trained network is given only the initial snapshot of a sequence and must regenerate the whole sequence. On a flower-blooming video the hierarchical time stepper reproduces the sequence nearly perfectly while LSTM, echo state networks (reservoir computing), and the clockwork RNN perform poorly.

## Key Points from Sources

- **scientific-computing Lecture 110**

## Related Concepts

- [[Hierarchical Multiscale Time Stepper]] (instance of) — the benchmark demonstrates the architecture beyond ODE toy problems
