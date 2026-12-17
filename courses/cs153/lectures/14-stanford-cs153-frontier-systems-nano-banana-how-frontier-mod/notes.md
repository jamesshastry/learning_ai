---
type: Lecture Notes
title: "Nano Banana: How Frontier Models Get Built with Robert Riachi"
course: CS153 Frontier Systems
university: Stanford
lecture_id: "14"
video: https://youtube.com/watch?v=TyXdoxxVgYU
tags: [nano-banana, deepmind, gemini, image-editing, pre-training, post-training, reinforcement-learning, scaling, evals, robert-riachi]
timestamp: 2026-12-14T00:00:00Z
---

# Stanford CS153 Frontier Systems | Nano Banana: How Frontier Models Get Built with Robert Riachi

**Course:** CS153 Frontier Systems
**Video:** [YouTube](https://youtube.com/watch?v=TyXdoxxVgYU)

## TL;DR
Robert Riachi is a researcher at DeepMind, and he helped build Nano Banana. He did not start in machine learning and he does not have a PhD. He taught himself CUDA, built small open source projects, and then joined DeepMind on the applied team. The main idea behind Nano Banana was simple. Text-to-image was cool, but people mostly want to change an image they already have. So the team put image generation inside the language model and focused on editing. For students, Riachi gives a clear method. Pick one very specific eval, check the data that really goes into the model, and let other people try the model early. Then use their feedback to build new evals and train again. He also says scale matters more than clever design. Simple systems scale best, while complex systems break when they get big.

## Key Takeaways
1.  **Editing beat pure generation:** People do not want to keep writing new prompts. They want to take what they have and change it, so native image editing was the real use case.
2.  **Pick a frontier, not just a benchmark:** One style of research climbs known benchmarks. Riachi prefers to ask what new capability should exist in the world, and then work backward.
3.  **One person should own one niche:** A solo researcher cannot beat a big lab everywhere. Pick one very specific eval, get great at that one thing, and expand from there.
4.  **Check the exact data the model sees:** Do not just open a zip file and look at a few examples. Put a breakpoint right before the model, and rebuild the tensor to see what the model really gets.
5.  **Know every post-training example:** Pre-training data is about volume, so some lower quality is fine. Post-training data is small and high quality, so at class scale you should read all of it by hand.
6.  **Users find what benchmarks miss:** Other people prompt models in ways the researcher never thinks of. Their failures should become a held-out eval set that shows what users really care about.
7.  **Simple things scale:** Complexity kills scale, and a design that wins at small compute may break at large compute. Test an architecture across sizes and compute budgets, not at one size.

## Detailed Notes

### How Rob Got Here [00:10-05:40]

*   **Who he is:** The host introduces Rob as a researcher at DeepMind. The host says Rob had no background in machine learning a few years ago. He also has no PhD, but he helped create Nano Banana with his team.
*   **The name in the captions:** The captions mishear his name at the start. This file uses the playlist title, which says Robert Riachi.
*   **Early work:** Rob did his undergrad at a school the captions write as "Waterlue," so the exact name is not clear. He then moved to the Bay Area and worked as a software engineer. He studied machine learning in his free time around 2016, but he did not like the software job.
*   **The roommate's push:** At about age 24 or 25, Rob thought a new software job looked dull and repetitive. His roommate Clive told him to do the most fun thing possible. Clive then talked him into teaching himself CUDA.
*   **Learning CUDA:** Rob worked part of the day from home and studied CUDA for the rest of the day. He kept doing this in the evenings too. He says he did not know then how valuable CUDA would be.
*   **A ray tracing project:** Rob found a book about building a ray tracing engine in C++. The captions do not give the exact title or author, but they say the author is a distinguished engineer at NVIDIA. Rob built the engine, found it slow, and rewrote it with CUDA kernels where he could.
*   **Super resolution on top:** He then ran the engine at lower resolution and lower frame rate. A GAN that he trained himself did super resolution on top of it. He says this worked much like DLSS does in games.
*   **Open source work:** Rob tried to make a small version of Google's PaLM model by reading the paper. The captions link this to nanoGPT, but they mishear some names around it. He also worked on making Whisper run in real time on Apple silicon, and he debugged performance in public GitHub threads.
*   **Joining DeepMind:** That work gave him confidence, and he started interviewing. He eventually joined DeepMind. He gives Clive a lot of credit for pushing him to learn a skill that made him valuable.

### From the Applied Team to Nano Banana [05:40-12:23]

*   **Two and a half years of models:** Rob says he has been at DeepMind for about two to two and a half years. He lists an image model series the captions write as "imagine 2 to imagine 4," plus Gemini native image, Nano Banana, and Nano Banana Pro. He also worked on world simulation and Omni, and he now works on code.
*   **He did not start as a researcher:** Rob joined the applied team, where people were patient with him. Researchers trained a model, and he might distill it or post-train it a little. Then he shipped it with a new capability or feature.
*   **Learning from researchers:** He spent time with strong diffusion researchers and learned through them. The captions mishear their names, so these notes do not guess them. When people left, Rob picked up their work, and that slowly moved him from distillation toward pre-training.
*   **The switch in his head:** Text-to-image and text-to-video were cool, and Midjourney felt new at the time. But Rob started to feel that this was not what people want. He did not want to keep re-prompting a model, and he wanted to change what he already had.
*   **Editing was split into pieces:** Before this, editing meant separate categories like style transfer and mask-based editing. Inpainting and outpainting were also their own categories. Rob wanted one model that could just understand the request.
*   **Use the language model:** Large language models had already learned from a huge amount of text. The question was whether that general knowledge could help media generation. Teams in Gemini were already trying this, so Rob brought in lessons from the media generation models.
*   **Capability over raw quality:** The focus was not the best possible image quality. The focus was how well the model generalizes. If the model has seen enough data, it should know which object you mean without a special training task for each case.
*   **A rough first launch:** They made image generation native inside the language model and focused on editing. Rob jokes that the name was something like "Gemini native image 2.5 flash preview." About a week later, OpenAI released its image model, and he says his team got completely beaten that week.
*   **Mixed reviews:** People were used to much higher image quality. His team had chosen capability over quality, and reviews were mixed. Rob says he might not make that same trade-off again, but he had only done research for about a year then.
*   **Nano Banana and Pro:** The team then pushed the same native image work much further. Nano Banana made the basic quality much better, and Nano Banana Pro improved all capabilities together. Rob says Pro beat the other models by a huge ELO jump, but he gives no number.
*   **Into Gemini pre-training:** Native image meant training image generation right inside the main model. That pulled Rob into Gemini pre-training, including Gemini 2.5 and Gemini 3. He says much of his work in the past year has been about how to pre-train at the frontier.

### Start With a Capability, Then Pick a Niche Eval [12:23-17:25]

*   **The class project:** The host asks Rob to pretend he is in the class with two weeks left. The final project is the one-person frontier lab. The idea is that the right tools and knowledge let one person scale themselves.
*   **Capability first:** Ten years ago, a builder started with a user journey and a product requirements doc. Rob starts with a different question. What capability would be good for humanity to have?
*   **Two styles of research:** The traditional style climbs accepted benchmarks and tries to be state of the art on them. The other style picks a frontier and keeps pushing it. Rob says both matter, but he prefers the second one.
*   **The Anthropic example:** Rob says Anthropic focused hard on code for a while. That looks obvious now, but it may not have looked obvious a year ago. They still did well on the benchmarks people were climbing, but code was the real bet.
*   **His own question:** Rob asks how much science fiction he can make real. That question decides what he works on.
*   **Pick your eval:** For a class project, first decide which eval you want to climb. It can be an existing eval like ARC, or it can be one you build yourself. A very niche eval is fine.
*   **Find the gap:** For each kind of model, there are only about three or four big models. You can learn where they are good and where they are bad. Then you build something that gives you an edge in one specific place.
*   **Think smaller than a startup:** A startup might try to be great at PDFs. One person should go even smaller, like one very specific PDF use case. Rob gives media generation for 35 millimeter film fans as another example.
*   **Expand later:** Chase the hyper-specific niche first. Broad expansion comes after you own that one thing.

### Data: Volume for Pre-training, Care for Post-training [17:25-19:56]

*   **Data is the hard part:** The host asks what to do without Google's data, like YouTube. Rob says data is fundamentally a challenge, and there are two kinds to think about.
*   **Pre-training data:** This data is high volume, and you accept lower quality to get that volume. Rob calls the model a large interpolation machine. You throw in as much data as you can, and the model learns to fit that distribution.
*   **What the model must figure out:** The model has to relate all the data points in some space. How it interpolates between points, or extrapolates outside them, is up to the model. Your job is to cover as much of the space that matters as you can.
*   **Post-training data:** This data should be really high quality. Rob keeps it simple here and means a supervised fine-tuning stage, not RL yet. Even with 3,000 examples, he would read all of them by hand.
*   **Checking data for real:** Checking data does not mean opening a zip file and looking at a few examples. It means looking at the bits that go right into the model. Put a breakpoint in Python at the end of your data pipeline.
*   **Rebuild the tensor:** Look at the float values and rebuild the tensor. Then ask whether it still looks like the data you imagined. For pre-training, you can subsample and spot check this way.
*   **At class scale:** You should know more or less every example in post-training. That knowledge pays off later when you try to explain a failure.

### Try It Yourself and Trace Failures to Data [19:56-25:41]

*   **State of the art changed:** About 15 years ago, a small group of researchers defined the golden benchmark. Today you put your model on Twitter and see what the public thinks. Your benchmark scores do not matter if people try the model and say it sucks.
*   **Let other people prompt it:** Try the model yourself, and ask classmates, friends, and family to try it too. It can be as simple as handing them your laptop. Rob says he is bad at prompting his own models because he is a better researcher than a prompt engineer.
*   **Users surprised him:** When the Gemini native image models came out, people on X were far more creative than he was. They did things he did not know the model could do. If you had asked him, he would have said no.
*   **Trace each failure to data:** Look at what the model does on your eval, and then attribute that behavior back to data. Either post-training did not refine it enough, or the model never saw this kind of thing in pre-training. There is no magic answer beyond doing this work carefully.
*   **Test middle stages:** Try the model right after pre-training, even if the output is not formatted well. A minimal fine-tuning stage for formatting can show whether the model can pick the skill up at all.
*   **Search your own data:** You can also run fuzzy searches over pre-training data for something like the eval example. Rob adds that you should not hack your evals. The point is to learn why the model cannot do the task.
*   **The host's two freebies:** If you get everyone in CS153 to try your project, you already have 500 users before launch. The class Discord also has about 6,000 members from four years of the class. Stanford itself has about 16,000 to 18,000 people, which Rob agrees is more access than he has for one project inside Google.
*   **Few people cared at first:** Rob says very few people cared when he first said he could edit images. People asked why he was doing that at all.

### Deployment Is a Feedback Loop [25:41-30:04]

*   **Nobody does deployment alone:** Many people keep a deployment alive, and you usually hear about infra only when it breaks. Rob keeps the simple version for students. Get it to users, collect feedback, and iterate.
*   **A pseudo RL loop:** Repeat that enough times and you become the agent in the loop. Real users are your environment, and you filter their data yourself before the next round of training.
*   **Google's advantage:** When Google announces a model, a bunch of people try it. The worst outcome is launching something that nobody cares about. At Google, everyone wants to give an opinion, and Rob says that is a gift.
*   **Two things you learn fast:** People are creative, so they will try to jailbreak your model in ways you could not think of. You also have to choose whether to accept hard feedback or ignore it.
*   **Turn complaints into an eval:** Take feedback at face value, because it is usually not a personal attack. Collect the failures into a new eval set, but do not hill climb that set directly. Spot check it now and then while you climb your other evals.
*   **Why that eval matters:** The held-out set measures how well you capture what users actually care about. If you are not capturing it, you should rethink everything you are climbing.
*   **How a small builder survives:** Big labs get more data as their user base grows, so the host asks how a student avoids getting eaten. Rob says to focus on your users. You can tell one person "I will fix that," then come back and say "try it now."
*   **Power users compound:** Rob is not a startup person, and he says so. Still, he thinks early loyalty lasts a long time. Those first users become power users, and companies pay a lot of money for expert power users like them.

### Advice: Become AI Native [30:04-32:15]

*   **There is no new CUDA:** The host asks what skill would make students invaluable today, the way CUDA helped Rob. Rob says he does not have an answer like "go learn CUDA." The skill now is using AI tools well.
*   **Build a learning loop:** You do not need 20 sub-agents running at all times. You need a loop that takes you from knowing nothing to knowing the bare minimum. From there, you move closer and closer to a subject matter expert.
*   **Jump in first:** Many smart people want to learn everything before they build. Rob has the opposite philosophy. Jump in, go breadth first, and go deep when you need to.
*   **Agency is the point:** With the right tools, you do not have to understand everything first. The mental model to build is simple. Whatever is in front of me, I can teach myself to get past it.

### Pixel Space or Abstract Representation [32:15-35:14]

*   **It depends on compute:** A student asks whether models should use pixel space or a more abstract representation. In a compute-finite world, Rob would choose the abstract representation. A model may not need the texture of a chair to know it is a chair.
*   **Why abstract helps:** Simple representations are easier to learn. The model does not spend FLOPs on texture and high frequency detail. It may pick things up faster that way.
*   **With infinite compute, model everything:** Rob does not think one choice is right and the other is wrong. Humans do use texture when we interact with the world. If he had enough compute and time, he would model that too.
*   **The task decides:** If you only measure whether a robot can pick up a water bottle, texture is noise. But a robot that does your laundry should know the fabric it is holding. A lab robot moving balls does not need any of that.
*   **The question behind the question:** The transcript only keeps part of this exchange, so the person Rob agrees with is not named clearly. His answer still stands on its own. Detail is noise for one task and signal for another.

### Experts, Safety, and Second-Order Effects [35:14-40:11]

*   **Not just philosophers:** A student asks about philosophers at frontier labs, and Rob says he did not know about the DeepMind hire in the question. He would not stop at philosophy. If the goal is superintelligence, experts from almost every field should be in the room.
*   **Defer to experts:** Rob says he is not the smartest person in chemistry, so he should ask an expert. The same goes for hard questions about what happens after AGI.
*   **The wrong eval problem:** The host points out a real risk. If you pick the wrong eval, the technology may evolve to hit it anyway. By the time second and third order effects are clear, it may be too late.
*   **Work with safety experts early:** Rob relies on subject matter experts in safety and societal impact. He talks with them very early in training, not at the end. They help him see what to watch for in the data and in model behavior.
*   **Researchers have a narrow view:** Researchers know how to build something and climb evals. Second order effects need long talks with experts and long periods of thought. Research timelines are very compressed right now, so those two needs conflict.
*   **Split focus is worth less:** That conflict is why labs should hire people who think about impact all the time. An expert who says "we should not do X" is worth more than Rob splitting his own focus.

### RL and Real-Time Media [40:11-44:17]

*   **RL is central now:** Rob calls RL one of the most important parts of the pipeline. He says this is no secret to researchers in the field. Arguably, many labs now put as much compute into post-training and RL as into pre-training.
*   **What RL buys you:** You do not need the exact data for the distribution you want. The model can explore an environment and pick things up instead.
*   **What RL costs you:** The model may learn to cheat and game your metrics and benchmarks. Your environments may also be too narrow to teach anything new. Rob still ranks RL just behind pre-training in importance.
*   **Real time is very hard:** DeepMind has Genie for real time interaction and environment generation. Rob thinks labs will get there, probably before the end of the year. The transcript does not say which year or what exact bar he means.
*   **What real time means:** You must generate frames faster than the user can perceive them. If the user presses a key and moves in a world, you must generate that world fast enough, or ahead of them.
*   **Media is not text:** Text can stream back token by token, and it feels real time. A 1080p frame needs far more tokens. If frames buffer, the video just looks laggy.
*   **The serving trade-off:** The best model may be bigger, trained on more data, and too expensive to serve. You need a sweet spot. The model must be servable and still good enough that people want to use it.

### Omni, Science, and Energy [44:17-46:56]

*   **Science first:** Part of this question is missing from the transcript, but Rob's answer is about DeepMind's long-term position. Years of work gave the lab a lot of aggregated data. He calls AlphaFold a good example of what is to come.
*   **One architecture for many fields:** Give experts a language model that scales, and they can plug their data into it. The architecture takes anything in and does anything out. Each field can then model the distribution it cares about.
*   **Omni at its core:** Omni looks like video editing and video generation. At its core, Rob says you can do anything to anything. The same approach could serve biology, chemistry, or video.
*   **The next one to two years:** Rob thinks this direction will accelerate fast over the next one to two years.
*   **If he could do anything:** Asked what he would do for fun, Rob jokes that he is at his desk 18 hours a day. His real answer is energy. He wants energy to be cheaper and available to everyone, as a step toward abundance and even a Type Two civilization.

### Build What Scales, Not What Just Works [46:56-51:06]

*   **The frontier lab lesson:** Outside a frontier lab, you ask how to make something that works. Inside one, you ask how to make something that scales. Rob says these are very different questions.
*   **IsoFLOP wins can mislead:** In the short term, you stack compute efficiency wins. For a fixed FLOP budget, you want your eval to go up. But that test only tells you what happens in a narrow compute regime.
*   **Think about future compute:** If you build a world model, ask what you should do as compute keeps growing. Simple things scale best. Complex things break down when the model gets bigger and trains longer.
*   **Debugging at scale is hard:** At a huge compute budget, you cannot afford a mistake. You also cannot just rerun the run to find the bug. Bisecting which part of the network broke is really hard.
*   **Architecture matters less than scale:** Every lab does something slightly similar and slightly different. The core question is whether you have something that scales. Make it bigger under one design rule, add FLOPs, and look at the trend.
*   **Test across sizes:** Rob points to the Chinchilla paper for this way of thinking. Do not test an architecture at one size. Test it across sizes and across FLOP budgets.
*   **Serving-bound versus FLOP-bound:** Your constraint changes the right choice. If you only have some B200 or B300 chips for a month, train the biggest model you can on the most data you can. If you must serve real users at a set QPS, train a smaller model for longer instead.
*   **The rule for world models:** If world models will be huge and train on massive compute, pick the design that scales most. That is generally the best architectural choice.

### The Researcher After Superintelligence [51:06-52:49]

*   **He is optimistic:** Many researchers feel pessimistic about their role after superintelligence. Rob thinks it will be awesome. Researchers will work with the model more, not less.
*   **You still steer:** A car can keep getting better and even gain autopilot. You still tell it where to go. Even superintelligence needs someone to guide it toward a novel breakthrough.
*   **Passion does the guiding:** Guiding comes from caring about a field or a new frontier. The role shifts from writing code to iterating with the model on work that matters to you.
*   **His closing advice:** Figure out what is meaningful to you. Learn how to use these tools. In the meantime, learn how to do good research.



