---
type: Lecture Notes
title: "Advanced 2D and 3D Plotting with Surface, Contour, and Iso-Surfaces"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "32"
video: https://youtube.com/watch?v=HOl3-TSbgKM
tags: [matplotlib, mplot3d, surface-plot, contour-plot, subplots, iso-surfaces, transparency, visualization]
timestamp: 2026-07-05T00:00:00Z
---

# Advanced 2D and 3D Plotting with Surface, Contour, and Iso-Surfaces

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=HOl3-TSbgKM)

## TL;DR
This lecture moves beyond basic plotting to publication-quality visualization techniques in Matplotlib. It shows how to combine a 3D surface plot with a contour plot in a single figure — lifting the surface upward so it does not sit on top of the contour, then relabeling the axes and ticks to match the shifted coordinates — and how to use transparency (`alpha`) to see through a surface. It then discusses visualizing truly 3D (4D) functions with iso-surfaces and cutting planes, noting that Matplotlib's out-of-the-box 3D iso-surface support is poor and that external tools like ParaView are often needed.

## Key Takeaways
- Combining a 3D surface with an underlying contour conveys far more information than either alone: the surface shows overall structure while the contour reveals where constant-amplitude solutions lie.
- To keep a surface from sitting directly on top of its zero-level contour, add a constant (e.g., `u + 2`) to lift the whole surface up, creating an artificial vertical separation.
- Lifting the surface makes the axis labels wrong, so you must overwrite the axis labels and tick labels (e.g., relabel ticks to `-1 0 1` from `-L` to `L`) to reflect the new coordinate system.
- Fine controls — overwriting X/Y/Z labels (including LaTeX), setting font size, and choosing the view angle — are what elevate a plot from default output to something publishable in a paper.
- Subplots are laid out with codes like `221` (two rows, two columns, first plot), and a 3D panel is requested with a `projection='3d'`-style setting.
- The `alpha` parameter (0 to 1) sets transparency; a value like 0.7 makes a surface semi-transparent so you can see through it, while fully transparent shows too much information.
- Truly 3D functions f(x,y,z) are effectively 4D and are visualized with iso-surfaces (surfaces of constant amplitude) or cutting planes/slices.
- Matplotlib's built-in 3D iso-surface capabilities are quite poor; the instructor used MATLAB (`isosurface`, `slice`) for these, and recommends external packages like ParaView for professional 3D flow visualization.

## Detailed Notes

### From Basic to Advanced Visualization [00:06-01:59]
The lecture builds on the previous one, which covered basic structure, labeling X and Y axes, legends, and annotation [00:06]. The goal here is more advanced tricks to improve visualization [00:25]. The running example is a spiral wave visualized as a combination of a 3D surface with the contour underneath it, giving much more information than either alone [00:47]. From 3D the surface shows the basic structure, while the contour reveals where the constant-amplitude solutions are and what their structure looks like [01:01]. Showing only the contour, or only the surface, would each miss information, so combining them is preferable [01:12]. Because a surface plotted at its natural height sits right on top of the contour and hides it, the instructor lifted the entire plot up by two z-values and then relabeled the axes so that what reads as "negative one" is negative one in the new lifted coordinate system [01:24].

### Building the Combined Surface-and-Contour Subplot [01:59-05:03]
The second panel is the same figure but slightly transparent on top, letting you see through and underneath the spiral for a richer representation, with X and Y labels overwritten and LaTeX added for a professional, publication-ready look [01:59]. To build it, you start with the basic plotting and set up subplots: `221` means two rows, two columns, first plot, and that first panel uses a 3D projection combining a surface and a contour [02:50]. The surface is lifted by plotting `u + 2` instead of `u`, adding two to the entire function so it rises off the bottom, while the contour stays at the zero level set (height z equals zero) [03:08]. Because the surface is lifted by two, the axis labels are now wrong and must be overwritten: the X, Y, and Z axis labels are each replaced (e.g., running from `-L` to `L` with zero in the middle), and the X ticks (originally `0 1 2 3`) are overwritten to read `-1 0 1` [03:44]. Font size and view angle are also chosen to make the figure look good [04:26]. These techniques take a plot to another level; nice plots make a great first impression and convey information much better [04:53].

### Adding Transparency with Alpha [05:06-06:18]
The only difference between the first and second panels is a single command setting `alpha` to 0.7 [05:06]. Alpha is a value between zero and one controlling transparency — zero is completely transparent, one completely non-transparent [05:11]. A value of 0.7 makes the surface somewhat but not fully transparent; making it fully transparent shows too much information, so a semi-transparent look is preferred [05:25]. With the solid version you cannot see inside the spiral wave, while the semi-transparent version lets you see the rest of the spiral through it [05:42]. Adjusting alpha lets you tune how much of the underlying data is revealed, giving the richest representation possible [06:01].

### Visualizing 3D Functions with Iso-Surfaces [06:18-08:54]
Visualizing in 3D is harder because a function f(x,y,z) has X, Y, and Z directions plus a fourth dimension — the value of the function [06:18]. One approach is iso-surfaces: surfaces of constant amplitude [06:35]. The example is an "egg carton" made of sinusoidal (cosine) functions in x, y, and z on the domain -3 to 3 [06:40]. In fairness, these plots were done in MATLAB because Python's 3D iso-surface capabilities are still quite poor; extra software outside the standard Matplotlib library exists but does not work well, and some tools online are free and some are not [06:54]. A single iso-surface shows one shell, and multiple iso-surfaces (shown without color inversion, directly from MATLAB) reveal nested shells that give a good idea of the surface's structure [08:02]. Iso-surfaces of constant amplitude are one of the best ways to visualize 3D data — for example, high-dimensional fluid flows are often visualized with iso-surfaces of constant velocity values [08:19].

### Cutting Planes and External 3D Tools [08:54-10:31]
The same iso-surface data can be visualized with cutting planes across it instead of surfaces — taking certain planes through the object, shown with and without a grid [08:54]. This was done in MATLAB using a slice command, which plots different slices through the essentially 4D object [09:06]. Once you get into visualization of truly 3D domains (XYZ plus a value), you may want to move out of Python; extras are available on the internet, but standard Matplotlib does not offer many good options [09:31]. A professional package like ParaView allows beautiful visualizations of 3D flows, though it is outside the Python framework [09:53]. The bottom line is that Matplotlib has little strong built-in 3D plotting support, so you will have to look elsewhere and do some homework to find the best tool for your application [10:17].
