---
type: Lecture Notes
title: "Radar Detection: Noise Reduction by Averaging Over Realizations"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "69"
video: https://youtube.com/watch?v=XZ0IfEuoRWs
tags: [radar-detection, averaging, white-noise, ensemble-averaging, frequency-domain, moving-targets, signal-processing]
timestamp: 2026-07-05T00:00:00Z
---

# Radar Detection: Noise Reduction by Averaging Over Realizations

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=XZ0IfEuoRWs)

## TL;DR
Radar (and sonar) detection sends out radiation, listens for the scattered return, and must decide whether a target exists under heavy noise. This lecture shows that if you have multiple realizations (repeated measurements) of the system, averaging them drives white noise toward zero — because the mean of white noise is zero — leaving a clean signal. For a stationary target you can average in the time domain, but for a moving target time-domain averaging washes the signal out, so you must average in the frequency (Fourier) domain instead, where a fixed-frequency target stays put and can then be inverse-transformed to reconstruct the object.

## Key Takeaways
- Radar and sonar are conceptually the same detection problem: send out a signal (electromagnetic radiation or acoustic waves), it scatters off a moving object, and you must detect it in the returned, noisy measurement.
- Using multiple realizations — repeated measurements/samples of the system — is the key idea that lets averaging beat noise, versus relying on a single noisy snapshot.
- Because the signal of interest is buried in white noise and the average of white noise is zero, averaging over many samples (10, 100, ...) cancels the noise and yields a clean signal.
- Time-domain averaging works beautifully for a stationary target but fails for a moving target: the signal moves between samples and gets washed out when averaged.
- A moving target still appears at a fixed location in the frequency domain (a fixed frequency), so averaging in the Fourier domain preserves it while canceling the noise.
- After averaging in the frequency domain to isolate the target frequency, an inverse Fourier transform reconstructs the moving object in the time/space domain.
- These techniques let you take extremely noisy data, confirm whether a real signal is present at all, and begin to solve the classic radar detection problem — with further exercises available on the course GitHub.

## Detailed Notes

### The Radar Detection Problem and Multiple Realizations [00:07-01:01]
The lecture continues the radar detection problem and introduces averaging as the central tool for handling noise and moving targets [00:07]. Previously the approach was simple: apply a filter in the Fourier domain, inverse Fourier transform, and do target acquisition [00:19]. The new idea is to exploit multiple realizations — that is, multiple measurements of the system in the time domain — to make a detection decision [00:30]. Under heavy noise, this makes a huge difference in the achievable performance for reconstructing radar imaging [00:41]. The motivating application is radar detecting aircraft, or equivalently sonar detecting submarines [00:52].

### Radar vs. Sonar: Scattering Under Noise [01:01-01:59]
Both radar and sonar image moving objects by sending out energy and reading the return: radar sends electromagnetic radiation, sonar sends acoustic signals at a frequency, and in both cases the signal bounces back [01:03]. Stealth technologies try to mask an object by absorbing the frequency you send, prompting a back-and-forth between hiding objects from radar and seeing through those masks (e.g., by modulating the sent frequency) [01:27]. In either case the fundamental problem is the same: scattering that comes back under noisy measurements [01:52].

### Averaging Out White Noise in the Time Domain [01:59-02:40]
If we average over samples — having multiple realizations and multiple samples as we scan — then under heavy noise a single snapshot reveals nothing, but averaging progressively more samples cleans it up [01:59]. Taking two samples, then more and more, all the way to 10 or 100 samples, works because the noise is white and the average of white noise is zero [02:14]. With the ability to sample multiple times and average, the noise itself averages out to zero and a very clean signal emerges [02:28]. This is done in the time domain [02:37].

### Why Time-Domain Averaging Fails for Moving Targets [02:40-03:26]
Time-domain averaging is problematic when the object is moving [02:40]. For a stationary sample you can average over the realizations and clean it up, but for a moving target, averaging over the time domain washes the signal out — the same trick no longer works [02:44]. The fix is to move into the Fourier ("for") domain to do the imaging correctly [03:01]. A moving target still looks the same in the Fourier domain, appearing as a fixed line (fixed frequency), so the goal becomes averaging in the Fourier domain rather than the time domain [03:07].

### Adding Noise to a Moving Target [03:28-04:10]
Starting from a perfect moving signal and its Fourier domain representation, a large amount of noise is added [03:28]. The result is a sea of noise that may or may not contain a moving target — the central detection question [03:42]. Given only this noisy data, it would be very difficult to decide whether any real signal is present [03:47]. This is exactly what the radar problem tries to solve: reading the data and figuring out whether there is actually a signal to be recovered [03:58].

### Averaging in the Frequency Domain [04:10-05:06]
In the Fourier domain, a present signal can be filtered, and it can also be averaged — as long as the target is not changing its frequency [04:10]. If we are imaging a frequency we sent out and got back, it should be a fixed frequency, so we can average in the Fourier domain and then inverse Fourier transform [04:23]. Doing this, time-domain averaging of the noisy pictures picks up nothing, but averaging in the frequency domain produces a very strong picture showing that something exists at a particular frequency [04:36]. Taking the inverse Fourier transform of that reconstructs the moving object [04:54].

### Detecting Signal in a Sea of Noise [05:06-06:20]
More generally, this approach lets you simply identify that something non-trivial is sitting inside the sea of noise [05:06]. Framed as a game — being paid to correctly say whether something is there — the method gives a direct signal around the center frequency, after which an inverse Fourier transform confirms there is truly something to look at [05:17]. These techniques take very noisy data, process it, and make sense of it, solving (or at least beginning to address) the classic radar detection problem [05:42]. The lecture closes by noting there are fun radar-detection exercises available at the course GitHub link [06:02].
