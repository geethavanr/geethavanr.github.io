---
title: "Forces and vectors"
topic: "Physics: mechanics"
course: "PCS 211"
order: 1
summary: "Forces as vectors: components, total force in two and three dimensions, dot and cross products."
date: 2026-12-25
draft: false
---

**Read first:** [trig identities](/notes/trig-identities/), [linear algebra (vectors)](/notes/linear-algebra/).

This track follows [TMU's PCS 211 mechanics course](https://www.torontomu.ca/calendar/2026-2027/courses/physics/PCS/211/). We use SI units: metres, kilograms, seconds, and newtons for force (1 N = 1 kg·m/s²).

A **force** is a push or pull. It has a size and a direction, so it is a **vector**. A **scalar**, such as mass, only has a size.

## Components

A force F at angle θ from the x-axis splits into two parts:

$$
F_x = F\cos\theta \qquad F_y = F\sin\theta
$$

100 N at 30° is 86.6 N across and 50 N up.

## Adding forces

Add the parts in each direction, then work out the size and angle again. The total is called the **resultant**.

<figure class="diagram"><svg viewBox="0 0 640 220" role="img" aria-label="A 30 newton force and a 40 newton force at right angles add to 50 newtons"><path d="M160 190L340 190M331 186L340 190L331 194" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M340 190L340 30M336 39L340 30L344 39" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M160 190L340 30M330 33L340 30L336 39" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="250" y="210" text-anchor="middle" style="fill:var(--text);font-size:14px">30 N</text><text x="352" y="115" text-anchor="start" style="fill:var(--text);font-size:14px">40 N</text><text x="236" y="100" text-anchor="end" style="fill:var(--text);font-size:14px">50 N</text><text x="205" y="182" text-anchor="middle" style="fill:var(--text);font-size:12px">53°</text></svg></figure>

$$
R = \sqrt{30^2+40^2} = 50\text{ N} \qquad \theta = \tan^{-1}\tfrac{40}{30} = 53.1^\circ
$$

Forces along one line just add, using + and − for direction. **Coplanar** forces all lie in one flat plane. **Concurrent** forces all act through one point.

## Three dimensions

A force in a given direction is its size times the **unit vector** (length 1) that way. Take 70 N along (2, 3, 6), which has length 7:

$$
\mathbf{F} = 70\cdot\tfrac17(2,3,6) = (20,\,30,\,60)\text{ N}
$$

## The two products

| Product | Gives | Used for |
| --- | --- | --- |
| Dot: A · B = AB cos θ | a number | how much of one lies along the other; used for work |
| Cross: A × B, size AB sin θ | a vector at right angles to both | used for turning effects; direction by the right-hand rule |

## Equilibrium of a particle

When all the forces act through one point and nothing speeds up or slows down, they add to zero: ΣFx = 0 and ΣFy = 0 (and ΣFz = 0 in 3D). A light cable can only pull, along its own length.

A 500 N weight hangs from two cables at 30° and 60° from the ceiling:

<figure class="diagram"><svg viewBox="0 0 640 215" role="img" aria-label="A weight held by two cables, with the three forces on the knot"><path d="M120 26H520" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M120 26L300 130L360 26" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M300 130L300 200M304 192L300 200L296 192" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><circle cx="300" cy="130" r="6" style="fill:var(--accent-2)"/><text x="200" y="90" text-anchor="end" style="fill:var(--text);font-size:14px">T₁ = 250 N</text><text x="345" y="90" text-anchor="start" style="fill:var(--text);font-size:14px">T₂ = 433 N</text><text x="315" y="195" text-anchor="start" style="fill:var(--text);font-size:14px">500 N</text><text x="160" y="42" text-anchor="middle" style="fill:var(--text);font-size:12px">30°</text><text x="338" y="48" text-anchor="middle" style="fill:var(--text);font-size:12px">60°</text></svg></figure>

$$
T_1\cos30^\circ = T_2\cos60^\circ \qquad T_1\sin30^\circ + T_2\sin60^\circ = 500
$$

So T₁ = 250 N and T₂ = 433 N. The steeper cable carries more.

## Practice problems

Try each before reading the solution.

**1. Forces of 60 N and 80 N act at right angles. Find the resultant.**

√(60² + 80²) = 100 N, at tan⁻¹(80/60) = 53.1° from the 60 N force.

**2. Find the components of 200 N at 150°.**

Fx = 200 cos 150° = −173.2 N and Fy = 200 sin 150° = 100 N.

Next: [moments and equilibrium](/notes/moments-and-equilibrium/).
