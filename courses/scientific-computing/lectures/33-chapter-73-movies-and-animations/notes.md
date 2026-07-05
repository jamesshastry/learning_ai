---
type: Lecture Notes
title: "Making Movies and Animations in Python with Matplotlib"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "33"
video: https://youtube.com/watch?v=0QvQwkMHf4U
tags: [animations, movies, matplotlib, funcanimation, frames, savefig, animated-gif, pillow]
timestamp: 2026-07-05T00:00:00Z
---

# Making Movies and Animations in Python with Matplotlib

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=0QvQwkMHf4U)

## TL;DR
Movies and animations are a powerful way to convey the dynamics of time-dependent data and simulations that a single static image cannot capture. This lecture demonstrates one workflow in Python — using Matplotlib's `FuncAnimation` feature together with PIL/Pillow — to render each time step of a spiral wave as a PNG frame, then append those frames into an animated GIF. The instructor stresses that this is only one of many ways to make movies and that the "best" file format and architecture change frequently over time.

## Key Takeaways
- Animations show dynamics that a static image cannot: a single snapshot can only capture one moment, whereas a movie reveals how the data or computation evolves over time.
- A movie is fundamentally a sequence of snapshots at different time points, appended together into a playable movie structure.
- The demonstrated approach imports the `animation` / function animation feature from Matplotlib and PIL (Pillow) from `image` as the two core tools for creating and appending frames.
- The example builds an XY domain with a mesh grid, then loops over a fixed number of frames (30), advancing a spiral wave by a time step delta-t on each frame (indexed by `J` as the time variable).
- Each frame sets up a figure (figure size, colormap, and a title that includes the frame number), then writes a PNG into a `movie` directory using `savefig`, closing the figure afterward.
- After writing each PNG, the frame is appended one at a time; once all 30 frames are appended the result is an animated GIF that can be played back.
- The instructor emphasizes that movie file formats (MPEG, AVI, etc.) and best-practice architectures change frequently, so you should query tools like Claude or ChatGPT for the current best way to make movies.
- Effort spent making a beautiful figure is reused frame-by-frame, so it is worthwhile to invest in nice graphics since that work repeats across every frame.

## Detailed Notes

### Why Animations Matter for Scientific Computing [00:06-01:22]
The lecture closes out the visualization chapter by showing how to make movies and animations, framed as a great way to show off interesting features of data or aspects of computations [00:06]. The instructor emphasizes that animations help with learning and understanding what is going on with data or computations [00:28]. A spiral wave example illustrates the point: its rotating dynamics are very difficult to convey with a static image because a single snapshot only shows one moment, whereas an animation reveals the motion [00:43]. Such graphical illustrations are useful in slide decks and, especially in upcoming scientific computing sections, provide a way to represent the dynamics of what is being shown. Producing this requires making an animation from a series of snapshots at different time points appended into a movie structure [01:19].

### Tools: FuncAnimation and PIL [01:22-02:18]
The instructor notes there are many ways to make movies and that this is only one of them — querying Claude or ChatGPT will surface many alternatives [01:34]. The demonstrated approach comes from Matplotlib, using its animation feature and importing function animation [01:49]. It also imports PIL from image [02:01]. These two tools are used to create snapshots of a movie and append them together into what becomes a little AVI-style film [02:04].

### Setting Up the Data and Frames [02:18-03:16]
First, data is made by defining an XY domain and meshgridding it, described as a simple step [02:18]. Next, the number of frames is defined — the loop will run 30 times to produce 30 frames [02:25]. Each frame is the spiral wave advanced by a time step delta-t into the future, so across 30 frames the spiral wave appears at successive time points [02:36]. The time variable is added via `J`, which represents time; the loop runs from `J` equals 1 to 30, taking 30 steps to build the movie [03:02].

### Building Each Frame [03:16-04:20]
For each frame, a figure is created with a chosen figure size and a colormap [03:19]. A title is set that includes the frame number, so the displayed frame number updates as the loop progresses [03:29]. The frame is then plotted and written to a file with the `savefig` command into a directory called `movie` that the user creates [03:40]. Each frame is written as a PNG — at time zero the solution is plotted to a PNG movie frame, and as the loop advances one delta-t each iteration produces the next PNG frame, up to 30 frames [03:53]. After each figure is made it is closed [04:14].

### Appending Frames into a GIF [04:20-05:12]
After closing each figure, the `image` command is used to append that frame to the movie, adding the next frame on each pass [04:20]. This mirrors making a movie frame-by-frame: you dictate which frames are made, and the loop produces 30 frames that get appended together [04:28]. Once all frames are appended, the process is done and the result can be played back as an animated GIF [04:43]. What the viewer sees is an animated GIF where each of the 30 frames is a snapshot of a mathematical expression glued together and appended [04:58]. This is the basic command structure for the technique [05:10].

### Caveats and Closing Advice [05:12-07:14]
The instructor re-emphasizes that this is only one way to make a movie and that there are many ways in Python [05:12]. In his experience, the movie file architecture is one of the things that changes the most over time, as formats (MPEG, AVI, etc.) keep evolving to improve quality and compression [05:20]. He advises staying on the lookout for the best current approach and querying Claude or GPT for the best way to make a movie, expecting the answer to change significantly within a year or two [05:44]. Despite this, the technique is very powerful for representing dynamics [06:05]. He notes that all the effort spent making a beautiful figure is reused from frame to frame, so it is worth investing in nice graphics [06:33]. Movies and animations are the final piece of the visualization chapter; good animations make it much easier to convey ideas to others because they can see the results of the computation or data directly [06:44].
