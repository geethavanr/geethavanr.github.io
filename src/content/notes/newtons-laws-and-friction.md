---
title: "Newton’s laws and friction"
topic: "Physics: mechanics"
course: "PCS 211"
order: 5
summary: "The three laws, equations of motion, friction, slopes and pulleys."
date: 2026-12-25
draft: false
---

**Read first:** [kinematics](/notes/kinematics/), [moments and equilibrium](/notes/moments-and-equilibrium/).

## The three laws

1. With no net force, a body keeps its velocity.
2. Net force equals mass times acceleration.
3. Forces come in equal and opposite pairs, acting on different bodies.

$$
\sum\mathbf{F} = m\mathbf{a}
$$

Writing this out for each direction gives the **equations of motion**. Weight is mg.

## Friction

| Kind | Size |
| --- | --- |
| Static (not sliding) | whatever is needed, up to μs N |
| Kinetic (sliding) | μk N |

N is the **normal force**, at right angles to the surface. Friction opposes sliding, or the tendency to slide. Usually μk is less than μs.

## Example: sliding down a slope

<figure class="diagram"><svg viewBox="0 0 640 230" role="img" aria-label="A block on a 30 degree slope with weight, normal force and friction"><path d="M120 190H470V-12Z" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="175" y="183" text-anchor="middle" style="fill:var(--text);font-size:13px">30°</text><circle cx="300" cy="64" r="10" style="fill:var(--accent-2)"/><path d="M300 64L300 149M304 140L300 149L296 140" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M300 64L270 12M271 22L270 12L278 18" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M300 64L352 34M342 35L352 34L346 42" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="308" y="154" text-anchor="start" style="fill:var(--text);font-size:14px">mg</text><text x="260" y="9" text-anchor="end" style="fill:var(--text);font-size:14px">N</text><text x="358" y="28" text-anchor="start" style="fill:var(--text);font-size:14px">friction</text></svg></figure>

Take axes along and across the slope. Across: N = mg cos 30°. Along:

$$
mg\sin30^\circ - \mu_k mg\cos30^\circ = ma \;\Rightarrow\; a = 3.21\text{ m/s}^2 \quad (\mu_k = 0.2)
$$

The mass cancels. A block starts to slide when tan θ exceeds μs.

## Example: two masses on a pulley

3 kg and 2 kg hang on a light string over a frictionless pulley. Write the law for each:

$$
3g - T = 3a \qquad T - 2g = 2a \;\Rightarrow\; a = \tfrac{g}{5} = 1.96\text{ m/s}^2,\; T = 23.5\text{ N}
$$

## The normal force is not always mg

N is whatever the surface must push so the body does not sink into it. Solve for it from the forces at right angles to the surface.

A 10 kg box pulled with 40 N at 30° above the floor, with μk = 0.2: the pull lifts a little, so N = 98.1 − 40 sin 30° = 78.1 N. Friction is 15.6 N and a = (40 cos 30° − 15.6)/10 = 1.90 m/s². Pushing down at an angle does the reverse and raises N.

## Coefficients of friction

μs and μk are numbers with no units that depend on the pair of surfaces. They are measured: tilt a surface until the block just slips, and μs = tan θ.

## Spring force and spring constant

**Hooke's law**, for stretches within the elastic range:

$$
F = -kx
$$

k is the **spring constant** (stiffness) in N/m, and the minus sign means the spring pulls back toward its natural length. Hanging 2 kg stretches a spring 0.1 m, so k = 2(9.81)/0.1 = 196 N/m.

## When the forces sum to zero

ΣF = 0 means no acceleration. That covers a body at rest **and** one moving at constant velocity.

## Practice problems

Try each before reading the solution.

**1. A 10 kg box is pushed with 50 N on a floor with μk = 0.3. Find its acceleration.**

Friction is 0.3 × 10 × 9.81 = 29.4 N, so a = (50 − 29.4)/10 = 2.06 m/s².

**2. A 70 kg person stands in a lift accelerating upward at 2 m/s². What does the floor push with?**

N − mg = ma, so N = 70 × (9.81 + 2) = 827 N.

Next: [work and energy](/notes/work-and-energy/).
