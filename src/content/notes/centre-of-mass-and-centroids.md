---
title: "Centre of mass and centroids"
topic: "Physics: mechanics"
course: "PCS 211"
order: 3
summary: "The point where an object’s weight seems to act, found using simple shapes and integrals."
date: 2026-12-25
draft: false
---

**Read first:** [moments and equilibrium](/notes/moments-and-equilibrium/), [integrals](/notes/integrals/).

The **centre of mass** is the one point where you can treat all the weight as acting. It is the average position, where heavier parts count more:

$$
\bar{x} = \frac{\sum m_i x_i}{\sum m_i}
$$

For a flat shape made of one material, use area instead of mass. The point is then called the **centroid**.

## Composite shapes

Split the shape into simple pieces. Then average their centres, giving bigger areas more weight.

<figure class="diagram"><svg viewBox="0 0 640 290" role="img" aria-label="An L shape split into two rectangles with their centres and the overall centroid"><rect x="220" y="30" width="80" height="240" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><rect x="300" y="190" width="160" height="80" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><circle cx="260" cy="150" r="5" style="fill:var(--text)"/><circle cx="380" cy="230" r="5" style="fill:var(--text)"/><circle cx="308.0" cy="182.0" r="5" style="fill:var(--accent-2)"/><text x="320" y="182" text-anchor="start" style="fill:13;font-size:14px">centroid (2.2, 2.2)</text><text x="260" y="70" text-anchor="middle" style="fill:var(--text);font-size:14px">12</text><text x="420" y="214" text-anchor="middle" style="fill:var(--text);font-size:14px">8</text></svg></figure>

$$
\bar{x} = \frac{12(1)+8(4)}{20} = 2.2 \qquad \bar{y} = \frac{12(3)+8(1)}{20} = 2.2
$$

A hole counts as a negative area.

| Shape | Centroid |
| --- | --- |
| Rectangle | middle |
| Triangle | one third of the height from the base |
| Semicircle, radius r | 4r/(3π) from the flat edge |

## By integration

When the edge is a curve, add up thin strips:

$$
\bar{x} = \frac{\int x\,dA}{\int dA}
$$

For the triangle under y = x from 0 to 3, dA = x dx, so x̄ = (∫x² dx)/(∫x dx) = 9/4.5 = 2.

## Practice problems

Try each before reading the solution.

**1. Where is the centroid of a triangle with base 6 m and height 3 m?**

One third of the height, 1 m above the base.

**2. A 4 m square has a 2 m square hole in its top right corner. Find x̄ from the left edge.**

Count the hole as a negative area: (16 × 2 − 4 × 3)/(16 − 4) = 1.67 m. The shape is symmetric about its diagonal, so ȳ is the same.

Next: [kinematics](/notes/kinematics/).
