---
type: Lecture Notes
title: "Neural Network Time-Steppers: Learning Dynamics from Data"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "43"
video: https://youtube.com/watch?v=NRH7SoFX4ng
tags: [neural-network-time-stepper, lorenz-system, feed-forward-network, pytorch, data-driven-modeling, equation-free, unrolling, chaotic-dynamics]
timestamp: 2026-07-05T00:00:00Z
---

# Neural Network Time-Steppers: Learning Dynamics from Data

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=NRH7SoFX4ng)

## TL;DR
This lecture trains a feed-forward neural network to act as a time-stepper for a dynamical system — learning a map that takes the state at time t to the state at time t plus delta t, exactly the job normally done by a Runge-Kutta numerical integrator. Using trajectory data from the chaotic Lorenz system, the network learns the update rule purely from input/output pairs without ever seeing the governing equations. Once trained, the network is unrolled (fed its own output back as input) to march an unseen initial condition forward in time, tracking the true solution well and reproducing the qualitative behavior of the Lorenz system.

## Key Takeaways
- The task is not classification but regression: learn a map f (a neural network) from the solution at t_n to the solution at t_{n+1}, where the weights theta play the role of curve-fit parameters — "always, always it's curve fitting."
- A neural time-stepper emulates what numerical steppers (Taylor-series / Runge-Kutta based) already do, but is data-driven: it only needs trajectory data in steps of delta t, not the underlying differential equation.
- The Lorenz equations — a 3x3 system of ODEs with chaotic behavior — serve as the model; training data is 100 trajectories from random initial conditions, each run from t=0 to t=8 in steps of 0.01 (about 8,000 time points, 3 components each).
- Data is organized into input/output pairs: input is the state at time t, output is the state at t plus delta t, collected across all trajectories and time steps into one training set.
- The architecture is a simple feed-forward network with a 3-dimensional input (X, Y, Z), several customizable hidden layers with chosen activation functions, and a 3-dimensional output (X, Y, Z at the next time step); training uses PyTorch with epochs, a batch size, and gradient descent.
- Prediction works by unrolling: feed the initial condition to get x1, feed x1 back to get x2, and so on, producing a full future-state trajectory from a single starting point.
- On a held-out test initial condition, the network's dotted-line prediction tracks the true (OD solver) solid line well before eventually diverging — expected for a chaotic system — yet both keep behaving like the Lorenz system, and the unroll stays fairly stable.
- The trained model is "equation free": it never had access to the Lorenz equations, so the same idea lets you build predictive models from sensor data alone when governing equations are unknown; here the work is interpolation (fixed Lorenz parameters), not extrapolation.

## Detailed Notes

### From Curve Fitting to Learning Dynamics [00:08-01:29]
The lecture returns to training neural networks, moving beyond the previous simple curve fit toward modeling a dynamical system that might come from governing equations [00:12]. The goal is to build a feed-forward neural network for time-sequence data that learns how to go from t to t plus delta t [00:34]. This is a fairly simple task that numerical steppers already perform using Taylor-series-based methods, but here a neural network is trained to do the same operation [00:41]. It is not a classification task — it is learning a map from one time point to delta t into the future [00:57]. Only feed-forward neural networks are used, which is a good starting point for learning how to program and build architectures even given the diversity of available network types [01:12].

### The Lorenz Model and the Data-Driven Setup [01:29-03:00]
The model is the Lorenz equations, a 3x3 system of differential equations exhibiting rich, chaotic dynamical behavior [01:36]. Using a Python ODE solver, one defines the right-hand side and walks it forward with `odeint` or another stepper [01:49]. Normally this forward march is done with a method like Runge-Kutta, so going from t to t plus delta t is already known given the right-hand side [02:17]. The new approach is data-driven: with only the data in steps of delta t from zero to capital T, the aim is to learn a time stepper without necessarily knowing the dynamical system — just the data [02:29]. The plan is to create the data and then build a neural network emulator for it [02:51].

### Time-Stepping as Regression [03:00-04:00]
Returning to the broader curve-fitting framework, curve fitting maps an input to an output through a model f whose parameters are theta — a generic regression [03:07]. For stepping, the solution at time t_n is mapped to the solution at t_{n+1} with model f and parameters theta; f is a neural network and theta are its weights [03:21]. The instructor emphasizes this is still just curve fitting, requiring optimization to find the weights once a model is chosen — analogous to finding the slope and offset of a line, except here all the weights of a neural network are found [03:38].

### Feed-Forward Architecture for the Map [04:00-04:42]
The architecture is a simple feed-forward network mapping input y_n (the solution at time step n) to y_{n+1}, with a chosen number of layers and sizes [04:03]. It is a map in time from t to t plus delta t, trained on trajectory data from simulation, to build a neural network proxy for a time stepper — an important task in physics-based modeling [04:18].

### Generating the Training Data [04:42-06:24]
Data is generated with a time step of 0.01 (the clock on which data is saved) over a time domain of eight, so t runs from zero to eight in steps of 0.01 [04:44]. Rather than one model, 100 trajectories are produced from random initial conditions, each run from time zero to eight [05:02]. The data is arranged into input data (state at time t) and output data (state at t plus delta t), forming pairs: input at time zero pairs with output at time one, input at time one pairs with output at time two, and so on [05:27]. These pairs are collected across all 100 trajectories and all the time steps (with roughly 8,000 time points per trajectory) into an input/output file used for training [06:03].

### Running the Simulation Loop [06:24-07:45]
The setup is run in a loop 100 times, each iteration calling the ODE solver code [06:27]. The solver tolerances are cranked way down so the collected time-stepping data is as accurate as possible [06:43]. Random initial conditions are made by drawing a random vector (scaled, "times 30") and picking random X, Y, and Z initial points, running each from t=0 to 8 and saving the data repeatedly [07:06]. The resulting input/output data is used to train a neural network to learn the map that walks one delta t into the future [07:29].

### Visualizing the Training Data [07:45-08:42]
A picture of the training data shows blue balls as the initial conditions and many differently colored trajectories mapping out the Lorenz system [07:47]. The full training set has about 8,000 points per trajectory, each with X, Y, and Z (so 8,000 by three), across 100 trajectories — a size perfectly reasonable to train on a laptop [08:10]. The key question is whether the network can learn to map from t to t plus delta t [08:35].

### Building and Training the Network in PyTorch [08:42-11:10]
As in the previous code, all the PyTorch objects are imported, and the input and output data are converted into torch objects ready for use [08:45]. Training proceeds over a chosen number of epochs with a chosen batch size [09:20]. The feed-forward network is defined much like the earlier example (which used four layers and then a customizable version): you specify how many layers, how big they are, and what the activation functions are [09:57]. The input is three-dimensional (X, Y, Z), the hidden layers are chosen freely, and the output returns to three dimensions — the solution X, Y, Z at t plus delta t [10:25]. Once defined, training marches gradient descent toward the solution, learning from all trajectory information how to go from t to t plus delta t across the 100 trajectories and their 8,000 time points — learning a stepper [10:46].

### Testing by Unrolling the Network [11:10-13:34]
After training, the model is executed on a new, randomly chosen initial condition run with the integrator to serve as the truth — a test set not seen during training [11:10]. The same initial condition is fed into the network: x_0 (the solution at time zero) yields the solution delta t later (x_1); x_1 is put back in to get x_2, then x_3, and so on [12:04]. This unrolling produces a future-state prediction by repeatedly stepping off the same initial condition [12:22]. Concretely, `net(x0)` returns the next time step, which then updates the old step and is fed back in to produce the next step, saving the data as it marches forward 8,000 steps to match the test data [12:53].

### Results and the Power of Equation-Free Models [13:34-15:59]
The comparison plot shows the test initial condition (blue ball), a solid line from the OD solver (the truth), and a dotted line from the neural network stepper [13:34]. The two track very well before eventually diverging, but the network captures the right features of the data's evolution [14:03]. Comparing X, Y, and Z components over time shows that even with the right model, tiny perturbations to a chaotic system's initial conditions cause divergence — yet both the network and the solver behave like the Lorenz system [14:19]. It is remarkable that the network learned to behave like this chaotic system, giving smooth trajectories with a fairly stable unroll on the training-data regime [14:50]. Crucially, the network is equation free: it never accessed the Lorenz equations, learning only from trajectory (sensor) information [15:13]. This is the big advantage — when governing equations are unknown but sensor data exists, one can build a model to predict future states and unroll it forward without recourse to the equations [15:37]. The work here is interpolation rather than extrapolation, since the Lorenz parameters stayed fixed across all training runs; the notebook and accompanying homework exercises are available to explore [16:28].
