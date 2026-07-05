---
type: Lecture Notes
title: "Data Visualization with Matplotlib: Building Professional Plots"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "31"
video: https://youtube.com/watch?v=fgGaRuQrCys
tags: [visualization, matplotlib, subplots, latex-labels, surface-plots, contour-plots, colormaps, annotations]
timestamp: 2026-07-05T00:00:00Z
---

# Data Visualization with Matplotlib: Building Professional Plots

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=fgGaRuQrCys)

## TL;DR
Visualization is one of the most practical skills in scientific computing because graphics are the primary way you communicate computational results to others. The default plotting settings in Matplotlib are almost never good enough for a paper or report, so this lecture shows how to control fonts, line widths, colors, ticks, LaTeX labels, legends, and annotations to build professional 2D plots, and then extends to 3D visualization of 2D functions using surface, contour, wireframe, and pseudocolor plots with configurable colormaps and transparency.

## Key Takeaways
- Graphics are the most important form of communication to colleagues; a great result paired with a terrible graphic wastes the work, so you should always spend time making good plots.
- Default plotting settings are typically not good enough for publications — line widths and font sizes are too small, so you must customize them with a few simple commands.
- Matplotlib is imported (as `plot` here), a domain is built with a linspace of points, and functions are plotted on top of that domain.
- Professional 2D plots layer on extra features: titles with adjustable font size, custom tick positions with overwritten labels, legends, LaTeX (via dollar signs) for math and Greek letters, controllable line widths, and annotations with labeled arrows.
- Custom tick labels let you overwrite numeric values with symbols (e.g. writing `-L` to `L` instead of `-10` to `10`), which stays correct even if you rerun with a different domain size.
- A 2D function `f(x, y)` requires a 3D framework to plot (x, y on the base and the function value on the z-axis); a mesh grid discretizes the x and y directions before plotting.
- The same 2D surface can be rendered many ways — surface plot, surface with a contour projection below, filled contours (`contourf`), wireframe, and top-view pseudocolor (`pcolor`) — chosen based on style, whether output is color or black-and-white, and data density.
- Colormaps (cool-warm, hot, HSV, grayscale, single-color), transparency/see-through settings, color bars, and export formats (PDF, PostScript, EPS, JPEG) all give flexibility for the final graphic.

## Detailed Notes

### Why Visualization Matters [00:06-02:06]
The lecture opens by framing visualization as one of the most practical topics: once you have done a computation, you convey the information to other people through some form of visualization, so building good visuals is an important skill [00:15]. Python offers many tools for professional-looking graphics, but the standard plotting functions rarely produce high-enough quality on their own [00:28]. To get a professional look you must play with font sizes, line widths, colors, and everything else [00:38]. As a starting example, two functions are chosen — a cosine and a sine times an exponential (`f` and `g`) — and the point is made that the raw default picture is simply not professional enough to show in a paper [01:14]. Visual communication is stressed as one of the most important things you do after finishing a computation [01:59].

### Anatomy of a Professional Plot [02:06-03:56]
A "nice" target plot is shown with all the extra features called out. It uses a subplot style with a title on the axis [02:22], a y-axis overwritten with custom min and max [02:28], custom tick marks going from `-L` to `L` [02:35], a legend [02:45], and LaTeX rendered directly in the figure (e.g. Greek characters and spaced expressions) [02:48]. It also demonstrates controllable line widths per plot and annotations — an arrow with a label [03:01]. The advice is to build your own set of notebooks with high-quality graphics you can reuse, because you should never just use the default settings: line widths and font sizes are not good enough by default, but everything can be controlled with a few simple commands [03:35]. Investing time in good plots pays off down the road [03:47].

### Building the 2D Plot: Subplots, Titles, and Fonts [03:56-05:27]
The plotting is structured with a `subplot` command such as `211`, meaning two rows, one column, first plot [04:04]. Inside each plot you supply the x and y data and pick a color (the shown colors are inverted, so magenta-on-black came from a white/black background) and label each curve, e.g. `f(x)` and `g(x)` [04:24]. Wrapping labels in dollar signs turns them into LaTeX versions [04:29]. A title is given for the first plot, and again dollar signs make its contents LaTeX — the best way to produce Greek characters or mathematical expressions [04:46]. You can also specify the font size (e.g. 12), which matters because the same plot may appear in a single-column or double-column report, so you tune the text size to fit [05:01].

### Custom Ticks and LaTeX Axis Labels [05:27-07:07]
Beyond the basics, you can set the x-ticks and y-ticks to control exactly where the ticks appear, and then overwrite them with whatever you want [05:36]. For example, where `-10` sits you can display `-L`, where `7.5` sits you can leave it blank, and where `-5` sits you can show `-5` [05:45]. This is important for highlighting information: expressing the domain from `-L` to `L` (with `L = 10`) means that if you later change 10 to 12 or 20, the label still reads `L` to `L` and remains correct [06:16]. The same applies to x-labels and y-labels, and LaTeX commands can be put directly into the x-label inside dollar signs [06:36]. LaTeX is the best way to represent mathematical formulas, Greek letters, and similar expressions, and plain text simply will not look as good [06:50].

### Annotations, Saving, and Reusable Routines [07:07-08:45]
The annotation feature is added via an `annotate` function that lets you prescribe where the arrow starts, where it ends, and what text to place, and you can specify the arrow's line width [07:18]. This turns a very basic plot into something much nicer — for example an arrow pointing to and labeling the cosine curve [07:42]. When done, the figure can be saved as a PDF, PostScript, encapsulated PostScript, or JPEG [08:01]. The workflow of plot, show, and save is standard, and because graphics are the most important form of communication to colleagues, you should spend the time on them — there is nothing worse than a bad graphic behind an amazing result [08:17]. Building out nice plotting routines lets you reuse them across your whole workflow [08:32].

### Moving to 3D: Plotting 2D Functions [08:45-10:19]
The discussion moves from 2D (x-y) plots to three-dimensional graphics, where x and y are the base directions and z is the value of the function being plotted [08:52]. It is not truly a third independent direction — z is just the value of `f` at each x and y position — so a 2D function requires a 3D framework to plot, which already makes plotting more complex [09:23]. In general a 2D function needs 3D and a 3D function would need 4D, which is very challenging, so nice 2D slices of data are about the best that can be done [09:40]. Several rendering options are previewed: a single surface plot, a surface plot with a contour beneath it, filled contours across the surface, and a wireframe — the choice depending on preferred style and whether printing is in color or black and white [09:53].

### Surface, Contour, and Wireframe Plots [10:19-14:44]
A function is defined over discretized x and y directions turned into a mesh grid — here a spiral wave [10:22]. Four subplots are laid out in one figure with a chosen figure size, where `add_plot` arguments like `2,2,1` mean number of rows, number of columns, and which plot [10:52]. For 3D you must set the projection to 3D or it will not build the projection [11:14]. The first subplot is a surface plot: you give the x-coordinates, y-coordinates, and the function value, plus a colormap such as cool-warm (many options exist: hot, HSV, etc.) [11:22]. Here the x, y, and z axes are removed to show the plot by itself, though they could be added back [11:55]. The second subplot overlays a surface plot with a contour plot below it, showing contour lines of constant amplitude colored by height, with a shared colormap [12:17]. The third subplot uses `contourf`, plotting filled contours at different constant levels — the same data in a different representational framework [13:10]. The fourth is a wireframe (a mesh over the surface), which is nice for black-and-white printing and works well with a limited number of points, but becomes too dense to see through when there are many points [13:46].

### Top-View Pseudocolor, Colormaps, and Transparency [14:44-17:33]
The surface can also be shown from a top (contour) view [14:44]. Plotting the contour with grid lines in x and y shows the discretization, while an interpolated setting smooths over and hides the grid lines, which is often a very nice representation of the data [14:55]. The `pcolor` command takes the x, y, and value; you can set edge colors (e.g. black, appearing white under color inversion), line width, and colormap [15:15]. The default `pcolor` gives a smoothed version with no edge color, and you add an edge color only if you want the edges visible [15:45]. A color bar can be added so viewers can map colors to actual values [16:10]. Different colormaps are demonstrated: a single all-red color, a height-colored map (hot white/yellow at top, cold black at bottom), and a grayscale version [16:25]. Surfaces can also be made partially see-through, letting you view what is behind the surface — sometimes helpful, sometimes just clutter, so it depends on the plot you are trying to make [16:53].

### More Options and Closing Advice [17:33-19:34]
Additional examples include a wireframe drawn around a function with x, time, and height axes, shown as both a wireframe and a surface [17:33]. The wireframe command takes the x positions, y positions, and height, and again the wireframe is not great with too many y-slices but is fine when the count is brought down; the number plotted is controllable [17:57]. The surface projection is produced with the surface command [18:22]. The overall lesson: the more complex the data, the more you must think about how to represent and plot it [18:32]. The lecture closes by urging students to plot as much as possible — plotting conveys a lot of information to yourself and is how you present findings to classmates and in reports; if you do not represent the data well, people will not understand it, so spending time on nice graphics makes a big difference [18:44].
