---
type: Lecture Notes
title: "Image Processing and Denoising in the Fourier Domain"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "74"
video: https://youtube.com/watch?v=S0WPxgc5ZQ4
tags: [image-processing, denoising, fourier-domain, band-pass-filter, gaussian-filter, compression, 2d-fft, signal-processing]
timestamp: 2026-07-05T00:00:00Z
---

# Image Processing and Denoising in the Fourier Domain

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=S0WPxgc5ZQ4)

## TL;DR
Images can be Fourier transformed just like signals, moving them from pixel space into a frequency-domain representation where most of the information concentrates near the zero-frequency (large-scale) components. This structure enables two powerful operations: compression (throwing away the small, near-zero components) and denoising (band-pass filtering out high-frequency noise). By adding noise to an image, transforming it, multiplying the Fourier domain by a Gaussian or step-mask filter, and inverse transforming, you recover a cleaner — though blurrier — image, illustrating the trade-off at the heart of signal processing.

## Key Takeaways
- An image lives in pixel space but can be Fourier transformed into a frequency-domain representation; taking the log of the transform accentuates its structure for visualization.
- Most of an image's information is concentrated near the zero-frequency (center) components — the large-scale features — while very little sits far out in the high frequencies.
- This concentration is the basis of compression: components that are too small (near zero) can be thrown away and the image still reconstructs very well.
- Denoising uses the same band-pass filtering tricks applied to radar: read an image, convert to grayscale, add noise, Fourier transform, then filter.
- Multiplying the Fourier domain by a Gaussian centered on the low frequencies removes high-frequency content, then an inverse transform yields a denoised (slightly blurrier) image.
- Filter width sets a trade-off: a tight filter is very blurry (only low frequencies survive), a wider filter is sharper but noisier — a core signal-processing decision.
- A step (mask) filter is an alternative that zeros out everything except a chosen region of frequencies before transforming back, also acting as a band-pass filter.
- These simple ideas underlie the sophisticated image-processing tools available on modern phones, all rooted in working in the Fourier or wavelet domains.

## Detailed Notes

### Motivation: Fourier-Domain Image Processing [00:07-00:48]
The lecture continues the theme of working in and manipulating the Fourier domain, now applied to image processing and denoising [00:07]. The instructor notes that most modern phones offer extensive image-processing functionality "at your fingertips," and that much of it comes down to manipulation of the Fourier domain (or the wavelet domain) [00:22]. The goal is to demonstrate some simple, intuitive image-processing tricks to give a feel for the underlying mathematics and processing [00:36].

### Images in Pixel Space vs. the Fourier Domain [00:48-01:41]
An example image — a coffee cup / espresso — begins in pixel space [00:48]. That same image can be Fourier transformed to obtain its frequency-domain representation [01:00]. For visualization, the log of the Fourier transform is taken in order to accentuate the structure present in the image [01:08]. Two things stand out immediately: most of the information is centered near the zero-frequency components (the large-scale features), and there are some higher-frequency features plus prominent vertical and horizontal lines [01:19]. Far out in high frequencies, "there's not much happening" [01:37].

### Compression from Frequency Concentration [01:41-02:06]
Because so much information is constrained near zero frequency, this immediately suggests compression: anything too small can simply be thrown away [01:41]. The Fourier domain therefore provides a very natural way to compress — if many components are near zero, they can be tossed and the image still reconstructs very well, which is indeed the case [01:49]. Wavelets can do this even better, as shown in the previous lecture [02:02].

### Corrupting an Image with Noise [02:06-02:57]
To demonstrate denoising, the workflow is: read in a photo, convert it to a black-and-white (grayscale) image, add noise to it, then take the Fourier transform [02:10]. The reason for transforming is to reuse the same band-pass filtering tricks that were applied to radar, now for cleaning up images [02:25]. The example shows the colored image, its grayscale version, and a heavily noised version — extra noise is added deliberately to emphasize the effect — with the aim of recovering something that better approximates the true image, i.e., denoising it [02:35].

### Gaussian Band-Pass Filtering [02:57-04:16]
Since most of the structure sits around the center (zero-wavelength) frequencies, the strategy is to place a filter there [02:57]. Just as with band-pass filtering for radar, a filter is built centered on the region where most of the content lives, zeroing out everything around it [03:06]. With lots of noise added, the Fourier transform shows noise spread everywhere, but the real information is concentrated at the center; multiplying by a Gaussian around that center cleans up the high-frequency components [03:29]. Inverse Fourier transforming produces an image where much of the high-frequency content has been washed out — slightly blurrier, but cleaner: a denoised image [03:49]. In effect, the high-frequency components were removed simply by band-pass filtering — taking the Fourier domain, multiplying by a Gaussian filter, and coming back out [04:04].

### The Filter-Width Trade-off [04:16-04:50]
Changing the width of the filter changes the result [04:16]. A very tight filter cuts off a lot of frequency, leaving only very low-frequency content, so the image is very blurry [04:20]. Relaxing the filter (making it wider) yields a sharper image, but sharper also means noisier [04:32]. These are the essential decisions made in signal processing: adjusting filter strength gives different qualities of image recovery [04:39].

### Step (Mask) Filters [04:50-05:34]
An alternative is a step filter: build a mask that zeros out everything except one small region of frequencies of interest, multiply the Fourier transform by that mask, and transform back [04:50]. Applying the step filter to the noisy signal cleans it up somewhat [05:13]. Like the Gaussian, step filters act as band-pass filters — the high-frequency content is shaved off, killing the bad noise and leaving something smoother [05:17].

### Bigger Picture [05:34-06:26]
These are the standard, very basic tricks used in signal processing to clean up signals [05:34]. This kind of technology, built up and refined over time, is what evolved into the sophisticated image-processing tools now available on phones that produce very nice images [05:42]. The key takeaway is that, at the end of the day, signal processing works in the Fourier or wavelet domains to exploit structure and enable these nice tricks for cleaning up signals and images [06:10].
