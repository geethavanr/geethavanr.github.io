---
title: "Moments, couples and equilibrium"
topic: "Physics: mechanics"
course: "PCS 211"
order: 2
summary: "Turning effects, free body diagrams and how to solve for unknown support forces."
date: 2026-12-25
draft: false
---

**Read first:** [forces and vectors](/notes/forces-and-vectors/).

## Moment

A **moment** (torque) is the turning effect of a force about a point:

$$
\mathbf{M} = \mathbf{r}\times\mathbf{F} \qquad M = Fd
$$

r runs from the point to where the force acts, and d is the **perpendicular** distance to the force's line. Units are N·m. Counterclockwise is usually positive.

A 50 N pull on a 0.3 m wrench at 60° to the handle gives 50 × 0.3 × sin 60° = 13.0 N·m.

**Principle of moments (Varignon):** the moment of a resultant equals the sum of the moments of its parts. So you can take moments of the components.

## Couples

Two equal, opposite forces on separate parallel lines make a **couple**. It turns without pushing. Its moment is Fd, the same about every point.

## Free body diagrams

1. Cut the body free from its surroundings.
2. Draw its weight, acting at the centre of mass.
3. Draw a force wherever something touched it.
4. Label sizes, angles and distances.

| Support | Unknowns in 2D |
| --- | --- |
| Roller or smooth surface | 1 force, at right angles to the surface |
| Pin | 2 force components |
| Fixed end | 2 force components and a moment |

## Equilibrium

A body at rest stays balanced when:

$$
\sum F_x = 0 \qquad \sum F_y = 0 \qquad \sum M = 0
$$

## Example: a beam

A 4 m beam weighing 200 N rests on supports at both ends, with 600 N placed 1 m from the left.

<figure class="diagram"><svg viewBox="0 0 640 200" role="img" aria-label="Free body diagram of a beam with two loads and two support forces"><path d="M120 100H520" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M220 30L220 98M224 89L220 98L216 89" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M320 40L320 98M324 89L320 98L316 89" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M120 175L120 104M116 113L120 104L124 113" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M520 150L520 104M516 113L520 104L524 113" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="220" y="22" text-anchor="middle" style="fill:var(--text);font-size:14px">600 N</text><text x="332" y="45" text-anchor="start" style="fill:13;font-size:14px">200 N (weight)</text><text x="120" y="193" text-anchor="middle" style="fill:var(--text);font-size:14px">A = 550 N</text><text x="520" y="168" text-anchor="middle" style="fill:var(--text);font-size:14px">B = 250 N</text><text x="170" y="90" text-anchor="middle" style="fill:var(--text);font-size:12px">1 m</text><text x="370" y="118" text-anchor="middle" style="fill:var(--text);font-size:12px">centre, 2 m</text></svg></figure>

Take moments about A, so the unknown force at A drops out:

$$
4B = 600(1) + 200(2) \;\Rightarrow\; B = 250\text{ N} \qquad A = 800 - 250 = 550\text{ N}
$$

## Moments in three dimensions

Use the cross product. With r = (2, 0, 0) m and F = (0, 30, 40) N:

$$
\mathbf{M} = \mathbf{r}\times\mathbf{F} = (0,\,-80,\,60)\text{ N·m} \qquad |\mathbf{M}| = 100\text{ N·m}
$$

The moment **about an axis** is the part of M along it, M · u. About the y-axis here it is −80 N·m. A body in 3D has six equilibrium equations: three for force and three for moment.

## Moving a force

Sliding a force along its own line changes nothing. Moving it sideways by d needs an added couple Fd. This lets any set of forces be reduced to **one force and one couple**.

## Distributed loads

A spread load acts like a single force equal to the **area** under its diagram, placed at the **centroid** of that area.

<figure class="diagram"><svg viewBox="0 0 640 210" role="img" aria-label="A uniform load and a triangular load, each replaced by one force"><path d="M80 130H300" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M80 80H300" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M80 80L80 128M84 120L80 128L76 120" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M124 80L124 128M128 120L124 128L120 120" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M168 80L168 128M172 120L168 128L164 120" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M212 80L212 128M216 120L212 128L208 120" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M256 80L256 128M260 120L256 128L252 120" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M300 80L300 128M304 120L300 128L296 120" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="190" y="68" text-anchor="middle" style="fill:var(--text);font-size:14px">300 N/m over 4 m</text><path d="M190 135L190 180M194 172L190 180L186 172" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="190" y="198" text-anchor="middle" style="fill:var(--text);font-size:13px">1200 N at 2 m</text><path d="M360 130H560" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M360 128L560 50V128" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M420 105L420 128M424 120L420 128L416 120" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M480 81L480 128M484 120L480 128L476 120" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M540 58L540 128M544 120L540 128L536 120" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="460" y="38" text-anchor="middle" style="fill:var(--text);font-size:14px">0 to 600 N/m over 3 m</text><path d="M493 135L493 180M497 172L493 180L489 172" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="493" y="198" text-anchor="middle" style="fill:var(--text);font-size:13px">900 N at 2 m</text></svg></figure>

## Practice problems

Try each before reading the solution.

**1. A child weighing 300 N sits 2 m from a seesaw pivot. Where must a 400 N child sit to balance?**

300 × 2 = 400 × d, so d = 1.5 m on the other side.

**2. A 2 m beam fixed in a wall carries 100 N at its free end. Ignore its weight. Find the wall reactions.**

An upward force of 100 N and a resisting moment of 100 × 2 = 200 N·m.

Next: [centre of mass and centroids](/notes/centre-of-mass-and-centroids/).
