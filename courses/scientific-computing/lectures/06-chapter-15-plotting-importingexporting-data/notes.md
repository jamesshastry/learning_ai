---
type: Lecture Notes
title: "Plotting and Importing/Exporting Data in Python with Matplotlib"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "06"
video: https://youtube.com/watch?v=MTtyQYf5Tk8
tags: [plotting, matplotlib, linspace, subplots, legends, np-save-load, pickle, savefig]
timestamp: 2026-07-05T00:00:00Z
---

# Plotting and Importing/Exporting Data in Python with Matplotlib

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=MTtyQYf5Tk8)

## TL;DR
Plotting is the single most important thing you do while writing scientific code — always plot your results as a sanity check to catch mistakes immediately. This lecture covers basic plotting with Matplotlib (imported as `plt`), building nicer graphs with colors, symbols, line styles, axis labels, titles, legends, and subplots, and then shows how to save and reload work using `np.save`/`np.load`, pickle files, saving in loops, and exporting figures with `savefig` in formats like PDF and PNG.

## Key Takeaways
- Plot everything: it costs almost nothing and lets you immediately see whether your code is at least in the right ballpark, though it does not guarantee correctness.
- Matplotlib is imported as `plt` (from `matplotlib.pyplot`), and `plt.plot(x, y)` simply plots the X points versus the Y points.
- `np.linspace(start, stop, N)` lets you choose exactly how many points to chop an interval into, complementing `np.arange`'s step-based approach.
- Successive plots are drawn in different default colors (blue, orange, green), and Matplotlib "connects the dots" between data points, which can be misleading with few points.
- You can control appearance with format strings combining a color and a symbol (e.g., green star, magenta dotted line with circles) plus line styles (solid, dashed, dash-dot, none).
- Graphs are made professional with `plt.xlabel`, `plt.ylabel`, `plt.title`, and a legend whose position (north, south, east, west, inside or outside the box) you control to avoid covering data.
- Subplots are created with `subplots` and a code like `311` meaning three rows, one column, first picture; the layout digits must be consistent across the subplots.
- Data is saved and reloaded with `np.save`/`np.load` for arrays, or with pickle files that bundle many arrays (via a dictionary) into one file; figures are exported with `savefig` as PDF, PNG, JPEG, TIFF, or EPS.

## Detailed Notes

### Why Plotting Matters [00:09-01:19]
The lecture rounds out the introductory material by covering plotting, importing/exporting data, and saving files [00:09]. Plotting is framed as one of the most important things you do when writing code, because you want to really see everything [00:15]. The guidance is to "plot everything" — it doesn't cost much, and plotting normally shows you immediately whether you did something right or wrong, so you should always plot your results as a sanity check [00:44]. Plotting confirms things look at least right or in the ballpark, but it does not guarantee correctness since small mistakes or debugging issues can remain; still, it gets the big things out of the way [01:01].

### Basic Plotting with Matplotlib [01:19-03:14]
Plotting is simple: you bring in the standard imports for a Python notebook — NumPy and `matplotlib.pyplot` imported as `plt`, so `plt` is the command used to plot vectors and matrices [01:19]. Plot works about how you'd expect: `plt.plot(x, y)` plots the X points versus the Y points, which is all plotting means [01:48]. Three functions are made up as examples: `x` is a range from -10 to 10 in steps of 0.1 (giving many points) plotted with the sine function [02:11]; `x2` is just four points plotted with sine [02:30]; and `x3` uses the linear space command [02:42]. `np.linspace` goes from -10 to 10 in 64 points, and what's nice is it lets you decide how to chop up an interval — e.g., 0 to 20 in 100 points is just `linspace(0, 20, 100)` [02:45]. All three functions are plotted together [03:09].

### Default Plot Behavior and Colors [03:14-03:58]
With no customization, `Y3 = X3 * sin(X3)` shows up as the green curve [03:21]. When you plot sequentially, plots appear in different colors — the first is blue, the second orange, and the third green [03:28]. The orange curve doesn't look like a sine function because it is connecting the dots: given only four points, Matplotlib draws straight lines between all four points [03:37]. This connect-the-dots behavior can be misleading, motivating better plotting choices [03:53].

### Making Nicer Plots: Colors, Symbols, and Markers [03:58-05:35]
To improve plots, all three functions are plotted in one command with format specifiers: after each `x, y` pair, a string like green star sets the color (G) and the marker (star), plotting a little asterisk in green at those positions [04:00]. Another series (`X3 Y3`) is drawn as magenta with dots and a dotted line [04:30]. The result gives more sophistication: the blue is plain `sin(x)`, the green dots mark the four data locations (1, 2, 3, 4), and the third series plots a circle dot on the data with a dotted magenta line between them [04:41]. These choices make plots nicer, more interpretable, and disambiguate which series is which, and you can remember the colors because you specified them ahead of time [05:19].

### Labels, Titles, and Legends [05:35-08:20]
Beyond markers you can add axis labels: `plt.xlabel` for X values, `plt.ylabel` for Y values, and a title such as "example graph" [05:43]. A legend is made by giving each dataset a label in its plot command (data set one, two, three) and then calling the legend command, producing a graph with an X axis, Y axis, title, and legend [05:59]. Making nice plots is step one in being more professional than just printing whatever the screen outputs — you want graphs people can understand quickly [06:29]. There are many line styles (solid, dashed, dash-dot, no line), colors, and symbols (dot, circle, X, and more) to build a richer graph [07:00]. The legend can also be positioned — north, south, east, west, inside or outside the plot box — so it doesn't cover up critical data [07:43].

### Subplots [08:20-09:52]
Subplots let you arrange multiple graphs. You define a figure with `subplots`, and a code like `311` means three rows, one column, first picture [08:20]. Moving to the next subplot uses `312` (three rows, one column, second figure), and these must be consistent — you can't mix `311` with `322` [08:52]. The third figure is `313` [09:06]. The result plots the series in a column format across three separate subfigures rather than overlaying them, and you can make rows, columns, or grids (e.g., three rows and two columns) simply by specifying the layout [09:11]. More advanced 2D/3D plotting is deferred to later lectures [09:48].

### Importing and Exporting Data: np.save, np.load, and Pickle [09:52-13:31]
After computing something like a data matrix `a`, you can save it as a NumPy array with `np.save` to a file and call it back later, so a long computation need not be rerun — `np.load` reads it back in [10:07]. For bundling more data, pickle files act like organizational "closets" holding many arrays in one file that you can carry around and unpack [11:06]. The workflow is `import pickle`, build a data dictionary (array1 = X1, array2 = X2, array3 = X3), then serialize (dump) the dictionary to a `.pickle` file with `open` [11:37]. You can also deserialize the dictionary back from the pickle file — one operation loads the data, the other creates the file [12:04]. With `pickle.load` you bring the entire file back and pull out the pieces you need [12:28], accessing entries like `loaded_data_dictionary['array1']` and renaming them (e.g., y1, y2, y3 from X1, X2, X3) [12:48].

### Saving Files in Loops and Exporting Figures [13:31-16:26]
You can save files inside a loop: iterating over `range(1, 6)`, you make some data and save each file with a name that embeds the loop number, producing files like `loop_number_1.npy`, `loop_number_2.npy`, and so on — a flexible way to save many datasets with distinct names [13:31]. Plots are saved most easily by exporting to PDF with `savefig` — given a figure that's up, `plt.savefig` writes it out as a PDF [14:34]. This too can be done in a loop to generate and save many figures with different parameter values, for example saving them as PNGs at a specified resolution [14:59]. Figures can be exported in many formats — PDF, JPEG, TIFF, PNG, EPS — depending on your needs, just by specifying the output [15:20]. The takeaway is to make nice plot output files and to export/import your data so you don't always have to rerun the notebook, saving as pickle files or NumPy arrays; all the code is available on the accompanying GitHub site to play with [15:37].
