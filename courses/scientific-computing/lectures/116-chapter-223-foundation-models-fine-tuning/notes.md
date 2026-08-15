---
type: Lecture Notes
title: "Chapter 22.3 - Foundation Models & Fine Tuning"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "116"
video: https://youtube.com/watch?v=3RcekHYcJn0
tags: [foundation-models, fine-tuning, transformers, attention, large-language-models, world-models, lora, scientific-machine-learning]
timestamp: 2026-08-14T00:00:00Z
---

# Chapter 22.3 - Foundation Models & Fine Tuning

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=3RcekHYcJn0)

## TL;DR
Building on the previous lecture's transformer architecture with attention mechanisms, this lecture explains how the same architecture is being repurposed for science and engineering, where the training data is numbers — pressure, velocity, experimental measurements — rather than language. A foundation model is what you get when you pour as much data from a single application domain as you can into that architecture, either by training directly on the domain data or by refining a pre-trained LLM; the instructor calls the resulting trend the "foundation-alization" of science and engineering, and notes it is gated as much by having specialty data as by having compute. But a raw foundation model is not enough. The lecture's real subject is refinement tuning: selective refinement of a random subset of attention heads, additive concatenation of an extra model onto the LLM output, LoRA-style merging of a new model into the existing one, and a long list of further strategies (masking, differential pruning, Fisher-based methods, auto-freeze layers, child tuning). All of them reduce to one question — what update do I apply to the value, key, and query matrices? The instructor argues this last step, not the base LLM, is where the real performance magic of the last couple of years has come from.

## Key Takeaways
- Foundation models use the same transformer-with-attention architecture as LLMs, but in science and engineering the tokens are quantitative measurements (pressure, velocity, experimental data) rather than words — though the two can be jointly trained.
- A domain foundation model can be built two ways: refine a pre-trained LLM for the target application, or train the architecture directly on all of the domain data.
- The gating resource is not only compute but *specialty data* — whoever owns the world's largest corpus of a given widget's data can train the foundation model for that widget.
- World models generalize the idea further, ingesting all available data streams together: words, video, graphics, and image/video generation.
- Selective refinement randomly selects a subset of attention heads and updates only those weights with application-specific data, because updating the whole model is prohibitively expensive.
- Additive refinement is the simplest strategy: concatenate an extra model — effectively one additional layer at the end — onto the LLM output to modulate its values toward the desired solutions.
- LoRA merges a new model into the existing LLM rather than concatenating alongside it.
- Whatever the method, refinement tuning is fundamentally about computing the update to the value, key, and query matrices; documented strategies include masking, differential pruning, Fisher methods, auto-freeze layers, and child tuning.
- The instructor's claim: refinement tuning, not the generic base LLM, accounts for the jump in reasoning, answer quality, and agentic effectiveness over the last year or two — having an LLM alone is "probably not enough."

## Detailed Notes

### From Language Models to Quantitative Domains [00:08-01:03]
The lecture opens by connecting back to the previous session's transformer architecture with attention mechanisms buried inside, trained as a large language model on as much data as could be obtained [00:15]. The pivot is that these models are usually trained on language, but science and engineering has no language — it has numbers, because the field is quantitative [00:32]. The representation switches from language-based tokens to measurements of the system: pressure, velocity, and things of that nature [00:43]. Words and numbers can be jointly trained, but a lot of the quantitative diagnostics or data collected in practice will be numbers from an experiment [00:51].

### What a Foundation Model Is [01:03-02:10]
Within that same transformer-with-attention-heads architecture, people are now training what are called foundation models: essentially taking as much data in an application domain as possible and training on it [01:14]. For science and engineering the architecture is unchanged [01:25]. The instructor's invented example is massive amounts of fluid flow data in a channel [01:29] — given a big enough resource base covering all the data, both computational and real, there are two routes to a channel-flow foundation model: take a pre-trained LLM and refine it for the purpose of channel flow, or take all the channel flow data and train it directly through the transformer architecture with the attention mechanism inside [01:47].

### Specialty Data and the "Foundation-alization" of Science [02:10-02:46]
This is happening across scientific domains, and the instructor is careful that the entry requirement is not just resources but *specialty data* [02:12]. If you are the world's expert in widgets of a certain type and have tons of that widget data, you can train a foundation model for that widget — replace "widget" with whatever your domain is [02:18]. What is being observed now is a "foundation-alization" of science and engineering: people with enough data just do this, and that is how they proceed [02:37].

### Limitations and World Models [02:46-03:16]
Of course this has limitations, and what it really requires is refinement tuning for the specific application in mind to make it work better [02:46]. The accompanying picture points toward what are called world models — the idea that we have all kinds of data streams, from words to videos to graphics to image and video generalization [03:01]. That collection is the world of data we might collect [03:13].

### Selective and Additive Refinement [03:16-04:24]
Making the model really work well comes down to the last step of LLM training, and it is very relevant for scientific and engineering applications: refinement tuning [03:18]. There are many different ways to do it. **Selective refinement** exploits the fact that updating the whole model is very expensive: of all the attention heads, you randomly select some, and with new data specific to your application you refine only those weights so the model does well on your application [03:32]. **Additive refinement** instead takes the large language model and makes the output a concatenation of some extra model alongside the LLM, using it to modulate and update the values as you go forward [03:53]. This is probably the simplest way to do it — just an additional layer at the end that modifies what you have to get closer to the solutions you want [04:14].

### LoRA and Merging Architectures [04:25-05:03]
Other architectures exist, and the instructor singles out LoRA [04:31]: instead of concatenating, you start to merge a new model with your existing LLM, updating your model that way [04:33]. These are different architectures that people are playing with, and there are so many innovations happening in the community all the time right now because everybody is dialing in on how to refine and tune their model to make it really work well [04:45].

### The Common Core: Updating the Value, Key, and Query Matrices [05:03-05:51]
No matter how it is done, in some sense the statement is: I have the value, key, and query matrices, and what refinement tuning really needs to do is update them [05:05]. The operative question is what update to apply to take the weights I have and update them [05:18]. A range of further strategies is available — masking, differential pruning, Fisher methods, auto-freeze layers, child tuning — so many options for improving the foundation model [05:26]. This becomes important for science and engineering because you take a foundation model, or an existing foundation model, and try to fine-tune it for your specific application, whatever that might be [05:39].

### Why Refinement Tuning Is Where the Magic Is [05:51-07:26]
The charts shown are in some sense current state-of-the-art research work, with a lot at stake, so everybody is in this game trying to find the best refinement and tuning strategies for LLMs [05:53]. The instructor's strong claim is that this is where the real magic has been in the last couple of years [06:12]: taking an LLM, which is generic and works fairly effectively, up to the performance levels achieved in the last year or two comes down to refinement tuning strategies — making the model reason, give back better answers, and be an incredibly effective agent [06:22]. The closing advice is that if you have a large language model, that is probably not enough; the next step is figuring out the refinement tuning, because that is what makes foundation models valuable in specific domain applications and is also what has driven generic LLMs to the current modern state-of-the-art [07:00].
