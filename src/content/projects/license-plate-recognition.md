---
title: "Reading Ontario licence plates"
summary: "A computer vision course project: find the plate in a photo, straighten it and read it."
tags: ["Computer vision", "YOLOv8", "OpenCV", "Python"]
date: 2026-12-24
featured: true
---

I built this with two teammates for an introductory computer vision course at TMU.

## Where the idea came from

I saw a parking enforcement officer get out of his car and write down a licence plate to issue a ticket. I thought it would be faster to automate that step with licence plate detection. I'm sure the technology already exists and is probably used all the time, but that moment was the inspiration for this project.

## The problem

Photos of licence plates are often blurry, tilted or small. Ontario plates add their own trouble: a crown sits between the letters and numbers, and there is extra text printed around them.

## How we built it

1. **Finding the plate.** We took a small detection model (YOLOv8n) that already recognized everyday objects and trained it further on 368 public photos with the plates boxed, so it learned to spot plates. We also built a simpler detector from class techniques (edges, thresholding and morphology) to compare.
2. **Straightening it.** For angled plates, we looked for the four corners and used homography to stretch the plate back to a front view. The corners were only found on 12 of 48 plates; the rest were read as they were.
3. **Reading it.** An existing text reader, EasyOCR, read the letters and numbers.
4. **Cleaning it up.** We checked each reading against the official Ontario plate formats, which fixed mistakes like the crown being read as a letter.

We tested everything on 45 photos of Ontario plates that we took and labelled ourselves.

## My part

I worked on straightening the plates, reading the characters and the Ontario format correction. All three of us took and labelled the test photos.

## What broke

- On our photos, the fine-tuned detector reached an F1 score of 0.60, against 0.10 for the classical one.
- The detector still did much worse on our photos than on the public validation images (mAP@0.5 fell from 0.88 to 0.60).
- Reading was the weakest part. Only 8.3% of plates were read exactly, mostly because the crown and plate frame were read as extra characters.
- Adding 5 px of motion blur hurt reading far more than detection.

## The fix

We added a step that matches each reading to the official Ontario plate formats. Exact reads rose to 31.2%. We designed that step after looking at the errors on our test photos, so the result is probably a bit optimistic.

## Photos

![A tilted licence plate with its four corners marked](/projects/license-plate-recognition/corners.png)
![The same plate after straightening with homography](/projects/license-plate-recognition/straightened.png)

*Finding the corners, then straightening the plate.*

![A plate with light motion blur](/projects/license-plate-recognition/blur-light.png)
![A plate with heavy motion blur](/projects/license-plate-recognition/blur-heavy.png)

*Part of the motion blur experiment.*

## Code and report

- [Read the full report (PDF)](/projects/license-plate-recognition/report.pdf)
- [Code and project files (Google Drive)](https://drive.google.com/drive/folders/1Wp1VpQ097de_GRPTTFtwW7Vcg-CHStO-?usp=drive_link)
